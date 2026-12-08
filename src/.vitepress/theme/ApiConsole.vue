<script setup lang="ts">
// « Essayer l'API » : l'URL et l'utilisateur restent dans ce navigateur (localStorage), le mot de passe dans l'onglet
// seulement (sessionStorage). À l'enregistrement,
// on vérifie que l'API accepte les appels depuis ce site (CORS) :
//   - si oui, le bouton sous chaque exemple cURL envoie la requête à l'API et affiche la réponse ;
//   - sinon, il copie la commande cURL adaptée (URL et identifiants) à exécuter dans un terminal.
// En dev, le serveur de dev relaie les requêtes (.vitepress/essayer-proxy-plugin.ts) : « Envoyer » marche même sans CORS.
import { computed, nextTick, onMounted, ref, watch } from 'vue'
import { useRoute } from 'vitepress'
import pagesConfig from '../../../reference/pages.json'
import { parseCurl, toCurl, type ParsedCurl } from './curl'
import { executer, nombreDEntites, viderDonnees } from './mode-test'

type Etat = 'ok' | 'identifiants' | 'erreur' | 'cors' | 'injoignable'
interface Verification { etat: Etat; statut?: number }
// local : accès local du serveur de dev (.env.local), dont le relais ajoute l'authentification ; jamais enregistré.
interface Config { url: string; user: string; password: string; verification?: Verification; local?: boolean }
// test : les requêtes sont exécutées dans le navigateur (mode-test.ts), sans appeler d'API.
type Acces = 'direct' | 'relais' | 'copie' | 'test'

const STORAGE_KEY = 'aimaira-api-docs:essayer'
const MODE_TEST_KEY = `${STORAGE_KEY}:mode-test`
const DOC_BASE_URL = pagesConfig.baseUrl.replace(/\/+$/, '')
const RELAIS = import.meta.env.DEV

const route = useRoute()
const dialog = ref<HTMLDialogElement | null>(null)
const config = ref<Config | null>(null)
const form = ref<Config>({ url: '', user: '', password: '' })
const verification = ref<Verification | null>(null)
const verificationEnCours = ref(false)
const configured = () => !!config.value?.url && !!config.value?.user

// Mode test : l'emporte sur l'API renseignée, gardé d'une visite à l'autre.
const modeTest = ref(false)
const entitesTest = ref(0)
const actif = () => modeTest.value || configured()

function basculerModeTest() {
  try { localStorage.setItem(MODE_TEST_KEY, modeTest.value ? '1' : '0') } catch { /* gardé pour la page */ }
  entitesTest.value = nombreDEntites()
}

function viderTest() {
  viderDonnees()
  entitesTest.value = 0
}

// Comment le bouton d'un exemple atteint l'API.
const acces = computed<Acces | null>(() => {
  if (modeTest.value) return 'test'
  if (!configured()) return null
  if (config.value!.local) return 'relais'
  const etat = config.value!.verification?.etat
  if (etat && etat !== 'cors' && etat !== 'injoignable') return 'direct'
  return RELAIS ? 'relais' : 'copie'
})

// Le mot de passe n'est jamais écrit dans le stockage local : il reste dans l'onglet (sessionStorage) et disparaît à sa
// fermeture. L'URL, l'utilisateur et la vérification sont gardés d'une visite à l'autre.
const PASSWORD_KEY = `${STORAGE_KEY}:mot-de-passe`

function load() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    const saved: Config | null = raw ? JSON.parse(raw) : null
    // Ancienne version : le mot de passe était dans le stockage local. On l'en retire.
    if (saved && 'password' in saved) {
      const { password: _, ...durable } = saved
      localStorage.setItem(STORAGE_KEY, JSON.stringify(durable))
    }
    if (saved) saved.password = sessionStorage.getItem(PASSWORD_KEY) ?? ''
    config.value = saved
  } catch {
    config.value = null
  }
}

function persist() {
  if (!config.value || config.value.local) return
  const { password, ...durable } = config.value
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(durable)) } catch { /* stockage indisponible : gardé pour la page */ }
  try { sessionStorage.setItem(PASSWORD_KEY, password) } catch { /* idem */ }
}

function open() {
  form.value = { url: '', user: '', password: '', ...config.value }
  verification.value = config.value?.verification ?? null
  entitesTest.value = nombreDEntites()
  dialog.value?.showModal()
  suivreClavier(true)
}

// iOS / iPadOS : le clavier recouvre le bas de l'écran sans réduire la hauteur de la page, seule la zone visible
// (visualViewport) rétrécit. Tant que la fenêtre est ouverte, on la cale dans cette zone quand le clavier est affiché,
// et on garde le champ en cours de saisie visible.
// La fenêtre (centrée dans la page) est décalée par transform pour être centrée dans la zone visible ; la transition
// reprend la durée et une approximation de la courbe du clavier iOS (voir .essayer-dialogue). Safari ne donne pas
// l'animation du clavier : le décalage part dès que la zone visible change.
function ajusterAuClavier() {
  const d = dialog.value
  const vv = window.visualViewport
  if (!d || !vv) return
  const clavier = window.innerHeight - vv.height > 120
  d.classList.toggle('essayer-clavier', clavier)
  // Le transform est posé directement : Chrome ne réévalue pas celui d'une fenêtre modale quand seule une variable
  // CSS change.
  if (!clavier) {
    d.style.transform = 'translateY(0)'
    return
  }
  d.style.setProperty('--essayer-hauteur', `${Math.round(vv.height - 24)}px`)
  const hauteur = d.offsetHeight
  const hautCentre = (window.innerHeight - hauteur) / 2
  const hautVoulu = vv.offsetTop + Math.max(12, (vv.height - hauteur) / 2)
  d.style.transform = `translateY(${Math.round(hautVoulu - hautCentre)}px)`
  const champ = document.activeElement
  if (champ instanceof HTMLElement && d.contains(champ)) requestAnimationFrame(() => champ.scrollIntoView({ block: 'nearest' }))
}

function suivreClavier(actif: boolean) {
  const vv = window.visualViewport
  if (!vv) return
  if (actif) {
    vv.addEventListener('resize', ajusterAuClavier)
    vv.addEventListener('scroll', ajusterAuClavier)
    ajusterAuClavier()
  } else {
    vv.removeEventListener('resize', ajusterAuClavier)
    vv.removeEventListener('scroll', ajusterAuClavier)
    dialog.value?.classList.remove('essayer-clavier')
    if (dialog.value) dialog.value.style.transform = ''
  }
}

const basic = (c: Config) => `Basic ${btoa(unescape(encodeURIComponent(`${c.user}:${c.password}`)))}`

// Le navigateur ne dit pas pourquoi un fetch échoue : on recoupe trois requêtes.
//  1. requête authentifiée (avec pré-vérification CORS) : si elle aboutit, le CORS est bon ;
//  2. sinon, requête simple sans identifiants (pas de pré-vérification) : si elle aboutit, l'API autorise ce site
//     mais rejette la requête authentifiée (GraphV1 répond 500 sans en-têtes CORS pour un utilisateur inconnu) ;
//  3. sinon, requête « no-cors » (réponse opaque) : si elle aboutit, l'API répond mais n'autorise pas ce site.
async function verifier(c: Config): Promise<Verification> {
  const url = `${c.url}/$metadata`
  try {
    const r = await fetch(url, { headers: { Authorization: basic(c) }, cache: 'no-store' })
    if (r.ok) return { etat: 'ok', statut: r.status }
    return { etat: r.status === 401 || r.status === 403 ? 'identifiants' : 'erreur', statut: r.status }
  } catch { /* étape suivante */ }
  try {
    await fetch(url, { cache: 'no-store' })
    return { etat: 'identifiants' }
  } catch { /* étape suivante */ }
  try {
    await fetch(url, { mode: 'no-cors', cache: 'no-store' })
    return { etat: 'cors' }
  } catch {
    return { etat: 'injoignable' }
  }
}

async function save() {
  const value: Config = { url: form.value.url.trim().replace(/\/+$/, ''), user: form.value.user.trim(), password: form.value.password }
  verification.value = null
  verificationEnCours.value = true
  value.verification = await verifier(value)
  verificationEnCours.value = false
  verification.value = value.verification
  config.value = value
  persist()
}

function forget() {
  config.value = null
  verification.value = null
  form.value = { url: '', user: '', password: '' }
  try { localStorage.removeItem(STORAGE_KEY) } catch { /* rien à effacer */ }
  try { sessionStorage.removeItem(PASSWORD_KEY) } catch { /* idem */ }
  dialog.value?.close()
}

// Une saisie modifiée rend la dernière vérification caduque.
watch(form, () => {
  const c = config.value
  if (!c || form.value.url.trim().replace(/\/+$/, '') !== c.url || form.value.user.trim() !== c.user || form.value.password !== c.password)
    verification.value = null
}, { deep: true })

const hote = computed(() => {
  try { return new URL(form.value.url).host } catch { return form.value.url }
})
const origine = typeof location === 'undefined' ? '' : location.origin
const httpDepuisHttps = computed(() => typeof location !== 'undefined' && location.protocol === 'https:' && form.value.url.trim().startsWith('http:'))

const message = computed(() => {
  const v = verification.value
  if (!v) return null
  const copie = 'Les commandes cURL de la documentation sont adaptées à votre environnement : vous pouvez les copier et les exécuter dans votre terminal.'
  const relais = RELAIS ? 'Serveur de développement : « Envoyer » passe par le serveur local, sans CORS.' : undefined
  switch (v.etat) {
    case 'ok':
      return { ton: 'ok', titre: 'Connexion vérifiée', texte: `L’API accepte les appels depuis ce site et ces identifiants. Les boutons « Envoyer » appellent l’API directement.` }
    case 'erreur':
      return { ton: 'ok', titre: 'Appels autorisés', texte: `L’API accepte les appels depuis ce site, mais a répondu ${v.statut} à la requête de test. Les boutons « Envoyer » appellent l’API directement.` }
    case 'identifiants':
      return { ton: 'attention', titre: 'Identifiants refusés', texte: `L’API accepte les appels depuis ce site, mais refuse ces identifiants${v.statut ? ` (${v.statut})` : ''}. Vérifiez l’utilisateur (DOMAINE\\utilisateur) et le mot de passe.` }
    case 'cors':
      return { ton: 'attention', titre: 'Appels depuis ce site non autorisés (CORS)', texte: `${hote.value} n’autorise pas les appels depuis ${origine}. ${copie}`, note: relais }
    default:
      return { ton: 'erreur', titre: 'API injoignable', texte: `Ce navigateur n’a pas pu joindre ${hote.value}${httpDepuisHttps.value ? ' : une page en https ne peut pas appeler une API en http' : ''}. Vérifiez l’URL. ${copie}`, note: relais }
  }
})

// La requête de l'exemple, adressée à l'API configurée.
function target(example: ParsedCurl): ParsedCurl {
  return { ...example, url: config.value!.url + example.url.slice(DOC_BASE_URL.length) }
}

function element<K extends keyof HTMLElementTagNameMap>(tag: K, className: string, text?: string) {
  const node = document.createElement(tag)
  node.className = className
  if (text !== undefined) node.textContent = text
  return node
}

// Couleurs Shiki des blocs JSON de la doc (thèmes solarized-light et dracula-soft, voir config.mts) : la réponse
// a le même rendu que les exemples, dans les deux thèmes.
const COULEURS_JSON = {
  cle: '--shiki-light:#859900;--shiki-dark:#97E1F1',
  chaine: '--shiki-light:#2AA198;--shiki-dark:#E7EE98',
  nombre: '--shiki-light:#D33682;--shiki-dark:#BF9EEE',
  litteral: '--shiki-light:#B58900;--shiki-dark:#BF9EEE',
  deuxPoints: '--shiki-light:#657B83;--shiki-dark:#F286C4',
  ponctuation: '--shiki-light:#657B83;--shiki-dark:#F6F6F4',
}
const JETON_JSON = /("(?:\\.|[^"\\])*")(?=\s*:)|("(?:\\.|[^"\\])*")|(-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?)|\b(true|false|null)\b|(:)|([{}[\],])/g

function ligneJson(ligne: string): HTMLElement {
  const span = element('span', 'line')
  let fin = 0
  for (const m of ligne.matchAll(JETON_JSON)) {
    if (m.index! > fin) span.append(ligne.slice(fin, m.index))
    const style = m[1] ? COULEURS_JSON.cle : m[2] ? COULEURS_JSON.chaine : m[3] ? COULEURS_JSON.nombre
      : m[4] ? COULEURS_JSON.litteral : m[5] ? COULEURS_JSON.deuxPoints : COULEURS_JSON.ponctuation
    const jeton = element('span', '', m[0])
    jeton.setAttribute('style', style)
    span.append(jeton)
    fin = m.index! + m[0].length
  }
  if (fin < ligne.length) span.append(ligne.slice(fin))
  return span
}

// Même balisage qu'un bloc de code VitePress : fond, police, défilement et couleurs du thème.
function blocDeCode(texte: string, langage: string): HTMLElement {
  const bloc = element('div', `language-${langage} vp-adaptive-theme essayer-corps`)
  bloc.append(element('span', 'lang', langage))
  const pre = element('pre', 'shiki shiki-themes solarized-light dracula-soft vp-code')
  const code = element('code', '')
  texte.split('\n').forEach((ligne, i) => {
    if (i) code.append('\n')
    code.append(langage === 'json' ? ligneJson(ligne) : Object.assign(element('span', 'line'), { textContent: ligne }))
  })
  pre.append(code)
  bloc.append(pre)
  return bloc
}

function libelle(methode: string) {
  if (acces.value === 'copie') return 'Copier la commande cURL'
  return methode === 'GET' ? 'Envoyer' : `Envoyer (${methode})`
}

// Presse-papiers, puis l'ancienne méthode si le navigateur refuse (permission, page non sécurisée).
async function ecrirePressePapiers(texte: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(texte)
    return true
  } catch { /* méthode suivante */ }
  const zone = document.createElement('textarea')
  zone.value = texte
  zone.style.cssText = 'position:fixed;top:0;left:0;opacity:0'
  document.body.append(zone)
  zone.select()
  try {
    return document.execCommand('copy')
  } catch {
    return false
  } finally {
    zone.remove()
  }
}

async function copier(example: ParsedCurl, output: HTMLElement) {
  const request = target(example)
  const { user, password } = config.value!
  const copie = await ecrirePressePapiers(toCurl(request, user, password))
  const pre = blocDeCode(toCurl(request, user, '••••••••'), 'bash')
  const note = copie
    ? 'Commande copiée, avec votre mot de passe : collez-la dans un terminal.'
    : 'Ce navigateur n’a pas autorisé la copie : sélectionnez la commande ci-dessous et remplacez •••••••• par votre mot de passe.'
  output.replaceChildren(element('p', 'essayer-note', note), pre)
  output.hidden = false
}

// Confirmation d'une écriture : fenêtre du site plutôt que confirm() (centrée sur ordinateur, tiroir sur iOS).
const confirmation = ref<HTMLDialogElement | null>(null)
const demande = ref<{ methode: string; url: string; hote: string } | null>(null)
let reponseConfirmation: ((ok: boolean) => void) | null = null

function confirmer(methode: string, url: string, hote: string): Promise<boolean> {
  demande.value = { methode, url, hote }
  // returnValue garde la réponse précédente : sans remise à zéro, Échap vaudrait « Envoyer » après une confirmation.
  if (confirmation.value) confirmation.value.returnValue = ''
  confirmation.value?.showModal()
  return new Promise(resolve => (reponseConfirmation = resolve))
}

// Fermée par un bouton, Échap ou un clic sur le fond : seul « Envoyer » confirme.
function confirmationFermee() {
  reponseConfirmation?.(confirmation.value?.returnValue === 'envoyer')
  reponseConfirmation = null
}

// Statut, durée et type de la réponse, puis son corps (JSON indenté et coloré, sinon tel quel).
function afficherReponse(output: HTMLElement, statut: number, texteStatut: string, ok: boolean, duree: number, type: string | null, texte: string) {
  const entete = element('div', 'essayer-entete')
  entete.append(
    element('span', `essayer-badge ${ok ? 'ok' : 'erreur'}`, `${statut} ${texteStatut}`.trim()),
    element('span', 'essayer-duree', `${duree} ms`),
  )
  if (type) entete.append(element('span', 'essayer-type', type))
  output.replaceChildren(entete)
  if (!texte) {
    output.append(element('p', 'essayer-note', 'Réponse vide.'))
  } else {
    let json: string | null = null
    try { json = JSON.stringify(JSON.parse(texte), null, 2) } catch { /* pas du JSON : affiché tel quel */ }
    output.append(json === null ? blocDeCode(texte, 'text') : blocDeCode(json, 'json'))
  }
}

async function envoyerEnTest(example: ParsedCurl, output: HTMLElement) {
  output.replaceChildren(element('p', 'essayer-statut', `Mode test : ${example.method} ${example.url}…`))
  output.hidden = false
  const started = performance.now()
  const r = await executer(example.method, example.url, example.body)
  afficherReponse(output, r.status, r.statusText, r.status < 400, Math.round(performance.now() - started), r.type.split(';')[0] || null, r.corps)}

async function send(example: ParsedCurl, output: HTMLElement) {
  if (acces.value === 'test') return envoyerEnTest(example, output)
  // Mot de passe oublié à la fermeture de l'onglet : on le redemande.
  if (!configured() || (!config.value!.local && !config.value!.password)) return open()
  if (acces.value === 'copie') return copier(example, output)
  const request = target(example)
  const host = new URL(request.url).host
  if (request.method !== 'GET' && !(await confirmer(request.method, request.url, host))) return

  output.replaceChildren(element('p', 'essayer-statut', `Envoi de ${request.method} ${request.url}…`))
  output.hidden = false
  const started = performance.now()
  const viaRelais = acces.value === 'relais'
  try {
    const response = await fetch(viaRelais ? '/__essayer' : request.url, {
      method: request.method,
      headers: {
        ...request.headers,
        Accept: 'application/json',
        ...(config.value!.local ? { 'X-Essayer-Acces-Local': '1' } : { Authorization: basic(config.value!) }),
        ...(viaRelais ? { 'X-Essayer-Cible': request.url } : {}),
      },
      body: request.body,
    })
    const elapsed = Math.round(performance.now() - started)
    const text = await response.text()
    const type = response.headers.get('content-type')?.split(';')[0] ?? null
    afficherReponse(output, response.status, response.statusText, response.ok, elapsed, type, text)
  } catch {
    // La vérification était bonne mais l'appel échoue : réseau coupé, ou CORS refusé pour cette méthode.
    const message = element('p', 'essayer-message',
      `Le navigateur n’a pas pu joindre ${host} : l’API est injoignable ou n’autorise pas cet appel depuis ce site (CORS). `
      + 'Copiez la commande pour l’exécuter dans un terminal.')
    const button = element('button', 'essayer-bouton', 'Copier la commande cURL')
    button.type = 'button'
    button.addEventListener('click', () => copier(example, output))
    output.replaceChildren(message, button)
  }
}

// Paramètres d'un exemple : chaque identifiant de l'URL (segment numérique qui suit une ressource, comme
// /Echeance/1234567 ou /Candidat/1234/Dossiers). L'exemple porte une valeur fictive ; une fois l'API renseignée, la
// valeur s'affiche comme un badge au nom du paramètre et se saisit dans un champ sous l'encart.
interface Parametre { index: number; ressource: string; fictif: string; nom: string; champ?: HTMLInputElement; badge?: HTMLElement }
interface Exemple { example: ParsedCurl; code: HTMLElement; original: string; parametres: Parametre[]; champs: HTMLElement }
const exemples: Exemple[] = []

function segments(url: string) {
  return url.slice(DOC_BASE_URL.length).split('?')[0].split('/')
}

function parametres(example: ParsedCurl): Parametre[] {
  const parts = segments(example.url)
  return parts.flatMap((part, index) => {
    const ressource = parts[index - 1]?.replace(/\(.*$/, '')
    return /^\d+$/.test(part) && ressource ? [{ index, ressource, fictif: part, nom: `identifiant ${ressource}` }] : []
  })
}

// L'exemple avec les valeurs saisies à la place des valeurs fictives.
function renseigne(e: Exemple): ParsedCurl {
  if (!e.parametres.length) return e.example
  const [chemin, requete] = e.example.url.slice(DOC_BASE_URL.length).split(/(?=\?)/)
  const parts = chemin.split('/')
  for (const p of e.parametres) parts[p.index] = encodeURIComponent(p.champ?.value.trim() || p.fictif)
  return { ...e.example, url: DOC_BASE_URL + parts.join('/') + (requete ?? '') }
}

// Valeurs manquantes : le premier champ vide reçoit le focus.
function manquants(e: Exemple) {
  const vides = e.parametres.filter(p => !p.champ?.value.trim())
  for (const p of e.parametres) p.champ?.classList.toggle('vide', vides.includes(p))
  vides[0]?.champ?.focus()
  return vides.length > 0
}

// Badges dans le bloc de code : la valeur fictive de chaque paramètre est remplacée par son nom, ou par la valeur
// saisie. Sans API renseignée, le bloc reprend son contenu d'origine.
function afficher(e: Exemple) {
  e.code.innerHTML = e.original
  const renseigne = actif()
  e.champs.hidden = !renseigne || !e.parametres.length
  if (!renseigne) return
  const walker = document.createTreeWalker(e.code, NodeFilter.SHOW_TEXT)
  const textes: Text[] = []
  while (walker.nextNode()) textes.push(walker.currentNode as Text)
  for (const p of e.parametres) {
    const cible = `${p.ressource}/${p.fictif}`
    const noeud = textes.find(t => t.data.includes(cible))
    if (!noeud) continue
    const debut = noeud.data.indexOf(cible) + p.ressource.length + 1
    const suite = noeud.splitText(debut)
    suite.splitText(p.fictif.length)
    p.badge = element('span', 'essayer-param')
    suite.replaceWith(p.badge)
    textes.push(p.badge.nextSibling as Text)
    majBadge(p)
  }
}

function majBadge(p: Parametre) {
  if (!p.badge) return
  const valeur = p.champ?.value.trim()
  p.badge.textContent = valeur || p.nom
  p.badge.classList.toggle('renseigne', !!valeur)
}

// Ajoute le bouton sous chaque exemple cURL qui vise l'API documentée.
function enhance() {
  for (const block of document.querySelectorAll<HTMLElement>('.vp-doc div[class*="language-bash"]')) {
    const container = block.closest<HTMLElement>('.vp-code-group') ?? block
    if (container.dataset.essayer) continue
    const code = block.querySelector<HTMLElement>('pre code')
    const example = parseCurl(code?.textContent ?? '')
    if (!code || !example || !example.url.startsWith(DOC_BASE_URL)) continue
    container.dataset.essayer = '1'

    const e: Exemple = { example, code, original: code.innerHTML, parametres: parametres(example), champs: element('div', 'essayer-parametres') }
    for (const p of e.parametres) {
      const label = element('label', 'essayer-parametre')
      label.append(element('span', 'essayer-param', p.nom))
      p.champ = element('input', '')
      p.champ.type = 'text'
      p.champ.inputMode = 'numeric'
      p.champ.autocomplete = 'off'
      p.champ.placeholder = p.fictif
      p.champ.addEventListener('input', () => { p.champ!.classList.remove('vide'); majBadge(p) })
      label.append(p.champ)
      e.champs.append(label)
    }

    const bar = element('div', 'essayer-barre')
    const button = element('button', 'essayer-bouton essayer-envoyer', libelle(example.method))
    button.type = 'button'
    button.dataset.methode = example.method
    const output = element('div', 'essayer-resultat')
    output.hidden = true
    button.addEventListener('click', () => {
      if (actif() && manquants(e)) return
      send(renseigne(e), output)
    })
    bar.append(button, element('span', 'essayer-mention', 'Mode test'))
    container.after(e.champs, bar, output)
    exemples.push(e)
    afficher(e)
  }
}

function majBoutons() {
  for (const button of document.querySelectorAll<HTMLButtonElement>('.essayer-envoyer')) button.textContent = libelle(button.dataset.methode ?? 'GET')
}

// Serveur de dev : accès local défini dans .env.local (URL et utilisateur seulement, le mot de passe reste côté
// serveur). Utilisé d'office quand aucun accès n'est enregistré.
const accesLocal = ref<{ url: string; user: string } | null>(null)

async function utiliserAccesLocal() {
  if (!accesLocal.value) return
  const { url, user } = accesLocal.value
  verificationEnCours.value = true
  let v: Verification
  try {
    const r = await fetch('/__essayer', { headers: { 'X-Essayer-Cible': `${url}/$metadata`, 'X-Essayer-Acces-Local': '1' }, cache: 'no-store' })
    v = r.ok ? { etat: 'ok', statut: r.status } : { etat: r.status === 401 || r.status === 403 ? 'identifiants' : 'erreur', statut: r.status }
  } catch {
    v = { etat: 'injoignable' }
  }
  verificationEnCours.value = false
  config.value = { url, user, password: '', verification: v, local: true }
  form.value = { url, user, password: '' }
  verification.value = v
}

onMounted(async () => {
  load()
  try { modeTest.value = localStorage.getItem(MODE_TEST_KEY) === '1' } catch { /* désactivé */ }
  enhance()
  if (RELAIS) {
    accesLocal.value = await fetch('/__essayer/acces-local').then(r => (r.ok ? r.json() : null)).catch(() => null)
    if (accesLocal.value && !configured()) await utiliserAccesLocal()
  }
  // Configuration enregistrée avant la vérification CORS : on la vérifie une fois.
  if (configured() && !config.value!.verification) {
    config.value!.verification = await verifier(config.value!)
    persist()
  }
})
watch(() => route.path, () => {
  exemples.length = 0
  nextTick(enhance)
})
watch(acces, () => {
  // Boutons « Envoyer » aux couleurs du mode test, et mention « Mode test » dessous (voir .essayer-mode-test-actif).
  document.documentElement.classList.toggle('essayer-mode-test-actif', acces.value === 'test')
  majBoutons()
  for (const e of exemples.filter(x => x.code.isConnected)) afficher(e)
})
</script>

<template>
  <button
    type="button"
    class="essayer-nav"
    :aria-label="acces === 'test' ? 'Essayer l’API (mode test)' : configured() ? (acces === 'copie' ? 'Essayer l’API (copie de la commande cURL)' : 'Essayer l’API (configurée)') : 'Essayer l’API'"
    @click="open"
  >
    <span class="essayer-point" :class="{ actif: acces === 'direct' || acces === 'relais', copie: acces === 'copie', test: acces === 'test' }" aria-hidden="true" />
    <span class="essayer-long" aria-hidden="true">Essayer l’API</span>
    <span class="essayer-court" aria-hidden="true">API</span>
  </button>
  <Teleport to="body">
    <dialog ref="dialog" class="essayer-dialogue" @click.self="dialog?.close()" @close="suivreClavier(false)">
      <form method="dialog" @submit.prevent="save">
        <h2>Essayer l’API</h2>
        <div class="essayer-mode-test">
          <div class="essayer-mode-test-tete">
            <label for="essayer-mode-test-interrupteur" class="essayer-mode-test-texte">
              <span class="essayer-mode-test-titre">Mode test</span>
              <span id="essayer-mode-test-description">
                Les requêtes s’exécutent dans ce navigateur, comme l’API publique les traiterait. Les données créées
                restent dans ce navigateur : rien n’est envoyé.
              </span>
            </label>
            <button
              id="essayer-mode-test-interrupteur"
              type="button"
              role="switch"
              class="essayer-interrupteur"
              :aria-checked="modeTest"
              aria-describedby="essayer-mode-test-description"
              @click="modeTest = !modeTest; basculerModeTest()"
            >
              <span class="essayer-interrupteur-curseur" aria-hidden="true" />
            </button>
          </div>
          <span v-if="modeTest" class="essayer-mode-test-donnees">
            {{ entitesTest ? `${entitesTest} entité${entitesTest > 1 ? 's' : ''} enregistrée${entitesTest > 1 ? 's' : ''}.` : 'Aucune donnée enregistrée.' }}
            <button v-if="entitesTest" type="button" class="essayer-bouton secondaire" @click="viderTest">Vider les données</button>
          </span>
        </div>
        <template v-if="!modeTest">
        <div class="essayer-groupe">
          <p>
            Les boutons sous les exemples envoient la requête à votre API, avec ces identifiants, qui ne sont envoyés
            qu’à cette URL. L’URL et l’utilisateur restent dans ce navigateur ; le mot de passe est oublié à la
            fermeture de l’onglet.
          </p>
          <p class="essayer-note">
            Utilisez les accès de <strong>pré-production</strong> : ces identifiants ont des droits étendus, et les
            exemples de création, de modification ou de suppression écrivent réellement dans l’API.
          </p>
        </div>
        <div v-if="accesLocal || verificationEnCours || message" class="essayer-groupe">
        <div v-if="accesLocal" class="essayer-local">
          <span v-if="config?.local">
            Connecté avec l’accès local du serveur de dev : <strong>{{ accesLocal.user }}</strong>. Le mot de passe reste sur
            le serveur (<code>.env.local</code>).
          </span>
          <template v-else>
            <span>Accès local du serveur de dev disponible : <strong>{{ accesLocal.user }}</strong>.</span>
            <button type="button" class="essayer-bouton secondaire" @click="utiliserAccesLocal">Utiliser l’accès local</button>
          </template>
        </div>
        <p v-if="verificationEnCours" class="essayer-verif" role="status">Vérification de l’accès à {{ hote }}…</p>
        <div v-else-if="message" class="essayer-verif" :class="message.ton" role="status">
          <strong>{{ message.titre }}</strong>
          <span>{{ message.texte }}</span>
          <span v-if="message.note" class="essayer-verif-note">{{ message.note }}</span>
        </div>
        </div>
        <div class="essayer-champs">
          <label>
            URL de l’API
            <input v-model="form.url" type="url" required placeholder="https://monclientapi.aimaira.net/GraphV1" autocomplete="off" spellcheck="false">
          </label>
          <label>
            Utilisateur
            <input v-model="form.user" required placeholder="DOMAINE\utilisateur" autocomplete="off" spellcheck="false">
          </label>
          <label>
            Mot de passe
            <input v-model="form.password" type="password" autocomplete="off">
          </label>
          <p v-if="!verificationEnCours && !message" class="essayer-note">
            À l’enregistrement, on vérifie que l’API accepte les appels depuis ce site.
            Les requêtes de création, de modification et de suppression demandent une confirmation.
          </p>
        </div>
        </template>

        <div v-if="modeTest" class="essayer-actions">
          <button type="button" class="essayer-bouton" @click="dialog?.close()">Fermer</button>
        </div>
        <div v-else class="essayer-actions">
          <button type="button" class="essayer-bouton secondaire" @click="forget">Effacer</button>
          <button type="button" class="essayer-bouton secondaire" @click="dialog?.close()">{{ message ? 'Fermer' : 'Annuler' }}</button>
          <button type="submit" class="essayer-bouton" :disabled="verificationEnCours">{{ message ? 'Revérifier' : 'Enregistrer et vérifier' }}</button>
        </div>
      </form>
    </dialog>
    <dialog
      ref="confirmation"
      class="essayer-confirmation"
      aria-labelledby="essayer-confirmation-titre"
      @click.self="confirmation?.close()"
      @close="confirmationFermee"
    >
      <form v-if="demande" method="dialog">
        <div class="essayer-groupe">
          <h2 id="essayer-confirmation-titre">{{ demande.methode === 'DELETE' ? 'Supprimer ces données ?' : 'Modifier ces données ?' }}</h2>
          <p>Cette requête écrit réellement dans l’API de <strong>{{ demande.hote }}</strong> :</p>
          <p class="essayer-confirmation-requete"><code>{{ demande.methode }} {{ demande.url }}</code></p>
        </div>
        <div class="essayer-actions">
          <button type="submit" value="" class="essayer-bouton secondaire">Annuler</button>
          <button type="submit" value="envoyer" class="essayer-bouton" :class="{ danger: demande.methode === 'DELETE' }">
            Envoyer ({{ demande.methode }})
          </button>
        </div>
      </form>
    </dialog>
  </Teleport>
</template>

<style>
.essayer-nav {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-left: 12px;
  padding: 0 12px;
  height: 32px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 16px;
  font-size: 13px;
  font-weight: 500;
  color: var(--vp-c-text-1);
  white-space: nowrap;
}
.essayer-nav:hover { border-color: var(--vp-c-brand-1); }
.essayer-court { display: none; }
@media (max-width: 639px) {
  .essayer-nav { margin-left: 4px; padding: 0 10px; }
  .essayer-long { display: none; }
  .essayer-court { display: inline; }
}
/* Mobile et tablette : le bouton passe après le menu et son bord droit s'aligne sur « Sur cette page » de la barre
   du dessous (20 px du bord ; la barre du haut va jusqu'au bord en mobile, s'arrête à 32 px en tablette). */
@media (max-width: 959px) {
  .essayer-nav { order: 1; }
}
@media (max-width: 767px) {
  /* La barre est pleine sur un téléphone : on prend la place sur le bouton du menu (48 px pour une icône de 16). */
  .VPNavBar .VPNavBarHamburger { width: 28px; }
  .essayer-nav { margin-left: 0; margin-right: 12px; }
}
@media (min-width: 768px) and (max-width: 959px) {
  .essayer-nav { margin-right: -12px; }
}
.essayer-point { width: 8px; height: 8px; border-radius: 50%; background: var(--vp-c-text-3); }
.essayer-point.actif { background: var(--vp-c-green-1, #18794e); }
.essayer-point.copie { background: var(--vp-c-warning-1); }
.essayer-point.test { background: var(--vp-c-indigo-1, var(--vp-c-brand-1)); }

/* Mode test : encart en tête de la fenêtre (intitulé et description à gauche, interrupteur à droite), dans la couleur
   du point de « Essayer l'API » ; la même couleur passe sur les boutons « Envoyer » quand il est actif. */
.essayer-mode-test {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 14px 16px;
  border-radius: 8px;
  background: var(--vp-c-indigo-soft, var(--vp-c-default-soft));
  font-size: 14px;
  line-height: 1.5;
  color: var(--vp-c-text-2);
}
.essayer-mode-test-tete { display: flex; align-items: flex-start; gap: 16px; }
.essayer-dialogue label.essayer-mode-test-texte { flex: 1; gap: 2px; margin: 0; font-weight: 400; cursor: pointer; }
.essayer-mode-test-titre { color: var(--vp-c-text-1); font-weight: 600; }
.essayer-mode-test-donnees { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 12px; }

.essayer-interrupteur {
  flex: none;
  position: relative;
  width: 40px;
  height: 24px;
  margin-top: 1px;
  border-radius: 12px;
  background: var(--vp-c-text-3);
  transition: background-color 150ms ease;
}
.essayer-interrupteur[aria-checked="true"] { background: var(--vp-c-indigo-1, var(--vp-c-brand-1)); }
.essayer-interrupteur:focus-visible { outline: 2px solid var(--vp-c-indigo-1, var(--vp-c-brand-1)); outline-offset: 2px; }
.essayer-interrupteur-curseur {
  position: absolute;
  top: 3px;
  left: 3px;
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background: #fff;
  box-shadow: 0 1px 2px rgba(0, 0, 0, .25);
  transition: transform 150ms ease;
}
.essayer-interrupteur[aria-checked="true"] .essayer-interrupteur-curseur { transform: translateX(16px); }
@media (prefers-reduced-motion: reduce) {
  .essayer-interrupteur, .essayer-interrupteur-curseur { transition: none; }
}

/* Boutons « Envoyer » en mode test, et mention discrète dessous. */
.essayer-mode-test-actif .vp-doc .essayer-envoyer {
  background: var(--vp-c-indigo-soft, var(--vp-c-default-soft));
  color: var(--vp-c-indigo-1, var(--vp-c-text-1));
}
.essayer-mode-test-actif .vp-doc .essayer-envoyer:hover {
  background: color-mix(in srgb, var(--vp-c-indigo-1, var(--vp-c-brand-1)) 22%, transparent);
}
.vp-doc .essayer-mention { display: none; font-size: 12px; line-height: 1; color: var(--vp-c-indigo-1, var(--vp-c-text-2)); }
.essayer-mode-test-actif .vp-doc .essayer-mention { display: block; }

/* Fenêtres sans bordure : la surface surélevée et l'ombre suffisent à les détacher du fond assombri. */
.essayer-dialogue {
  width: min(520px, calc(100vw - 32px));
  padding: 32px;
  border: none;
  border-radius: 16px;
  background: var(--vp-c-bg-elv, var(--vp-c-bg));
  box-shadow: var(--vp-shadow-5, 0 16px 48px rgba(0, 0, 0, .3));
  color: var(--vp-c-text-1);
}
.essayer-dialogue::backdrop { background: rgba(0, 0, 0, .5); }
/* Rien ne déborde en largeur : quand la fenêtre rapetisse (mode test activé), Chrome gardait sinon une barre de
   défilement horizontale fantôme. */
.essayer-dialogue { overflow-x: hidden; }

/* Confirmation d'une écriture : centrée sur ordinateur, tiroir montant du bas sur iOS / iPadOS
   (-webkit-touch-callout n'existe que dans Safari iOS). */
.essayer-confirmation {
  width: min(460px, calc(100vw - 32px));
  padding: 32px;
  border: none;
  border-radius: 16px;
  background: var(--vp-c-bg-elv, var(--vp-c-bg));
  box-shadow: var(--vp-shadow-5, 0 16px 48px rgba(0, 0, 0, .3));
  color: var(--vp-c-text-1);
}
.essayer-confirmation::backdrop { background: rgba(0, 0, 0, .5); }
.essayer-confirmation h2 { font-size: 18px; font-weight: 600; }
.essayer-confirmation p { font-size: 14px; line-height: 1.5; color: var(--vp-c-text-2); }
.essayer-confirmation-requete code {
  display: block;
  padding: 8px 10px;
  border-radius: 6px;
  background: var(--vp-c-default-soft);
  font-size: 13px;
  word-break: break-all;
}
.essayer-bouton.danger { background: var(--vp-c-danger-1); color: #fff; }
.essayer-bouton.danger:hover { background: var(--vp-c-danger-2); }

@supports (-webkit-touch-callout: none) {
  .essayer-confirmation {
    width: 100%;
    max-width: 100%;
    margin: auto 0 0;
    padding: 28px 24px calc(24px + env(safe-area-inset-bottom));
    border-radius: 16px 16px 0 0;
  }
  .essayer-confirmation[open] { animation: essayer-tiroir 250ms cubic-bezier(0.38, 0.7, 0.125, 1); }
  .essayer-confirmation .essayer-actions { flex-direction: column-reverse; }
  .essayer-confirmation .essayer-bouton { width: 100%; min-height: 44px; }
}
@keyframes essayer-tiroir { from { transform: translateY(100%); } }
@media (prefers-reduced-motion: reduce) {
  .essayer-confirmation[open] { animation: none; }
}
.essayer-local {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px 12px;
  padding: 10px 12px;
  border-radius: 8px;
  background: var(--vp-c-default-soft);
  font-size: 14px;
  line-height: 1.5;
  color: var(--vp-c-text-2);
}
/* Clavier affiché (iOS) : la fenêtre est centrée dans la zone visible (transform posé en JS) et défile si elle est plus
   haute. Durée et courbe approchent l'animation du clavier iOS (250 ms, courbe système). */
.essayer-dialogue {
  transition: transform 250ms cubic-bezier(0.38, 0.7, 0.125, 1);
}
.essayer-dialogue.essayer-clavier {
  max-height: var(--essayer-hauteur);
  overflow-y: auto;
}
@media (prefers-reduced-motion: reduce) {
  .essayer-dialogue { transition: none; }
}
.essayer-dialogue h2 { font-size: 20px; font-weight: 600; }
.essayer-dialogue p { font-size: 14px; line-height: 1.5; color: var(--vp-c-text-2); }
.essayer-dialogue label { display: flex; flex-direction: column; gap: 6px; font-size: 14px; font-weight: 500; }
.essayer-dialogue input {
  padding: 8px 10px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 6px;
  background: var(--vp-c-bg-soft);
  font-family: var(--vp-font-family-mono);
  font-size: 13px;
}
.essayer-dialogue input:focus { outline: 2px solid var(--vp-c-brand-1); outline-offset: -1px; }
.essayer-actions { display: flex; justify-content: flex-end; gap: 8px; flex-wrap: wrap; }

/* Espacement : de l'air entre les blocs (24 px), des écarts serrés dans un bloc (texte et sa note, champs d'un
   formulaire). Les marges des éléments sont remises à zéro, seuls les écarts comptent. */
.essayer-dialogue form,
.essayer-confirmation form { display: flex; flex-direction: column; gap: 24px; }
.essayer-dialogue form :is(h2, p, label, .essayer-verif, .essayer-local),
.essayer-confirmation form :is(h2, p) { margin: 0; }
.essayer-groupe { display: flex; flex-direction: column; gap: 8px; }
.essayer-champs { display: flex; flex-direction: column; gap: 14px; }
.essayer-champs > .essayer-note { margin-top: -4px; }
.essayer-actions { margin-top: 4px; }

.essayer-dialogue .essayer-verif {
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 10px 12px;
  border-left: 3px solid var(--vp-c-text-3);
  border-radius: 0 6px 6px 0;
  background: var(--vp-c-bg-soft);
  font-size: 14px;
  line-height: 1.5;
  color: var(--vp-c-text-2);
}
.essayer-verif strong { color: var(--vp-c-text-1); font-weight: 600; }
.essayer-verif .essayer-verif-note { margin-top: 8px; font-size: 13px; }
.essayer-verif.ok { border-color: var(--vp-c-green-1, #18794e); background: var(--vp-c-green-soft, var(--vp-c-bg-soft)); }
.essayer-verif.attention { border-color: var(--vp-c-warning-1); background: var(--vp-c-warning-soft); }
.essayer-verif.erreur { border-color: var(--vp-c-danger-1); background: var(--vp-c-danger-soft); }

.essayer-bouton {
  padding: 6px 14px;
  border-radius: 6px;
  background: var(--vp-c-brand-3);
  /* Le turquoise de la marque est clair dans les deux thèmes : texte foncé pour le contraste (≥ 4,5:1). */
  color: #1b1b1f;
  font-size: 13px;
  font-weight: 600;
}
.essayer-bouton:hover { background: var(--vp-c-brand-2); }
.essayer-bouton:disabled { opacity: .6; cursor: default; }
.essayer-bouton.secondaire { background: var(--vp-c-default-soft); color: var(--vp-c-text-1); font-weight: 500; }

/* Une colonne calée à droite, aussi large que le bouton : la mention « Mode test » se centre dessous. */
.vp-doc .essayer-barre { display: grid; justify-content: end; justify-items: center; gap: 6px; margin: -8px 0 16px; }

/* Paramètres d'un exemple : badge dans la requête (nom du paramètre, ou valeur saisie) et champs sous l'encart. */
.essayer-param {
  display: inline-block;
  padding: 0 6px;
  border-radius: 999px;
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
  font-family: var(--vp-font-family-base);
  font-size: 0.9em;
  font-weight: 600;
  line-height: 1.5;
}
.essayer-param.renseigne { font-family: var(--vp-font-family-mono); }
.vp-doc .essayer-parametres:not([hidden]) { display: flex; flex-wrap: wrap; gap: 8px 16px; margin: -8px 0 16px; }
.vp-doc .essayer-parametres + .essayer-barre { margin-top: 0; }
.essayer-parametre { display: flex; align-items: center; gap: 8px; font-size: 14px; }
.essayer-parametre input {
  width: 12em;
  padding: 4px 8px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 6px;
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1);
  font-family: var(--vp-font-family-mono);
  font-size: 16px; /* 16 px : Safari iOS ne zoome pas au focus */
}
.essayer-parametre input:focus { border-color: var(--vp-c-brand-1); outline: none; }
.essayer-parametre input.vide { border-color: var(--vp-c-danger-1); }
.vp-doc .essayer-resultat { margin: 0 0 16px; }
.vp-doc .essayer-statut { margin: 0; font-family: var(--vp-font-family-mono); font-size: 13px; }
.vp-doc .essayer-entete { display: flex; align-items: center; flex-wrap: wrap; gap: 4px 12px; font-size: 13px; color: var(--vp-c-text-2); }
.vp-doc .essayer-badge {
  padding: 2px 8px;
  border-radius: 4px;
  font-family: var(--vp-font-family-mono);
  font-weight: 600;
}
.vp-doc .essayer-badge.ok { background: var(--vp-c-green-soft, var(--vp-c-default-soft)); color: var(--vp-c-green-1, #18794e); }
.vp-doc .essayer-badge.erreur { background: var(--vp-c-danger-soft); color: var(--vp-c-danger-1); }
.vp-doc .essayer-type { font-family: var(--vp-font-family-mono); }
.vp-doc .essayer-statut.ok { color: var(--vp-c-green-1, #18794e); }
.vp-doc .essayer-statut.erreur { color: var(--vp-c-danger-1); }
.vp-doc .essayer-message { margin: 0; font-size: 14px; line-height: 1.5; color: var(--vp-c-danger-1); }
.vp-doc .essayer-message + .essayer-bouton { margin-top: 8px; }
.vp-doc .essayer-note { margin: 8px 0 0; font-size: 13px; color: var(--vp-c-text-2); }
.vp-doc .essayer-resultat > .essayer-note:first-child { margin-top: 0; }
.vp-doc div.essayer-corps { margin: 8px 0 0; }
.vp-doc div.essayer-corps pre { max-height: 420px; overflow: auto; }
/* La réponse défile verticalement : le libellé du langage se décale pour ne pas passer sous la barre de défilement. */
.vp-doc div.essayer-corps > span.lang { right: 24px; }
</style>
