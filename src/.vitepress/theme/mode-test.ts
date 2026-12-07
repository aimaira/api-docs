// Mode test de « Essayer l'API » : les requêtes ne partent pas, elles sont exécutées dans le navigateur sur des données
// gardées en localStorage. Le comportement reproduit celui de l'API publique, d'après :
//   - /mode-test/modele.json, généré par scripts/reference.mjs depuis le modèle exporté de l'API publique (opérations,
//     champs, types, navigations, options OData lues par chaque action, données obligatoires), l'entité vide que l'API
//     publique renvoie pour un identifiant inconnu (reference/entites-vides.json) et les surcharges vérifiées dans le
//     code (reference/mode-test.json) ;
//   - les règles communes de l'API publique : une écriture refusée répond 200 (Id à -1, sauf surcharge), un PUT remplace
//     l'entité (champ nullable absent ou null conservé, sauf champ effacé par null, non nullable absent remis à sa
//     valeur par défaut), un identifiant inconnu renvoie l'entité vide, une liste qui exige un filtre est vide sans lui ;
//   - le moteur OData de ./odata.ts pour les options de requête.
// Un écart avec l'API publique est un défaut à corriger, jamais une limite admise.
import { withBase } from 'vitepress'
import {
  ErreurOData, analyserFiltre, analyserSelection, analyserTri, appliquer, aujourdhuiParis, compteOption, contexteSelection,
  dateParis, entierOption, faconner, selectionVide, trier, versParis,
  type Champ, type Contexte, type Entite, type Filtre, type Navigation, type Selection, type Tri, type TypeInfo, type Valeur,
} from './odata'

interface Requete { eq: 0 | 1; lues: string[] }
interface Ressource extends TypeInfo {
  cleType: string
  controleur: string
  ops: { liste: 0 | 1; lire: 0 | 1; creer: 0 | 1; modifier: 0 | 1; supprimer: 0 | 1 }
  requete: { liste: Requete | null; lire: Requete | null }
  obligatoires: string[]
  vide: { entite?: Entite; erreur?: { statut: number; type: string; corps: string } } | null
  liste?: { filtre?: string[]; parametre?: string }
  refus?: { id?: number; statut?: number; message?: string; valeur?: Valeur }
  listeSansFiltre?: { statut: number; message?: string }
  code?: { champ: string; format: string }
  serveur?: Record<string, Valeur>
}
interface Modele { baseUrl: string; ressources: Record<string, Ressource>; types: Record<string, TypeInfo> }
interface Stockage { prochainId: number; compteurs: Record<string, number>; donnees: Record<string, Record<string, Entite>> }

export interface ReponseTest { status: number; statusText: string; type: string; corps: string }

const CLE = 'aimaira-api-docs:mode-test'
const JSON_ODATA = 'application/json; odata.metadata=minimal'
const TEXTE = 'text/plain; charset=utf-8'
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

// Le sérialiseur OData échappe tout caractère non ASCII (« é » devient \u00e9).
const echapper = (json: string) => json.replace(/[\u0080-\uffff]/g, c => `\\u${c.charCodeAt(0).toString(16).padStart(4, '0')}`)
const reponse = (status: number, corps: string, type = JSON_ODATA): ReponseTest =>
  // Corps vide : pas de Content-Type (BadRequest(), NotFound()…).
  ({ status, statusText: STATUTS[status] ?? '', type: corps === '' ? '' : type, corps: type === JSON_ODATA ? echapper(corps) : corps })
// Réponse de /Set/$count : texte brut précédé d'une marque d'ordre d'octets, comme le sérialiseur OData l'écrit.
const nombre = (n: number) => reponse(200, `﻿${n}`, 'text/plain')

// Erreur levée par EnableQuery quand il valide lui-même une option.
const erreurEnableQuery = (message: string, interne?: { message: string; type: string; lanceur: string }) => reponse(400, JSON.stringify({
  error: {
    code: '', message: `The query specified in the URI is not valid. ${message}`,
    innererror: { message, type: 'Microsoft.OData.ODataException', stacktrace: '', ...(interne ? { internalexception: { message: interne.message, type: interne.type, stacktrace: '' } } : {}) },
  },
}))

// Erreur passée par le filtre d'exception de GraphV1 : l'action a levé `classe` (option lue par l'action, refus…).
const erreurException = (status: number, message: string, classe: string, interne = '') => reponse(status, JSON.stringify({
  ErrorCode: 'Exception', Message: message, Target: null, Details: null,
  InnerError: {
    Properties: {
      message: { Value: interne, TypeAnnotation: null },
      type: { Value: classe, TypeAnnotation: null },
      stacktrace: { Value: '', TypeAnnotation: null },
    },
    Message: interne, TypeName: classe, StackTrace: '', InnerError: null,
  },
  InstanceAnnotations: [], TypeAnnotation: null,
}), TEXTE)

const nonPermis = (methode: string) =>
  reponse(405, JSON.stringify({ Message: `The requested resource does not support http method '${methode}'.` }), 'application/json; charset=utf-8')
const introuvable = () => reponse(404, PAGE_404, 'text/html')
const sansAction = (url: string, controleur: string) => reponse(404, JSON.stringify({
  error: {
    code: '', message: `No HTTP resource was found that matches the request URI '${url}'.`,
    innererror: { message: `No action was found on the controller '${controleur}' that matches the request.`, type: '', stacktrace: '' },
  },
}))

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

// Entités vides renvoyées pour un identifiant inconnu : leurs navigations développées sont vides elles aussi.
const vides = new WeakSet<Entite>()

function entiteVide(r: Ressource): Entite {
  const e = r.vide?.entite ? structuredClone(r.vide.entite)
    : Object.fromEntries(r.champs.map(([nom, type, nullable, , collection]) => [nom, defautType(type, !!nullable, !!collection)]))
  vides.add(e)
  return e
}

// Navigation d'une entité vide : GraphV1 la développe en objet neuf (chaîne vide, zéro, false), ou en entité vide de
// la ressource quand elle en a une.
function videDuType(t: TypeInfo, ressource: Ressource | undefined): Entite {
  if (ressource) return entiteVide(ressource)
  const e: Entite = Object.fromEntries(t.champs.map(([nom, type, , , collection]) => [nom,
    collection ? [] : type === 'String' ? '' : type === 'Boolean' ? false : defautType(type, false, false)]))
  vides.add(e)
  return e
}

// ---------------------------------------------------------------------------------------------------------------------
// Options de requête

const OPTIONS = ['$filter', '$orderby', '$select', '$expand', '$top', '$skip', '$count', '$apply', '$skiptoken', '$format', '$search']
const COLLECTION_SEULE = ['$filter', '$orderby', '$count', '$skip', '$top']

// Lit la chaîne de requête comme IIS : « + » reste un « + », les noms d'options OData ignorent la casse.
// Option répétée à l'identique : la route ne répond plus (page 404 d'IIS). Répétée dans une autre casse : OData la
// refuse en l'analysant (doubles).
function lireOptions(recherche: string): { options: Map<string, string>; double: boolean; doubles: Set<string> } {
  const options = new Map<string, string>()
  const vus = new Set<string>()
  const doubles = new Set<string>()
  let double = false
  for (const paire of recherche.replace(/^\?/, '').split('&').filter(Boolean)) {
    const i = paire.indexOf('=')
    const decoder = (x: string) => { try { return decodeURIComponent(x) } catch { return x } }
    const nom = decoder(i < 0 ? paire : paire.slice(0, i)).trim()
    const valeur = i < 0 ? '' : decoder(paire.slice(i + 1))
    const cle = nom.startsWith('$') ? nom.toLowerCase() : nom
    if (vus.has(nom)) double = true
    else if (options.has(cle)) doubles.add(cle)
    vus.add(nom)
    if (!options.has(cle)) options.set(cle, valeur)
  }
  return { options, double, doubles }
}

interface Analyse { filtre: Filtre | null; tri: Tri | null; selection: Selection | null; top: number | null; skip: number | null; compte: boolean; apply: string | null }

// Analyse les options dans l'ordre de GraphV1. `requete` : ce que l'action fait des options (EnableQuery, options lues).
// Renvoie une réponse d'erreur, ou l'analyse.
function analyserOptions(options: Map<string, string>, doubles: Set<string>, requete: Requete | null, collection: boolean, r: Ressource, ctx: Contexte,
  avantEnableQuery?: (a: Analyse) => ReponseTest | null): ReponseTest | Analyse {
  const a: Analyse = { filtre: null, tri: null, selection: null, top: null, skip: null, compte: false, apply: null }
  if (!requete || (!requete.eq && !requete.lues.length)) return a
  const lues = new Set(requete.lues)

  // Valeur vide : ODataQueryOptions la refuse avant tout.
  for (const [nom, valeur] of options) {
    if (!nom.startsWith('$') || valeur.trim() !== '' || !OPTIONS.includes(nom) || nom === '$search') continue
    if (nom === '$select' || nom === '$expand') {
      if ((options.get('$select') ?? '').trim() === '' && (options.get('$expand') ?? '').trim() === '') {
        return erreurException(400, "'select' and 'expand' cannot be both null or empty.", 'Microsoft.AspNet.OData.Query.SelectExpandQueryOption')
      }
      continue
    }
    return erreurException(400, `The value for OData query '${nom}' cannot be empty.`, 'Microsoft.AspNet.OData.Query.ODataQueryOptions')
  }

  const unique = (...noms: string[]) => {
    for (const n of noms) if (doubles.has(n)) throw new ErreurOData(`Query option '${n}' was specified more than once, but it must be specified at most once.`, 'Microsoft.OData.UriParser.ODataQueryOptionParser')
  }
  const etapes: Record<string, () => void> = {
    Filter: () => { unique('$filter'); if (options.has('$filter')) a.filtre = analyserFiltre(options.get('$filter')!, r.cleType, ctx) },
    OrderBy: () => { unique('$orderby'); if (options.has('$orderby')) a.tri = analyserTri(options.get('$orderby')!, r.cleType, ctx) },
    SelectExpand: () => {
      unique('$select', '$expand')
      if (options.has('$select') || options.has('$expand')) {
        const vide = (n: string) => (options.get(n)?.trim() ? options.get(n)! : null)
        a.selection = analyserSelection(vide('$select'), vide('$expand'), r.cleType, ctx)
      }
    },
    Top: () => { unique('$top'); if (options.has('$top')) a.top = entierOption(options.get('$top')!, 'top') },
    Skip: () => { unique('$skip'); if (options.has('$skip')) a.skip = entierOption(options.get('$skip')!, 'skip') },
    Count: () => { unique('$count'); if (options.has('$count')) a.compte = compteOption(options.get('$count')!) },
    Apply: () => { unique('$apply'); if (options.has('$apply')) a.apply = options.get('$apply')! },
  }

  // Options lues par l'action : une erreur sort par le filtre d'exception, avec la classe qui l'a levée. SelectExpand
  // n'est lu que pour ses textes bruts, validés ensuite par EnableQuery ; CheckQueryForExpand lit RawExpand, null
  // quand seul $select est présent : NullReferenceException.
  const lueParAction = (nom: string) => lues.has(nom) && nom !== 'SelectExpand'
  try {
    if (lues.has('RawExpand')) {
      unique('$select', '$expand')
      if (options.get('$select')?.trim() && !options.has('$expand')) throw new ErreurOData('Object reference not set to an instance of an object.', 'GraphV1.Extensions.ODataQueryOptionsExtensions')
    }
    for (const nom of ['Filter', 'OrderBy', 'Top', 'Skip', 'Count', 'Apply']) if (lueParAction(nom)) etapes[nom]()
  } catch (e) {
    if (e instanceof ErreurOData) return erreurException(400, e.message, e.interne?.lanceur ?? e.classe, e.interne?.message ?? '')
    throw e
  }
  const avant = avantEnableQuery?.(a)
  if (avant) return avant
  if (!requete.eq) return a

  // EnableQuery : options inconnues, puis validation, puis analyse de ce que l'action n'a pas lu.
  for (const nom of options.keys()) {
    if (nom.startsWith('$') && (!OPTIONS.includes(nom) || nom === '$search')) {
      return erreurException(400, "Processing of the HTTP request resulted in an exception. Please see the HTTP response returned by the 'Response' property of this exception for details.", 'Microsoft.AspNet.OData.EnableQueryAttribute')
    }
  }
  if (options.has('$skiptoken')) {
    return erreurEnableQuery("Query option 'SkipToken' is not allowed. To allow it, set the 'AllowedQueryOptions' property on EnableQueryAttribute or QueryValidationSettings.")
  }
  try {
    for (const nom of ['Skip', 'Top', 'OrderBy', 'Filter', 'Count', 'SelectExpand', 'Apply']) if (!lueParAction(nom)) etapes[nom]()
  } catch (e) {
    if (e instanceof ErreurOData) return erreurEnableQuery(e.message, e.interne)
    throw e
  }
  if (!collection && COLLECTION_SEULE.some(n => options.has(n))) {
    return erreurEnableQuery('The requested resource is not a collection. Query options $filter, $orderby, $count, $skip, and $top can be applied only on collections.')
  }
  return a
}

// ---------------------------------------------------------------------------------------------------------------------
// Exécution

function delai() {
  return new Promise(r => setTimeout(r, 60 + Math.random() * 140))
}

// Clé d'une entité dans l'URL : 12, 12L, Id=12 (espaces tolérés). null : clé illisible.
function lireCle(texte: string): number | null {
  const m = /^\s*(?:id\s*=\s*)?(\d+)(l)?\s*$/i.exec(texte)
  return m ? Number(m[1]) : null
}

export async function executer(methode: string, url: string, corps?: string): Promise<ReponseTest> {
  const m = await chargerModele()
  await delai()

  const u = new URL(url)
  const base = m.baseUrl.replace(/\/+$/, '')
  let chemin: string[]
  try { chemin = decodeURIComponent(u.pathname).replace(/^\/+/, '').split('/') } catch { return introuvable() }
  const racine = new URL(base).pathname.replace(/^\/+/, '').split('/').filter(Boolean)
  const parties = chemin.slice(racine.length).filter((x, i, t) => x !== '' || i < t.length - 1)
  while (parties.length && parties[parties.length - 1] === '') parties.pop()

  // Préfixe de route et ensemble, sans tenir compte de la casse.
  let prefixe: string | null = null
  if (['selection', 'messages'].includes(parties[0]?.toLowerCase())) prefixe = parties.shift()!.toLowerCase()
  const tete = /^([^(]+)(?:\((.*)\))?$/s.exec(parties.shift() ?? '')
  if (!tete) return introuvable()
  const cleCherchee = (prefixe ? `${prefixe}/${tete[1]}` : tete[1]).toLowerCase()
  const cle = Object.keys(m.ressources).find(k => k.toLowerCase() === cleCherchee)
  if (!cle) return introuvable()
  const r = m.ressources[cle]
  const setNom = cle.replace(/^\w+\//, '')

  let id: number | null = null
  let compter = false
  if (tete[2] !== undefined) {
    id = lireCle(tete[2])
    if (id === null) return introuvable()
  } else if (parties[0] !== undefined) {
    if (parties[0] === '$count') { compter = true; parties.shift() } else {
      // /Set/12 : la clé en segment n'admet pas le suffixe L.
      if (!/^\s*\d+\s*$/.test(parties[0])) return introuvable()
      id = Number(parties.shift())
    }
  }
  const navTexte = parties.shift()
  if (parties.length || (compter && navTexte !== undefined)) return introuvable()

  const { options, double, doubles } = lireOptions(u.search)
  if (double) return introuvable()

  const s = lire()
  const table = (s.donnees[cle] ??= {})
  const champs = new Map(r.champs.map(c => [c[0], c]))

  // Accès au modèle et aux données pour le moteur OData.
  const parCleType = new Map<string, TypeInfo>()
  for (const res of Object.values(m.ressources)) parCleType.set(res.cleType, res)
  for (const [k, t] of Object.entries(m.types ?? {})) parCleType.set(k, t)
  const parType = new Map(Object.values(m.ressources).map(res => [res.cleType, res]))
  const naviguer = (e: Entite, nav: Navigation): Entite | Entite[] | null => {
    if (vides.has(e)) {
      const t = parCleType.get(nav.type)
      return nav.collection ? [] : t ? videDuType(t, parType.get(nav.type)) : null
    }
    if (!nav.cible || !nav.fk) return nav.collection ? [] : null
    const cibles = s.donnees[nav.cible] ?? {}
    if (nav.collection) return Object.values(cibles).filter(c => c[nav.fk!] === e.Id)
    return cibles[String(e[nav.fk])] ?? null
  }
  const ctx: Contexte = { typeDe: k => parCleType.get(k), naviguer }

  const ecrireCorps = (): Entite | ReponseTest => {
    try {
      const v = JSON.parse(corps || '{}')
      if (!v || typeof v !== 'object' || Array.isArray(v)) throw new Error()
      return v as Entite
    } catch {
      return erreurException(400, 'The request body is not valid JSON.', r.controleur)
    }
  }

  // Champs que l'API accepte en écriture : connus, hors Id, hors lecture seule ; dates relues à l'heure de Paris.
  const ecrivables = (corpsJson: Entite) => Object.fromEntries(Object.entries(corpsJson)
    .filter(([k]) => k !== 'Id' && champs.has(k) && !champs.get(k)![3])
    .map(([k, v]) => [k, champs.get(k)![1] === 'DateTimeOffset' ? dateParis(v) : v]))

  const refuser = (proposee: Entite): ReponseTest => {
    const f = r.refus ?? {}
    if (f.statut) return erreurException(f.statut, f.message ?? '', r.controleur)
    if ('valeur' in f) return reponse(200, JSON.stringify({ '@odata.context': `${base}/$metadata#Edm.Boolean`, value: f.valeur }))
    return reponse(200, JSON.stringify({ '@odata.context': contexte(base, prefixe, setNom, '/$entity'), ...proposee, Id: f.id ?? -1 }))
  }

  const manque = (e: Entite) => r.obligatoires.filter(n => {
    const v = e[n]
    return v === undefined || v === null || v === '' || (champs.get(n)?.[1] === 'Int64' && /Id$/.test(n) && v === 0)
  })

  // Réponse d'une entité seule, façonnée par $select / $expand quand la requête les porte.
  const entiteReponse = (e: Entite, selection: Selection | null = null) => {
    const sel = selectionVide(selection) ? null : selection
    const suffixe = sel ? `(${contexteSelection(sel)})/$entity` : '/$entity'
    return reponse(200, JSON.stringify({ '@odata.context': contexte(base, prefixe, setNom, suffixe), ...faconner(e, sel, r.cleType, ctx) }))
  }

  // ---- Navigation /Ressource/{id}/Navigation
  if (navTexte !== undefined) {
    if (id === null) return introuvable()
    if (methode !== 'GET') return nonPermis(methode)
    const navNom = Object.keys(r.navigations).find(n => n.toLowerCase() === navTexte.toLowerCase())
    const nav = navNom ? r.navigations[navNom] : undefined
    if (!nav || !nav.cible) return introuvable()
    const source = table[String(id)]
    const cibleR = m.ressources[nav.cible]
    const cibleSet = nav.cible.replace(/^\w+\//, '')
    if (nav.collection) {
      const liste = source ? (naviguer(source, nav) as Entite[]) : []
      return reponse(200, JSON.stringify({ '@odata.context': contexte(base, prefixe, cibleSet), value: liste }))
    }
    const cible = source ? (naviguer(source, nav) as Entite | null) : null
    return reponse(200, JSON.stringify({ '@odata.context': contexte(base, prefixe, cibleSet, '/$entity'), ...(cible ?? (cibleR ? entiteVide(cibleR) : {})) }))
  }

  // ---- Collection /Ressource et /Ressource/$count
  if (id === null) {
    if (methode === 'GET') {
      if (!r.ops.liste) return sansAction(url, setNom)
      let liste = Object.values(table)
      let listeFiltree = false

      // Liste qui exige un filtre (ou un paramètre) : vide sans lui, ou l'erreur de la ressource. L'action le vérifie
      // après avoir lu ses options, avant qu'EnableQuery ne valide le reste.
      const exiger = (a: Analyse): ReponseTest | null => {
        if (!r.liste) return null
        const exige = (r.liste.filtre ?? []).map(c => c.toLowerCase())
        const presents = (a.filtre?.champs ?? (options.get('$filter') ? [...options.get('$filter')!.matchAll(/[A-Za-z_]\w*/g)].map(x => x[0]) : []))
          .map(c => c.toLowerCase())
        const parametre = r.liste.parametre ? [...options].find(([k]) => k.toLowerCase() === r.liste!.parametre!.toLowerCase())?.[1] : undefined
        const sansFiltre = r.liste.parametre ? !parametre : exige.some(c => !presents.includes(c))
        if (sansFiltre) {
          if (r.listeSansFiltre) {
            // BadRequest() sans message : corps vide.
            return r.listeSansFiltre.message ? erreurException(r.listeSansFiltre.statut, r.listeSansFiltre.message, r.controleur) : reponse(r.listeSansFiltre.statut, '')
          }
          liste = []
        } else if (parametre) {
          const champ = `${r.liste.parametre!.charAt(0).toUpperCase()}${r.liste.parametre!.slice(1)}`
          liste = liste.filter(e => e[champ] === Number(parametre))
        }
        listeFiltree = true
        return null
      }

      const a = analyserOptions(options, doubles, r.requete.liste, true, r, ctx, exiger)
      if ('status' in a) return a
      if (!listeFiltree) { const err = exiger(a); if (err) return err }
      const eq = !!r.requete.liste?.eq

      if (eq && a.apply !== null) {
        try {
          const agregat = appliquer(a.apply, liste, r.cleType, ctx)
          liste = agregat.lignes
          if (agregat.elements.length) {
            if (compter) return nombre(liste.length)
            const resultat: Entite = { '@odata.context': contexte(base, prefixe, setNom, `(${agregat.elements.join(',')})`) }
            if (a.compte) resultat['@odata.count'] = liste.length
            const debut = a.skip ?? 0
            resultat.value = liste.slice(debut, a.top === null ? undefined : debut + a.top)
            return reponse(200, JSON.stringify(resultat))
          }
        } catch (e) {
          if (e instanceof ErreurOData) return r.requete.liste?.lues.includes('Apply') ? erreurException(400, e.message, e.interne?.lanceur ?? e.classe, e.interne?.message ?? '') : erreurEnableQuery(e.message, e.interne)
          throw e
        }
      }
      if (eq && a.filtre) liste = liste.filter(e => a.filtre!.ev(e))
      if (compter) return nombre(liste.length)
      const total = liste.length
      const sel = eq && !selectionVide(a.selection) ? a.selection : null
      if (eq) {
        liste = trier(liste, a.tri, a.top !== null || a.skip !== null)
        const debut = a.skip ?? 0
        liste = liste.slice(debut, a.top === null ? undefined : debut + a.top)
      }
      const resultat: Entite = { '@odata.context': contexte(base, prefixe, setNom, sel ? `(${contexteSelection(sel)})` : '') }
      if (eq && a.compte) resultat['@odata.count'] = total
      resultat.value = liste.map(e => faconner(e, sel, r.cleType, ctx))
      return reponse(200, JSON.stringify(resultat))
    }
    if (compter) return nonPermis(methode)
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
      const maintenant = Date.now()
      for (const [champ, valeur] of Object.entries(r.serveur ?? {})) {
        if (proposee[champ] !== null && proposee[champ] !== undefined && proposee[champ] !== '') continue
        proposee[champ] = valeur === 'maintenant' ? versParis(maintenant) : valeur === 'aujourdhui' ? aujourdhuiParis() : valeur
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
    // Identifiant inconnu : ce que l'API publique renvoie réellement (entité vide, ou erreur de la ressource).
    if (!existante && r.vide?.erreur) return reponse(r.vide.erreur.statut, r.vide.erreur.corps, r.vide.erreur.type)
    const a = analyserOptions(options, doubles, r.requete.lire, false, r, ctx)
    if ('status' in a) return a
    return entiteReponse(existante ?? entiteVide(r), r.requete.lire?.eq ? a.selection : null)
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
    for (const [nom, type, nullable, lectureSeule, collection, effaceParNull] of r.champs as Champ[]) {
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
