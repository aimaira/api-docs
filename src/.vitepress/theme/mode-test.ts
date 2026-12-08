// Mode test de « Essayer l'API » : les requêtes ne partent pas, elles sont exécutées dans le navigateur sur des données
// gardées en localStorage. Le comportement reproduit celui de l'API publique, d'après :
//   - /mode-test/modele.json, généré par scripts/reference.mjs depuis le modèle exporté de l'API publique (opérations,
//     champs, types, navigations, options OData lues par chaque action, données obligatoires), l'entité vide que l'API
//     publique renvoie pour un identifiant inconnu (reference/entites-vides.json) et les surcharges vérifiées dans le
//     code (reference/mode-test.json) ;
//   - les règles communes de l'API publique : une écriture refusée répond 200 (Id à -1, sauf surcharge), un PUT remplace
//     l'entité (champ nullable absent ou null conservé, sauf champ effacé par null, non nullable absent remis à sa
//     valeur par défaut), un identifiant inconnu renvoie l'entité vide, une liste qui exige un filtre est vide sans lui ;
//   - ce que la base garde d'une écriture, lu dans les Dal_* et les procédures stockées (champs non stockés, colonnes
//     DATE, chaînes coupées, NULL relu ""), et la suppression logique (DEL_ID) que la lecture par clé voit encore ;
//   - le moteur OData de ./odata.ts pour les options de requête.
// Un écart avec l'API publique est un défaut à corriger, jamais une limite admise.
import { withBase } from 'vitepress'
import {
  ErreurOData, analyserFiltre, analyserSelection, analyserTri, appliquer, aujourdhuiParis, minuitParis, compteOption, contexteSelection,
  decimaliser, entierOption, faconner, preselection, selectionVide, trier, versParis,
  type Champ, type FiltreAction, type Contexte, type Entite, type Filtre, type Navigation, type Selection, type Tri, type TypeInfo, type Valeur,
} from './odata'
import { lierCorps, type ModeleCorps } from './corps'

interface Requete { eq: 0 | 1; lues: string[] }
interface Ressource extends TypeInfo {
  cleType: string
  controleur: string
  ops: { liste: 0 | 1; lire: 0 | 1; creer: 0 | 1; modifier: 0 | 1; supprimer: 0 | 1 }
  actions: Action[]
  cle: [nom: string, type: string]
  lectureParCle?: { champ: string }
  requete: { liste: Requete | null; lire: Requete | null }
  obligatoires: string[]
  vide: { entite?: Entite; erreur?: { statut: number; type: string; corps: string } } | null
  liste?: { filtre?: string[]; parametre?: string }
  // Refus : entité vide (Id -1 ou id), écho, booléen, ou erreur (messagePut pour un PUT ; simple : erreur de
  // Request.CreateErrorResponse, {"error":{"code":"","message":…}} en JSON, au lieu du filtre d'exception) ; neuve :
  // entité Ent_* neuve mappée (chaîne vide, zéro, false ; date et Guid nuls), les champs nuls exceptés (non mappés par GraphV1).
  refus?: { id?: number; echo?: boolean; statut?: number; message?: string; messagePut?: string; simple?: 1; valeur?: Valeur; neuve?: 1; nuls?: string[]; valeurs?: Record<string, Valeur> }
  // Contrôles de l'action avant tout enregistrement, en erreur simple : champ absent ou vide à la création, liste
  // vidée en PUT ; identifiant inconnu en PUT ({cle} remplacé par la clé).
  exige?: { champ: string; message: string; creation?: 1; vide?: 1 }[]
  introuvable?: string
  listeSansFiltre?: { statut?: number; message?: string; champNul?: string }
  listeSansResultat?: { statut: number; message: string; classe: string }
  // Coherent de l'entité, en expression $filter ; clé d'unicité (portée comprise, casse ignorée pour un code de DTO,
  // création seule, champ inchangé accepté en PUT, refus en écho) ; suppressions refusées (ligne liée d'une autre
  // ressource, ou condition sur la ligne) ; champs remplacés par le serveur à la création, valeur reçue comprise.
  coherent?: string
  // Formats contrôlés par Coherent hors expression $filter (mail : Ent_Mail ; iban : Tools.IBAN) ; valeurs reçues
  // transformées par le setter de l'entité, réponse comprise (NORMALISATIONS ; nomUsage : en majuscules, et Nom vide
  // reçoit le nom d'usage) ; champs passés en majuscules par la DAL, à l'enregistrement seulement.
  formats?: Record<string, 'mail' | 'iban'>
  normalise?: Record<string, string>
  stockeMajuscules?: string[]
  // Champ vide après normalisation : la ligne est supprimée (PUT) et une entité neuve renvoyée (Telephone de
  // selection/) ; ou rien n'est écrit et l'entité reçue est renvoyée telle quelle (Note de selection/). Aucun contrôle
  // n'a lieu avant (la DAL est appelée directement).
  videSupprime?: string
  videIgnore?: string
  // Champs recalculés à chaque lecture et dans la réponse d'une écriture (CALCULS).
  calcules?: string
  // Champs que la procédure ne met pas à jour en PUT (la réponse renvoie pourtant la valeur reçue).
  figesEnPut?: string[]
  unique?: { champs: string[]; casse?: 1; creationSeule?: 1; inchange?: string; echo?: 1 }
  refusSuppression?: { ressource?: string; champ?: string; si?: string; supprimesAussi?: 1; message?: string; classe?: string }[]
  remplace?: Record<string, Valeur>
  code?: { champ: string; format: string }
  serveur?: Record<string, Valeur>
  // Ce que la base garde d'une écriture (Dal_* et procédures stockées de GraphV1).
  stockage?: { nonStockes?: string[]; datesSeules?: string[]; coupeEcriture?: 1; coupeLecture?: string[]; finCoupee?: string[] }
  // Suppression logique : la ligne reste lisible par clé (cleVoit) ou en liste (listeVoit).
  suppression?: { cleVoit: 0 | 1; listeVoit: 0 | 1 }
}
interface Modele {
  baseUrl: string
  ressources: Record<string, Ressource>
  types: Record<string, TypeInfo>
  fonctions?: { nom: string; ressource: string; params: string[] }[]
  enums: Record<string, Record<string, number>>
  complexes: Record<string, Champ[]>
}
interface Stockage {
  prochainId: number; compteurs: Record<string, number>; donnees: Record<string, Record<string, Entite>>
  supprimes?: Record<string, Record<string, Entite>>
}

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
  ({ status, statusText: STATUTS[status] ?? '', type: corps === '' ? '' : type, corps: type === JSON_ODATA ? echapper(decimaliser(corps)) : corps })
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
const ECHEC_REQUETE = "Processing of the HTTP request resulted in an exception. Please see the HTTP response returned by the 'Response' property of this exception for details."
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
// Formats contrôlés par les Ent_*.Coherent

// Ent_Mail.IsValidEmail (MyApplication.Ent) : domaine passé par IdnMapping.GetAscii, puis l'expression de la
// documentation .NET, sans casse. Ses conditionnelles (?("")…) et (?(\[)…) deviennent des alternatives gardées par
// une anticipation ; \w et \d y sont Unicode ; $ accepte aussi un saut de ligne final. Adresse vide refusée.
const MAIL = new RegExp(
  `^(?:(?=")(".+?(?<!\\\\)"@)|(?!")(([0-9a-z]((\\.(?!\\.))|[-!#$%&'*+/=?^\`{}|~\\p{L}\\p{Mn}\\p{Nd}\\p{Pc}])*)(?<=[-0-9a-z])@))`
  + `(?:(?=\\[)(\\[(\\p{Nd}{1,3}\\.){3}\\p{Nd}{1,3}\\])|(?!\\[)(([0-9a-z][-0-9a-z]*[0-9a-z]*\\.)+[a-z0-9][-a-z0-9]{0,22}[a-z0-9]))\\n?$`, 'iu')
function estMail(v: string): boolean {
  if (v.trim() === '') return false
  const m = /@(.+)\n?$/.exec(v)
  if (m) {
    // GetAscii : étiquette vide ou de plus de 63 caractères refusée ; domaine non ASCII converti en punycode.
    let domaine = m[1]
    if (/^[\x00-\x7f]*$/.test(domaine)) {
      if (domaine.length > 255 || domaine.split('.').some((l, i, t) => (l === '' && i < t.length - 1) || l.length > 63)) return false
    } else {
      try { domaine = new URL(`http://${domaine}`).hostname } catch { return false }
    }
    v = v.slice(0, m.index) + '@' + domaine
  }
  return MAIL.test(v)
}
// ---------------------------------------------------------------------------------------------------------------------
// Champs calculés par les getters des Ent_* (et l'IL des profils AutoMapper) à chaque lecture

// Math.Round(double, n) de .NET Framework : mise à l'échelle, arrondi au pair, retour à l'échelle.
function arrondi(x: number, n: number): number {
  const p = 10 ** n
  const v = x * p
  const r = Math.abs(v % 1) === 0.5 ? 2 * Math.round(v / 2) : Math.round(v)
  return r / p
}
const nombreOu0 = (v: Valeur) => (typeof v === 'number' ? v : 0)
const nombreOuNull = (v: Valeur) => (typeof v === 'number' ? v : null)
// OperationBalance : « Null » tant qu'aucun indicateur n'a été posé (POST qui n'en envoie aucun).
function libelleOperation(e: Entite, rejet: boolean, recu?: Entite): string {
  if (recu && !['CreditON', 'PaiementON', ...(rejet ? ['RejetON'] : [])].some(c => recu[c] !== null && recu[c] !== undefined)) return 'Null'
  if (e.CreditON) return e.PaiementON ? 'Paiement' : 'Avoir'
  return e.PaiementON ? (rejet && e.RejetON ? 'Rejet' : 'Remboursement') : 'Facture'
}
// Paris, comme les dates que l'émulateur pose (DateTime.Now du serveur).
const dansTroisMois = () => {
  const d = new Date(versParis(Date.now()).slice(0, 19))
  const jour = d.getDate()
  d.setDate(1)
  d.setMonth(d.getMonth() + 3)
  // AddMonths ramène le jour au dernier du mois.
  d.setDate(Math.min(jour, new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate()))
  return d
}
const heureLocale = (v: Valeur) => (typeof v === 'string' ? new Date(v.slice(0, 19)) : null)
type Lecture = 'cle' | 'liste' | 'ecriture'
type Calcul = (e: Entite, lecture: Lecture, donnees: Stockage['donnees'], recu?: Entite) => void
const CALCULS: Record<string, Calcul> = {
  // MoyenneCours, CreditCours (InscriptionCours) ; MoyenneSequence, CreditSequence (InscriptionSequence).
  inscriptionCours: e => {
    const note = nombreOuNull(e.Note) ?? nombreOuNull(e.NoteAvantRattrapage)
    e.NoteRetenu = e.NoteFinale !== null && e.NoteFinale !== undefined ? e.NoteFinale : note === null ? null : note + nombreOu0(e.Bonus)
    e.CreditRetenu = nombreOuNull(e.CreditFinal) ?? nombreOuNull(e.CreditSurcharge) ?? nombreOuNull(e.NbCredits) ?? nombreOuNull(e.CreditAvantRattrapage)
  },
  inscriptionSequence: e => {
    const note = nombreOuNull(e.NoteSurcharge) ?? nombreOuNull(e.Note) ?? nombreOuNull(e.NoteAvantRattrapage)
    e.NoteRetenu = e.NoteFinale !== null && e.NoteFinale !== undefined ? e.NoteFinale : note === null ? null : note + nombreOu0(e.PointsCorrectionNote)
    const credit = nombreOuNull(e.CreditSurcharge) ?? nombreOuNull(e.NbCredits) ?? nombreOuNull(e.CreditAvantRattrapage)
    e.CreditRetenu = e.CreditFinal !== null && e.CreditFinal !== undefined ? e.CreditFinal : credit === null ? null : credit + nombreOu0(e.CreditBonus)
  },
  // Ent_Periode.EnCours : Debut ≤ maintenant + 3 mois < Fin.
  periode: e => {
    const debut = heureLocale(e.Debut), fin = heureLocale(e.Fin), borne = dansTroisMois()
    e.EnCours = !!debut && !!fin && debut <= borne && fin > borne
  },
  // Ent_Partenaire.Display : le pays n'est pas chargé (profondeur 0), son nom reste vide.
  partenaire: e => { e.Display = e.Nom === '_' ? '_' : `${e.Nom ?? ''} ()` },
  echeancierFacturationApprentissage: e => {
    e.MontantTotal = nombreOu0(e.MontantFraisPedagogique) + nombreOu0(e.MontantFraisAnnexe) + nombreOu0(e.MontantPoe)
  },
  // GET_CONVENTION et GET_CONVENTION_BY_CODE (la liste exige le code) : début et fin = min et max des périodes
  // actives de la convention ; une écriture renvoie les valeurs reçues.
  convention: (e, lecture, donnees) => {
    if (lecture === 'ecriture') return
    const periodes = Object.values(donnees.PeriodeConvention ?? {}).filter(p => p.ConventionId === e.Id)
    const extreme = (champ: string, plus: boolean) => periodes.map(p => p[champ]).filter((v): v is string => typeof v === 'string')
      .reduce<string | null>((a, v) => (a === null || (plus ? heureLocale(v)! > heureLocale(a)! : heureLocale(v)! < heureLocale(a)!) ? v : a), null)
    e.DateDebut = extreme('DateDebut', false)
    e.DateFin = extreme('DateFin', true)
  },
  // Ent_BalanceClient : montant et HT déduits l'un de l'autre, arrondis à 4 décimales ; la liste (procédure lue
  // colonne par colonne) rend les valeurs brutes, sans libellé ni référence de dossier.
  balanceClient: (e, lecture, _d, recu) => {
    if (lecture === 'liste') { e.LibelleOperation = null; e.ReferenceDossier = null; return }
    const tva = arrondi(nombreOu0(e.TauxTVA), 4)
    let ttc = nombreOu0(e.Montant), ht = nombreOu0(e.MontantHT)
    if (ttc === 0) ttc = ht * (1 + tva)
    if (ht === 0) ht = ttc / (1 + tva)
    Object.assign(e, { Montant: arrondi(ttc, 4), MontantHT: arrondi(ht, 4), TauxTVA: tva, LibelleOperation: libelleOperation(e, true, recu) })
    if (lecture === 'cle') e.ReferenceDossier = ''
  },
  // Ent_BalanceEnseignant : getters lus dans l'ordre du modèle, qui réécrivent le montant unitaire calculé.
  balanceEnseignant: (e, _l, _d, recu) => {
    const tva = arrondi(nombreOu0(e.TauxTVA), 4)
    let mu = nombreOu0(e.MontantUnitaire), muht = nombreOu0(e.MontantUnitaireHT)
    if (mu === 0) mu = muht * (1 + tva)
    if (muht === 0) muht = mu / (1 + tva)
    const total = mu * nombreOu0(e.Quantite)
    Object.assign(e, {
      MontantUnitaire: arrondi(mu, 4), MontantUnitaireHT: arrondi(muht, 4), TauxTVA: tva,
      Montant: e.CreditON ? total : -1 * total, MontantCredit: e.CreditON ? total : 0, MontantDebit: e.CreditON ? 0 : total,
      MontantTVA: arrondi(mu - muht, 2), OperationId: null, libelleOperation: libelleOperation(e, false, recu),
      // Enseignant non chargé (profondeur 0) : son code est vide.
      CompteC: e.PaiementON ? '' : e.Compte, CompteD: e.PaiementON ? e.Compte : '',
      EstGele: nombreOu0(e.SessionExportComptaId) > 0 || nombreOu0(e.SessionExportVirementId) > 0,
    })
  },
}

// Setters des entités : appliqués quand le corps donne une valeur, la réponse en tient compte.
const sansDiacritiques = (v: string) => v.normalize('NFD').replace(/\p{Mn}/gu, '').normalize('NFC')
// Helper.UpperCaseFirstEachWord : mots séparés par des espaces puis par des tirets, « - » isolé retiré, première lettre
// en majuscule.
const majusculeInitiale = (m: string) => m.charAt(0).toUpperCase() + m.slice(1)
const premieresMajuscules = (v: string) => v.toLowerCase().trim().split(' ').filter(m => m !== '' && m !== '-').map(majusculeInitiale).join(' ')
  .trim().split('-').filter(m => m !== '').map(majusculeInitiale).join('-')
const NORMALISATIONS: Record<string, (v: string) => string> = {
  majuscules: v => v.toUpperCase(),
  minuscules: v => v.toLowerCase(),
  // MyApplication.Entities.Ent_Mail.Adresse.
  adresseMail: v => sansDiacritiques(v).toLowerCase().replaceAll(' ', ''),
  // Link.Entities.Ent_Telephone.Numero : espaces retirés, 0 initial remplacé par +33.
  telephone: v => { const t = v.replaceAll(' ', ''); return t.startsWith('0') ? `+33${t.slice(1)}` : t },
  prenom: premieresMajuscules,
  sansEspaces: v => v.replaceAll(' ', ''),
}
// Tools.IBAN.EstIBANValue : 14 à 34 caractères espaces compris, puis clé modulo 97 sans les espaces (lettres = 10 à 35).
function estIban(v: string): boolean {
  if (v.length < 14 || v.length > 34) return false
  const iban = v.replaceAll(' ', '')
  let reste = 0
  for (let i = 0; i < iban.length; i++) {
    const c = iban[(i + 4) % iban.length]
    let chiffres: string
    if (c >= '0' && c <= '9') chiffres = c
    else if (/[A-Za-z]/.test(c)) chiffres = String(c.toUpperCase().charCodeAt(0) - 55)
    else return false
    for (const d of chiffres) reste = (reste * 10 + Number(d)) % 97
  }
  return reste === 1
}
const FORMATS: Record<string, (v: string) => boolean> = { mail: estMail, iban: estIban }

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
  avantEnableQuery?: (a: Analyse) => ReponseTest | null, type = r.cleType): ReponseTest | Analyse {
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
    Filter: () => { unique('$filter'); if (options.has('$filter')) a.filtre = analyserFiltre(options.get('$filter')!, type, ctx) },
    OrderBy: () => { unique('$orderby'); if (options.has('$orderby')) a.tri = analyserTri(options.get('$orderby')!, type, ctx) },
    SelectExpand: () => {
      unique('$select', '$expand')
      if (options.has('$select') || options.has('$expand')) {
        const vide = (n: string) => (options.get(n)?.trim() ? options.get(n)! : null)
        a.selection = analyserSelection(vide('$select'), vide('$expand'), type, ctx)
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
      return erreurException(400, ECHEC_REQUETE, 'Microsoft.AspNet.OData.EnableQueryAttribute')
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

// Clé d'une entité dans l'URL, selon le type de la clé : 12, 12L, Id=12 (espaces tolérés) ; Guid sans guillemets.
// null : clé illisible. `segment` : clé écrite en segment (/Set/12), qui n'admet ni suffixe L ni nom.
function lireCle(texte: string, type: string, segment = false): string | null {
  if (type === 'Guid') {
    const g = new RegExp(`^\\s*${segment ? '' : '(?:\\w+\\s*=\\s*)?'}([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})\\s*$`, 'i').exec(texte)
    return g ? g[1].toLowerCase() : null
  }
  const m = (segment ? /^\s*(\d+)\s*$/ : /^\s*(?:\w+\s*=\s*)?(\d+)(l)?\s*$/i).exec(texte)
  return m ? String(Number(m[1])) : null
}

// corpsLu : l'action lit le corps reçu avant (« avant ») ou après (« apres ») son premier contrôle ; un corps null y
// lève alors une NullReferenceException.
// renvoieCorps : l'action renvoie le corps reçu (DTO rempli à la main) ; refusId : Id de l'entité neuve qu'elle renvoie
// pour un refus (return new Modele { Id = -1 }).
// corpsGet : paramètre d'un GET lu dans le corps ; filtres : valeurs que l'action cherche dans $filter, dans l'ordre.
interface Action {
  nom: string; verbes: string[]; params: string[]; collection: 0 | 1; eq: 0 | 1; lues: string[]; corpsLu?: 'avant' | 'apres'
  renvoieCorps?: 1; refusId?: number; corpsGet?: string; filtres?: FiltreAction[]
  // Champs nullables dont l'action lit .Value avant tout contrôle : absents ou null, InvalidOperationException.
  valeursLues?: string[]
  // Retour qui n'est pas une entité : void (204 sans corps), booléen (succès) ou long (Id, -1 pour un refus).
  retour?: 'void' | 'Edm.Boolean' | 'Edm.Int64' | 'Edm.Int32' | 'Edm.String' | 'Edm.Guid'
}
type Genre = 'entityset' | 'key' | '$count' | 'navigation' | 'property' | 'unresolved' | 'function'
interface Segment { genre: Genre; nom?: string; cle?: string; nav?: Navigation }

export async function executer(methode: string, url: string, corps?: string): Promise<ReponseTest> {
  const m = await chargerModele()
  await delai()

  const u = new URL(url)
  const base = m.baseUrl.replace(/\/+$/, '')
  let chemin: string[]
  try { chemin = decodeURIComponent(u.pathname).replace(/^\/+/, '').split('/') } catch { return introuvable() }
  const racine = new URL(base).pathname.replace(/^\/+/, '').split('/').filter(Boolean)
  const parties = chemin.slice(racine.length)
  while (parties.length && parties[parties.length - 1] === '') parties.pop()

  // ---- Chemin OData : ensemble (préfixe de route compris), clé, $count, navigation, fonction. Noms sans la casse.
  let prefixe: string | null = null
  if (['selection', 'messages'].includes(parties[0]?.toLowerCase())) prefixe = parties.shift()!.toLowerCase()
  const tete = /^([^(]+)(?:\((.*)\))?$/s.exec(parties.shift() ?? '')
  if (!tete) return introuvable()
  const cleCherchee = (prefixe ? `${prefixe}/${tete[1]}` : tete[1]).toLowerCase()
  const cle = Object.keys(m.ressources).find(k => k.toLowerCase() === cleCherchee)
  if (!cle) return introuvable()
  const r = m.ressources[cle]
  const setNom = cle.replace(/^\w+\//, '')
  const [nomCle, typeCle] = r.cle
  const infoDe = (type: string): TypeInfo | undefined => Object.values(m.ressources).find(x => x.cleType === type) ?? m.types?.[type]

  const segments: Segment[] = [{ genre: 'entityset', nom: setNom }]
  if (tete[2] !== undefined) {
    const k = lireCle(tete[2], typeCle)
    if (k === null) return introuvable()
    segments.push({ genre: 'key', cle: k })
  }
  // Type et nature de ce que désigne le chemin à ce point.
  let courant = { type: r.cleType, collection: tete[2] === undefined }
  for (const partie of parties) {
    const dernier = segments[segments.length - 1].genre
    if (partie === '$count') {
      // $count sur une entité : le chemin n'est pas analysable (page 404 d'IIS).
      if (!courant.collection) return introuvable()
      segments.push({ genre: '$count' })
      continue
    }
    if (courant.collection) {
      const k = lireCle(partie, courant.type === r.cleType ? typeCle : 'Int64', true)
      if (k !== null && dernier !== '$count') { segments.push({ genre: 'key', cle: k }); courant = { ...courant, collection: false }; continue }
      // Fonction liée à la collection de l'ensemble : Cours/GetByDepartementId(departementId=1).
      const f = /^(?:GraphV1\.)?(\w+)\((.*)\)$/s.exec(partie)
      const fonction = f && dernier === 'entityset' ? m.fonctions?.find(x => x.ressource === cle && x.nom.toLowerCase() === f[1].toLowerCase()) : undefined
      if (fonction) {
        const args = Object.fromEntries(f![2].split(',').filter(Boolean).map(a => a.split('=').map(x => x.trim())))
        if (fonction.params.some(p => !(p in args))) return introuvable()
        segments.push({ genre: 'function', nom: fonction.nom })
        continue
      }
      if (dernier === 'entityset') return introuvable()
      segments.push({ genre: 'unresolved', nom: partie })
      continue
    }
    // Sur une entité : navigation, propriété ou nom inconnu. Une navigation peut porter sa clé : Cartes(1).
    const info = infoDe(courant.type)
    const n = /^([^(]+)(?:\((.*)\))?$/s.exec(partie)
    const nom = n?.[1] ?? partie
    const navNom = Object.keys(info?.navigations ?? {}).find(x => x.toLowerCase() === nom.toLowerCase())
    if (navNom) {
      const nav = info!.navigations[navNom]
      segments.push({ genre: 'navigation', nom: navNom, nav })
      courant = { type: nav.type, collection: !!nav.collection }
      if (n?.[2] !== undefined) { segments.push({ genre: 'key', cle: n[2] }); courant = { ...courant, collection: false } }
      continue
    }
    const champ = info?.champs.find(c => c[0].toLowerCase() === nom.toLowerCase())
    segments.push({ genre: champ ? 'property' : 'unresolved', nom })
    courant = { type: '', collection: false }
  }
  const gabarit = `~/${segments.map(x => x.genre).join('/')}`

  const { options, double, doubles } = lireOptions(u.search)
  if (double) return introuvable()

  const s = lire()
  const table = (s.donnees[cle] ??= {})
  // Lignes supprimées logiquement (DEL_ID) : GraphV1 les relit encore par clé, et parfois en liste.
  const supprimes = ((s.supprimes ??= {})[cle] ??= {})
  const trouver = (k: string): Entite | undefined => table[k] ?? (r.suppression?.cleVoit ? supprimes[k] : undefined)
  const lignes = () => [...Object.values(table), ...(r.suppression?.listeVoit ? Object.values(supprimes) : [])]
  // Champs calculés par les getters de l'entité : sur une copie, la ligne stockée garde ses valeurs reçues.
  const calculer = (e: Entite, lecture: Lecture, recu?: Entite): Entite => {
    const f = r.calcules ? CALCULS[r.calcules] : undefined
    if (!f) return e
    const c = { ...e }
    f(c, lecture, s.donnees, recu)
    return c
  }
  const enregistrer = (k: string, e: Entite) => { if (k in supprimes && !(k in table)) supprimes[k] = e; else table[k] = e }
  const champs = new Map(r.champs.map(c => [c[0], c]))

  // Accès au modèle et aux données pour le moteur OData.
  const parCleType = new Map<string, TypeInfo>()
  for (const res of Object.values(m.ressources)) parCleType.set(res.cleType, res)
  for (const [k, t] of Object.entries(m.types ?? {})) parCleType.set(k, t)
  const parType = new Map(Object.values(m.ressources).map(res => [res.cleType, res]))
  const naviguer = (e: Entite, nav: Navigation, nom?: string): Entite | Entite[] | null => {
    // Entité vide capturée avec ses navigations développées d'office (AutoExpand) : GraphV1 les remplit aussi pour un
    // identifiant inconnu (Parametres d'un Programme tirés de la configuration du client).
    if (vides.has(e) && nom && e[nom] !== undefined && e[nom] !== null) return e[nom] as Entite | Entite[]
    if (vides.has(e) || !nav.cible || !nav.fk) {
      // Entité vide, ou navigation que les données du mode test ne relient pas : liste vide, ou entité vide du type.
      const t = parCleType.get(nav.type)
      return nav.collection ? [] : vides.has(e) && t ? videDuType(t, parType.get(nav.type)) : null
    }
    const cibles = s.donnees[nav.cible] ?? {}
    if (nav.collection) return Object.values(cibles).filter(c => c[nav.fk!] === e.Id)
    return cibles[String(e[nav.fk])] ?? null
  }
  const ctx: Contexte = { typeDe: k => parCleType.get(k), naviguer }

  // ---- Choix de l'action, par les conventions de routage d'OData : noms candidats dans l'ordre, verbe, puis
  // paramètres tous fournis (clé de la route, chaîne de requête, corps pour POST et PUT).
  const requete = new Map([...options].filter(([k]) => !k.startsWith('$')).map(([k, v]) => [k.toLowerCase(), v]))
  const choisir = (noms: string[], parCle: boolean): Action | null => {
    for (const nom of noms) {
      for (const a of r.actions.filter(x => x.nom.toLowerCase() === nom.toLowerCase() && x.verbes.includes(methode))) {
        const corpsParam = ['POST', 'PUT', 'PATCH'].includes(methode) ? a.params.filter(p => p !== 'key').pop() : a.corpsGet
        // Sur une route à clé, l'action doit la prendre ; ailleurs, elle ne peut pas.
        if (parCle !== a.params.includes('key')) continue
        if (a.params.every(p => p === 'key' || requete.has(p.toLowerCase()) || p === corpsParam)) return a
      }
    }
    return null
  }
  const verbe = methode.charAt(0) + methode.slice(1).toLowerCase()
  // Clé lue dans la chaîne de requête par une action qui ne la prend pas dans la route (TypeSignature : ?id=1).
  const cleRequete = (a: Action) => {
    const p = a.params.find(x => x !== 'key' && requete.has(x.toLowerCase()))
    return p ? lireCle(requete.get(p.toLowerCase())!, typeCle) : null
  }

  // Corps lié comme Web API OData le lie au paramètre de l'action : null, sans erreur, quand il ne sait pas le lier
  // (JSON invalide, champ inconnu, valeur du mauvais type…). Les dates arrivent à l'heure de Paris.
  const modeleCorps: ModeleCorps = {
    typeDe: k => parCleType.get(k),
    assignables: t => [...new Set([t, ...[...parCleType.values()].filter(x => x.herites && t in x.herites).map(x => x.type)])],
    enumDe: n => m.enums[n],
    complexeDe: n => m.complexes[n],
  }
  const lireCorps = () => lierCorps(corps ?? '', r.cleType, modeleCorps)
  // Action qui lit un corps null : NullReferenceException passée par le filtre d'exception.
  const corpsNull = () => erreurException(400, 'Object reference not set to an instance of an object.', r.controleur)
  // Erreur de Request.CreateErrorResponse : elle ne passe pas par le filtre d'exception.
  const erreurSimple = (message: string) => reponse(400, JSON.stringify({ error: { code: '', message } }))
  // Contrôles de l'action sur le corps reçu, avant le mapping : .Value d'un nullable absent, champs exigés.
  const controlerCorps = (lu: Entite, action: Action, creation: boolean): ReponseTest | null => {
    if (action.valeursLues?.some(c => lu[c] === null || lu[c] === undefined))
      return erreurException(400, 'Nullable object must have a value.', 'System.ThrowHelper')
    for (const x of r.exige ?? []) {
      const v = lu[x.champ]
      const vide = Array.isArray(v) && v.length === 0
      if (creation ? x.creation && (v === null || v === undefined || v === '' || vide) : x.vide && vide) return erreurSimple(x.message)
    }
    return null
  }

  // Modèle reçu écrit sur l'entité par le mapping de GraphV1 : champ ignoré à l'écriture conservé ; champ recopié sans
  // condition (ForPath) effacé s'il est absent ou null ; champ nullable null conservé (IgnoreSourceWhenNull), sauf champ
  // effacé par null (Delta<T>) ; champ non nullable absent remis à sa valeur par défaut ; Nom et Code coupés, null en "".
  const appliquerCorps = (depart: Entite, recu: Entite): Entite => {
    const e: Entite = { ...depart }
    for (const [nom, type, nullable, lectureSeule, collection, effaceParNull, effaceSiAbsent, ignore, coupe] of r.champs) {
      if (nom === nomCle || nom === 'Id' || lectureSeule || ignore) continue
      const present = nom in recu
      let v: Valeur
      if (present && (recu[nom] !== null || effaceParNull || effaceSiAbsent)) v = recu[nom]
      else if (effaceSiAbsent) v = null
      else if (!nullable && !collection && !present) v = defautType(type, false, false)
      else continue
      if (coupe) v = typeof v === 'string' ? v.trim() : ''
      else if (v === null && effaceSiAbsent) v = r.vide?.entite?.[nom] ?? defautType(type, !!nullable, !!collection)
      e[nom] = v
    }
    return e
  }

  // Ligne telle que la base la garde et la relit : champ non stocké remis à vide, colonne DATE sans l'heure, chaîne
  // coupée par la couche d'accès (NULL relu "").
  const maintenant = Date.now()
  const valeurServeur = (v: Valeur) => v === 'maintenant' ? versParis(maintenant) : v === 'aujourdhui' ? aujourdhuiParis() : v === 'guid' ? crypto.randomUUID() : v
  const stocker = (e: Entite): Entite => {
    const st = r.stockage
    const v: Entite = { ...e }
    for (const c of r.stockeMajuscules ?? []) if (typeof v[c] === 'string') v[c] = (v[c] as string).toUpperCase()
    if (!st) return v
    for (const [nom, type, nullable, , collection] of r.champs) {
      if (st.nonStockes?.includes(nom)) { v[nom] = r.vide?.entite?.[nom] ?? defautType(type, !!nullable, !!collection); continue }
      if (st.datesSeules?.includes(nom) && typeof v[nom] === 'string') v[nom] = minuitParis((v[nom] as string).slice(0, 10))
      if (type !== 'String') continue
      let t = v[nom]
      if (st.coupeEcriture && typeof t === 'string') t = t.trim()
      if (st.coupeLecture?.includes(nom)) t = typeof t === 'string' ? t.trim() : ''
      else if (st.finCoupee?.includes(nom)) t = typeof t === 'string' ? t.trimEnd() : ''
      v[nom] = t
    }
    return v
  }

  // Modèle tel qu'une action le reçoit : champ absent à sa valeur par défaut (null, 0, false).
  const modeleRecu = (recu: Entite): Entite => Object.fromEntries(r.champs.map(([nom, type, nullable, , collection]) =>
    [nom, nom in recu ? recu[nom] : collection ? null : defautType(type, !!nullable, false)]))

  // Entité Ent_* neuve mappée : chaîne vide, zéro, false ; date et Guid nuls, comme les champs non mappés (nuls).
  const entiteNeuve = (nuls?: string[]): Entite => Object.fromEntries(r.champs.map(([nom, type, , , collection]) => [nom, nuls?.includes(nom) ? null
    : collection ? [] : type === 'String' ? '' : type === 'Boolean' ? false : typeof defautType(type, false, false) === 'number' ? 0 : null]))
  const estVide = (e: Entite, champ?: string) => !!champ && (e[champ] === null || e[champ] === undefined || e[champ] === '')

  // Écriture refusée : entité vide avec l'Id du refus (-1, ou l'Id propre à la ressource), ou entité reçue renvoyée
  // telle quelle (echo) ; erreur ou booléen pour les actions qui répondent autrement ; entité neuve (new Modele) pour
  // les actions qui la renvoient elles-mêmes.
  const refuser = (proposee: Entite, action?: Action): ReponseTest => {
    const f = r.refus ?? {}
    if (f.statut) {
      const message = (methode === 'PUT' && f.messagePut) || f.message || ''
      return f.simple ? erreurSimple(message) : erreurException(f.statut, message, r.controleur)
    }
    if ('valeur' in f) return reponse(200, JSON.stringify({ '@odata.context': `${base}/$metadata#Edm.Boolean`, value: f.valeur }))
    if (!r.refus && action?.refusId !== undefined) return entiteReponse({ ...modeleRecu({}), Id: action.refusId })
    if (!f.echo && f.id === undefined && r.vide?.erreur) return reponse(r.vide.erreur.statut, r.vide.erreur.corps, r.vide.erreur.type)
    const e = f.echo ? proposee : f.neuve ? entiteNeuve(f.nuls) : entiteVide(r)
    for (const [champ, v] of Object.entries(f.valeurs ?? {})) e[champ] = valeurServeur(v)
    const id = f.id ?? (f.echo ? e.Id : -1)
    return reponse(200, JSON.stringify({ '@odata.context': contexte(base, prefixe, setNom, '/$entity'), ...faconner(e, null, r.cleType, ctx), Id: id }))
  }

  // Setters de l'entité appliqués au modèle reçu (normalise).
  const normaliser = (e: Entite) => {
    for (const [c, n] of Object.entries(r.normalise ?? {})) {
      if (typeof e[c] !== 'string') continue
      if (n !== 'nomUsage') { e[c] = NORMALISATIONS[n](e[c] as string); continue }
      e[c] = (e[c] as string).toUpperCase()
      if (!e.Nom) e.Nom = e[c]
    }
  }
  // Navigation exigée (Campus d'Enseignant) : contrôlée à la création seulement, la ligne enregistrée ne la porte pas.
  const manque = (e: Entite, avant?: Entite) => r.obligatoires.filter(n => {
    if (avant && !champs.has(n)) return false
    const v = e[n]
    return v === undefined || v === null || v === '' || (champs.get(n)?.[1] === 'Int64' && /Id$/.test(n) && v === 0)
  })

  // Contrôles d'une écriture : champs obligatoires, Coherent de l'entité (expression $filter de mode-test.json), unicité
  // parmi les lignes actives (la ligne elle-même exclue). « echo » : l'action renvoie alors l'entité reçue, non enregistrée.
  // avant : la ligne remplacée par un PUT.
  const invalide = (e: Entite, avant?: Entite): 'refus' | 'echo' | null => {
    if (manque(e, avant).length) return 'refus'
    if (r.coherent && !analyserFiltre(r.coherent, r.cleType, ctx).ev(e)) return 'refus'
    for (const [champ, format] of Object.entries(r.formats ?? {})) if (!FORMATS[format](typeof e[champ] === 'string' ? e[champ] as string : '')) return 'refus'
    const u = r.unique
    if (!u || (u.creationSeule && avant) || (u.inchange && avant && avant[u.inchange] === e[u.inchange])) return null
    // Code d'Ent_* : coupé des deux côtés ; code d'un DTO (casse ignorée) : reçu tel quel, stocké coupé.
    const norme = (v: Valeur, recu: boolean) => {
      if (typeof v !== 'string') return v
      const t = recu && u.casse ? v : v.trim()
      return u.casse ? t.toLowerCase() : t
    }
    const doublon = Object.values(table).some(x => String(x[nomCle]) !== String(e[nomCle]) && u.champs.every(c => norme(x[c], false) === norme(e[c], true)))
    return doublon ? (u.echo ? 'echo' : 'refus') : null
  }
  const refuserSi = (raison: 'refus' | 'echo', e: Entite, action: Action) =>
    raison === 'echo' ? entiteReponse({ ...e, [nomCle]: e[nomCle] ?? 0 }) : refuser(e, action)

  // Sélection de la réponse : $select / $expand quand EnableQuery les applique, navigations [AutoExpand] toujours.
  const selectionDe = (a: Analyse, action: Requete | null, type: string): Selection | null => {
    if (!action?.eq) return null
    const sel = a.selection ? { ...a.selection, developpements: [...a.selection.developpements] } : analyserSelection(null, null, type, ctx)
    const autos = analyserSelection(null, null, type, ctx, true).developpements.filter(d => !sel.developpements.some(x => x.nom === d.nom))
    sel.developpements.unshift(...autos)
    return selectionVide(sel) ? null : sel
  }
  // Contexte : `cible` (ensemble ou chemin contenu), la sélection, puis le suffixe d'une entité seule.
  const contexteDe = (cible: string, sel: Selection | null, entite: boolean) =>
    contexte(base, prefixe, `${cible}${sel ? `(${contexteSelection(sel)})` : ''}${entite ? '/$entity' : ''}`)

  // Réponse d'une entité seule, façonnée par $select / $expand.
  const entiteReponse = (e: Entite, sel: Selection | null = null, cible = setNom, type = r.cleType) =>
    reponse(200, JSON.stringify({ '@odata.context': contexteDe(cible, sel, true), ...faconner(e, sel, type, ctx) }))
  // Contexte d'une navigation : chemin contenu (#Set(1)/Nav), ensemble lié, ou type seul (null).
  const cibleNavigation = (nav: Navigation, nomNav: string, k: string) => {
    if (nav.contenue) return `${setNom}(${k})/${nomNav}`
    if (nav.lie) return nav.lie.replace(/^\w+\//, '')
    return null
  }

  // Liste : options de l'action, filtre exigé, $apply, $count, tri, pagination, sélection.
  const repondreListe = (depart: Entite[], action: Action, cible: string | null, type: string, compter: boolean, exigences: boolean): ReponseTest => {
    let liste = depart
    let listeFiltree = false
    const exiger = (a: Analyse): ReponseTest | null => {
      listeFiltree = true
      if (!exigences) return null
      // Sans la valeur attendue, la liste déclarée (pages.json) est vide, ou BadRequest() sans message : corps vide.
      const sansFiltre = () => {
        const f = r.listeSansFiltre
        if (f?.statut) return f.message ? erreurException(f.statut, f.message, r.controleur) : reponse(f.statut, '')
        // États modèles d'EtatConvention (LST_ETAT_CONVENTION sans @PTP_ID) : les lignes où le champ est nul.
        liste = f?.champNul ? liste.filter(e => e[f.champNul!] === null || e[f.champNul!] === undefined) : []
        return null
      }
      if (r.liste?.parametre) {
        const parametre = requete.get(r.liste.parametre.toLowerCase())
        if (!parametre) return sansFiltre()
        const champ = `${r.liste.parametre.charAt(0).toUpperCase()}${r.liste.parametre.slice(1)}`
        liste = liste.filter(e => e[champ] === Number(parametre))
        return null
      }
      // L'action charge les lignes de la première valeur que ses assistants trouvent dans $filter.
      let garde: ((e: Entite) => boolean) | null = null
      for (const f of action.filtres ?? []) if ((garde = preselection(f, a.filtre, parType.get(type) ?? r))) break
      if (!garde) return r.liste || r.listeSansFiltre ? sansFiltre() : null
      // Recherche par code (First) : une exception si le code n'existe pas.
      if (r.listeSansResultat && !liste.some(garde)) {
        const f = r.listeSansResultat
        return erreurException(f.statut, f.message, f.classe)
      }
      liste = liste.filter(garde)
      return null
    }
    const a = analyserOptions(options, doubles, action, true, parType.get(type) ?? r, ctx, exiger, type)
    if ('status' in a) return a
    if (!listeFiltree) { const err = exiger(a); if (err) return err }
    const eq = !!action.eq
    const nomContexte = cible ?? `Collection(GraphV1.${parCleType.get(type)?.type ?? type})`

    if (eq && a.apply !== null) {
      try {
        const agregat = appliquer(a.apply, liste, type, ctx)
        liste = agregat.lignes
        if (agregat.elements.length) {
          if (compter) return nombre(liste.length)
          const resultat: Entite = { '@odata.context': contexte(base, prefixe, `${nomContexte}(${agregat.elements.join(',')})`) }
          if (a.compte) resultat['@odata.count'] = liste.length
          const debut = a.skip ?? 0
          resultat.value = liste.slice(debut, a.top === null ? undefined : debut + a.top)
          return reponse(200, JSON.stringify(resultat))
        }
      } catch (e) {
        if (e instanceof ErreurOData) return action.lues.includes('Apply') ? erreurException(400, e.message, e.interne?.lanceur ?? e.classe, e.interne?.message ?? '') : erreurEnableQuery(e.message, e.interne)
        throw e
      }
    }
    if (eq && a.filtre) liste = liste.filter(e => a.filtre!.ev(e))
    if (compter) return nombre(liste.length)
    const total = liste.length
    const sel = selectionDe(a, action, type)
    if (eq) {
      liste = trier(liste, a.tri, a.top !== null || a.skip !== null)
      const debut = a.skip ?? 0
      liste = liste.slice(debut, a.top === null ? undefined : debut + a.top)
    }
    // Liste d'un type sans ensemble : #Collection(GraphV1.Cours), sans sélection.
    const resultat: Entite = { '@odata.context': cible ? contexteDe(cible, sel, false) : contexte(base, prefixe, nomContexte) }
    if (eq && a.compte) resultat['@odata.count'] = total
    resultat.value = liste.map(e => faconner(e, sel, type, ctx))
    return reponse(200, JSON.stringify(resultat))
  }

  // Entité seule lue par une action : options de l'action, puis sélection. Sans ensemble : contexte #GraphV1.Type.
  const repondreEntite = (e: Entite, action: Action, cible: string | null, type: string): ReponseTest => {
    const a = analyserOptions(options, doubles, action, false, parType.get(type) ?? r, ctx, undefined, type)
    if ('status' in a) return a
    const sel = selectionDe(a, action, type)
    if (cible === null) return reponse(200, JSON.stringify({ '@odata.context': contexte(base, prefixe, `GraphV1.${parCleType.get(type)?.type ?? type}`), ...faconner(e, sel, type, ctx) }))
    return entiteReponse(e, sel, cible, type)
  }
  const pasDeConvention = () => reponse(404, JSON.stringify({
    error: {
      code: '', message: `No HTTP resource was found that matches the request URI '${url}'.`,
      innererror: { message: `No routing convention was found to select an action for the OData path with template '${gabarit}'.`, type: '', stacktrace: '' },
    },
  }))

  // Action d'écriture qui ne renvoie pas d'entité : la réponse d'entité devient 204 (void) ou une valeur primitive. Les
  // erreurs (4xx) et une valeur déjà primitive (refus d'une action booléenne) restent telles quelles.
  const retourPrimitif = (action: Action, rep: ReponseTest): ReponseTest => {
    if (!action.retour || (methode !== 'POST' && methode !== 'PUT') || rep.status !== 200 || !rep.corps.includes('/$entity"')) return rep
    if (action.retour === 'void') return reponse(204, '')
    const e = JSON.parse(rep.corps) as Entite
    const id = typeof e[nomCle] === 'number' ? (e[nomCle] as number) : -1
    const valeur = action.retour === 'Edm.Boolean' ? id > 0 : action.retour === 'Edm.Int64' || action.retour === 'Edm.Int32' ? (id > 0 ? id : -1) : null
    if (valeur === null) return rep
    return reponse(200, JSON.stringify({ '@odata.context': `${base}/$metadata#${action.retour}`, value: valeur }))
  }
  // PUT ou DELETE d'une entité désignée par sa clé.
  const ecrireEntite = (k: string, action: Action): ReponseTest => {
    const existante = trouver(k)
    if (methode === 'DELETE') {
      // Suppression refusée (CanDelete) : exception (400) ou rien de supprimé (204), selon l'action.
      for (const f of existante ? r.refusSuppression ?? [] : []) {
        const lies = (t: Record<string, Entite> | undefined) => Object.values(t ?? {}).some(x => x[f.champ!] === existante[nomCle])
        const bloque = (!f.si || analyserFiltre(f.si, r.cleType, ctx).ev(existante))
          && (!f.ressource || lies(s.donnees[f.ressource]) || (!!f.supprimesAussi && lies(s.supprimes?.[f.ressource])))
        if (bloque) return f.message ? erreurException(400, f.message, f.classe ?? r.controleur) : reponse(204, '', '')
      }
      if (r.suppression && k in table) supprimes[k] = table[k]
      delete table[k]
      ecrire(s)
      return reponse(204, '', '')
    }
    const lu = lireCorps()
    if (lu === null && action.corpsLu === 'avant') return corpsNull()
    // Action qui renvoie le corps reçu : DTO rempli de tous ses champs, refus en entité neuve (identifiant inconnu compris).
    if (action.renvoieCorps && lu !== null) {
      const recu = { ...modeleRecu(lu), [nomCle]: typeCle === 'Guid' ? k : Number(k) }
      if (!existante) return refuser(recu, action)
      const raison = invalide(recu, existante)
      if (raison) return refuserSi(raison, recu, action)
      enregistrer(k, stocker(recu))
      ecrire(s)
      return entiteReponse(recu)
    }
    // Identifiant inconnu : l'action répond ce qu'elle a lu, comme une lecture de cet identifiant.
    if (!existante) {
      if (r.introuvable) return erreurSimple(r.introuvable.replace('{cle}', k))
      if (r.vide?.erreur) return reponse(r.vide.erreur.statut, r.vide.erreur.corps, r.vide.erreur.type)
      return entiteReponse(entiteVide(r))
    }
    if (lu === null) {
      if (action.corpsLu === 'apres') return corpsNull()
      if (r.exige?.length || action.valeursLues) return corpsNull()
      // Mapper.Map(null, entité) ne change rien : l'entité est enregistrée telle quelle.
      return entiteReponse(existante)
    }
    const erreurCorps = controlerCorps(lu, action, false)
    if (erreurCorps) return erreurCorps
    // L'entité est remplacée par le modèle reçu, puis contrôlée comme à la création.
    const modifiee = appliquerCorps(existante, lu)
    modifiee[nomCle] = typeCle === 'Guid' ? k : Number(k)
    normaliser(modifiee)
    if (estVide(modifiee, r.videSupprime)) {
      if (r.suppression) supprimes[k] = table[k]
      delete table[k]
      ecrire(s)
      return entiteReponse({ ...entiteNeuve(), [nomCle]: 0 })
    }
    if (estVide(modifiee, r.videIgnore)) return entiteReponse(modifiee)
    const raison = invalide(modifiee, existante)
    if (raison) return refuserSi(raison, modifiee, action)
    enregistrer(k, stocker({ ...modifiee, ...Object.fromEntries((r.figesEnPut ?? []).map(c => [c, existante[c]])) }))
    ecrire(s)
    return entiteReponse(calculer(modifiee, 'ecriture'))
  }

  // ---- Navigation /Ressource(1)/Navigation[/$count] : action Get<Nav>From<Type> ou Get<Nav>.
  if (gabarit === '~/entityset/key/navigation' || gabarit === '~/entityset/key/navigation/$count') {
    const { nom: nomNav, nav } = segments[2] as Required<Pick<Segment, 'nom' | 'nav'>>
    if (methode !== 'GET') return pasDeConvention()
    const action = choisir([`Get${nomNav}From${r.type}`, `Get${nomNav}`], true)
    if (!action) return pasDeConvention()
    const k = segments[1].cle!
    const source = trouver(k) ?? entiteVide(r)
    const valeur = naviguer(source, nav, nomNav)
    const cible = cibleNavigation(nav, nomNav, k)
    const compter = gabarit.endsWith('$count')
    if (nav.collection) return repondreListe((valeur as Entite[] | null) ?? [], action, cible, nav.type, compter, false)
    if (compter) return pasDeConvention()
    const t = parCleType.get(nav.type)
    return repondreEntite((valeur as Entite | null) ?? (t ? videDuType(t, parType.get(nav.type)) : {}), action, cible, nav.type)
  }

  // ---- Fonction liée à la collection : contexte #Collection(GraphV1.Type). Les données du mode test ne relient
  // pas les lignes à ses paramètres : liste vide.
  if (gabarit === '~/entityset/function') {
    if (methode !== 'GET') return pasDeConvention()
    const action = r.actions.find(x => x.nom === segments[1].nom && x.verbes.includes('GET'))
    if (!action) return pasDeConvention()
    return repondreListe([], action, null, r.cleType, false, false)
  }

  if (gabarit !== '~/entityset' && gabarit !== '~/entityset/$count' && gabarit !== '~/entityset/key') return pasDeConvention()

  // ---- Collection /Ressource et /Ressource/$count : Get<Ensemble> ou Get, Post<Type> ou Post.
  if (gabarit !== '~/entityset/key') {
    const compter = gabarit === '~/entityset/$count'
    if (methode === 'GET') {
      const action = choisir([`Get${setNom}`, 'Get'], false)
      if (!action) return sansAction(url, setNom)
      // Paramètre lu dans le corps : un GET n'en a pas, Web API échoue à le lier avant d'appeler l'action.
      if (action.corpsGet) return erreurException(400, ECHEC_REQUETE, 'System.Web.Http.ModelBinding.FormatterParameterBinding')
      // Action de liste qui lit une clé dans la chaîne de requête (TypeSignature : ?id=1) : une entité.
      if (!action.collection) {
        const k = cleRequete(action)
        return repondreEntite((k !== null && trouver(k)) || entiteVide(r), action, setNom, r.cleType)
      }
      return repondreListe(lignes().map(e => calculer(e, 'liste')), action, setNom, r.cleType, compter, true)
    }
    if (compter) return nonPermis(methode)
    if (methode === 'POST') {
      const action = choisir([`Post${r.type}`, 'Post'], false)
      if (!action) return nonPermis(methode)
      return retourPrimitif(action, (() => {
      const lu = lireCorps()
      if (lu === null && action.corpsLu === 'avant') return corpsNull()
      const erreurCorps = lu === null ? null : controlerCorps(lu, action, true)
      if (erreurCorps) return erreurCorps
      if (action.renvoieCorps && lu !== null) {
        const recu = modeleRecu(lu)
        const raison = invalide(recu)
        if (raison) return refuserSi(raison, recu, action)
        const id = typeCle === 'Guid' ? crypto.randomUUID() : s.prochainId++
        table[String(id)] = stocker({ ...recu, [nomCle]: id })
        ecrire(s)
        return entiteReponse({ ...recu, [nomCle]: id })
      }
      // Corps null : l'entité neuve reste telle quelle. Id positif reçu : l'entité neuve le garde, et l'enregistrement
      // remplace la ligne de cet Id (champs absents compris) ; sans ligne, rien n'est écrit et l'entité est renvoyée.
      const idRecu = typeCle !== 'Guid' && typeof lu?.[nomCle] === 'number' && (lu[nomCle] as number) > 0 ? String(lu[nomCle]) : null
      const existante = idRecu !== null ? trouver(idRecu) : undefined
      const proposee: Entite = lu === null ? { ...entiteVide(r) } : appliquerCorps(entiteVide(r), lu)
      if (idRecu !== null) proposee[nomCle] = Number(idRecu)
      // Numérotation posée par le serveur quand le champ est vide (avant le contrôle des obligatoires).
      if (r.code && !proposee[r.code.champ]) {
        const n = (s.compteurs[cle] = (s.compteurs[cle] ?? 0) + 1)
        proposee[r.code.champ] = r.code.format.replace(/\{(0+)\}/, (_, zeros: string) => String(n).padStart(zeros.length, '0'))
      }
      normaliser(proposee)
      // Valeur vide : rien n'est créé (Telephone : entité neuve ; Note : entité reçue).
      if (estVide(proposee, r.videSupprime)) return entiteReponse({ ...entiteNeuve(), [nomCle]: 0 })
      if (estVide(proposee, r.videIgnore)) return entiteReponse(proposee)
      const raison = invalide(proposee)
      if (raison) return refuserSi(raison, proposee, action)
      if (idRecu !== null && !existante) return entiteReponse(proposee)
      for (const [champ, valeur] of Object.entries(existante ? {} : r.serveur ?? {})) {
        if (proposee[champ] !== null && proposee[champ] !== undefined && proposee[champ] !== '') continue
        proposee[champ] = valeurServeur(valeur)
      }
      for (const [champ, valeur] of Object.entries(existante ? {} : r.remplace ?? {})) proposee[champ] = valeurServeur(valeur)
      const nouvelle = existante ? Number(idRecu) : typeCle === 'Guid' ? crypto.randomUUID() : s.prochainId++
      const creee = { ...proposee, [nomCle]: nouvelle }
      enregistrer(String(nouvelle), stocker(creee))
      ecrire(s)
      return entiteReponse(calculer(creee, 'ecriture', lu ?? {}))
      })())
    }
    // PUT et DELETE d'une action qui prend la clé dans la chaîne de requête (TypeSignature : ?id=1).
    const action = methode === 'PUT' || methode === 'DELETE' ? choisir([`${verbe}${r.type}`, verbe], false) : null
    const k = action ? cleRequete(action) : null
    return k === null ? nonPermis(methode) : retourPrimitif(action!, ecrireEntite(k, action!))
  }

  // ---- Entité /Ressource(1) : Get<Type> ou Get, Put<Type> ou Put, Delete<Type> ou Delete.
  const k = segments[1].cle!
  if (methode === 'GET') {
    const action = choisir([`Get${r.type}`, 'Get'], true)
    if (!action) return sansAction(url, setNom)
    // Lecture par clé qui rend une liste (GetScolarite : les lignes du dossier).
    if (action.collection) {
      const champ = r.lectureParCle?.champ
      return repondreListe(champ ? lignes().filter(e => String(e[champ]) === k) : [], action, setNom, r.cleType, false, false)
    }
    const existante = trouver(k)
    // Identifiant inconnu : ce que l'API publique renvoie réellement (entité vide, ou erreur de la ressource).
    if (!existante && r.vide?.erreur) return reponse(r.vide.erreur.statut, r.vide.erreur.corps, r.vide.erreur.type)
    return repondreEntite(existante ? calculer(existante, 'cle') : entiteVide(r), action, setNom, r.cleType)
  }
  if (methode !== 'PUT' && methode !== 'DELETE') return nonPermis(methode)
  const action = choisir([`${verbe}${r.type}`, verbe], true)
  if (!action) return nonPermis(methode)
  return retourPrimitif(action, ecrireEntite(k, action))
}
