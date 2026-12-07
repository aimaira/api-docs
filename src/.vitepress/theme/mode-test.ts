// Mode test de « Essayer l'API » : les requêtes ne partent pas, elles sont exécutées dans le navigateur sur des données
// gardées en localStorage. Le comportement suit l'API publique, d'après :
//   - /mode-test/modele.json, généré par scripts/reference.mjs depuis le modèle exporté de l'API publique (opérations, champs,
//     données obligatoires, navigations), l'entité vide que l'API publique renvoie pour un identifiant inconnu
//     (reference/entites-vides.json) et les surcharges vérifiées dans le code (reference/mode-test.json) ;
//   - les règles communes de l'API publique : une écriture refusée répond 200 (Id à -1, sauf surcharge), un PUT remplace
//     l'entité (champ nullable absent ou null conservé, sauf champ effacé par null, non nullable absent remis à sa
//     valeur par défaut), un identifiant inconnu
//     renvoie l'entité vide, une liste qui exige un filtre est vide sans lui, les options OData s'appliquent ensuite.
// Ce que ni le modèle ni les surcharges ne disent n'est pas reproduit : le mode test est une aide, pas l'API.
import { withBase } from 'vitepress'

type Valeur = unknown
type Entite = Record<string, Valeur>
type Champ = [nom: string, type: string, nullable: 0 | 1, lectureSeule: 0 | 1, collection: 0 | 1, effaceParNull: 0 | 1]

interface Ressource {
  type: string
  ops: { liste: 0 | 1; lire: 0 | 1; creer: 0 | 1; modifier: 0 | 1; supprimer: 0 | 1 }
  champs: Champ[]
  navigations: Record<string, { cible: string; collection: 0 | 1; fk: string }>
  obligatoires: string[]
  vide: { entite?: Entite; erreur?: { statut: number; type: string; corps: string } } | null
  liste?: { filtre?: string[]; parametre?: string }
  refus?: { id?: number; statut?: number; message?: string; valeur?: Valeur }
  listeSansFiltre?: { statut: number; message: string }
  code?: { champ: string; format: string }
  serveur?: Record<string, Valeur>
}
interface Modele { baseUrl: string; ressources: Record<string, Ressource> }
interface Stockage { prochainId: number; compteurs: Record<string, number>; donnees: Record<string, Record<string, Entite>> }

export interface ReponseTest { status: number; statusText: string; type: string; corps: string }

const CLE = 'aimaira-api-docs:mode-test'
const JSON_ODATA = 'application/json; odata.metadata=minimal'
const STATUTS: Record<number, string> = { 200: 'OK', 204: 'No Content', 400: 'Bad Request', 404: 'Not Found', 405: 'Method Not Allowed', 500: 'Internal Server Error' }
const PAGE_404 = 'The resource you are looking for has been removed, had its name changed, or is temporarily unavailable.'

let modele: Promise<Modele> | null = null
export function chargerModele(): Promise<Modele> {
  modele ??= fetch(withBase('/mode-test/modele.json')).then(r => r.json())
  return modele
}

export const URL_TEST = 'https://myapi.aimaira.net/GraphV1'

// ---------------------------------------------------------------------------------------------------------------------
// Stockage

function lire(): Stockage {
  try {
    const brut = localStorage.getItem(CLE)
    if (brut) return JSON.parse(brut)
  } catch { /* stockage indisponible ou abîmé : on repart à vide */ }
  return { prochainId: 3000000, compteurs: {}, donnees: {} }
}

function ecrire(s: Stockage) {
  try { localStorage.setItem(CLE, JSON.stringify(s)) } catch { /* plein ou indisponible : les données restent pour la page */ }
}

export function viderDonnees() {
  try { localStorage.removeItem(CLE) } catch { /* rien à vider */ }
}

export function nombreDEntites(): number {
  return Object.values(lire().donnees).reduce((n, t) => n + Object.keys(t).length, 0)
}

// ---------------------------------------------------------------------------------------------------------------------
// Réponses

const reponse = (status: number, corps: string, type = JSON_ODATA): ReponseTest => ({ status, statusText: STATUTS[status] ?? '', type, corps })
const erreurOData = (status: number, message: string) =>
  reponse(status, JSON.stringify({ ErrorCode: 'Exception', Message: message, Target: null, Details: null }), 'text/plain; charset=utf-8')
const nonPermis = (methode: string) =>
  reponse(405, JSON.stringify({ Message: `The requested resource does not support http method '${methode}'.` }), 'application/json; charset=utf-8')
const introuvable = () => reponse(404, PAGE_404, 'text/html')

function contexte(base: string, prefixe: string | null, set: string, suffixe = '') {
  return `${base}/${prefixe ? `${prefixe}/` : ''}$metadata#${set}${suffixe}`
}

// ---------------------------------------------------------------------------------------------------------------------
// Valeurs par défaut

function defautType(type: string, nullable: boolean, collection: boolean): Valeur {
  if (collection) return []
  if (nullable) return null
  switch (type) {
    case 'Int64': case 'Int32': case 'Int16': case 'Byte': case 'Double': case 'Decimal': case 'Single': return 0
    case 'Boolean': return false
    case 'Guid': return '00000000-0000-0000-0000-000000000000'
    default: return null
  }
}

function entiteVide(r: Ressource): Entite {
  if (r.vide?.entite) return structuredClone(r.vide.entite)
  return Object.fromEntries(r.champs.map(([nom, type, nullable, , collection]) => [nom, defautType(type, !!nullable, !!collection)]))
}

// ---------------------------------------------------------------------------------------------------------------------
// $filter : or, and, not, comparaisons (eq ne gt ge lt le), contains / startswith / endswith, parenthèses ;
// littéraux nombre, 'texte', true, false, null, dates ISO ; chemins Champ ou Navigation/Champ.

type Noeud =
  | { t: 'ou' | 'et'; g: Noeud; d: Noeud }
  | { t: 'non'; e: Noeud }
  | { t: 'cmp'; op: string; g: Noeud; d: Noeud }
  | { t: 'fn'; nom: string; args: Noeud[] }
  | { t: 'val'; v: Valeur }
  | { t: 'champ'; chemin: string[] }

function analyserFiltre(texte: string): Noeud {
  const jetons = texte.match(/'(?:[^']|'')*'|\d{4}-\d{2}-\d{2}T[\d:.]+(?:Z|[+-]\d{2}:\d{2})?|-?\d+(?:\.\d+)?|[A-Za-z_][\w/]*|[(),]/g) ?? []
  let i = 0
  const voir = () => jetons[i]
  const prendre = () => jetons[i++]
  const attendre = (j: string) => {
    if (prendre() !== j) throw new Error(`'${j}' attendu à la position ${i} dans '${texte}'.`)
  }
  const OPS = ['eq', 'ne', 'gt', 'ge', 'lt', 'le']
  const FNS = ['contains', 'startswith', 'endswith', 'tolower', 'toupper']

  function ou(): Noeud {
    let g = et()
    while (voir() === 'or') { prendre(); g = { t: 'ou', g, d: et() } }
    return g
  }
  function et(): Noeud {
    let g = non()
    while (voir() === 'and') { prendre(); g = { t: 'et', g, d: non() } }
    return g
  }
  function non(): Noeud {
    if (voir() === 'not') { prendre(); return { t: 'non', e: non() } }
    return comparaison()
  }
  function comparaison(): Noeud {
    const g = terme()
    if (OPS.includes(voir() ?? '')) {
      const op = prendre()!
      if (voir() === undefined) throw new Error(`Expression expected at position ${texte.length} in '${texte}'.`)
      return { t: 'cmp', op, g, d: terme() }
    }
    return g
  }
  function terme(): Noeud {
    const j = prendre()
    if (j === undefined) throw new Error(`Expression expected at position ${texte.length} in '${texte}'.`)
    if (j === '(') { const e = ou(); attendre(')'); return e }
    if (j.startsWith("'")) return { t: 'val', v: j.slice(1, -1).replace(/''/g, "'") }
    if (j === 'true' || j === 'false') return { t: 'val', v: j === 'true' }
    if (j === 'null') return { t: 'val', v: null }
    if (/^\d{4}-\d{2}-\d{2}T/.test(j)) return { t: 'val', v: j }
    if (/^-?\d/.test(j)) return { t: 'val', v: Number(j) }
    if (FNS.includes(j) && voir() === '(') {
      prendre()
      const args = [ou()]
      while (voir() === ',') { prendre(); args.push(ou()) }
      attendre(')')
      return { t: 'fn', nom: j, args }
    }
    return { t: 'champ', chemin: j.split('/') }
  }

  const arbre = ou()
  if (i < jetons.length) throw new Error(`Syntax error at position ${i} in '${texte}'.`)
  return arbre
}

const estDate = (v: Valeur) => typeof v === 'string' && /^\d{4}-\d{2}-\d{2}T/.test(v)
function comparer(a: Valeur, b: Valeur): number {
  if (estDate(a) && estDate(b)) return Date.parse(a as string) - Date.parse(b as string)
  if (typeof a === 'number' && typeof b === 'number') return a - b
  return String(a ?? '').localeCompare(String(b ?? ''))
}

function evaluer(n: Noeud, e: Entite, resoudre: (e: Entite, chemin: string[]) => Valeur): Valeur {
  switch (n.t) {
    case 'ou': return !!evaluer(n.g, e, resoudre) || !!evaluer(n.d, e, resoudre)
    case 'et': return !!evaluer(n.g, e, resoudre) && !!evaluer(n.d, e, resoudre)
    case 'non': return !evaluer(n.e, e, resoudre)
    case 'val': return n.v
    case 'champ': return resoudre(e, n.chemin)
    case 'fn': {
      const [a, b] = n.args.map(x => evaluer(x, e, resoudre))
      if (n.nom === 'tolower') return String(a ?? '').toLowerCase()
      if (n.nom === 'toupper') return String(a ?? '').toUpperCase()
      const sa = String(a ?? ''), sb = String(b ?? '')
      return n.nom === 'contains' ? sa.includes(sb) : n.nom === 'startswith' ? sa.startsWith(sb) : sa.endsWith(sb)
    }
    case 'cmp': {
      const a = evaluer(n.g, e, resoudre), b = evaluer(n.d, e, resoudre)
      if (n.op === 'eq') return a === null || b === null ? a === b : comparer(a, b) === 0
      if (n.op === 'ne') return a === null || b === null ? a !== b : comparer(a, b) !== 0
      if (a === null || b === null) return false
      const c = comparer(a, b)
      return n.op === 'gt' ? c > 0 : n.op === 'ge' ? c >= 0 : n.op === 'lt' ? c < 0 : c <= 0
    }
  }
}

const champsDuFiltre = (n: Noeud): string[] =>
  n.t === 'champ' ? [n.chemin[0]] : n.t === 'val' ? [] : n.t === 'non' ? champsDuFiltre(n.e)
    : n.t === 'fn' ? n.args.flatMap(champsDuFiltre) : [...champsDuFiltre(n.g), ...champsDuFiltre(n.d)]

// ---------------------------------------------------------------------------------------------------------------------
// Exécution

function delai() {
  return new Promise(r => setTimeout(r, 60 + Math.random() * 140))
}

export async function executer(methode: string, url: string, corps?: string): Promise<ReponseTest> {
  const m = await chargerModele()
  await delai()

  const u = new URL(url)
  const base = m.baseUrl.replace(/\/+$/, '')
  const chemin = decodeURIComponent(u.pathname).replace(/^\/+/, '').split('/')
  const racine = new URL(base).pathname.replace(/^\/+/, '').split('/').filter(Boolean)
  const parties = chemin.slice(racine.length).filter(Boolean)
  const prefixe = parties[0] === 'selection' || parties[0] === 'messages' ? parties.shift()! : null
  const [setNom, cleTexte, navNom] = parties
  const cle = prefixe ? `${prefixe}/${setNom}` : setNom
  const r = m.ressources[cle]
  if (!r || parties.length > 3) return introuvable()
  if (cleTexte !== undefined && !/^\d+$/.test(cleTexte)) return introuvable()
  const id = cleTexte !== undefined ? Number(cleTexte) : null

  const s = lire()
  const table = (s.donnees[cle] ??= {})
  const params = u.searchParams
  const champs = new Map(r.champs.map(c => [c[0], c]))

  // Navigation : Champ, ou Navigation/Champ (singleton résolu par sa clé étrangère).
  const resoudre = (e: Entite, ch: string[]): Valeur => {
    if (ch.length === 1) return e[ch[0]]
    const nav = r.navigations[ch[0]]
    if (!nav || nav.collection) return null
    const cible = s.donnees[nav.cible]?.[String(e[nav.fk])]
    return cible ? cible[ch[1]] : null
  }

  const developper = (e: Entite): Entite => {
    const expand = params.get('$expand')
    if (!expand) return e
    const resultat = { ...e }
    for (const nom of expand.split(',').map(x => x.trim()).filter(Boolean)) {
      const nav = r.navigations[nom]
      if (!nav) continue
      const cibles = s.donnees[nav.cible] ?? {}
      const vide = m.ressources[nav.cible] ? entiteVide(m.ressources[nav.cible]) : null
      resultat[nom] = nav.collection
        ? Object.values(cibles).filter(c => c[nav.fk] === e.Id)
        : cibles[String(e[nav.fk])] ?? vide
    }
    return resultat
  }

  const selectionner = (e: Entite): Entite => {
    const select = params.get('$select')
    if (!select) return e
    const garder = new Set(select.split(',').map(x => x.trim()))
    for (const nav of (params.get('$expand') ?? '').split(',')) if (nav) garder.add(nav.trim())
    return Object.fromEntries(Object.entries(e).filter(([k]) => garder.has(k)))
  }

  const ecrireCorps = (): Entite | ReponseTest => {
    try {
      const v = JSON.parse(corps || '{}')
      if (!v || typeof v !== 'object' || Array.isArray(v)) throw new Error()
      return v as Entite
    } catch {
      return erreurOData(400, 'The request body is not valid JSON.')
    }
  }

  // Champs que l'API accepte en écriture : connus, hors Id, hors lecture seule.
  const ecrivables = (corpsJson: Entite) =>
    Object.fromEntries(Object.entries(corpsJson).filter(([k]) => k !== 'Id' && champs.has(k) && !champs.get(k)![3]))

  const refuser = (proposee: Entite): ReponseTest => {
    const f = r.refus ?? {}
    if (f.statut) return erreurOData(f.statut, f.message ?? 'Écriture refusée.')
    if ('valeur' in f) return reponse(200, JSON.stringify({ '@odata.context': `${base}/$metadata#Edm.Boolean`, value: f.valeur }))
    return reponse(200, JSON.stringify({ '@odata.context': contexte(base, prefixe, setNom, '/$entity'), ...proposee, Id: f.id ?? -1 }))
  }

  const manque = (e: Entite) => r.obligatoires.filter(n => {
    const v = e[n]
    return v === undefined || v === null || v === '' || (champs.get(n)?.[1] === 'Int64' && /Id$/.test(n) && v === 0)
  })

  const entiteReponse = (e: Entite) =>
    reponse(200, JSON.stringify({ '@odata.context': contexte(base, prefixe, setNom, '/$entity'), ...selectionner(developper(e)) }))

  // ---- Navigation /Ressource/{id}/Navigation
  if (navNom !== undefined) {
    if (methode !== 'GET') return nonPermis(methode)
    const nav = r.navigations[navNom]
    if (!nav) return introuvable()
    const source = table[String(id)]
    const cibles = s.donnees[nav.cible] ?? {}
    const cibleR = m.ressources[nav.cible]
    if (nav.collection) {
      const liste = source ? Object.values(cibles).filter(c => c[nav.fk] === id) : []
      return reponse(200, JSON.stringify({ '@odata.context': contexte(base, prefixe, nav.cible.replace(/^\w+\//, '')), value: liste }))
    }
    const cible = source ? cibles[String(source[nav.fk])] : undefined
    return reponse(200, JSON.stringify({ '@odata.context': contexte(base, prefixe, nav.cible.replace(/^\w+\//, ''), '/$entity'), ...(cible ?? (cibleR ? entiteVide(cibleR) : {})) }))
  }

  // ---- Collection /Ressource
  if (id === null) {
    if (methode === 'GET') {
      if (!r.ops.liste) return nonPermis(methode)
      let liste = Object.values(table)
      const filtre = params.get('$filter')
      let arbre: Noeud | null = null
      if (filtre) {
        try { arbre = analyserFiltre(filtre) } catch (e) { return erreurOData(400, (e as Error).message) }
      }
      // Liste qui exige un filtre (ou un paramètre) : vide sans lui, ou l'erreur de la ressource.
      const exige = r.liste?.filtre ?? []
      const presents = arbre ? champsDuFiltre(arbre) : []
      const sansFiltre = r.liste?.parametre ? !params.get(r.liste.parametre) : exige.some(c => !presents.includes(c))
      if (r.liste && sansFiltre) {
        if (r.listeSansFiltre) return erreurOData(r.listeSansFiltre.statut, r.listeSansFiltre.message)
        liste = []
      }
      if (r.liste?.parametre && params.get(r.liste.parametre)) {
        const valeur = Number(params.get(r.liste.parametre))
        const champ = `${r.liste.parametre.charAt(0).toUpperCase()}${r.liste.parametre.slice(1)}`
        liste = liste.filter(e => e[champ] === valeur)
      }
      if (arbre) liste = liste.filter(e => !!evaluer(arbre!, e, resoudre))
      const orderby = params.get('$orderby')
      if (orderby) {
        const cles = orderby.split(',').map(x => x.trim().split(/\s+/))
        liste = [...liste].sort((a, b) => {
          for (const [champ, sens] of cles) {
            const c = comparer(resoudre(a, champ.split('/')), resoudre(b, champ.split('/')))
            if (c) return sens === 'desc' ? -c : c
          }
          return 0
        })
      }
      const total = liste.length
      const skip = Number(params.get('$skip') ?? 0), top = params.get('$top')
      liste = liste.slice(skip, top === null ? undefined : skip + Number(top))
      const resultat: Entite = { '@odata.context': contexte(base, prefixe, setNom) }
      if (params.get('$count') === 'true') resultat['@odata.count'] = total
      resultat.value = liste.map(e => selectionner(developper(e)))
      return reponse(200, JSON.stringify(resultat))
    }
    if (methode === 'POST') {
      if (!r.ops.creer) return nonPermis(methode)
      const lu = ecrireCorps()
      if ('status' in lu) return lu as ReponseTest
      const proposee: Entite = { ...entiteVide(r), ...ecrivables(lu) }
      // Numérotation posée par le serveur quand le champ est vide (avant le contrôle des obligatoires).
      if (r.code && !proposee[r.code.champ]) {
        const n = (s.compteurs[cle] = (s.compteurs[cle] ?? 0) + 1)
        proposee[r.code.champ] = r.code.format.replace(/\{(0+)\}/, (_, zeros: string) => String(n).padStart(zeros.length, '0'))
      }
      if (manque(proposee).length) return refuser(proposee)
      const maintenant = new Date()
      for (const [champ, valeur] of Object.entries(r.serveur ?? {})) {
        if (proposee[champ] !== null && proposee[champ] !== undefined && proposee[champ] !== '') continue
        proposee[champ] = valeur === 'maintenant' ? maintenant.toISOString()
          : valeur === 'aujourdhui' ? `${maintenant.toISOString().slice(0, 10)}T00:00:00Z` : valeur
      }
      const nouvelId = s.prochainId++
      const creee = { ...proposee, Id: nouvelId }
      table[String(nouvelId)] = creee
      ecrire(s)
      return entiteReponse(creee)
    }
    return nonPermis(methode)
  }

  // ---- Entité /Ressource/{id}
  const existante = table[String(id)]
  if (methode === 'GET') {
    if (!r.ops.lire) return nonPermis(methode)
    if (existante) return entiteReponse(existante)
    // Identifiant inconnu : ce que l'API publique renvoie réellement (entité vide, ou erreur de la ressource).
    if (r.vide?.erreur) return reponse(r.vide.erreur.statut, r.vide.erreur.corps, r.vide.erreur.type)
    return entiteReponse(entiteVide(r))
  }
  if (methode === 'PUT') {
    if (!r.ops.modifier) return nonPermis(methode)
    const lu = ecrireCorps()
    if ('status' in lu) return lu as ReponseTest
    if (!existante) return refuser({ ...entiteVide(r), ...ecrivables(lu) })
    // L'entité est remplacée : champ nullable absent ou null conservé (IgnoreSourceWhenNull), champ non nullable
    // absent remis à sa valeur par défaut (c'est ce qu'AutoMapper lit dans le modèle reçu). Sur un PUT en Delta<T>,
    // les champs que le mapping lit avec IsPresent sont effacés par une clé envoyée à null (effaceParNull).
    const recu = ecrivables(lu)
    const modifiee: Entite = { ...existante }
    for (const [nom, type, nullable, lectureSeule, collection, effaceParNull] of r.champs) {
      if (nom === 'Id' || lectureSeule) continue
      if (nom in recu && (recu[nom] !== null || effaceParNull)) modifiee[nom] = recu[nom]
      else if (!nullable && !collection && !(nom in recu)) modifiee[nom] = defautType(type, false, false)
    }
    modifiee.Id = id
    table[String(id)] = modifiee
    ecrire(s)
    return entiteReponse(modifiee)
  }
  if (methode === 'DELETE') {
    if (!r.ops.supprimer) return nonPermis(methode)
    delete table[String(id)]
    ecrire(s)
    return reponse(204, '', '')
  }
  return nonPermis(methode)
}
