<script setup lang="ts">
// « Essayer l'API » : l'URL de l'API et les identifiants restent dans ce navigateur (localStorage). À l'enregistrement,
// on vérifie que l'API accepte les appels depuis ce site (CORS) :
//   - si oui, le bouton sous chaque exemple cURL envoie la requête à l'API et affiche la réponse ;
//   - sinon, il copie la commande cURL adaptée (URL et identifiants) à exécuter dans un terminal.
// En dev, le serveur de dev relaie les requêtes (.vitepress/essayer-proxy-plugin.ts) : « Envoyer » marche même sans CORS.
import { computed, nextTick, onMounted, ref, watch } from 'vue'
import { useRoute } from 'vitepress'
import pagesConfig from '../../../reference/pages.json'
import { parseCurl, toCurl, type ParsedCurl } from './curl'

type Etat = 'ok' | 'identifiants' | 'erreur' | 'cors' | 'injoignable'
interface Verification { etat: Etat; statut?: number }
interface Config { url: string; user: string; password: string; verification?: Verification }
type Acces = 'direct' | 'relais' | 'copie'

const STORAGE_KEY = 'aimaira-api-docs:essayer'
const DOC_BASE_URL = pagesConfig.baseUrl.replace(/\/+$/, '')
const RELAIS = import.meta.env.DEV

const route = useRoute()
const dialog = ref<HTMLDialogElement | null>(null)
const config = ref<Config | null>(null)
const form = ref<Config>({ url: '', user: '', password: '' })
const verification = ref<Verification | null>(null)
const verificationEnCours = ref(false)
const configured = () => !!config.value?.url && !!config.value?.user

// Comment le bouton d'un exemple atteint l'API.
const acces = computed<Acces | null>(() => {
  if (!configured()) return null
  const etat = config.value!.verification?.etat
  if (etat && etat !== 'cors' && etat !== 'injoignable') return 'direct'
  return RELAIS ? 'relais' : 'copie'
})

function load() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    config.value = raw ? JSON.parse(raw) : null
  } catch {
    config.value = null
  }
}

function persist() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(config.value)) } catch { /* stockage indisponible : gardé pour la session */ }
}

function open() {
  form.value = { url: '', user: '', password: '', ...config.value }
  verification.value = config.value?.verification ?? null
  dialog.value?.showModal()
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

async function send(example: ParsedCurl, output: HTMLElement) {
  if (!configured()) return open()
  if (acces.value === 'copie') return copier(example, output)
  const request = target(example)
  const host = new URL(request.url).host
  if (request.method !== 'GET' && !confirm(`${request.method} ${request.url}\n\nCette requête modifie les données de ${host}. L’envoyer ?`)) return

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
        Authorization: basic(config.value!),
        ...(viaRelais ? { 'X-Essayer-Cible': request.url } : {}),
      },
      body: request.body,
    })
    const elapsed = Math.round(performance.now() - started)
    const text = await response.text()

    // Statut de la réponse, à part du corps.
    const entete = element('div', 'essayer-entete')
    entete.append(
      element('span', `essayer-badge ${response.ok ? 'ok' : 'erreur'}`, `${response.status} ${response.statusText}`.trim()),
      element('span', 'essayer-duree', `${elapsed} ms`),
    )
    const type = response.headers.get('content-type')?.split(';')[0]
    if (type) entete.append(element('span', 'essayer-type', type))
    output.replaceChildren(entete)

    if (!text) {
      output.append(element('p', 'essayer-note', 'Réponse vide.'))
    } else {
      let json: string | null = null
      try { json = JSON.stringify(JSON.parse(text), null, 2) } catch { /* pas du JSON : affiché tel quel */ }
      output.append(json === null ? blocDeCode(text, 'text') : blocDeCode(json, 'json'))
    }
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

// Ajoute le bouton sous chaque exemple cURL qui vise l'API documentée.
function enhance() {
  for (const block of document.querySelectorAll<HTMLElement>('.vp-doc div[class*="language-bash"]')) {
    const container = block.closest<HTMLElement>('.vp-code-group') ?? block
    if (container.dataset.essayer) continue
    const example = parseCurl(block.querySelector('pre code')?.textContent ?? '')
    if (!example || !example.url.startsWith(DOC_BASE_URL)) continue
    container.dataset.essayer = '1'

    const bar = element('div', 'essayer-barre')
    const button = element('button', 'essayer-bouton essayer-envoyer', libelle(example.method))
    button.type = 'button'
    button.dataset.methode = example.method
    const output = element('div', 'essayer-resultat')
    output.hidden = true
    button.addEventListener('click', () => send(example, output))
    bar.append(button)
    container.after(bar, output)
  }
}

function majBoutons() {
  for (const button of document.querySelectorAll<HTMLButtonElement>('.essayer-envoyer')) button.textContent = libelle(button.dataset.methode ?? 'GET')
}

onMounted(async () => {
  load()
  enhance()
  // Configuration enregistrée avant la vérification CORS : on la vérifie une fois.
  if (configured() && !config.value!.verification) {
    config.value!.verification = await verifier(config.value!)
    persist()
  }
})
watch(() => route.path, () => nextTick(enhance))
watch(acces, majBoutons)
</script>

<template>
  <button
    type="button"
    class="essayer-nav"
    :aria-label="configured() ? (acces === 'copie' ? 'Essayer l’API (copie de la commande cURL)' : 'Essayer l’API (configurée)') : 'Essayer l’API'"
    @click="open"
  >
    <span class="essayer-point" :class="{ actif: acces === 'direct' || acces === 'relais', copie: acces === 'copie' }" aria-hidden="true" />
    <span class="essayer-long" aria-hidden="true">Essayer l’API</span>
    <span class="essayer-court" aria-hidden="true">API</span>
  </button>
  <Teleport to="body">
    <dialog ref="dialog" class="essayer-dialogue" @click.self="dialog?.close()">
      <form method="dialog" @submit.prevent="save">
        <h2>Essayer l’API</h2>
        <p>
          Les boutons sous les exemples envoient la requête à votre API, avec ces identifiants.
          Ils restent dans ce navigateur (stockage local) et ne sont envoyés qu’à cette URL.
        </p>
        <p v-if="verificationEnCours" class="essayer-verif" role="status">Vérification de l’accès à {{ hote }}…</p>
        <div v-else-if="message" class="essayer-verif" :class="message.ton" role="status">
          <strong>{{ message.titre }}</strong>
          <span>{{ message.texte }}</span>
          <span v-if="message.note" class="essayer-verif-note">{{ message.note }}</span>
        </div>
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

        <div class="essayer-actions">
          <button type="button" class="essayer-bouton secondaire" @click="forget">Effacer</button>
          <button type="button" class="essayer-bouton secondaire" @click="dialog?.close()">{{ message ? 'Fermer' : 'Annuler' }}</button>
          <button type="submit" class="essayer-bouton" :disabled="verificationEnCours">{{ message ? 'Revérifier' : 'Enregistrer et vérifier' }}</button>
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

.essayer-dialogue {
  width: min(480px, calc(100vw - 32px));
  padding: 24px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1);
}
.essayer-dialogue::backdrop { background: rgba(0, 0, 0, .5); }
.essayer-dialogue h2 { margin: 0 0 8px; font-size: 20px; font-weight: 600; }
.essayer-dialogue p { margin: 0 0 16px; font-size: 14px; line-height: 1.5; color: var(--vp-c-text-2); }
.essayer-dialogue label { display: flex; flex-direction: column; gap: 4px; margin-bottom: 12px; font-size: 14px; font-weight: 500; }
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

.essayer-dialogue .essayer-verif {
  display: flex;
  flex-direction: column;
  gap: 2px;
  margin: 4px 0 16px;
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

.vp-doc .essayer-barre { display: flex; justify-content: flex-end; margin: -8px 0 16px; }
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
</style>
