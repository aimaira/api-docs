// Moteur de requêtes OData du mode test : reproduit ce que GraphV1 (Microsoft.AspNet.OData 7, requêtes appliquées en
// mémoire sur les listes chargées par le contrôleur) fait de $filter, $orderby, $select, $expand, $apply, $top, $skip
// et $count. Les messages d'erreur sont ceux d'OData, relevés sur l'API ; la position citée suit les règles de son
// analyseur (début du jeton attendu, fin du jeton en trop).

export type Valeur = unknown
export type Entite = Record<string, Valeur>
export type Champ = [
  nom: string, type: string, nullable: 0 | 1, lectureSeule: 0 | 1, collection: 0 | 1, effaceParNull: 0 | 1,
  effaceSiAbsent: 0 | 1, ignoreEnEcriture: 0 | 1, coupe: 0 | 1,
]
export interface Navigation { type: string; collection: 0 | 1; cible: string | null; fk: string | null; auto?: 0 | 1; contenue?: 0 | 1; lie?: string | null }
export interface TypeInfo { type: string; herites?: Record<string, string[]>; champs: Champ[]; navigations: Record<string, Navigation> }

// Accès au modèle et aux données de l'émulateur.
export interface Contexte {
  typeDe(cleType: string): TypeInfo | undefined
  naviguer(e: Entite, nav: Navigation, nom?: string): Entite | Entite[] | null
}

// Erreur d'OData. `classe` : type .NET qui la lève, cité par le filtre d'exception de GraphV1 quand l'action lit
// elle-même l'option (TypeName de l'InnerError).
export class ErreurOData extends Error {
  // `interne` : exception d'origine, qu'OData joint à l'erreur (internalexception de l'innererror) ; `lanceur` : classe
  // qui lève alors l'erreur, citée par le filtre d'exception avec le message de l'exception d'origine.
  constructor(message: string, readonly classe: string, readonly interne?: { message: string; type: string; lanceur: string }) { super(message) }
}

const NS = 'GraphV1'
const C = {
  lexer: 'Microsoft.OData.UriParser.ExpressionLexer',
  parser: 'Microsoft.OData.UriParser.UriQueryExpressionParser',
  fonctionParser: 'Microsoft.OData.UriParser.FunctionCallParser',
  chemin: 'Microsoft.OData.UriParser.EndPathBinder',
  fonction: 'Microsoft.OData.UriParser.FunctionCallBinder',
  binaire: 'Microsoft.OData.UriParser.BinaryOperatorBinder',
  unaire: 'Microsoft.OData.UriParser.UnaryOperatorBinder',
  filtre: 'Microsoft.OData.UriParser.FilterBinder',
  select: 'Microsoft.OData.UriParser.SelectPathSegmentTokenBinder',
  expand: 'Microsoft.OData.UriParser.SelectExpandBinder',
  options: 'Microsoft.OData.UriParser.ODataQueryOptionParser',
  litteral: 'Microsoft.OData.UriParser.UriPrimitiveTypeParser',
  tri: 'Microsoft.OData.UriParser.OrderByBinder',
  noeudTri: 'Microsoft.AspNet.OData.Query.OrderByNode',
}

// ---------------------------------------------------------------------------------------------------------------------
// Dates : GraphV1 stocke des DateTime et les renvoie à l'heure de Paris (décalage +01:00 ou +02:00).

// Le fuseau « Romance Standard Time » de Windows n'a qu'une règle, appliquée à toutes les années (pas l'historique
// français que suit Intl) : heure d'été du dernier dimanche de mars au dernier dimanche d'octobre, à 01:00 UTC.
function dernierDimanche(annee: number, mois: number): number {
  const d = new Date(0)
  d.setUTCFullYear(annee, mois + 1, 0)
  d.setUTCHours(1, 0, 0, 0)
  d.setUTCDate(d.getUTCDate() - d.getUTCDay())
  return d.getTime()
}

// Décalage de Paris, en minutes, à l'instant UTC donné.
export function decalageParis(instant: number): number {
  const annee = new Date(instant).getUTCFullYear()
  return instant >= dernierDimanche(annee, 2) && instant < dernierDimanche(annee, 9) ? 120 : 60
}

const LOCAL_MAX = 253402300800000 // 10000-01-01T00:00:00 : ToLocalTime borne à DateTime.MaxValue
const deuxChiffres = (n: number) => String(n).padStart(2, '0')

export function versParis(instant: number): string {
  const decalage = decalageParis(instant)
  const fuseau = `+${deuxChiffres(decalage / 60)}:00`
  const local = instant + decalage * 60000
  if (local >= LOCAL_MAX) return `9999-12-31T23:59:59.9999999${fuseau}`
  const d = new Date(local)
  const ms = d.getUTCMilliseconds()
  const fraction = ms ? `.${String(ms).padStart(3, '0').replace(/0+$/, '')}` : ''
  const jour = `${String(d.getUTCFullYear()).padStart(4, '0')}-${deuxChiffres(d.getUTCMonth() + 1)}-${deuxChiffres(d.getUTCDate())}`
  return `${jour}T${deuxChiffres(d.getUTCHours())}:${deuxChiffres(d.getUTCMinutes())}:${deuxChiffres(d.getUTCSeconds())}${fraction}${fuseau}`
}

// Minuit à Paris, le jour donné (AAAA-MM-JJ).
export function minuitParis(jour: string): string {
  return `${jour}T00:00:00${versParis(Date.parse(`${jour}T12:00:00Z`)).slice(19)}`
}

// Minuit à Paris, le jour courant.
export function aujourdhuiParis(): string {
  return minuitParis(versParis(Date.now()).slice(0, 10))
}

// ---------------------------------------------------------------------------------------------------------------------
// Analyseur lexical

type Genre = 'id' | 'chaine' | 'nombre' | 'date' | 'guid' | 'duree' | '(' | ')' | ',' | '/' | ':' | '-' | '*' | 'fin'
interface Jeton { g: Genre; v: string; pos: number; fin: number }

const RE_GUID = /^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}/
const RE_DATE = /^\d{4}-\d{2}-\d{2}(?:T[\d:.]+(?:Z|[+-]\d{2}:\d{2})?)?/
const RE_NOMBRE = /^\d+(?:\.\d+)?(?:[eE][+-]?\d+)?[LlMmDdFf]?/

class Lexer {
  i = 0
  jeton!: Jeton
  constructor(readonly texte: string) { this.suivant() }

  suivant(): Jeton {
    const t = this.texte
    while (this.i < t.length && /\s/.test(t[this.i])) this.i++
    const pos = this.i
    const fini = (g: Genre, v: string) => (this.jeton = { g, v, pos, fin: this.i })
    if (pos >= t.length) return fini('fin', '')
    const reste = t.slice(pos)
    const c = t[pos]
    if (c === "'") {
      let j = pos + 1
      for (;;) {
        if (j >= t.length) throw new ErreurOData(`There is an unterminated string literal at position ${t.length} in '${t}'.`, C.lexer)
        if (t[j] === "'") { if (t[j + 1] === "'") { j += 2; continue } break }
        j++
      }
      this.i = j + 1
      return fini('chaine', t.slice(pos + 1, j).replace(/''/g, "'"))
    }
    if ('(),/:*'.includes(c)) { this.i++; return fini(c as Genre, c) }
    const guid = RE_GUID.exec(reste)
    if (guid) { this.i += guid[0].length; return fini('guid', guid[0]) }
    const date = RE_DATE.exec(reste)
    if (date) { this.i += date[0].length; return fini('date', date[0]) }
    if (c === '-' && /\d/.test(t[pos + 1] ?? '')) {
      const n = RE_NOMBRE.exec(reste.slice(1))!
      this.i += 1 + n[0].length
      return fini('nombre', `-${n[0]}`)
    }
    if (c === '-') { this.i++; return fini('-', '-') }
    const n = RE_NOMBRE.exec(reste)
    if (n) { this.i += n[0].length; return fini('nombre', n[0]) }
    const id = /^[$A-Za-z_][\w.]*/.exec(reste)
    if (id) {
      this.i += id[0].length
      if (id[0].toLowerCase() === 'duration' && t[this.i] === "'") {
        const fin = t.indexOf("'", this.i + 1)
        if (fin < 0) throw new ErreurOData(`There is an unterminated string literal at position ${t.length} in '${t}'.`, C.lexer)
        this.i = fin + 1
        return fini('duree', t.slice(pos + id[0].length + 1, fin))
      }
      return fini('id', id[0])
    }
    throw new ErreurOData(`Syntax error: character '${c}' is not valid at position ${pos} in '${t}'.`, C.lexer)
  }

  mot(): string | null { return this.jeton.g === 'id' ? this.jeton.v.toLowerCase() : null }
}

// ---------------------------------------------------------------------------------------------------------------------
// Types

type Type = string // 'Edm.String'…, 'null', 'entite:<cleType>', 'coll:<type>'
const ENTIERS = ['Edm.Byte', 'Edm.SByte', 'Edm.Int16', 'Edm.Int32', 'Edm.Int64']
const NUMERIQUES = [...ENTIERS, 'Edm.Single', 'Edm.Double', 'Edm.Decimal']
const estNum = (t: Type) => NUMERIQUES.includes(t)
const estEntier = (t: Type) => ENTIERS.includes(t)
const estColl = (t: Type) => t.startsWith('coll:')
const estEntite = (t: Type) => t.startsWith('entite:')
const edm = (type: string) => (type.includes('.') ? type : `Edm.${type}`)

function nomType(t: Type, ctx: Contexte): string {
  if (estEntite(t)) return `${NS}.${ctx.typeDe(t.slice(7))?.type ?? t.slice(7).replace(/^\w+\//, '')}`
  if (estColl(t)) return `Collection(${nomType(t.slice(5), ctx)})`
  return t
}

// Promotion numérique d'OData : le plus large des deux.
function largeur(a: Type, b: Type): Type {
  const ordre = ['Edm.Byte', 'Edm.SByte', 'Edm.Int16', 'Edm.Int32', 'Edm.Int64', 'Edm.Decimal', 'Edm.Single', 'Edm.Double']
  if (a === 'null') return b
  if (b === 'null') return a
  return ordre.indexOf(a) >= ordre.indexOf(b) ? a : b
}

function comparables(a: Type, b: Type): boolean {
  if (a === 'null' || b === 'null') return true
  if (estNum(a) && estNum(b)) return true
  if (a === b) return true
  const dates = ['Edm.DateTimeOffset', 'Edm.Date']
  if (dates.includes(a) && dates.includes(b)) return true
  // Énumération comparée à son nom en chaîne.
  const enumeration = (x: Type) => x.startsWith(`${NS}.`)
  return (enumeration(a) && b === 'Edm.String') || (enumeration(b) && a === 'Edm.String')
}

// ---------------------------------------------------------------------------------------------------------------------
// Arbre lié : chaque nœud porte son type et sa fonction d'évaluation.

interface Portee { e: Entite; vars: Record<string, Valeur> }
// op, g et d : nœud binaire (BinaryOperatorNode) ; dans : éléments d'un in ; fn et args : appel de fonction. Les assistants
// de GraphV1 parcourent cette structure pour trouver les valeurs qui présélectionnent les lignes.
interface Noeud {
  t: Type; ev(p: Portee): Valeur; chemin?: string[]; constante?: boolean; valeur?: Valeur
  op?: string; g?: Noeud; d?: Noeud; dans?: Noeud[]; fn?: string; args?: Noeud[]
}

const collateur = new Intl.Collator('fr-FR', { sensitivity: 'variant' })

function versInstant(v: Valeur): number {
  if (typeof v !== 'string') return NaN
  return /^\d{4}-\d{2}-\d{2}$/.test(v) ? Date.parse(`${v}T00:00:00Z`) : Date.parse(v)
}

// Comparaison d'OData en mémoire : chaînes selon la culture (String.Compare), dates par instant, booléens false < true.
export function comparer(a: Valeur, b: Valeur): number {
  if (a === null || a === undefined) return b === null || b === undefined ? 0 : -1
  if (b === null || b === undefined) return 1
  if (typeof a === 'number' && typeof b === 'number') return a - b
  if (typeof a === 'boolean' && typeof b === 'boolean') return Number(a) - Number(b)
  if (typeof a === 'string' && typeof b === 'string') {
    const da = versInstant(a), db = versInstant(b)
    if (/^\d{4}-\d{2}-\d{2}/.test(a) && /^\d{4}-\d{2}-\d{2}/.test(b) && !Number.isNaN(da) && !Number.isNaN(db)) return da - db
    return collateur.compare(a, b)
  }
  return collateur.compare(String(a), String(b))
}

function egal(a: Valeur, b: Valeur): boolean {
  if (a === null || a === undefined || b === null || b === undefined) return (a ?? null) === (b ?? null)
  if (typeof a === 'string' && typeof b === 'string') {
    if (/^\d{4}-\d{2}-\d{2}/.test(a) && /^\d{4}-\d{2}-\d{2}/.test(b)) return versInstant(a) === versInstant(b)
    if (RE_GUID.test(a) && RE_GUID.test(b)) return a.toLowerCase() === b.toLowerCase()
    return a === b
  }
  return a === b
}

// Logique à trois valeurs (propagation des null d'OData en mémoire).
const et = (a: Valeur, b: Valeur) => (a === false || b === false ? false : a === null || b === null ? null : true)
const ou = (a: Valeur, b: Valeur) => (a === true || b === true ? true : a === null || b === null ? null : false)

function arrondiBancaire(x: number): number {
  const r = Math.round(x)
  return Math.abs(x % 1) === 0.5 && r % 2 !== 0 ? r - 1 : r
}

// Composants d'une date telle qu'écrite (son propre décalage).
function composants(v: string) {
  const m = /^(\d{4})-(\d{2})-(\d{2})(?:T(\d{2}):(\d{2})(?::(\d{2})(\.\d+)?)?(Z|[+-]\d{2}:\d{2})?)?/.exec(v)
  if (!m) return null
  const decalage = !m[8] || m[8] === 'Z' ? 0 : (m[8][0] === '-' ? -1 : 1) * (+m[8].slice(1, 3) * 60 + +m[8].slice(4, 6))
  return { an: +m[1], mois: +m[2], jour: +m[3], heure: +(m[4] ?? 0), minute: +(m[5] ?? 0), seconde: +(m[6] ?? 0), fraction: +(m[7] ?? 0), decalage, date: `${m[1]}-${m[2]}-${m[3]}`, heureTexte: `${m[4] ?? '00'}:${m[5] ?? '00'}:${m[6] ?? '00'}${m[7] ?? ''}` }
}

// Signatures des fonctions intégrées, au mot près des messages d'OData.
const S = (n: string, ...listes: string[]) => listes.map(l => `${n}(${l})`).join('; ')
const CH = 'Edm.String Nullable=true'
const DTO = ['Edm.DateTimeOffset', 'Edm.DateTimeOffset Nullable=true']
const FONCTIONS: Record<string, { signatures: string; params: Type[][]; retour: (args: Type[]) => Type; ev: (a: Valeur[]) => Valeur }> = {}
function fonction(nom: string, signatures: string, params: Type[][], retour: Type | ((args: Type[]) => Type), ev: (a: Valeur[]) => Valeur, nul = true) {
  FONCTIONS[nom] = { signatures, params, retour: typeof retour === 'function' ? retour : () => retour, ev: nul ? a => (a.some(x => x === null || x === undefined) ? null : ev(a)) : ev }
}
for (const n of ['contains', 'endswith', 'startswith']) {
  fonction(n, S(n, `${CH}, ${CH}`), [['Edm.String', 'Edm.String']], 'Edm.Boolean',
    ([a, b]) => (n === 'contains' ? (a as string).includes(b as string) : n === 'startswith' ? (a as string).startsWith(b as string) : (a as string).endsWith(b as string)))
}
fonction('indexof', S('indexof', `${CH}, ${CH}`), [['Edm.String', 'Edm.String']], 'Edm.Int32', ([a, b]) => (a as string).indexOf(b as string))
fonction('concat', S('concat', `${CH}, ${CH}`), [['Edm.String', 'Edm.String']], 'Edm.String', ([a, b]) => `${a}${b}`)
fonction('matchesPattern', S('matchesPattern', `${CH}, ${CH}`), [['Edm.String', 'Edm.String']], 'Edm.Boolean', ([a, b]) => new RegExp(b as string).test(a as string))
fonction('length', S('length', CH), [['Edm.String']], 'Edm.Int32', ([a]) => (a as string).length)
fonction('tolower', S('tolower', CH), [['Edm.String']], 'Edm.String', ([a]) => (a as string).toLowerCase())
fonction('toupper', S('toupper', CH), [['Edm.String']], 'Edm.String', ([a]) => (a as string).toUpperCase())
fonction('trim', S('trim', CH), [['Edm.String']], 'Edm.String', ([a]) => (a as string).trim())
fonction('substring', S('substring', `${CH}, Edm.Int32`, `${CH}, Edm.Int32 Nullable=true`, `${CH}, Edm.Int32, Edm.Int32`,
  `${CH}, Edm.Int32 Nullable=true, Edm.Int32`, `${CH}, Edm.Int32, Edm.Int32 Nullable=true`, `${CH}, Edm.Int32 Nullable=true, Edm.Int32 Nullable=true`),
[['Edm.String', 'Edm.Int32'], ['Edm.String', 'Edm.Int32', 'Edm.Int32']], 'Edm.String', ([a, debut, long]) => {
  // Version sûre de GraphV1 (ClrCanonicalFunctions.SubstringStart…) : hors bornes, chaîne vide plutôt qu'exception.
  const s = a as string, d = Math.max(0, Math.min(s.length, debut as number))
  return long === undefined ? s.slice(d) : s.slice(d, d + Math.max(0, long as number))
})
const champDate = (n: string, autres: string[], f: (c: NonNullable<ReturnType<typeof composants>>) => Valeur, retour: Type) =>
  fonction(n, S(n, ...DTO, ...autres), [['Edm.DateTimeOffset'], ...autres.filter((_, i) => i % 2 === 0).map(t => [t])], retour, ([a]) => {
    const c = composants(String(a))
    return c ? f(c) : null
  })
champDate('year', ['Edm.Date', 'Edm.Date Nullable=true'], c => c.an, 'Edm.Int32')
champDate('month', ['Edm.Date', 'Edm.Date Nullable=true'], c => c.mois, 'Edm.Int32')
champDate('day', ['Edm.Date', 'Edm.Date Nullable=true'], c => c.jour, 'Edm.Int32')
for (const [n, cle] of [['hour', 'heure'], ['minute', 'minute'], ['second', 'seconde']] as const) {
  champDate(n, ['Edm.Duration', 'Edm.Duration Nullable=true', 'Edm.TimeOfDay', 'Edm.TimeOfDay Nullable=true'], c => c[cle], 'Edm.Int32')
}
champDate('fractionalseconds', ['Edm.TimeOfDay', 'Edm.TimeOfDay Nullable=true'], c => c.fraction, 'Edm.Decimal')
champDate('date', [], c => c.date, 'Edm.Date')
champDate('time', [], c => c.heureTexte, 'Edm.TimeOfDay')
champDate('totaloffsetminutes', [], c => c.decalage, 'Edm.Int32')
fonction('now', 'now()', [[]], 'Edm.DateTimeOffset', () => versParis(Date.now()))
fonction('maxdatetime', 'maxdatetime()', [[]], 'Edm.DateTimeOffset', () => '9999-12-31T23:59:59.9999999+00:00')
fonction('mindatetime', 'mindatetime()', [[]], 'Edm.DateTimeOffset', () => '0001-01-01T00:00:00+00:00')
for (const [n, f] of [['round', arrondiBancaire], ['floor', Math.floor], ['ceiling', Math.ceil]] as const) {
  fonction(n, S(n, 'Edm.Double', 'Edm.Decimal', 'Edm.Double Nullable=true', 'Edm.Decimal Nullable=true'), [['Edm.Double'], ['Edm.Decimal']],
    args => (args[0] === 'Edm.Decimal' ? 'Edm.Decimal' : 'Edm.Double'), ([a]) => f(a as number))
}

// Un argument convient-il au paramètre (promotions d'OData) ?
function convient(arg: Type, param: Type): boolean {
  if (arg === 'null' || arg === param) return true
  if (param === 'Edm.Int32') return ['Edm.Byte', 'Edm.SByte', 'Edm.Int16'].includes(arg)
  if (param === 'Edm.Double' || param === 'Edm.Decimal') return estNum(arg)
  return false
}

// ---------------------------------------------------------------------------------------------------------------------
// Analyse et liaison d'une expression ($filter, $orderby, filter() de $apply)

const OPERATEURS: Record<string, string> = { eq: 'Equal', ne: 'NotEqual', gt: 'GreaterThan', ge: 'GreaterThanOrEqual', lt: 'LessThan', le: 'LessThanOrEqual' }
const ARITH: Record<string, string> = { add: 'Add', sub: 'Subtract', mul: 'Multiply', div: 'Divide', mod: 'Modulo' }

class Analyseur {
  lx: Lexer
  vars: { nom: string; t: Type }[] = []
  constructor(readonly texte: string, readonly racine: string, readonly ctx: Contexte) { this.lx = new Lexer(texte) }

  get j() { return this.lx.jeton }
  attendu(): never { throw new ErreurOData(`Expression expected at position ${this.j.pos} in '${this.texte}'.`, C.parser) }
  enTrop(): never { throw new ErreurOData(`Syntax error at position ${this.lx.i} in '${this.texte}'.`, C.lexer) }

  ou(): Noeud {
    let g = this.et()
    while (this.lx.mot() === 'or') {
      this.lx.suivant()
      const d = this.et()
      g = this.logique(g, d, 'Or')
    }
    return g
  }
  et(): Noeud {
    let g = this.comparaison()
    while (this.lx.mot() === 'and') {
      this.lx.suivant()
      const d = this.comparaison()
      g = this.logique(g, d, 'And')
    }
    return g
  }
  logique(g: Noeud, d: Noeud, op: 'And' | 'Or'): Noeud {
    for (const n of [g, d]) if (n.t !== 'Edm.Boolean' && n.t !== 'null') this.incompatibles(g, d, op)
    const f = op === 'And' ? et : ou
    return { t: 'Edm.Boolean', ev: p => f(g.ev(p), d.ev(p)), op, g, d }
  }
  incompatibles(g: Noeud, d: Noeud, op: string): never {
    throw new ErreurOData(`A binary operator with incompatible types was detected. Found operand types '${nomType(g.t, this.ctx)}' and '${nomType(d.t, this.ctx)}' for operator kind '${op}'.`, C.binaire)
  }
  comparaison(): Noeud {
    let g = this.additif()
    for (;;) {
      const mot = this.lx.mot()
      if (mot && OPERATEURS[mot]) {
        this.lx.suivant()
        const d = this.additif()
        g = this.comparer(g, d, mot)
      } else if (mot === 'in') {
        this.lx.suivant()
        g = this.dans(g)
      } else if (mot === 'has') {
        this.lx.suivant()
        this.additif()
        throw new ErreurOData("An internal error 'TypePromotionUtils_GetFunctionSignatures_Binary_UnreachableCodepath' occurred.", C.binaire)
      } else return g
    }
  }
  comparer(g: Noeud, d: Noeud, mot: string): Noeud {
    if (!comparables(g.t, d.t) || estColl(g.t) || estColl(d.t)) this.incompatibles(g, d, OPERATEURS[mot])
    if ((estEntite(g.t) || estEntite(d.t)) && !(g.t === 'null' || d.t === 'null')) this.incompatibles(g, d, OPERATEURS[mot])
    const ev = (p: Portee) => {
      const a = g.ev(p), b = d.ev(p)
      if (mot === 'eq') return egal(a, b)
      if (mot === 'ne') return !egal(a, b)
      if (a === null || a === undefined || b === null || b === undefined) return null
      const c = comparer(a, b)
      return mot === 'gt' ? c > 0 : mot === 'ge' ? c >= 0 : mot === 'lt' ? c < 0 : c <= 0
    }
    return { t: 'Edm.Boolean', ev, op: OPERATEURS[mot], g, d }
  }
  dans(g: Noeud): Noeud {
    if (this.j.g !== '(') this.attendu()
    // OData lit d'abord l'expression parenthésée en entier.
    let profondeur = 0, k = this.j.pos
    for (; k < this.texte.length; k++) {
      if (this.texte[k] === "'") { k = this.texte.indexOf("'", k + 1); if (k < 0) break; continue }
      if (this.texte[k] === '(') profondeur++
      if (this.texte[k] === ')' && --profondeur === 0) break
    }
    if (profondeur !== 0 || k < 0 || k >= this.texte.length) throw new ErreurOData('Found an unbalanced bracket expression.', C.lexer)
    this.lx.suivant()
    const elements: Noeud[] = []
    if (this.j.g !== ')') {
      for (;;) {
        elements.push(this.unaire())
        if (this.j.g === ',') { this.lx.suivant(); continue }
        if (this.j.g === ')') break
        throw new ErreurOData(`')' or ',' expected at position ${this.j.pos} in '${this.texte}'.`, C.parser)
      }
    }
    this.lx.suivant()
    for (const el of elements) {
      const conflit = (estNum(g.t) && el.t === 'Edm.String') || (g.t === 'Edm.String' && estNum(el.t))
      if (conflit) throw new ErreurOData(`Cannot convert a value to target type '${g.t}' because of conflict between input format string/number and parameter 'IEEE754Compatible' false/true.`, C.litteral)
      if (!comparables(g.t, el.t)) this.incompatibles(g, el, 'Equal')
    }
    return { t: 'Edm.Boolean', ev: p => { const a = g.ev(p); return elements.some(el => egal(a, el.ev(p))) }, op: 'In', g, dans: elements }
  }
  additif(): Noeud {
    let g = this.multiplicatif()
    for (let mot = this.lx.mot(); mot === 'add' || mot === 'sub'; mot = this.lx.mot()) {
      this.lx.suivant()
      g = this.arith(g, this.multiplicatif(), mot)
    }
    return g
  }
  multiplicatif(): Noeud {
    let g = this.unaire()
    for (let mot = this.lx.mot(); mot === 'mul' || mot === 'div' || mot === 'mod'; mot = this.lx.mot()) {
      this.lx.suivant()
      g = this.arith(g, this.unaire(), mot)
    }
    return g
  }
  arith(g: Noeud, d: Noeud, mot: string): Noeud {
    const num = (t: Type) => estNum(t) || t === 'null'
    if (!num(g.t) || !num(d.t)) this.incompatibles(g, d, ARITH[mot])
    const t = largeur(g.t, d.t)
    const entier = estEntier(t)
    return {
      t, op: ARITH[mot], g, d, ev: p => {
        const a = g.ev(p) as number | null, b = d.ev(p) as number | null
        if (a === null || a === undefined || b === null || b === undefined) return null
        switch (mot) {
          case 'add': return a + b
          case 'sub': return a - b
          case 'mul': return a * b
          case 'div': return entier ? Math.trunc(a / b) : a / b
          default: return a % b
        }
      },
    }
  }
  unaire(): Noeud {
    if (this.lx.mot() === 'not') {
      this.lx.suivant()
      const e = this.unaire()
      if (e.t !== 'Edm.Boolean' && e.t !== 'null') throw new ErreurOData(`A unary operator with an incompatible type was detected. Found operand type '${nomType(e.t, this.ctx)}' for operator kind 'Not'.`, C.unaire)
      return { t: 'Edm.Boolean', ev: p => { const v = e.ev(p); return v === null || v === undefined ? null : !v } }
    }
    if (this.j.g === '-') {
      this.lx.suivant()
      if (this.j.g === 'fin') this.attendu()
      const e = this.unaire()
      if (!estNum(e.t)) throw new ErreurOData(`A unary operator with an incompatible type was detected. Found operand type '${nomType(e.t, this.ctx)}' for operator kind 'Negate'.`, C.unaire)
      return { t: e.t, ev: p => { const v = e.ev(p) as number | null; return v === null || v === undefined ? null : -v } }
    }
    return this.primaire()
  }
  primaire(): Noeud {
    const j = this.j
    switch (j.g) {
      case '(': {
        this.lx.suivant()
        const e = this.ou()
        if (this.j.g !== ')') throw new ErreurOData(`')' or operator expected at position ${this.j.pos} in '${this.texte}'.`, C.parser)
        this.lx.suivant()
        return e
      }
      case 'chaine': this.lx.suivant(); return this.constante('Edm.String', j.v)
      case 'guid': this.lx.suivant(); return this.constante('Edm.Guid', j.v)
      case 'duree': this.lx.suivant(); return this.constante('Edm.Duration', j.v)
      case 'date': {
        this.lx.suivant()
        if (!j.v.includes('T')) return this.constante('Edm.Date', j.v)
        const sansFuseau = !/(Z|[+-]\d{2}:\d{2})$/.test(j.v)
        if (sansFuseau || Number.isNaN(Date.parse(j.v))) {
          throw new ErreurOData(`The DateTimeOffset text '${j.v}' should be in format 'yyyy-mm-ddThh:mm:ss('.'s+)?(zzzzzz)?' and each field value is within valid range.`, C.litteral,
            sansFuseau ? { message: `The time zone information is missing on the DateTimeOffset value '${j.v}'. A DateTimeOffset value must contain the time zone information.`, type: 'System.FormatException', lanceur: 'Microsoft.OData.UriUtils' } : undefined)
        }
        return this.constante('Edm.DateTimeOffset', j.v)
      }
      case 'nombre': {
        this.lx.suivant()
        const suffixe = /[LlMmDdFf]$/.exec(j.v)?.[0].toLowerCase()
        const brut = suffixe ? j.v.slice(0, -1) : j.v
        const n = Number(brut)
        let t: Type
        if (suffixe === 'l') t = 'Edm.Int64'
        else if (suffixe === 'm') t = 'Edm.Decimal'
        else if (suffixe === 'd') t = 'Edm.Double'
        else if (suffixe === 'f') t = 'Edm.Single'
        else if (/[eE]/.test(brut)) t = 'Edm.Double'
        else if (brut.includes('.')) t = 'Edm.Decimal'
        else t = Math.abs(n) <= 2147483647 ? 'Edm.Int32' : Number.isSafeInteger(n) || Math.abs(n) <= 9223372036854775807 ? 'Edm.Int64' : 'Edm.Decimal'
        return this.constante(t, n)
      }
      case 'id': {
        const mot = j.v.toLowerCase()
        if (mot === 'true' || mot === 'false') { this.lx.suivant(); return this.constante('Edm.Boolean', mot === 'true') }
        if (mot === 'null') { this.lx.suivant(); return this.constante('null', null) }
        this.lx.suivant()
        if (this.j.g === '(') return this.appel(j.v)
        return this.chemin(j.v)
      }
      default: return this.attendu()
    }
  }
  constante(t: Type, v: Valeur): Noeud { return { t, ev: () => v, constante: true, valeur: v } }

  appel(nom: string): Noeud {
    this.lx.suivant() // (
    const args: Noeud[] = []
    const typesCast: string[] = []
    const nomMin = nom.toLowerCase()
    if (this.j.g !== ')') {
      for (;;) {
        // cast et isof prennent un nom de type en dernier argument.
        if ((nomMin === 'cast' || nomMin === 'isof') && this.j.g === 'id' && /^Edm\./i.test(this.j.v)) {
          typesCast.push(this.j.v); this.lx.suivant()
        } else args.push(this.ou())
        if (this.j.g === ',') { this.lx.suivant(); continue }
        if (this.j.g === ')') break
        throw new ErreurOData(`')' or ',' expected at position ${this.j.pos} in '${this.texte}'.`, C.fonctionParser)
      }
    }
    this.lx.suivant()
    if (nomMin === 'cast' || nomMin === 'isof') {
      const cible = typesCast[0] ? `Edm.${typesCast[0].slice(4)}` : 'Edm.String'
      const source = args[0]
      if (nomMin === 'isof') return { t: 'Edm.Boolean', ev: p => { const v = source ? source.ev(p) : p.e; return v !== null && v !== undefined && (source?.t === cible || (estNum(cible) && estNum(source?.t ?? ''))) } }
      return {
        t: cible, ev: p => {
          const v = source.ev(p)
          if (v === null || v === undefined) return null
          if (cible === 'Edm.String') return typeof v === 'boolean' ? (v ? 'True' : 'False') : String(v)
          if (estNum(cible)) { const n = Number(v); return Number.isNaN(n) ? null : n }
          return v
        },
      }
    }
    const f = Object.entries(FONCTIONS).find(([n]) => n.toLowerCase() === nomMin)?.[1]
    if (!f) throw new ErreurOData(`An unknown function with name '${nom}' was found. This may also be a function import or a key lookup on a navigation property, which is not allowed.`, C.fonction)
    const types = args.map(a => a.t)
    const signature = f.params.find(ps => ps.length === types.length && ps.every((pt, i) => convient(types[i], pt)))
    if (!signature) throw new ErreurOData(`No function signature for the function with name '${f === FONCTIONS.matchesPattern ? 'matchesPattern' : nomMin}' matches the specified arguments. The function signatures considered are: ${f.signatures}.`, C.fonction)
    const retour = f.retour(types)
    return { t: retour, ev: p => f.ev(args.map(a => a.ev(p))), fn: nomMin, args }
  }

  // Chemin de propriétés : Champ, Navigation/Champ, Collection/any(x: …), variable de lambda.
  chemin(premier: string): Noeud {
    const variable = [...this.vars].reverse().find(v => v.nom === premier) ?? (premier === '$it' ? { nom: '$it', t: `entite:${this.racine}` } : null)
    let t: Type
    let acces: (p: Portee) => Valeur
    const noms: string[] = []
    if (variable) {
      t = variable.t
      acces = p => (variable.nom === '$it' ? p.e : p.vars[variable.nom])
    } else {
      const r = this.propriete(`entite:${this.racine}`, premier)
      t = r.t; acces = p => r.lire(p.e); noms.push(r.nom)
    }
    while (this.j.g === '/') {
      this.lx.suivant()
      if (this.j.g !== 'id') this.attendu()
      const seg = this.j.v
      this.lx.suivant()
      const segMin = seg.toLowerCase()
      if (estColl(t) && (segMin === 'any' || segMin === 'all')) {
        return this.lambda(t, acces, segMin)
      }
      if (estColl(t)) throw new ErreurOData(`The parent value for a property access of a property '${seg}' is not a single value. Property access can only be applied to a single value.`, C.chemin)
      if (!estEntite(t)) {
        if (t.startsWith(`${NS}.`)) { const avant = acces; t = 'null'; acces = p => { const v = avant(p) as Entite | null; return v?.[seg] ?? null }; continue }
        throw new ErreurOData(`Could not find a property named '${seg}' on type '${nomType(t, this.ctx)}'.`, C.chemin)
      }
      const r = this.propriete(t, seg)
      const avant = acces
      t = r.t; acces = p => { const v = avant(p) as Entite | null; return v ? r.lire(v) : null }; noms.push(r.nom)
    }
    return { t, ev: acces, chemin: noms.length && !variable ? noms : undefined }
  }

  lambda(t: Type, acces: (p: Portee) => Valeur, mot: string): Noeud {
    if (this.j.g !== '(') this.attendu()
    this.lx.suivant()
    const element = t.slice(5)
    if (this.j.g === ')') {
      this.lx.suivant()
      if (mot === 'all') this.attendu()
      return { t: 'Edm.Boolean', ev: p => { const c = acces(p) as Valeur[] | null; return c ? c.length > 0 : null } }
    }
    if (this.j.g !== 'id') this.attendu()
    const nom = this.j.v
    this.lx.suivant()
    if (this.j.g !== ':') throw new ErreurOData(`':' expected at position ${this.j.pos} in '${this.texte}'.`, C.parser)
    this.lx.suivant()
    this.vars.push({ nom, t: element })
    const corps = this.ou()
    this.vars.pop()
    if (this.j.g !== ')') throw new ErreurOData(`')' or operator expected at position ${this.j.pos} in '${this.texte}'.`, C.parser)
    this.lx.suivant()
    return {
      t: 'Edm.Boolean', ev: p => {
        const c = acces(p) as Valeur[] | null
        if (!c) return null
        const test = (x: Valeur) => corps.ev({ e: p.e, vars: { ...p.vars, [nom]: x } }) === true
        return mot === 'any' ? c.some(test) : c.every(test)
      },
    }
  }

  propriete(t: Type, nom: string): { t: Type; nom: string; lire: (e: Entite) => Valeur } {
    const info = this.ctx.typeDe(t.slice(7))
    const p = trouverPropriete(info, nom)
    if (!p) throw new ErreurOData(`Could not find a property named '${nom}' on type '${nomType(t, this.ctx)}'.`, C.chemin)
    if (p.nav) {
      const nav = p.nav
      const tn: Type = nav.collection ? `coll:entite:${nav.type}` : `entite:${nav.type}`
      return { t: tn, nom: p.nom, lire: e => this.ctx.naviguer(e, nav, p.nom) }
    }
    const c = p.champ!
    const tc: Type = c[4] ? `coll:${edm(c[1])}` : edm(c[1])
    return { t: tc, nom: c[0], lire: e => e[c[0]] ?? null }
  }
}

// Propriété d'un type, sans tenir compte de la casse (GraphV1 résout les noms sans la casse).
export function trouverPropriete(info: TypeInfo | undefined, nom: string): { nom: string; champ?: Champ; nav?: Navigation } | null {
  if (!info) return null
  const min = nom.toLowerCase()
  const champ = info.champs.find(c => c[0] === nom) ?? info.champs.find(c => c[0].toLowerCase() === min)
  if (champ) return { nom: champ[0], champ }
  const navNom = Object.keys(info.navigations).find(n => n === nom) ?? Object.keys(info.navigations).find(n => n.toLowerCase() === min)
  return navNom ? { nom: navNom, nav: info.navigations[navNom] } : null
}

export interface Filtre { ev(e: Entite): boolean; racine: Noeud; champs: string[] }

export function analyserFiltre(texte: string, racine: string, ctx: Contexte): Filtre {
  const a = new Analyseur(texte, racine, ctx)
  const n = a.ou()
  if (a.j.g !== 'fin') a.enTrop()
  if (n.t !== 'Edm.Boolean' && n.t !== 'null') throw new ErreurOData('The $filter expression must evaluate to a single boolean value.', C.filtre)
  const champs = [...texte.matchAll(/[A-Za-z_]\w*/g)].map(m => m[0])
  return { ev: e => n.ev({ e, vars: {} }) === true, racine: n, champs }
}

// ---------------------------------------------------------------------------------------------------------------------
// Présélection des listes : ce que les assistants de GraphV1.Extensions.ODataQueryOptionsExtensions (CheckQueryFor…)
// trouvent dans l'arbre du filtre. L'action charge les lignes de la valeur trouvée, puis EnableQuery applique le filtre
// entier. Les assistants ne comparent que le nom de la propriété et ne descendent que dans les nœuds binaires : ni not,
// ni in, ni lambda.

export interface FiltreAction { aide: 'eq' | 'et' | 'plage' | 'deux' | 'contient' | 'dans'; champs: string[] }

const propriete = (n: Noeud | undefined) => n?.chemin?.[n.chemin.length - 1]
const sousArbre = (n: Noeud): Noeud[] => [n.g, n.d].filter((x): x is Noeud => !!x)

// IsPropertyEqualsConstant : première égalité Champ eq constante (dans un sens ou l'autre), en profondeur, gauche d'abord.
// La constante doit être du type lu par l'assistant (chaîne, ou entier long).
function egaliteConstante(n: Noeud, champ: string, chaine: boolean): { valeur: Valeur } | null {
  if (!n.op || n.op === 'In') return null
  const convient = (c: Noeud | undefined) => !!c?.constante && (chaine ? c.t === 'Edm.String' : ENTIERS.includes(c.t))
  if (n.op === 'Equal') {
    if (propriete(n.g) === champ && convient(n.d)) return { valeur: n.d!.valeur }
    if (propriete(n.d) === champ && convient(n.g)) return { valeur: n.g!.valeur }
  }
  for (const s of sousArbre(n)) { const r = egaliteConstante(s, champ, chaine); if (r) return r }
  return null
}

// ContainsProperty : la propriété apparaît sous des nœuds binaires ou dans les arguments d'une fonction.
function contientPropriete(n: Noeud, champ: string): boolean {
  if (propriete(n) === champ) return true
  if (n.op && n.op !== 'In') return sousArbre(n).some(s => contientPropriete(s, champ))
  return !!n.args?.some(a => contientPropriete(a, champ))
}

// ExtractStringValueForProperty et ContainsValueForProperty : Champ eq 'texte', contains(Champ, 'texte').
function valeurTexte(n: Noeud, champ: string, fonction: boolean): string | null {
  if (fonction && n.fn === 'contains' && propriete(n.args?.[0]) === champ && n.args?.[1]?.constante && typeof n.args[1].valeur === 'string') return n.args[1].valeur
  if (!fonction && n.op === 'Equal') {
    if (propriete(n.g) === champ && n.d?.constante && typeof n.d.valeur === 'string') return n.d.valeur
    if (propriete(n.d) === champ && n.g?.constante && typeof n.g.valeur === 'string') return n.g.valeur
  }
  if (!n.op || n.op === 'In') return null
  return valeurTexte(n.g!, champ, fonction) ?? valeurTexte(n.d!, champ, fonction)
}

// Borne d'une plage : Champ <opérateur quelconque> constante, la propriété à gauche. GraphV1 relit la valeur par
// DateTime.TryParse(ToString()) : la date passe à l'heure locale et perd ses fractions de seconde.
function borne(n: Noeud, champ: string): number | null {
  if (!n.op || propriete(n.g) !== champ || !n.d?.constante || typeof n.d.valeur !== 'string') return null
  const v = n.d.valeur
  const instant = /^\d{4}-\d{2}-\d{2}$/.test(v) ? Date.parse(minuitParis(v)) : Date.parse(v)
  return Number.isNaN(instant) ? null : Math.floor(instant / 1000) * 1000
}

function conjonction(n: Noeud): Noeud[] {
  return n.op === 'And' ? [...conjonction(n.g!), ...conjonction(n.d!)] : [n]
}

// Test des lignes que l'action charge, ou null quand l'assistant ne trouve pas sa valeur.
export function preselection(f: FiltreAction, filtre: Filtre | null, info: TypeInfo): ((e: Entite) => boolean) | null {
  const n = filtre?.racine
  if (!n) return null
  const [c1, c2] = f.champs
  const chaine = (c: string) => /^(Edm\.)?String$/.test(info.champs.find(x => x[0] === c)?.[1] ?? '')
  switch (f.aide) {
    case 'eq': {
      const r = egaliteConstante(n, c1, chaine(c1))
      return r ? e => e[c1] === r.valeur : null
    }
    case 'et': {
      for (const clause of conjonction(n)) {
        if (clause.op !== 'Equal') continue
        const v = propriete(clause.g) === c1 && clause.d?.constante ? clause.d.valeur : propriete(clause.d) === c1 && clause.g?.constante ? clause.g.valeur : undefined
        if (typeof v === 'number') return e => e[c1] === v
      }
      return null
    }
    case 'plage': {
      // Exactement Debut … and Debut … : la première borne est le début, la seconde la fin (exclue, LST_*_BY_DATE).
      if (n.op !== 'And') return null
      const debut = borne(n.g!, c1), fin = borne(n.d!, c2)
      if (debut === null || fin === null) return null
      return e => { const t = typeof e[c1] === 'string' ? Date.parse(e[c1] as string) : NaN; return t >= debut && t < fin }
    }
    case 'deux': {
      if (!contientPropriete(n, c1) || !contientPropriete(n, c2)) return null
      const v1 = valeurTexte(n, c1, false), v2 = valeurTexte(n, c2, false)
      return e => v1 !== null && v2 !== null && e[c1] === v1 && e[c2] === v2
    }
    case 'contient': {
      const v1 = valeurTexte(n, c1, false), v2 = valeurTexte(n, c2, true)
      if (v1 === null || v2 === null) return null
      return e => e[c1] === v1 && typeof e[c2] === 'string' && (e[c2] as string).toLowerCase().includes(v2.toLowerCase())
    }
    case 'dans': {
      if (n.op !== 'In' || propriete(n.g) !== c1) return null
      const valeurs = (n.dans ?? []).map(x => x.valeur)
      return e => valeurs.includes(e[c1])
    }
  }
}

// ---------------------------------------------------------------------------------------------------------------------
// $orderby

export interface Tri { cles: { n: Noeud; desc: boolean }[]; champs: string[] }

export function analyserTri(texte: string, racine: string, ctx: Contexte): Tri {
  const a = new Analyseur(texte, racine, ctx)
  const cles: { n: Noeud; desc: boolean }[] = []
  for (;;) {
    const n = a.ou()
    let desc = false
    const mot = a.lx.mot()
    if (mot === 'asc' || mot === 'desc') { desc = mot === 'desc'; a.lx.suivant() }
    // OData ne trie que sur une propriété primitive (chemin de navigations simples compris).
    if (estEntite(n.t) || estColl(n.t)) throw new ErreurOData('The $orderby expression must evaluate to a single value of primitive type.', C.tri)
    if (!n.chemin) throw new ErreurOData('Only ordering by properties is supported for non-primitive collections. Expressions are not supported.', C.noeudTri)
    cles.push({ n, desc })
    if (a.j.g === ',') { a.lx.suivant(); continue }
    if (a.j.g !== 'fin') a.enTrop()
    break
  }
  return { cles, champs: cles.map(c => c.n.chemin?.join('/') ?? '') }
}

export function trier(liste: Entite[], tri: Tri | null, cleStable: boolean): Entite[] {
  const cles = [...(tri?.cles ?? [])]
  // EnsureStableOrdering : avec $top ou $skip, OData ajoute un tri par clé s'il n'y est pas déjà.
  const parId = cles.some(c => c.n.chemin?.length === 1 && c.n.chemin[0] === 'Id')
  if (!cles.length && !cleStable) return liste
  return [...liste].sort((x, y) => {
    for (const { n, desc } of cles) {
      const c = comparer(n.ev({ e: x, vars: {} }), n.ev({ e: y, vars: {} }))
      if (c) return desc ? -c : c
    }
    return cleStable && !parId ? comparer(x.Id, y.Id) : 0
  })
}

// ---------------------------------------------------------------------------------------------------------------------
// $select et $expand

export interface Selection {
  tout: boolean
  champs: string[] | null // null : pas de $select
  elements: string[] // pour le contexte, dans l'ordre écrit
  developpements: { nom: string; nav: Navigation; sous: Selection; filtre: Filtre | null; tri: Tri | null; top: number | null; skip: number | null; compte: boolean }[]
}

// Découpe au premier niveau (virgules hors parenthèses et hors chaînes).
function decouper(texte: string, sep: string): string[] {
  const parts: string[] = []
  let prof = 0, debut = 0, chaine = false
  for (let i = 0; i < texte.length; i++) {
    const c = texte[i]
    if (c === "'") chaine = !chaine
    else if (!chaine && c === '(') prof++
    else if (!chaine && c === ')') prof--
    else if (!chaine && prof === 0 && c === sep) { parts.push(texte.slice(debut, i)); debut = i + 1 }
  }
  parts.push(texte.slice(debut))
  return parts.map(p => p.trim())
}

// `racine` : niveau de la réponse, où EnableQuery développe toujours les navigations [AutoExpand] (pas dans un $expand).
export function analyserSelection(select: string | null, expand: string | null, cleType: string, ctx: Contexte, racine = false): Selection {
  const info = ctx.typeDe(cleType)
  const nomT = `${NS}.${info?.type ?? cleType}`
  const s: Selection = { tout: false, champs: null, elements: [], developpements: [] }
  if (select !== null) {
    s.champs = []
    for (const item of decouper(select, ',').filter(Boolean)) {
      if (item === '*') { s.tout = true; continue }
      const segs = item.split('/')
      const p = trouverPropriete(info, segs[0])
      if (!p) throw new ErreurOData(`Could not find a property named '${segs[0]}' on type '${nomT}'.`, C.select)
      if (segs.length > 1) {
        throw new ErreurOData('Found a path with multiple navigation properties or a bad complex property path in a select clause. Please reword your query such that each level of select or expand only contains either TypeSegments or Properties.', C.expand)
      }
      if (!s.champs.includes(p.nom)) { s.champs.push(p.nom); s.elements.push(p.nom) }
    }
    // « * » absorbe les propriétés citées à côté : le contexte ne garde que lui.
    if (s.tout) s.elements = ['*']
  }
  if (expand !== null) {
    for (const item of decouper(expand, ',').filter(Boolean)) {
      const m = /^([^(]+)(\((.*)\))?$/s.exec(item)!
      const nom = m[1].trim()
      if (nom === '*') {
        for (const [n, nav] of Object.entries(info?.navigations ?? {})) {
          s.developpements.push({ nom: n, nav, sous: analyserSelection(null, null, nav.type, ctx), filtre: null, tri: null, top: null, skip: null, compte: false })
        }
        continue
      }
      const p = trouverPropriete(info, nom)
      if (!p) throw new ErreurOData(`Could not find a property named '${nom}' on type '${nomT}'.`, C.expand)
      if (!p.nav) {
        const declarant = Object.entries(info?.herites ?? {}).find(([, l]) => l.includes(p.nom))?.[0] ?? info?.type ?? cleType
        throw new ErreurOData(`Property '${p.nom}' on type '${NS}.${declarant}' is not a navigation property or complex property. Only navigation properties can be expanded.`, C.expand)
      }
      const options: Record<string, string> = {}
      if (m[3] !== undefined) {
        for (const opt of decouper(m[3], ';').filter(Boolean)) {
          const o = /^\$(\w+)=(.*)$/s.exec(opt)
          const nomOpt = o?.[1].toLowerCase()
          if (!o || !['select', 'expand', 'filter', 'orderby', 'top', 'skip', 'count', 'levels'].includes(nomOpt!)) {
            throw new ErreurOData(`Term '${m[2]}' is not valid in a $select or $expand expression.`, C.expand)
          }
          options[nomOpt!] = o[2]
        }
      }
      const nav = p.nav
      s.developpements.push({
        nom: p.nom, nav,
        sous: analyserSelection(options.select ?? null, options.expand ?? null, nav.type, ctx),
        filtre: options.filter !== undefined ? analyserFiltre(options.filter, nav.type, ctx) : null,
        tri: options.orderby !== undefined ? analyserTri(options.orderby, nav.type, ctx) : null,
        top: options.top !== undefined ? entierOption(options.top, 'top') : null,
        skip: options.skip !== undefined ? entierOption(options.skip, 'skip') : null,
        compte: options.count !== undefined ? compteOption(options.count) : false,
      })
    }
  }
  if (racine) {
    // Navigations [AutoExpand] non demandées : développées avant celles du $expand, dans l'ordre du modèle.
    const autos = Object.entries(info?.navigations ?? {}).filter(([n, nav]) => nav.auto && !s.developpements.some(d => d.nom === n))
      .map(([n, nav]) => ({ nom: n, nav, sous: analyserSelection(null, null, nav.type, ctx), filtre: null, tri: null, top: null, skip: null, compte: false }))
    s.developpements.unshift(...autos)
  }
  return s
}

// Contenu des parenthèses du contexte : #Pays(Nom,Continent(Nom)).
export function contexteSelection(s: Selection): string {
  return [...s.elements, ...s.developpements.map(d => `${d.nom}(${contexteSelection(d.sous)})`)].join(',')
}

export function selectionVide(s: Selection | null): boolean {
  return !s || (s.champs === null && !s.developpements.length)
}

// Façonne une entité : champs choisis (dans l'ordre du modèle), puis navigations développées.
// Edm.Double s'écrit avec une décimale (0.0) ; JSON.stringify écrirait 0. Le marqueur est remplacé après sérialisation
// (voir decimaliser), Edm.Decimal garde l'écriture entière.
const MARQUE_DOUBLE = String.fromCharCode(1)
export const decimaliser = (json: string) => json.replace(/"\\u0001(-?\d+)"/g, '$1.0')
const doubles = (e: Entite, info: TypeInfo | undefined): Entite => {
  if (!info) return e
  let r = e
  for (const [nom, type, , , collection] of info.champs) {
    const v = e[nom]
    if (type !== 'Double') continue
    const marquer = (x: Valeur) => typeof x === 'number' && Number.isInteger(x) ? MARQUE_DOUBLE + x : x
    if (collection ? Array.isArray(v) && v.some(x => typeof x === 'number' && Number.isInteger(x)) : typeof v === 'number' && Number.isInteger(v)) {
      if (r === e) r = { ...e }
      r[nom] = collection ? (v as Valeur[]).map(marquer) : marquer(v)
    }
  }
  return r
}

export function faconner(e: Entite, s: Selection | null, cleType: string, ctx: Contexte): Entite {
  const info = ctx.typeDe(cleType)
  if (!s) return doubles(e, info)
  const structure = new Set(info?.champs.map(c => c[0]) ?? Object.keys(e))
  const garder = s.champs === null || s.tout ? null : new Set(s.champs)
  const r: Entite = {}
  // Ordre du modèle, quel que soit l'ordre de $select.
  for (const k of info ? info.champs.map(c => c[0]) : Object.keys(e)) if (k in e && structure.has(k) && (!garder || garder.has(k))) r[k] = e[k]
  for (const d of s.developpements) {
    const v = ctx.naviguer(e, d.nav, d.nom)
    if (d.nav.collection) {
      let liste = (v as Entite[] | null) ?? []
      if (d.filtre) liste = liste.filter(x => d.filtre!.ev(x))
      if (d.compte) r[`${d.nom}@odata.count`] = liste.length
      liste = trier(liste, d.tri, d.top !== null || d.skip !== null)
      const debut = d.skip ?? 0
      liste = liste.slice(debut, d.top === null ? undefined : debut + d.top)
      r[d.nom] = liste.map(x => faconner(x, d.sous, d.nav.type, ctx))
    } else {
      r[d.nom] = v ? faconner(v as Entite, d.sous, d.nav.type, ctx) : null
    }
  }
  return doubles(r, info)
}

// ---------------------------------------------------------------------------------------------------------------------
// $top, $skip, $count

export function entierOption(v: string, nom: 'top' | 'skip'): number {
  if (!/^\d+$/.test(v.trim())) throw new ErreurOData(`Invalid value '${v}' for $${nom} query option found. The $${nom} query option requires a non-negative integer value.`, C.options)
  return Number(v)
}

export function compteOption(v: string): boolean {
  // Sensible à la casse : « True » est refusé.
  const t = v.trim()
  if (t !== 'true' && t !== 'false') throw new ErreurOData(`'${v}' is not a valid count option.`, C.options)
  return t === 'true'
}

// ---------------------------------------------------------------------------------------------------------------------
// $apply : groupby, aggregate, filter (ce que la préprod accepte ; compute et expand ne sont pas reproduits).

export interface Agregation { lignes: Entite[]; elements: string[] }

export function appliquer(texte: string, liste: Entite[], cleType: string, ctx: Contexte): Agregation {
  let lignes = liste
  let elements: string[] | null = null
  let position = 0
  // Les lignes agrégées sortent avec les propriétés groupées, puis les agrégats, chaque bloc trié par nom selon la
  // culture (a < B, m < M) ; le contexte garde l'ordre écrit.
  const ordonner = (l: Entite) => Object.fromEntries(Object.keys(l).sort((x, y) => collateur.compare(x, y)).map(k => [k, l[k]]))
  for (const etape of decouper(texte, '/')) {
    const m = /^(\w+)\s*\((.*)\)$/s.exec(etape)
    const nom = m?.[1].toLowerCase()
    if (!m || !['aggregate', 'filter', 'groupby'].includes(nom!)) {
      throw new ErreurOData(`'aggregate|filter|groupby|compute|expand' expected at position ${position} in '${texte}'.`, C.parser)
    }
    if (nom === 'filter') {
      const f = analyserFiltre(m[2], cleType, ctx)
      lignes = lignes.filter(e => f.ev(e))
    } else if (nom === 'aggregate') {
      const { valeurs, noms } = agreger(m[2], lignes, cleType, ctx)
      lignes = [ordonner(valeurs)]; elements = noms
    } else {
      const [proprietes, agregat] = decouper(m[2], ',')
      const noms = decouper(proprietes.replace(/^\(|\)$/g, ''), ',').map(n => {
        const p = trouverPropriete(ctx.typeDe(cleType), n)
        if (!p) throw new ErreurOData(`Could not find a property named '${n}' on type '${NS}.${ctx.typeDe(cleType)?.type ?? cleType}'.`, C.chemin)
        return p.nom
      })
      const groupes = new Map<string, Entite[]>()
      for (const e of lignes) {
        const cle = JSON.stringify(noms.map(n => e[n] ?? null))
        groupes.set(cle, [...(groupes.get(cle) ?? []), e])
      }
      const agregatTexte = agregat ? /^aggregate\s*\((.*)\)$/s.exec(agregat)?.[1] ?? '' : ''
      lignes = [...groupes.values()].map(g => {
        const ligne = ordonner(Object.fromEntries(noms.map(n => [n, g[0][n] ?? null])))
        return agregat ? { ...ligne, ...ordonner(agreger(agregatTexte, g, cleType, ctx).valeurs) } : ligne
      })
      elements = [...noms, ...(agregat ? agreger(agregatTexte, [], cleType, ctx).noms : [])]
    }
    position += etape.length + 1
  }
  return { lignes: elements ? lignes.map(l => ({ '@odata.id': null, ...l })) : lignes, elements: elements ?? [] }
}

function agreger(texte: string, lignes: Entite[], cleType: string, ctx: Contexte) {
  const valeurs: Entite = {}
  const noms: string[] = []
  for (const expr of decouper(texte, ',')) {
    const compte = /^\$count\s+as\s+(\w+)$/i.exec(expr)
    if (compte) { valeurs[compte[1]] = lignes.length; noms.push(compte[1]); continue }
    const m = /^(.+?)\s+with\s+(\w+)\s+as\s+(\w+)$/i.exec(expr)
    if (!m) throw new ErreurOData(`'with' expected at position ${expr.length} in '${expr}'.`, C.parser)
    const n = new Analyseur(m[1], cleType, ctx)
    const noeud = n.ou()
    const xs = lignes.map(e => noeud.ev({ e, vars: {} })).filter(x => x !== null && x !== undefined) as number[]
    const methode = m[2].toLowerCase()
    valeurs[m[3]] = methode === 'sum' ? xs.reduce((a, b) => a + b, 0)
      : methode === 'min' ? (xs.length ? xs.reduce((a, b) => (comparer(a, b) <= 0 ? a : b)) : null)
        : methode === 'max' ? (xs.length ? xs.reduce((a, b) => (comparer(a, b) >= 0 ? a : b)) : null)
          : methode === 'average' ? (xs.length ? xs.reduce((a, b) => a + b, 0) / xs.length : null)
            : new Set(xs.map(x => JSON.stringify(x))).size
    noms.push(m[3])
  }
  return { valeurs, noms }
}
