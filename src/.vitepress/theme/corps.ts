// Liaison du corps d'une écriture, comme Web API OData la fait pour le paramètre d'une action POST ou PUT de GraphV1
// (ODataMediaTypeFormatter et lecteur JSON d'OData) : un corps qu'il ne sait pas lier donne un paramètre null, sans
// erreur. Les règles viennent du vrai formateur, exécuté sur le modèle Edm de GraphV1 en culture en-US (outil local
// lecteur-odata) :
// - JSON permissif : noms de propriétés sans guillemets ou entre apostrophes, chaînes entre apostrophes ; littéraux
//   true/false/null sensibles à la casse ; rien après la valeur racine ;
// - noms de propriétés insensibles à la casse, inconnus ou en double refusés ;
// - nombres JSON classés Int32 (entier), Decimal (virgule, sans exposant) ou Double (exposant) : Int64 accepte Int32 et
//   Decimal (arrondi au pair), Int32/Byte seulement Int32, Decimal et Double tous ; chaînes acceptées pour Int32, Byte,
//   Double, Boolean, jamais pour Int64 ni Decimal (IEEE754Compatible) ;
// - dates : avec heure, fuseau obligatoire (Z ou ±hh:mm, 14 h au plus) ; date seule, minuit à l'heure du serveur.
import { decalageParis, versParis, type Champ, type Entite, type Navigation, type TypeInfo, type Valeur } from './odata'

export interface ModeleCorps {
  typeDe(cleType: string): TypeInfo | undefined
  // Types (noms courts) assignables à celui-ci : lui-même et ses dérivés.
  assignables(type: string): string[]
  enumDe(nom: string): Record<string, number> | undefined
  complexeDe(nom: string): Champ[] | undefined
}

class Invalide extends Error {}
// Content-Type « IEEE754Compatible=true » : Int64 et Decimal s'écrivent en chaîne, jamais en nombre.
let ieee754 = false
const refuser = (): never => { throw new Invalide() }

// ---------------------------------------------------------------------------------------------------------------------
// Lecteur JSON d'OData

interface Nombre { genre: 'int32' | 'decimal' | 'double'; texte: string }
class Objet { constructor(readonly membres: [string, Json][]) {} }
type Json = null | boolean | string | Nombre | Json[] | Objet

const estNombre = (v: Json): v is Nombre => typeof v === 'object' && v !== null && !Array.isArray(v) && !(v instanceof Objet)
const DECIMAL_MAX = 79228162514264337593543950335n

function lireJson(t: string): Json {
  let i = 0
  const blancs = () => { while (i < t.length && /\s/.test(t[i])) i++ }
  const chaine = (): string => {
    const q = t[i++]
    let r = ''
    for (;;) {
      if (i >= t.length) refuser()
      const c = t[i++]
      if (c === q) return r
      if (c !== '\\') { r += c; continue }
      const e = t[i++]
      const simples: Record<string, string> = { '"': '"', "'": "'", '\\': '\\', '/': '/', b: '\b', f: '\f', n: '\n', r: '\r', t: '\t' }
      if (e in simples) r += simples[e]
      else if (e === 'u' && /^[0-9a-fA-F]{4}$/.test(t.slice(i, i + 4))) { r += String.fromCharCode(parseInt(t.slice(i, i + 4), 16)); i += 4 }
      else refuser()
    }
  }
  const nombre = (): Nombre => {
    let j = i
    while (j < t.length && /[0-9.eE+-]/.test(t[j])) j++
    const texte = t.slice(i, j)
    i = j
    if (/^-?\d+$/.test(texte) && BigInt(texte) >= -2147483648n && BigInt(texte) <= 2147483647n) return { genre: 'int32', texte }
    if (/^-?(\d+\.?\d*|\.\d+)$/.test(texte) && enBigInt(texte.split('.')[0] || '0') <= DECIMAL_MAX && enBigInt(texte.split('.')[0] || '0') >= -DECIMAL_MAX) return { genre: 'decimal', texte }
    if (/^-?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?$/.test(texte) && Number.isFinite(Number(texte))) return { genre: 'double', texte }
    return refuser()
  }
  const valeur = (): Json => {
    blancs()
    const c = t[i]
    if (c === undefined) refuser()
    if (c === '{') {
      i++
      const membres: [string, Json][] = []
      blancs()
      if (t[i] === '}') { i++; return new Objet(membres) }
      for (;;) {
        blancs()
        let nom: string
        if (t[i] === '"' || t[i] === "'") nom = chaine()
        else {
          const j = i
          while (i < t.length && !/[\s:,{}[\]"']/.test(t[i])) i++
          nom = t.slice(j, i)
          if (!nom) refuser()
        }
        blancs()
        if (t[i++] !== ':') refuser()
        membres.push([nom, valeur()])
        blancs()
        const s = t[i++]
        if (s === '}') return new Objet(membres)
        if (s !== ',') refuser()
      }
    }
    if (c === '[') {
      i++
      const elements: Json[] = []
      blancs()
      if (t[i] === ']') { i++; return elements }
      for (;;) {
        elements.push(valeur())
        blancs()
        const s = t[i++]
        if (s === ']') return elements
        if (s !== ',') refuser()
      }
    }
    if (c === '"' || c === "'") return chaine()
    if (c === '-' || c === '.' || (c >= '0' && c <= '9')) return nombre()
    const j = i
    while (i < t.length && /[A-Za-z0-9_]/.test(t[i])) i++
    const mot = t.slice(j, i)
    if (mot === 'null') return null
    if (mot === 'true') return true
    if (mot === 'false') return false
    return refuser()
  }
  const racine = valeur()
  blancs()
  if (i < t.length) refuser()
  return racine
}

const enBigInt = (texte: string) => BigInt(texte === '-' || texte === '' ? '0' : texte)

// ---------------------------------------------------------------------------------------------------------------------
// Conversions vers les types Edm

const INT_BORNES: Record<string, [bigint, bigint]> = {
  Int32: [-2147483648n, 2147483647n], Int16: [-32768n, 32767n], Byte: [0n, 255n], SByte: [-128n, 127n],
}

// Decimal vers Int64 : Convert.ToInt64 arrondit au pair (2,5 -> 2 ; 5,5 -> 6 ; -0,5 -> 0).
function versInt64(texte: string): number {
  const negatif = texte.startsWith('-')
  const [entier, fraction = ''] = texte.replace(/^-/, '').split('.')
  let n = enBigInt(entier || '0')
  const f = fraction.replace(/0+$/, '')
  if (f) {
    const moitie = f === '5'
    const auDela = f.length > 0 && (f[0] > '5' || (f[0] === '5' && f.length > 1))
    if (auDela || (moitie && n % 2n === 1n)) n += 1n
  }
  if (negatif) n = -n
  if (n < -9223372036854775808n || n > 9223372036854775807n) refuser()
  return Number(n)
}

const RE_DOUBLE = /^[+-]?(\d[\d,]*\.?\d*|\.\d+)([eE][+-]?\d+)?$/

function versDouble(v: Json): number {
  if (estNombre(v)) return Number(v.texte)
  if (typeof v !== 'string') return refuser()
  const speciaux: Record<string, number> = { INF: Infinity, '-INF': -Infinity, Infinity, '-Infinity': -Infinity, NaN }
  if (v in speciaux) return speciaux[v]
  const s = v.trim()
  if (!RE_DOUBLE.test(s)) refuser()
  const n = Number(s.replace(/,/g, ''))
  return Number.isFinite(n) ? n : refuser()
}

// Decimal : tout nombre JSON dans la plage de System.Decimal ; en IEEE754Compatible, une chaîne au format
// NumberStyles.Number (séparateur de milliers, signe devant ou derrière).
function versDecimal(v: Json): number {
  if (ieee754) {
    const s = typeof v === 'string' ? v.trim() : refuser()
    const m = /^([+-]?)(\d[\d,]*\.?\d*|\.\d+)([+-]?)$/.exec(s)
    if (!m || (m[1] && m[3])) refuser()
    const n = Number(m![2].replace(/,/g, ''))
    return (m![1] || m![3]) === '-' ? -n : n
  }
  if (!estNombre(v)) return refuser()
  const n = Number(v.texte)
  return v.genre !== 'double' || Math.abs(n) < 2 ** 96 ? n : refuser()
}

// Guid.Parse : formats D, N, B {…} et P (…), espaces autour tolérés.
function versGuid(v: Json): string {
  if (typeof v !== 'string') return refuser()
  const s = v.trim()
  const hex = '[0-9a-fA-F]'
  const d = `${hex}{8}-${hex}{4}-${hex}{4}-${hex}{4}-${hex}{12}`
  const m = new RegExp(`^(?:(${d})|\\{(${d})\\}|\\((${d})\\)|(${hex}{32}))$`).exec(s)
  if (!m) return refuser()
  const brut = (m[1] ?? m[2] ?? m[3] ?? m[4]).replace(/-/g, '').toLowerCase()
  return `${brut.slice(0, 8)}-${brut.slice(8, 12)}-${brut.slice(12, 16)}-${brut.slice(16, 20)}-${brut.slice(20)}`
}

// Décalage de Paris (« +01:00 ») le jour donné, à midi UTC : minuit local tombe toujours du même côté du changement d'heure.
function fuseauDuJour(annee: number, mois: number, jour: number): string {
  const midi = new Date(0)
  midi.setUTCFullYear(annee, mois - 1, jour)
  midi.setUTCHours(12, 0, 0, 0)
  return `+0${decalageParis(midi.getTime()) / 60}:00`
}

const RE_DATE = /^(\d{4})-(\d{2})-(\d{2})(?:T(\d{2}):(\d{2})(?::(\d{2})(?:\.(\d+))?)?)?(Z|[+-]\d{2}:\d{2})?$/
const INSTANT_MIN = -62135596800000 // 0001-01-01T00:00:00Z
const INSTANT_MAX = 253402300800000 // 10000-01-01T00:00:00Z (exclu)

// Date lue en DateTimeOffset puis rangée par GraphV1 dans un DateTime à l'heure du serveur (Paris) : renvoyée telle que
// GraphV1 la relira.
function versDate(v: Json): string {
  if (typeof v !== 'string') return refuser()
  const m = RE_DATE.exec(v.replace(/^\s+/, ''))
  if (!m) return refuser()
  const [, a, mo, j, h, mi, s, f, fuseau] = m
  const annee = +a, mois = +mo, jour = +j
  const jours = new Date(Date.UTC(2000, mois, 0)).getUTCDate()
  if (annee < 1 || mois < 1 || mois > 12 || jour < 1 || jour > (mois === 2 ? (annee % 4 === 0 && (annee % 100 !== 0 || annee % 400 === 0) ? 29 : 28) : jours)) refuser()
  if (h !== undefined && (+h > 23 || +mi > 59 || (s !== undefined && +s > 59))) refuser()
  if (h !== undefined && fuseau === undefined) refuser()
  const date = `${a}-${mo}-${j}`
  if (fuseau === undefined) return `${date}T00:00:00${fuseauDuJour(annee, mois, jour)}`
  const minutes = fuseau === 'Z' ? 0 : (fuseau[0] === '-' ? -1 : 1) * (+fuseau.slice(1, 3) * 60 + +fuseau.slice(4, 6))
  if (Math.abs(minutes) > 14 * 60) refuser()
  const d = new Date(0)
  d.setUTCFullYear(annee, mois - 1, jour)
  d.setUTCHours(+(h ?? 0), +(mi ?? 0), +(s ?? 0), Math.floor(+`0.${f ?? '0'}` * 1000))
  const instant = d.getTime() - minutes * 60000
  if (instant < INSTANT_MIN || instant >= INSTANT_MAX) refuser()
  return versParis(instant)
}

// Edm.Duration : jours, heures, minutes, secondes (ni années ni mois), réécrite comme XmlConvert l'écrit (PT8H, P1DT1H).
function versDuree(v: Json): string {
  if (typeof v !== 'string') return refuser()
  const m = /^(-)?P(?:(\d+)D)?(?:T(?:(\d+)H)?(?:(\d+)M)?(?:(\d+(?:\.\d+)?)S)?)?$/.exec(v)
  if (!m || (m[2] ?? m[3] ?? m[4] ?? m[5]) === undefined || (v.includes('T') && (m[3] ?? m[4] ?? m[5]) === undefined)) return refuser()
  const total = (+(m[2] ?? 0) * 86400 + +(m[3] ?? 0) * 3600 + +(m[4] ?? 0) * 60) * 1e7 + Math.round(+(m[5] ?? 0) * 1e7)
  if (total === 0) return 'PT0S'
  const jours = Math.floor(total / 864e9), reste = total % 864e9
  const heures = Math.floor(reste / 36e9), minutes = Math.floor((reste % 36e9) / 6e8), ticks = reste % 6e8
  const secondes = ticks ? `${Math.floor(ticks / 1e7)}${ticks % 1e7 ? `.${String(ticks % 1e7).padStart(7, '0').replace(/0+$/, '')}` : ''}S` : ''
  const temps = `${heures ? `${heures}H` : ''}${minutes ? `${minutes}M` : ''}${secondes}`
  return `${m[1] ?? ''}P${jours ? `${jours}D` : ''}${temps ? `T${temps}` : ''}`
}

function versBinaire(v: Json): string {
  if (typeof v !== 'string') return refuser()
  const s = v.replace(/\s/g, '')
  return /^([A-Za-z0-9+/]{4})*([A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/.test(s) ? s : refuser()
}

// Enum.Parse, sensible à la casse : nom de membre, liste « A,B » (valeurs combinées) ou nombre entier en chaîne.
function versEnum(v: Json, membres: Record<string, number>): string {
  if (typeof v !== 'string') return refuser()
  const s = v.trim()
  let valeur: number
  if (/^[+-]?\d/.test(s)) {
    if (!/^[+-]?\d+$/.test(s) || BigInt(s) < -2147483648n || BigInt(s) > 2147483647n) refuser()
    valeur = Number(s)
  } else {
    if (!s) refuser()
    valeur = 0
    for (const partie of s.split(',').map(x => x.trim())) {
      if (!(partie in membres)) refuser()
      valeur |= membres[partie]
    }
  }
  return Object.entries(membres).find(([, n]) => n === valeur)?.[0] ?? String(valeur)
}

function versPrimitif(v: Json, type: string, m: ModeleCorps): Valeur {
  switch (type) {
    case 'String': return typeof v === 'string' ? v : refuser()
    case 'Boolean':
      if (typeof v === 'boolean') return v
      if (typeof v === 'string' && ['true', 'false'].includes(v.trim().toLowerCase())) return v.trim().toLowerCase() === 'true'
      return refuser()
    case 'Int64':
      if (ieee754) return typeof v === 'string' && /^[+-]?\d+$/.test(v.trim()) ? versInt64(v.trim().replace(/^\+/, '')) : refuser()
      return estNombre(v) && v.genre !== 'double' ? versInt64(v.texte) : refuser()
    case 'Int32': case 'Int16': case 'Byte': case 'SByte': {
      const [min, max] = INT_BORNES[type]
      const texte = estNombre(v) && v.genre === 'int32' ? v.texte : typeof v === 'string' && /^[+-]?\d+$/.test(v.trim()) ? v.trim() : refuser()
      const n = BigInt(texte)
      return n >= min && n <= max ? Number(n) : refuser()
    }
    case 'Decimal': return versDecimal(v)
    case 'Double': case 'Single': return versDouble(v)
    case 'Guid': return versGuid(v)
    case 'DateTimeOffset': return versDate(v)
    case 'Duration': return versDuree(v)
    case 'Binary': return versBinaire(v)
  }
  const membres = m.enumDe(type)
  if (membres) return versEnum(v, membres)
  const complexe = m.complexeDe(type)
  if (complexe) return v instanceof Objet ? structure(v, complexe, {}, type, m) : refuser()
  return refuser()
}

function versChamp(v: Json, [, type, nullable, , collection]: Champ, m: ModeleCorps): Valeur {
  if (collection) {
    if (!Array.isArray(v)) return refuser()
    // Éléments nullables pour les types référence seulement (List<string>), jamais pour List<long>.
    return v.map(x => x === null ? (type === 'String' || type === 'Binary' ? null : refuser()) : versPrimitif(x, type, m))
  }
  if (v === null) return nullable ? null : refuser()
  return versPrimitif(v, type, m)
}

// ---------------------------------------------------------------------------------------------------------------------
// Ressources et types complexes

const ANNOTATIONS_REFUSEES = ['odata.count', 'odata.nextLink', 'odata.deltaLink']

function structure(o: Objet, champs: Champ[], navigations: Record<string, Navigation>, typeNom: string, m: ModeleCorps, assignables?: string[]): Entite {
  const parNom = new Map<string, string>()
  for (const [nom] of champs) parNom.set(nom.toLowerCase(), nom)
  for (const nom of Object.keys(navigations)) parNom.set(nom.toLowerCase(), nom)
  const champ = new Map(champs.map(c => [c[0], c]))
  const r: Entite = {}
  const vus = new Set<string>()
  const lies = new Set<string>()
  let typeAnnote = false
  for (const [nom, v] of o.membres) {
    if (nom.startsWith('@')) {
      const a = nom.slice(1)
      if (ANNOTATIONS_REFUSEES.includes(a)) refuser()
      if (a === 'odata.type') {
        if (typeAnnote || typeof v !== 'string' || !assignables) refuser()
        typeAnnote = true
        const t = (v as string).replace(/^#/, '')
        if (!t.startsWith('GraphV1.') || !assignables!.includes(t.slice(8))) refuser()
      } else if (a === 'odata.context' && typeof v !== 'string') refuser()
      continue
    }
    const arobase = nom.indexOf('@')
    if (arobase > 0) {
      const propre = parNom.get(nom.slice(0, arobase).toLowerCase()) ?? refuser()
      const a = nom.slice(arobase + 1)
      if (a === 'odata.bind') {
        const nav = navigations[propre] ?? refuser()
        if (nav.collection ? !(Array.isArray(v) && v.every(x => typeof x === 'string')) : typeof v !== 'string') refuser()
        lies.add(propre)
      } else if (a === 'odata.type') {
        const c = champ.get(propre)
        if (typeof v !== 'string' || !c || ![c[1], `Edm.${c[1]}`].includes((v as string).replace(/^#/, ''))) refuser()
      }
      continue
    }
    const propre = parNom.get(nom.toLowerCase()) ?? refuser()
    if (vus.has(propre)) refuser()
    vus.add(propre)
    const c = champ.get(propre)
    if (c) { r[propre] = versChamp(v, c, m); continue }
    const nav = navigations[propre]
    if (nav.collection) {
      if (!Array.isArray(v)) refuser()
      r[propre] = (v as Json[]).map(x => x instanceof Objet ? ressource(x, nav.type, m) : refuser())
    } else {
      r[propre] = v === null ? null : v instanceof Objet ? ressource(v, nav.type, m) : refuser()
    }
  }
  for (const nav of lies) if (vus.has(nav) && !navigations[nav].collection) refuser()
  return r
}

function ressource(o: Objet, cleType: string, m: ModeleCorps): Entite {
  const info = m.typeDe(cleType) ?? refuser()
  return structure(o, info.champs, info.navigations, info.type, m, m.assignables(info.type))
}

// Corps lié à la ressource, ou null quand Web API OData passerait un paramètre null à l'action.
export function lierCorps(texte: string, cleType: string, m: ModeleCorps, ieee754Compatible = false): Entite | null {
  ieee754 = ieee754Compatible
  try {
    const json = lireJson(texte)
    return json instanceof Objet ? ressource(json, cleType, m) : null
  } catch (e) {
    if (e instanceof Invalide) return null
    throw e
  }
}
