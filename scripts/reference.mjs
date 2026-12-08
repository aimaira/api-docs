#!/usr/bin/env node
// Génère la partie « Référence » des pages de ressources à partir du modèle exporté de l'API publique
// (reference/reference-api.json, produit par tools/Export-ApiModel.ps1).
//
//   node scripts/reference.mjs                    met à jour les pages, crée les pages manquantes, le menu et openapi.json
//   node scripts/reference.mjs --check            échoue si une page n'est pas à jour ou si un exemple utilise un champ disparu
//   node scripts/reference.mjs --report FILE      écrit la liste de ce qu'il reste à documenter (Markdown)
//
// Tout ce qui est écrit à la main hors des marqueurs reference:start / reference:end est conservé.
import fs from 'node:fs';
import path from 'node:path';
import { buildOpenApi } from './openapi.mjs';
import { tautologies } from './tautologies.mjs';

const repo = path.resolve(import.meta.dirname, '..');
const srcDir = path.join(repo, 'src');
const resourcesDir = path.join(srcDir, 'reference', 'ressources');
const navFile = path.join(srcDir, '.vitepress', 'nav.graphv1.json');
const openApiFile = path.join(srcDir, 'public', 'openapi.json');

const args = process.argv.slice(2);
const checkMode = args.includes('--check');
const reportIndex = args.indexOf('--report');
const reportFile = reportIndex >= 0 ? args[reportIndex + 1] : null;

const START = '<!-- reference:start — section générée depuis le modèle de l\'API publique (npm run reference), ne pas modifier à la main -->';
const END = '<!-- reference:end -->';
const BLOCK = /\n*<!-- reference:start[^>]*-->[\s\S]*?<!-- reference:end -->\n*/;

const readJson = file => JSON.parse(fs.readFileSync(path.join(repo, file), 'utf8').replace(/^﻿/, ''));
const model = readJson('reference/reference-api.json');
const config = readJson('reference/pages.json');
// Réponses de GraphV1 pour un identifiant inconnu, capturées par scripts/entites-vides.mjs.
const vides = fs.existsSync(path.join(repo, 'reference/entites-vides.json')) ? readJson('reference/entites-vides.json') : {};

// ---------------------------------------------------------------------------------------------------------------------
// Index du modèle

const routes = new Map(model.routes.map(r => [r.prefix, r]));
const sets = new Map(); // "Convention" ou "selection/Concours" -> { key, route, set, typeName }
for (const route of model.routes) {
  for (const set of route.entitySets) {
    const key = route.prefix ? `${route.prefix}/${set.name}` : set.name;
    sets.set(key, { key, route, set, typeName: set.entityType });
  }
}

const pages = new Map(); // clé d'entity set -> { page, title }
for (const [key, value] of Object.entries(config.pages)) {
  pages.set(key, typeof value === 'string' ? { page: value } : value);
}
const ignored = config.ignore.map(pattern => new RegExp(`^${pattern.replace(/[.+^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*')}$`));
const isIgnored = key => ignored.some(re => re.test(key));

function typeChain(route, typeName) {
  const chain = [];
  for (let name = typeName; name && route.types[name]; name = route.types[name].baseType) chain.unshift(route.types[name]);
  return chain;
}

// Champ hérité redocumenté par un sous-type (inheritedDocs) : une description propre redéfinit le champ, remarques
// comprises ; des remarques seules complètent la description de la base.
const withInheritedDoc = (p, d) => d.description
  ? { ...p, description: d.description, remarks: d.remarks ?? null }
  : { ...p, remarks: d.remarks ?? p.remarks };

function members(route, typeName) {
  const result = new Map();
  for (const type of typeChain(route, typeName)) {
    for (const p of type.properties) result.set(p.name, p);
    for (const d of type.inheritedDocs ?? []) if (result.has(d.name)) result.set(d.name, withInheritedDoc(result.get(d.name), d));
  }
  return result;
}

function requiredOnCreate(route, typeName) {
  for (const type of typeChain(route, typeName).reverse()) if (type.requiredOnCreate.length) return type.requiredOnCreate;
  return [];
}

const unwrap = type => /^Collection\((.+)\)$/.exec(type)?.[1] ?? type;
const shortName = type => unwrap(type).replace(/^.*\./, '');

function setForType(route, typeName) {
  return [...sets.values()].find(s => s.route === route && s.typeName === typeName);
}

const capitalize = text => text.charAt(0).toUpperCase() + text.slice(1);

// Noms métier d'une page (reference/pages.json) ; à défaut, le nom technique en monospace.
function names(key, page) {
  const technical = `\`${key.replace(/^\w+\//, '')}\``;
  return {
    nom: page?.nom ?? technical,
    un: page?.un ?? `un ${technical}`,
    les: page?.les ?? `les ${technical}`,
    possessif: page?.possessif ?? 'son',
  };
}

function linkForType(route, typeName) {
  const target = setForType(route, typeName);
  // lienVers (pages.json) : les champs qui désignent cette ressource renvoient vers une autre page (EntiteJuridique,
  // notion historique, renvoie vers Campus, ce que désigne en pratique un EntiteJuridiqueId).
  const redirect = target && pages.get(target.key)?.lienVers;
  if (redirect && pages.has(redirect)) return `[${capitalize(names(redirect, pages.get(redirect)).nom)}](/reference/ressources/${pages.get(redirect).page})`;
  const page = target && pages.get(target.key);
  return page ? `[${capitalize(names(target.key, page).nom)}](/reference/ressources/${page.page})` : `\`${shortName(typeName)}\``;
}

// Textes du modèle (résumés, remarques, <returns>) : l'exporteur écrit [[Type.Complet]] pour un <see cref="T:…"/>.
// Dans les pages, c'est un lien vers la page de l'entité ; dans openapi.json, son nom en chasse fixe, et les liens du
// site deviennent absolus.
const typesByClr = new Map();
for (const route of model.routes) for (const [typeName, type] of Object.entries(route.types)) if (type.clrType) typesByClr.set(type.clrType, { route, typeName });
const DOC_TEXT_KEYS = new Set(['description', 'remarks', 'summary', 'returns']);
function mapDocTexts(node, fn) {
  if (Array.isArray(node)) return node.map(n => mapDocTexts(n, fn));
  if (!node || typeof node !== 'object') return node;
  return Object.fromEntries(Object.entries(node).map(([k, v]) => [k, DOC_TEXT_KEYS.has(k) && typeof v === 'string' ? fn(v) : mapDocTexts(v, fn)]));
}
const typeRef = (text, render) => text.replace(/\[\[([\w.]+)\]\]/g, (_, clr) => render(clr, typesByClr.get(clr)));
const docMarkdown = text => typeRef(text, (clr, t) => (t ? linkForType(t.route, t.typeName) : `\`${clr.replace(/^.*\./, '')}\``));
const docPlain = text => typeRef(text, clr => `\`${clr.replace(/^.*\./, '')}\``).replace(/\]\(\//g, `](${config.siteUrl}/`);
const modelOpenApi = mapDocTexts(model, docPlain);
(function toMarkdown(node) {
  if (!node || typeof node !== 'object') return;
  for (const [k, v] of Object.entries(node)) {
    if (DOC_TEXT_KEYS.has(k) && typeof v === 'string') node[k] = docMarkdown(v);
    else toMarkdown(v);
  }
})(model);

// ---------------------------------------------------------------------------------------------------------------------
// Rendu des sections générées, sur le modèle des pages écrites à la main :
// « ## Lister les … », « ## Récupérer un … avec son identifiant », « ## Créer un … » (Champs particuliers,
// Données obligatoires), « ## Modifier un … », « ## Supprimer un … », chacune avec son cURL puis « ### Réponse ».

const baseUrl = config.baseUrl;
const auth = config.auth;
const UPDATE_WARNING = 'Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).';

// Identifiant d'exemple stable et propre à chaque nom (ressource ou champ) : 7 chiffres, comme les identifiants réels,
// pour que les exemples ne montrent pas partout la même valeur.
function sampleId(seed) {
  let h = 2166136261;
  for (const c of seed) h = Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0;
  return 2000000 + (h % 900000);
}

// Dates d'exemple : un créneau de deux heures (Debut, puis Fin ou DateFin).
const sampleDate = name => (/^(Date)?Fin/.test(name) ? '2026-09-01T10:00:00+02:00' : '2026-09-01T08:00:00+02:00');

// Valeur d'exemple envoyée dans une requête.
function requestSample(route, property) {
  const type = unwrap(property.type);
  if (property.type.startsWith('Collection(')) return [];
  switch (type) {
    case 'Edm.String': return property.name === 'Code' ? 'CODE' : property.name === 'Nom' ? 'Nom' : 'texte';
    // Un entier qui désigne une autre donnée (XId, IdX, Ref…, Reference…) reçoit un identifiant : 0 la détacherait.
    // Les autres nombres sont positifs : un montant ou une quantité à 0 est souvent refusé.
    case 'Edm.Int64': case 'Edm.Int32': case 'Edm.Int16': case 'Edm.Byte':
      return /Id$|^Id[A-Z]|^Ref|Reference/.test(property.name) ? sampleId(property.name) : 1;
    case 'Edm.Double': case 'Edm.Decimal': case 'Edm.Single': return 10;
    case 'Edm.Boolean': return false;
    case 'Edm.DateTimeOffset': return sampleDate(property.name);
    case 'Edm.Date': return '2026-09-01';
    case 'Edm.TimeOfDay': return '08:00:00';
    case 'Edm.Duration': return 'PT1H30M';
    case 'Edm.Guid': return '00000000-0000-0000-0000-000000000000';
    case 'Edm.Binary': return 'SGVsbG8='; // contenu en base64
  }
  const target = route.types[type];
  return target?.kind === 'enum' ? target.members[0]?.name ?? null : {};
}

// Valeur renvoyée par l'API pour un champ non renseigné, comme dans les réponses des autres pages.
function responseSample(route, property) {
  if (property.name === 'Id') return 1234567;
  const type = unwrap(property.type);
  if (property.type.startsWith('Collection(')) return [];
  switch (type) {
    case 'Edm.String': return '';
    case 'Edm.Int64': case 'Edm.Int32': case 'Edm.Int16': case 'Edm.Byte':
    case 'Edm.Double': case 'Edm.Decimal': case 'Edm.Single': return 0;
    case 'Edm.Boolean': return false;
    case 'Edm.Guid': return '00000000-0000-0000-0000-000000000000';
    case 'Edm.DateTimeOffset': case 'Edm.Date': case 'Edm.TimeOfDay': return null;
  }
  const target = route.types[type];
  return target?.kind === 'enum' ? target.members[0]?.name ?? null : null;
}

function codeGroup(lang, label, code) {
  return ['::: code-group', '', `\`\`\`${lang} [${label}]`, code, '```', '', ':::'].join('\n');
}

function curl(verb, url, body) {
  // Une URL avec des options OData ($filter…) se met entre apostrophes : le shell n'interprète pas le $.
  const lines = [`curl ${url.includes('?') ? `'${url}'` : url} \\`];
  if (verb !== 'GET') lines.push(`  --request ${verb} \\`);
  if (body !== undefined) {
    lines.push(`  --header 'Content-Type: application/json' \\`);
    lines.push(`  --data '${JSON.stringify(body, null, 2).replace(/'/g, "'\\''")}' \\`);
  }
  lines.push(`  ${auth}`);
  return codeGroup('bash', 'cURL', lines.join('\n'));
}

function response(context, value) {
  return ['### Réponse', '', codeGroup('json', 'JSON', JSON.stringify({ '@odata.context': context, ...value }, null, 2))].join('\n');
}

// « l’identifiant (IBAN ou SWIFT) … » : style des listes de données obligatoires des autres pages.
const asClause = text => text.charAt(0).toLowerCase() + text.slice(1).replace(/\.$/, '');

// Lien vers la page de l'entité qu'un champ de clé étrangère (XId) désigne par sa navigation X, s'il y en a une.
function linkedEntity(route, name, allMembers) {
  const navigation = allMembers.get(/^(.+)Id$/.exec(name)?.[1]);
  if (navigation?.kind !== 'navigation') return null;
  const link = linkForType(route, unwrap(navigation.type));
  return link.startsWith('[') ? link : null;
}

function requiredItem(route, name, allMembers) {
  const property = allMembers.get(name);
  const link = linkedEntity(route, name, allMembers);
  const voir = link ? ` *(voir ${link})*` : '';
  return property?.description ? `- \`${name}\`, ${asClause(property.description)}${voir}` : `- \`${name}\`${voir}`;
}

// Requêtes déjà présentes dans la partie écrite à la main, sous la forme "VERBE /Set/{id}/Nav".
function documentedRequests(manual) {
  const found = new Set();
  for (const block of manual.matchAll(/```(?:bash|sh|shell)[^\n]*\n([\s\S]*?)```/g)) {
    for (const command of block[1].split(/\n(?=curl\s)/)) {
      const url = /GraphV1\/([^\s'"?\\]+)/.exec(command);
      if (!url) continue;
      const verb = (/(?:--request|-X)\s+'?(\w+)/.exec(command)?.[1]
        ?? (/(?:^|\s)(?:--data\S*|-d|-F|--form)\s/.test(command) ? 'POST' : 'GET')).toUpperCase();
      found.add(`${verb} ${normalizePath(url[1])}`);
    }
  }
  return found;
}

const KEY = /^(\d+|[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})$/i;

function normalizePath(urlPath) {
  return '/' + urlPath.replace(/\(([^)]+)\)/g, '/$1').split('/').filter(Boolean).map(s => (KEY.test(s) ? '{id}' : s)).join('/');
}

// Ordre et intitulés des sections, sur le modèle des pages existantes. Une page peut remplacer un intitulé trop long
// par un objet « titres » dans reference/pages.json, avec la clé de la section (ex. "creer": "Rattacher un …").
const SECTIONS = [
  { id: 'lister', verb: 'GET', kind: 'collection', title: n => `Lister ${n.les}` },
  { id: 'recuperer', verb: 'GET', kind: 'entity', title: n => `Récupérer ${n.un} avec ${n.possessif} identifiant` },
  { id: 'creer', verb: 'POST', kind: 'collection', title: n => `Créer ${n.un}` },
  { id: 'modifier', verb: 'PUT', kind: 'entity', title: n => `Modifier ${n.un}` },
  { id: 'modifierPartiellement', verb: 'PATCH', kind: 'entity', title: n => `Modifier partiellement ${n.un}` },
  { id: 'supprimer', verb: 'DELETE', kind: 'entity', title: n => `Supprimer ${n.un}` },
];

// Les sections des opérations que la page ne montre pas déjà ; vide si la page couvre tout.
function renderSections(entry, frontMatter, manual) {
  if (frontMatter['reference-examples'] === false) return '';
  const { route, set, typeName, key } = entry;
  const allMembers = members(route, typeName);
  const properties = [...allMembers.values()].filter(p => p.kind === 'property');
  const writable = properties.filter(p => p.name !== 'Id');
  const required = requiredOnCreate(route, typeName);
  const documented = documentedRequests(manual);
  const name = names(key, pages.get(key));
  const id = sampleId(key);
  const collectionUrl = `${baseUrl}/${key}`;
  const entityUrl = `${collectionUrl}/${id}`;
  const metadata = `${baseUrl}/${route.prefix ? `${route.prefix}/` : ''}$metadata#${set.name}`;
  // Réponse : l'entité vide que renvoie réellement GraphV1 (reference/entites-vides.json : ordre des champs et valeurs
  // par défaut des constructeurs C#) ; à défaut, une entité construite depuis le modèle, Id, Nom et Code en tête.
  const vide = vides[key]?.entite;
  const rank = p => { const i = ['Id', 'Nom', 'Code'].indexOf(p.name); return i < 0 ? 3 : i; };
  const ordered = [...properties].sort((a, b) => rank(a) - rank(b));
  const base = vide ?? Object.fromEntries(ordered.map(p => [p.name, responseSample(route, p)]));
  const entity = Object.fromEntries(Object.entries({ ...base, Id: id }).sort(([a], [b]) => rank({ name: a }) - rank({ name: b })));
  // Création : les données obligatoires, et Debut / Fin quand la ressource en a (un créneau sans dates n'a pas de sens).
  const inCreate = p => required.length ? required.includes(p.name) || /^(Debut|Fin)$/.test(p.name) : true;
  // exemple (pages.json) : valeurs imposées par la ressource (Code d'un caractère…), qui priment sur les valeurs types.
  const createBody = { ...Object.fromEntries(writable.filter(inCreate).map(p => [p.name, requestSample(route, p)])), ...(pages.get(key)?.exemple ?? {}) };
  // Identifiants posés par le serveur à la création (remarques du modèle) : une valeur, pas le 0 de l'entité vide.
  const serverSet = Object.fromEntries(writable
    .filter(p => /Id$/.test(p.name) && !(p.name in createBody) && /serveur/i.test(p.remarks ?? '') && !/lecture seule/i.test(p.remarks ?? ''))
    .map(p => [p.name, sampleId(p.name)]));
  // Une entité qui vient d'être créée est active.
  const active = 'Actif' in entity ? { Actif: true } : {};
  const created = { ...entity, ...createBody, ...serverSet, ...active, Id: id };
  // Modification : l'entité complète, comme le demande la mise en garde (récupérer, modifier, renvoyer).
  const readOnly = p => /lecture seule/i.test(p.remarks ?? '');
  const updateBody = Object.fromEntries(Object.entries(created).filter(([n]) => n !== 'Id' && allMembers.get(n)?.kind === 'property' && !readOnly(allMembers.get(n))));

  const out = [];
  // Remarques du type (<remarks> de la classe) : contraintes de liste, forme d'un refus, réponse particulière… En tête
  // de la partie générée, dans un encart. Celles du type le plus dérivé qui en a.
  const typeRemarks = typeChain(route, typeName).reverse().find(t => t.remarks)?.remarks;
  if (typeRemarks) out.push('::: info À savoir', '', typeRemarks, '', ':::', '');
  for (const section of SECTIONS) {
    const available = set.operations.some(o => o.kind === section.kind && o.verbs.includes(section.verb));
    const path = section.kind === 'entity' ? `/${key}/{id}` : `/${key}`;
    if (!available || documented.has(`${section.verb} ${path}`)) continue;

    out.push(`## ${pages.get(key)?.titres?.[section.id] ?? section.title(name)}`, '');
    // Note de l'opération : <remarks> de la méthode du contrôleur (prérequis, comportement particulier).
    const operation = set.operations.find(o => o.kind === section.kind && o.verbs.includes(section.verb) && o.remarks);
    if (operation) out.push(operation.remarks, '');
    if (section.verb === 'GET' && section.kind === 'collection') {
      // Liste qui exige un filtre (pages.json, liste) : la note l'explique, l'exemple le porte.
      const liste = pages.get(key)?.liste;
      if (liste?.note) out.push(liste.note, '');
      // Apostrophes encodées : entre les apostrophes du shell, celles d'une chaîne OData fermeraient l'argument.
      const url = liste?.requete ? `${collectionUrl}?${liste.requete.replace(/ /g, '%20').replace(/'/g, '%27')}` : collectionUrl;
      out.push(curl('GET', url), '', response(metadata, { value: [entity] }));
    } else if (section.verb === 'GET') {
      out.push(curl('GET', entityUrl), '', response(`${metadata}/$entity`, entity));
    } else if (section.verb === 'POST') {
      // Seuls les champs au comportement particulier (<remarks>) ont leur section ; la description courte (<summary>)
      // sert aux données obligatoires et à openapi.json.
      const particular = writable.filter(p => p.remarks);
      if (particular.length) {
        out.push('### Champs particuliers', '');
        for (const p of particular) {
          const link = linkedEntity(route, p.name, allMembers);
          out.push(`#### \`${p.name}\``, '', [p.description, p.remarks, link && `Voir ${link}.`].filter(Boolean).join(' '), '');
        }
      }
      // Sans [RequiredOnCreate], pas de liste : le rapport signale ce qui manque.
      if (required.length) out.push('### Données obligatoires', '', ...writable.filter(p => required.includes(p.name)).map(p => requiredItem(route, p.name, allMembers)), '');
      out.push(curl('POST', collectionUrl, createBody), '', response(`${metadata}/$entity`, created));
    } else if (section.verb === 'DELETE') {
      out.push(curl('DELETE', entityUrl), '', '### Réponse', '', 'La réponse est vide (code HTTP 204).');
    } else {
      out.push(UPDATE_WARNING, '', curl(section.verb, entityUrl, updateBody), '', response(`${metadata}/$entity`, created));
    }
    out.push('');
  }
  out.push(...renderOtherOperations(entry, documented, entityUrl));
  return out.length ? [START, '', ...out, END].join('\n') : '';
}

// Entité d'exemple d'un type (navigation, action) : l'entité vide capturée de sa ressource, sinon construite depuis le
// modèle, avec un identifiant d'exemple.
function sampleEntity(route, typeName) {
  const target = setForType(route, typeName);
  const props = [...members(route, typeName).values()].filter(p => p.kind === 'property');
  const base = (target && vides[target.key]?.entite) ?? Object.fromEntries(props.map(p => [p.name, responseSample(route, p)]));
  return { ...base, ...('Id' in base || props.some(p => p.name === 'Id') ? { Id: sampleId(target?.key ?? typeName) } : {}) };
}

// Navigations (GET /Ressource/{id}/Navigation) et actions (POST /Ressource/{id}/Action) du contrôleur, après les
// opérations courantes. Titre : le <summary> de la méthode ; note : ses <remarks> ; réponse d'une action : ses
// <returns>. Le rapport signale celles qui n'ont pas de titre.
const untitledOperations = [];
const unroutedOperations = [];
function renderOtherOperations(entry, documented, entityUrl) {
  const { route, set, typeName, key } = entry;
  const metadata = `${baseUrl}/${route.prefix ? `${route.prefix}/` : ''}$metadata#${set.name}`;
  const allMembers = members(route, typeName);
  const out = [];
  for (const o of set.operations) {
    if (!o.parameters.includes('key') || (o.kind !== 'navigation' && o.kind !== 'custom')) continue;
    const verb = o.verbs[0];
    const segment = o.kind === 'navigation' ? o.navigation : verb === 'GET' ? o.method.replace(/^Get/, '') : o.method;
    if (documented.has(`${verb} /${key}/{id}/${segment}`)) continue;
    // Une URL OData n'existe que pour une navigation du type ou une action liée : une méthode Get… sans navigation du
    // même nom n'est pas routée (le rapport la liste).
    const routable = verb === 'GET'
      ? allMembers.has(segment)
      : route.operations.some(a => a.name === o.method && a.boundTo === typeName);
    if (!routable) {
      unroutedOperations.push(`${verb} /${key}/{id}/${segment} (${set.controller?.replace(/^.*\./, '')}.${o.method})`);
      continue;
    }
    if (!o.summary) untitledOperations.push(`${key} : ${verb} /${key}/{id}/${segment}`);
    out.push(`## ${o.summary?.replace(/\.$/, '') ?? `\`${segment}\``}`, '');
    if (o.remarks) out.push(o.remarks, '');
    const url = `${entityUrl}/${segment}`;
    if (o.kind === 'navigation' || verb === 'GET') {
      const property = allMembers.get(segment);
      const targetType = property ? unwrap(property.type) : null;
      const target = targetType && setForType(route, targetType);
      out.push(curl('GET', url), '');
      if (targetType && route.types[targetType]) {
        const context = `${baseUrl}/${route.prefix ? `${route.prefix}/` : ''}$metadata#${target?.set.name ?? shortName(targetType)}`;
        const sample = sampleEntity(route, targetType);
        out.push(property.type.startsWith('Collection(') ? response(context, { value: [sample] }) : response(`${context}/$entity`, sample), '');
      } else if (property?.kind === 'property' && !o.returns) {
        // Champ simple (GET /Ressource/{id}/Champ) : sa valeur seule.
        out.push(response(`${metadata}(${entityUrl.replace(/^.*\//, '')})/${segment}`, { value: responseSample(route, property) }), '');
      } else if (o.returns) {
        out.push('### Réponse', '', o.returns, '');
      }
    } else {
      // Corps : les paramètres de l'action OData liée à ce type.
      const action = route.operations.find(a => a.name === o.method && a.boundTo === typeName);
      const body = action?.parameters.length ? Object.fromEntries(action.parameters.map(p => [p.name, requestSample(route, p)])) : undefined;
      out.push(curl(verb, url, body), '');
      if (o.returns) out.push('### Réponse', '', o.returns, '');
    }
  }
  return out;
}

// Champs listés sous « Données obligatoires » dans la partie écrite à la main. La liste s'arrête au premier paragraphe
// (« Fortement recommandées… » n'en fait pas partie).
function documentedRequired(manual) {
  const section = /^#{2,4} Données obligatoires\s*\n([\s\S]*?)(?=\n:::|\n```|\n#|\n[^\s-])/m.exec(manual);
  return section ? [...section[1].matchAll(/^\s*-\s+`([^`]+)`/gm)].map(m => m[1]) : null;
}

// ---------------------------------------------------------------------------------------------------------------------
// Pages

function parseFrontMatter(text) {
  const m = /^---\r?\n([\s\S]*?)\r?\n---\r?\n/.exec(text);
  const data = {};
  if (m) for (const line of m[1].split(/\r?\n/)) {
    const kv = /^([\w-]+):\s*(.*)$/.exec(line);
    if (kv) data[kv[1]] = kv[2] === 'false' ? false : kv[2] === 'true' ? true : kv[2];
  }
  return data;
}

function renderPage(entry, existing) {
  const page = pages.get(entry.key);
  const original = existing ?? `# ${page.title ?? capitalize(names(entry.key, page).nom)}\n`;
  const manual = original.replace(BLOCK, '\n');
  const sections = renderSections(entry, parseFrontMatter(original), manual);
  checkRequiredList(entry, page, manual);
  checkManualSections(entry, page, manual);
  // Ordre des sections : l'introduction écrite à la main (jusqu'au premier titre ##), la partie générée (opérations
  // courantes, puis navigations et actions), puis les sections écrites à la main et les définitions de liens.
  const firstSection = manual.search(/^## /m);
  const intro = firstSection < 0 ? manual : manual.slice(0, firstSection);
  const rest = firstSection < 0 ? '' : manual.slice(firstSection);
  return [intro.replace(/\s+$/, ''), sections, rest.replace(/\s+$/, '')].filter(Boolean).join('\n\n') + '\n';
}

// Sections écrites à la main : une opération de la ressource (courante, navigation ou action) est générée, une
// explication se remonte dans le C# (<remarks> du type, du champ ou de la méthode). --check les signale.
const manualSections = [];
function checkManualSections(entry, page, manual) {
  const firstSection = manual.search(/^## /m);
  if (firstSection < 0) return;
  for (const section of manual.slice(firstSection).split(/\n(?=## )/)) {
    const title = /^## (.+)$/m.exec(section)?.[1].trim();
    if (title) manualSections.push(`${page.page}.md : « ${title} » est écrite à la main ; la générer ou remonter son texte dans le C#.`);
  }
}

// La liste « Données obligatoires » écrite à la main doit correspondre à [RequiredOnCreate] dans l'API publique.
const requiredMismatches = [];
function checkRequiredList(entry, page, manual) {
  const documented = documentedRequired(manual);
  const expected = requiredOnCreate(entry.route, entry.typeName);
  if (!documented || !expected.length) return;
  const missing = expected.filter(r => !documented.includes(r));
  const extra = documented.filter(r => !expected.includes(r));
  if (missing.length || extra.length) requiredMismatches.push({ page: `${page.page}.md`, missing, extra });
}

const problems = [];   // bloquants en --check
const warnings = [];   // à traiter, non bloquants
const outdated = [];
const navEntries = [];

for (const [key, page] of pages) {
  const entry = sets.get(key);
  if (!entry) {
    problems.push(`La page ${page.page}.md documente l’entity set ${key}, qui n’existe plus dans l'API publique.`);
    continue;
  }
  const file = path.join(resourcesDir, `${page.page}.md`);
  const raw = fs.existsSync(file) ? fs.readFileSync(file, 'utf8') : null;
  // Les pages mélangent CRLF et LF selon les postes : on compare sans tenir compte des fins de ligne et on garde celles du fichier.
  const existing = raw?.replace(/\r\n/g, '\n') ?? null;
  const rendered = renderPage(entry, existing);
  const title = page.title ?? /^#\s+(.+)$/m.exec(rendered)?.[1].replace(/`/g, '') ?? entry.set.name;
  if (page.nav !== false) navEntries.push({ section: page.page.split('/')[0], text: title, link: `/reference/ressources/${page.page}` });
  if (rendered !== existing) {
    outdated.push(`${page.page}.md`);
    if (!checkMode) {
      fs.mkdirSync(path.dirname(file), { recursive: true });
      fs.writeFileSync(file, raw?.includes('\r\n') ? rendered.replace(/\n/g, '\r\n') : rendered);
    }
  }
}

navEntries.sort((a, b) => a.section.localeCompare(b.section) || a.text.localeCompare(b.text, 'fr'));
// Couleurs des univers : celles des puces du menu de l'interface d'administration (pages.json, couleurs).
const nav = JSON.stringify({ sections: config.sections, couleurs: config.couleurs ?? {}, pages: navEntries }, null, 2) + '\n';
if (!fs.existsSync(navFile) || fs.readFileSync(navFile, 'utf8') !== nav) {
  outdated.push(path.relative(repo, navFile));
  if (!checkMode) fs.writeFileSync(navFile, nav);
}

// Couleur de chaque univers dans le menu : nav.ts marque son titre (data-univers), et ces règles colorent le trait à
// gauche de ses entrées. CSS ne remonte pas une variable d'un enfant vers son parent, d'où une règle par univers.
const universCssFile = path.join(srcDir, '.vitepress', 'theme', 'univers.css');
const universCss = [
  '/* Généré depuis reference/pages.json (couleurs) par npm run reference : ne pas modifier à la main. */',
  ...Object.entries(config.couleurs ?? {}).map(([key, color]) =>
    `.VPSidebarItem:has(> .item [data-univers="${key}"]) {\n  --univers-couleur: ${color};\n}`),
  '',
].join('\n');
if (!fs.existsSync(universCssFile) || fs.readFileSync(universCssFile, 'utf8').replace(/\r\n/g, '\n') !== universCss) {
  outdated.push(path.relative(repo, universCssFile));
  if (!checkMode) fs.writeFileSync(universCssFile, universCss);
}

// Index des ressources de la page Référence : la même liste que le menu, par univers (ordre de pages.json).
const indexFile = path.join(srcDir, 'reference', 'index.md');
const INDEX_BLOCK = /<!-- reference:index:start[^>]*-->[\s\S]*?<!-- reference:index:end -->/;
if (fs.existsSync(indexFile)) {
  const raw = fs.readFileSync(indexFile, 'utf8');
  const existing = raw.replace(/\r\n/g, '\n');
  const bySection = new Map();
  for (const entry of navEntries) bySection.set(entry.section, [...(bySection.get(entry.section) ?? []), entry]);
  const block = ['<!-- reference:index:start — liste générée depuis le modèle de l\'API publique (npm run reference), ne pas modifier à la main -->', ''];
  // Core et Fichiers d'abord, puis les univers par ordre alphabétique. Sur grand écran, ils se lisent de gauche à droite
  // puis de haut en bas, sur deux colonnes en maçonnerie (theme/ReferenceIndex.vue).
  const enTete = ['core', 'file'];
  const nomSection = s => config.sections[s] ?? s;
  const sections = [...bySection.keys()].sort((a, b) =>
    (enTete.includes(a) ? enTete.indexOf(a) : enTete.length) - (enTete.includes(b) ? enTete.indexOf(b) : enTete.length)
    || nomSection(a).localeCompare(nomSection(b), 'fr'));
  block.push('<ReferenceIndex>', '');
  for (const section of sections) {
    const couleur = config.couleurs?.[section] ?? 'var(--vp-c-text-3)';
    block.push('<div class="reference-index-univers">', '',
      `#### ${config.sections[section] ?? section} {.univers style="--univers-couleur: ${couleur}"}`, '',
      ...bySection.get(section).map(e => `- [${e.text}](${e.link})`), '', '</div>', '');
  }
  block.push('</ReferenceIndex>', '', '<!-- reference:index:end -->');
  if (!INDEX_BLOCK.test(existing)) {
    problems.push('src/reference/index.md : marqueurs reference:index:start / reference:index:end absents.');
  } else {
    const rendered = existing.replace(INDEX_BLOCK, block.join('\n'));
    if (rendered !== existing) {
      outdated.push(path.relative(repo, indexFile));
      if (!checkMode) fs.writeFileSync(indexFile, raw.includes('\r\n') ? rendered.replace(/\n/g, '\r\n') : rendered);
    }
  }
}

// Modèle du mode test de « Essayer l'API » (theme/mode-test.ts) : pour chaque ressource, ses opérations, ses champs,
// ses données obligatoires, ses navigations, son entité vide (reference/entites-vides.json), le filtre exigé par sa
// liste (pages.json, liste) et ses surcharges (reference/mode-test.json). Chargé par le navigateur seulement en mode test.
const modeTestFile = path.join(srcDir, 'public', 'mode-test', 'modele.json');
const surcharges = fs.existsSync(path.join(repo, 'reference/mode-test.json')) ? readJson('reference/mode-test.json').ressources ?? {} : {};
// Normalisations de mode-test.ts (NORMALISATIONS, et nomUsage).
const NORMALISATIONS_CONNUES = ['majuscules', 'minuscules', 'adresseMail', 'telephone', 'prenom', 'sansEspaces', 'nomUsage'];
// Calculs de mode-test.ts (CALCULS).
const CALCULS_CONNUS = ['inscriptionCours', 'inscriptionSequence', 'periode', 'partenaire', 'echeancierFacturationApprentissage', 'convention', 'balanceClient', 'balanceEnseignant'];
const SURCHARGES_CONNUES = ['refus', 'listeSansFiltre', 'listeSansResultat', 'code', 'serveur', 'remplace', 'lectureParCle', 'coherent', 'unique', 'refusSuppression', 'exige', 'introuvable', 'formats', 'normalise', 'stockeMajuscules', 'videSupprime', 'videIgnore', 'figesEnPut', 'calcules'];
// Propriétés citées par une expression $filter de mode-test.json (chaînes retirées ; fonctions et mots-clés en minuscules).
const proprietesDe = expr => [...(expr ?? '').replace(/'(?:[^']|'')*'/g, '').matchAll(/\b[A-Z]\w*/g)].map(m => m[0]);
const modeTest = { baseUrl: config.baseUrl, ressources: {}, types: {}, fonctions: [] };
// Type d'entité désigné dans le modèle du mode test : préfixe de route compris (selection/Adresse n'est pas Adresse).
const cleType = (route, typeName) => `${route.prefix ? `${route.prefix}/` : ''}${shortName(typeName)}`;
const typesAvecRessource = new Set([...sets.values()].filter(e => !isIgnored(e.key)).map(e => cleType(e.route, e.typeName)));
const typesAExporter = new Map();
// Sort d'un champ à l'écriture, lu dans le mapping AutoMapper de GraphV1 : effacé s'il est absent (ForPath sans
// Condition), ignoré (ni le mapping ni l'action ne le lisent), espaces retirés (setter de l'entité). Un champ hérité suit
// le mapping du type dérivé (inheritedWrite).
const ecritureDe = (p, type) => {
  const herite = type?.inheritedWrite?.[p.name];
  const declare = !type || type.properties.some(x => x.name === p.name);
  const a = flag => (declare || !herite ? p[flag] : herite.includes(flag)) ? 1 : 0;
  return [a('clearedWhenAbsent'), a('ignoredOnWrite'), a('trimmedOnWrite')];
};
const champsDuType = (all, type) => [...all.values()].filter(p => p.kind === 'property')
  .map(p => [p.name, unwrap(p.type).replace(/^Edm\./, ''), p.nullable ? 1 : 0, /lecture seule/i.test(p.remarks ?? '') ? 1 : 0, p.type.startsWith('Collection(') ? 1 : 0, p.nullClears ? 1 : 0, ...ecritureDe(p, type)]);
// Toutes les navigations du type, pour valider $expand, $select et les chemins de $filter comme GraphV1 ; cible et fk
// seulement quand l'émulateur sait résoudre la navigation dans ses données.
function navigationsDuType(route, typeName, all) {
  const navigations = {};
  for (const p of [...all.values()].filter(p => p.kind === 'navigation')) {
    const type = cleType(route, unwrap(p.type));
    if (!typesAvecRessource.has(type)) typesAExporter.set(type, { route, typeName: unwrap(p.type) });
    const cible = setForType(route, unwrap(p.type));
    const collection = p.type.startsWith('Collection(');
    // Singleton : la clé étrangère XId de la source. Collection : le champ <TypeSource>Id de la cible.
    const fk = collection ? `${shortName(typeName)}Id` : `${p.name}Id`;
    const fkOk = cible && !isIgnored(cible.key) && (collection ? members(route, cible.typeName).has(fk) : all.has(fk));
    // auto : [AutoExpand], toujours développée ; contenue : ContainsTarget, qui donne le contexte #Set(1)/Nav.
    navigations[p.name] = { type, collection: collection ? 1 : 0, cible: fkOk ? cible.key : null, fk: fkOk ? fk : null, auto: p.autoExpand ? 1 : 0, contenue: p.containsTarget ? 1 : 0 };
  }
  return navigations;
}
// Champs hérités, par type qui les déclare : GraphV1 nomme ce type dans certains messages d'erreur ($expand=Nom :
// « Property 'Nom' on type 'GraphV1.Base' … »).
function heritesDuType(route, typeName) {
  const herites = {};
  for (let name = route.types[typeName]?.baseType; name && route.types[name]; name = route.types[name].baseType) {
    if (route.types[name].properties.length) herites[shortName(name)] = route.types[name].properties.map(p => p.name);
  }
  return herites;
}
// Options de requête que l'action lit elle-même : leurs erreurs sortent par le filtre d'exception de GraphV1.
const requeteDe = o => o ? { eq: o.enableQuery ? 1 : 0, lues: o.queryOptionsRead ?? [] } : null;
// Actions du contrôleur, que l'émulateur choisit par les conventions de routage d'OData (Get<Type>, Get<Nav>…).
// Retour inconnu (IHttpActionResult) : une action de liste rend une liste.
const actionsDe = set => set.operations.map(o => ({ nom: o.method, verbes: o.verbs, params: o.parameters,
  collection: (o.returnsCollection ?? o.kind === 'collection') ? 1 : 0, ...requeteDe(o),
  // Corps déréférencé par l'action : un corps impossible à lier (null) y lève une NullReferenceException.
  ...(o.bodyDereference ? { corpsLu: o.bodyDereference === 'beforeCheck' ? 'avant' : 'apres' } : {}),
  // Champs nullables dont l'action lit .Value avant tout contrôle : absents ou null, InvalidOperationException.
  ...(o.nullableValueReads ? { valeursLues: o.nullableValueReads } : {}),
  // Action qui renvoie le corps reçu (DTO rempli à la main) ; Id de l'entité neuve renvoyée pour un refus.
  ...(o.returnsBody ? { renvoieCorps: 1 } : {}), ...(o.refusalId != null ? { refusId: o.refusalId } : {}),
  // Paramètre lu dans le corps par un GET : sans corps, Web API échoue à le lier (400).
  ...(o.verbs.includes('GET') && o.bodyParameter ? { corpsGet: o.bodyParameter } : {}),
  // Retour qui n'est pas une entité (void, bool, long…) : 204 ou valeur primitive.
  ...(o.returnPrimitive && !o.verbs.includes('DELETE') ? { retour: o.returnPrimitive } : {}),
  // Filtres que l'action cherche dans $filter pour présélectionner ses lignes, dans l'ordre de ses tests.
  ...(o.listFilters ? { filtres: o.listFilters.map(f => ({ aide: AIDES_FILTRE[f.helper], champs: f.properties })) } : {}) }));
// Assistants de GraphV1.Extensions.ODataQueryOptionsExtensions : égalité trouvée n'importe où sous des opérateurs binaires
// (eq), seulement sous des and (et), plage Debut … and Debut … (plage), Type eq et Reference eq (deux), Type eq et
// contains(Reference) (contient), Champ in (…) au sommet (dans).
const AIDES_FILTRE = {
  CheckQueryFor: 'eq', CheckQueryForCode: 'eq', CheckStructureQueryFor: 'eq', CheckSelectionQueryFor: 'eq', FindAndedEquals: 'et',
  CheckQueryForDateRange: 'plage', CheckQueryForBoth1And2: 'deux', CheckQueryAndContains: 'contient', IsIn: 'dans',
};
// Ce que la base garde d'une écriture : champs non stockés, colonnes DATE, chaînes coupées à l'écriture (nouvelle couche
// d'accès) et à la relecture (coupe : des deux côtés ; fin : espaces de fin), NULL relu "" ; suppression logique
// (DEL_ID) et lectures qui voient encore la ligne supprimée.
function stockageDe(set) {
  const st = set.storage;
  if (!st) return {};
  const liste = l => l?.length ? l : undefined;
  const stockage = Object.fromEntries(Object.entries({
    nonStockes: liste(st.notStored), datesSeules: liste(st.dateOnly), coupeEcriture: st.writesTrimmed ? 1 : undefined,
    coupeLecture: liste(st.readTrimmed), finCoupee: liste(st.readTrimmedEnd),
  }).filter(([, v]) => v !== undefined));
  const d = st.deletion;
  return {
    ...(Object.keys(stockage).length ? { stockage } : {}),
    ...(d ? { suppression: { cleVoit: d.keyReadFilters === false ? 1 : 0, listeVoit: d.listFilters === false ? 1 : 0 } } : {}),
  };
}
// Clé de l'entité : nom et type (Streamid en Guid pour File).
function cleDuType(route, typeName, all) {
  const nom = typeChain(route, typeName).map(t => t.key).filter(Boolean).pop()?.[0] ?? 'Id';
  return [nom, unwrap(all.get(nom)?.type ?? 'Edm.Int64').replace(/^Edm./, '')];
}
for (const [key, entry] of sets) {
  if (isIgnored(key)) continue;
  const { route, set, typeName } = entry;
  const all = members(route, typeName);
  const champs = champsDuType(all, route.types[typeName]);
  const navigations = navigationsDuType(route, typeName, all);
  // Ensemble lié à la navigation : le contexte d'une navigation non contenue le nomme.
  for (const [nom, nav] of Object.entries(navigations)) {
    const lie = set.navigationTargets?.[nom];
    nav.lie = lie ? (route.prefix ? `${route.prefix}/${lie}` : lie) : null;
  }
  const ops = { liste: 0, lire: 0, creer: 0, modifier: 0, supprimer: 0 };
  for (const o of set.operations) {
    if (o.kind === 'collection' && o.verbs.includes('GET')) ops.liste = 1;
    if (o.kind === 'collection' && o.verbs.includes('POST')) ops.creer = 1;
    if (o.kind === 'entity' && o.verbs.includes('GET')) ops.lire = 1;
    if (o.kind === 'entity' && o.verbs.includes('PUT')) ops.modifier = 1;
    if (o.kind === 'entity' && o.verbs.includes('DELETE')) ops.supprimer = 1;
  }
  const requeteListe = pages.get(key)?.liste?.requete;
  const filtre = requeteListe ? [...new Set([...requeteListe.matchAll(/(\w+) (?:eq|ge|le|gt|lt)\b/g)].map(m => m[1]))] : [];
  const parametre = requeteListe && !requeteListe.startsWith('$') ? requeteListe.split('=')[0] : null;
  const requete = {
    liste: requeteDe(set.operations.find(o => o.kind === 'collection' && o.verbs.includes('GET'))),
    lire: requeteDe(set.operations.find(o => o.kind === 'entity' && o.verbs.includes('GET'))),
  };
  const surcharge = surcharges[key] ?? {};
  for (const nom of Object.keys(surcharge)) if (!SURCHARGES_CONNUES.includes(nom)) problems.push(`reference/mode-test.json : ${key}.${nom} n'est pas une surcharge connue.`);
  if (surcharge.calcules && !CALCULS_CONNUS.includes(surcharge.calcules)) problems.push(`reference/mode-test.json : ${key}.calcules : calcul « ${surcharge.calcules} » inconnu.`);
  for (const [champ, n] of Object.entries(surcharge.normalise ?? {})) if (!NORMALISATIONS_CONNUES.includes(n)) problems.push(`reference/mode-test.json : ${key}.normalise.${champ} : normalisation « ${n} » inconnue.`);
  for (const champ of [surcharge.code?.champ, surcharge.listeSansFiltre?.champNul, ...Object.keys(surcharge.serveur ?? {}), ...Object.keys(surcharge.remplace ?? {}),
    ...proprietesDe(surcharge.coherent), ...(surcharge.unique?.champs ?? []), surcharge.unique?.inchange, ...(surcharge.refusSuppression ?? []).flatMap(r => proprietesDe(r.si)), ...Object.keys(surcharge.formats ?? {}), ...Object.keys(surcharge.normalise ?? {}), ...(surcharge.stockeMajuscules ?? []), surcharge.videSupprime, surcharge.videIgnore, ...(surcharge.figesEnPut ?? [])].filter(Boolean)) {
    if (!all.has(champ)) problems.push(`reference/mode-test.json : ${key}.${champ} n'existe plus dans GraphV1.`);
  }
  modeTest.ressources[key] = {
    type: shortName(typeName), cleType: cleType(route, typeName), controleur: set.controller, herites: heritesDuType(route, typeName), ops, actions: actionsDe(set), cle: cleDuType(route, typeName, all), champs, navigations, requete,
    obligatoires: requiredOnCreate(route, typeName),
    vide: vides[key] ?? null,
    ...stockageDe(set),
    ...(filtre.length || parametre ? { liste: parametre ? { parametre } : { filtre } } : {}),
    ...surcharge,
  };
}
// Suppressions refusées : la ressource liée et son champ doivent exister.
for (const [key, r] of Object.entries(modeTest.ressources)) {
  for (const f of r.refusSuppression ?? []) {
    if (f.ressource && !modeTest.ressources[f.ressource]?.champs.some(c => c[0] === f.champ)) {
      problems.push(`reference/mode-test.json : ${key}.refusSuppression vise ${f.ressource}.${f.champ}, qui n'existe plus dans GraphV1.`);
    }
  }
}
// Types atteints par une navigation sans ressource dans le mode test : leurs champs, pour valider les requêtes.
for (const [type, { route, typeName }] of typesAExporter) {
  const all = members(route, typeName);
  modeTest.types[type] = { type: shortName(typeName), herites: heritesDuType(route, typeName), champs: champsDuType(all, route.types[typeName]), navigations: navigationsDuType(route, typeName, all) };
}
// Fonctions OData liées à une collection (Cours/GetByDepartementId(departementId=1)).
for (const route of model.routes) {
  for (const o of route.operations.filter(o => o.kind === 'function' && (o.boundTo ?? '').startsWith('Collection('))) {
    const set = setForType(route, unwrap(o.boundTo));
    if (set && !isIgnored(set.key)) modeTest.fonctions.push({ nom: o.name, ressource: set.key, params: o.parameters.map(x => x.name), retour: o.returns });
  }
}
// Énumérations et types complexes des champs : le mode test lie le corps d'une écriture comme Web API OData (corps.ts).
modeTest.enums = {};
modeTest.complexes = {};
for (const route of model.routes) {
  const utilises = [...new Set([...Object.values(modeTest.ressources), ...Object.values(modeTest.types)].flatMap(t => t.champs.map(c => c[1])))];
  // Un type complexe peut en contenir un autre (CampusAdresse.Pays).
  for (let i = 0; i < utilises.length; i++) {
    const nom = utilises[i], t = route.types[nom];
    if (t?.kind === 'enum') modeTest.enums[nom] = Object.fromEntries(t.members.map(x => [x.name, Number(x.value)]));
    else if (t?.kind === 'complex') {
      modeTest.complexes[nom] = champsDuType(members(route, nom), t);
      for (const c of modeTest.complexes[nom]) if (!utilises.includes(c[1])) utilises.push(c[1]);
    }
  }
}
for (const key of Object.keys(surcharges)) if (!modeTest.ressources[key]) problems.push(`reference/mode-test.json : la ressource ${key} n'existe plus dans GraphV1.`);
const modeTestText = JSON.stringify(modeTest) + '\n';
if (!fs.existsSync(modeTestFile) || fs.readFileSync(modeTestFile, 'utf8') !== modeTestText) {
  outdated.push(path.relative(repo, modeTestFile));
  if (!checkMode) {
    fs.mkdirSync(path.dirname(modeTestFile), { recursive: true });
    fs.writeFileSync(modeTestFile, modeTestText);
  }
}

// Description OpenAPI 3, publiée avec le site (/api-docs/openapi.json).
const openApi = buildOpenApi(modelOpenApi, config, isIgnored, vides);
const openApiText = JSON.stringify(openApi.document, null, 2) + '\n';
if (!fs.existsSync(openApiFile) || fs.readFileSync(openApiFile, 'utf8').replace(/\r\n/g, '\n') !== openApiText) {
  outdated.push(path.relative(repo, openApiFile));
  if (!checkMode) fs.writeFileSync(openApiFile, openApiText);
}

// ---------------------------------------------------------------------------------------------------------------------
// Tableau de correspondance des noms hérités (reference/noms-herites.json, produit par tools/export-noms-herites.mjs).

const UNIVERS = { '': 'Core', Academie: 'Académie', CRM: 'CRM', Gestion: 'Finance', International: 'International', Internship: 'Relation entreprise', Intranet: 'Intranet', Pedagogie: 'Pédagogie', Planification: 'Planification', Recrutement: 'Admission', RH: 'Ressources humaines', Scolarite: 'Inscription', Signature: 'Signature', Tempo: 'Tempo' };
const legacyFile = path.join(srcDir, 'reference', 'correspondance-entites-noms-herites.md');

if (fs.existsSync(path.join(repo, 'reference', 'noms-herites.json')) && fs.existsSync(legacyFile)) {
  const rows = readJson('reference/noms-herites.json').entites
    .filter(e => e.nomHerite && sets.has(e.entitySet))
    .map(e => {
      const page = pages.get(e.entitySet);
      const nom = page ? capitalize(names(e.entitySet, page).nom) : `\`${e.entitySet}\``;
      const univers = page ? config.sections[page.page.split('/')[0]] : UNIVERS[e.univers] ?? e.univers;
      const entite = page ? `[${nom}](/reference/ressources/${page.page})` : nom;
      return { univers, tri: nom.replace(/`/g, '').toLowerCase(), cells: [univers, entite, `\`/${e.entitySet}\``, `\`${e.nomHerite}\``] };
    })
    .sort((a, b) => a.univers.localeCompare(b.univers, 'fr') || a.tri.localeCompare(b.tri, 'fr'));
  const table = [
    START, '',
    '| Univers | Nom de l’entité | Point de terminaison dans l’API | Nom hérité |',
    '|---------|-----------------|---------------------------------|------------|',
    ...rows.map(r => `| ${r.cells.join(' | ')} |`),
    '', END,
  ].join('\n');
  const raw = fs.readFileSync(legacyFile, 'utf8');
  const existing = raw.replace(/\r\n/g, '\n');
  const manual = existing.replace(BLOCK, '\n').replace(/\n*$/, '');
  const rendered = `${manual}\n\n${table}\n`;
  if (rendered !== existing) {
    outdated.push(path.relative(srcDir, legacyFile));
    if (!checkMode) fs.writeFileSync(legacyFile, raw.includes('\r\n') ? rendered.replace(/\n/g, '\r\n') : rendered);
  }
}

// ---------------------------------------------------------------------------------------------------------------------
// Contrôle des exemples écrits à la main : un champ qui n'existe plus dans le type renvoyé ou envoyé.

const staleFields = [];

function resolvePath(segments) {
  // segments : ["Cours", "1234567", "EnseignantsCours"] ou ["selection", "Concours"]
  let prefix = '';
  if (segments.length && routes.has(segments[0]) && segments[0] !== '') prefix = segments.shift();
  const first = segments.shift();
  const entry = first && sets.get(prefix ? `${prefix}/${first}` : first);
  if (!entry) return null;
  let route = entry.route, typeName = entry.typeName;
  for (const segment of segments) {
    if (KEY.test(segment) || segment === '$entity' || segment === '$count') continue;
    const member = members(route, typeName).get(segment);
    if (member?.kind !== 'navigation') return null; // action, fonction ou segment inconnu : on ne contrôle pas
    typeName = unwrap(member.type);
  }
  return { route, typeName };
}

function contextType(context) {
  const fragment = /\$metadata#(.+)$/.exec(context)?.[1];
  if (!fragment) return null;
  const segments = fragment.replace(/\([^)]*\)/g, m => (/^\(\d+\)$/.test(m) ? `/${m.slice(1, -1)}` : '')).split('/').filter(Boolean);
  const prefix = /GraphV1\/(selection|messages)\/\$metadata/i.exec(context)?.[1]?.toLowerCase();
  return resolvePath(prefix ? [prefix, ...segments] : segments);
}

function urlType(url) {
  const m = /GraphV1\/([^\s'"?\\]+)/.exec(url);
  return m ? resolvePath(m[1].replace(/\((\d+)\)/g, '/$1').split('/').filter(Boolean)) : null;
}

function lenientParse(text) {
  try {
    // Tolère les commentaires, les lignes « ... » qui abrègent un exemple et les virgules finales.
    return JSON.parse(text.replace(/^\s*\/\/.*$/gm, '').replace(/^\s*(\.\.\.|…),?\s*$/gm, '').replace(/,(\s*[}\]])/g, '$1'));
  } catch {
    return undefined;
  }
}

function checkObject(value, target, page, where) {
  if (Array.isArray(value)) return value.forEach(v => checkObject(v, target, page, where));
  if (!value || typeof value !== 'object') return;
  if (Array.isArray(value.value) && !members(target.route, target.typeName).has('value')) return checkObject(value.value, target, page, where);
  const known = members(target.route, target.typeName);
  const derived = Object.values(target.route.types).filter(t => typeChain(target.route, Object.keys(target.route.types).find(k => target.route.types[k] === t)).includes(target.route.types[target.typeName]));
  for (const [field, child] of Object.entries(value)) {
    if (field.includes('@') || field.startsWith('#')) continue;
    const member = known.get(field) ?? derived.flatMap(t => t.properties).find(p => p.name === field);
    if (!member) {
      const stale = { page, field, type: shortName(target.typeName), where };
      if (!staleFields.some(s => JSON.stringify(s) === JSON.stringify(stale))) staleFields.push(stale);
      continue;
    }
    if (member.kind === 'navigation' && child && typeof child === 'object') checkObject(child, { route: target.route, typeName: unwrap(member.type) }, page, where);
  }
}

function walkPages(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap(e => {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) return ['.vitepress', 'public'].includes(e.name) ? [] : walkPages(full);
    return e.name.endsWith('.md') ? [full] : [];
  });
}

for (const file of walkPages(srcDir)) {
  const rel = path.relative(srcDir, file).split(path.sep).join('/');
  const manual = fs.readFileSync(file, 'utf8').replace(BLOCK, '\n');
  let lastRequest = null;
  for (const block of manual.matchAll(/```(\w+)[^\n]*\n([\s\S]*?)```/g)) {
    const [, lang, code] = block;
    if (['bash', 'sh', 'shell'].includes(lang)) {
      lastRequest = urlType(code);
      const data = /--data(?:-raw)?\s+'([\s\S]*?)'(?=\s*\\?\s*(?:\n|$))/.exec(code);
      const body = data && lenientParse(data[1]);
      if (body && lastRequest) checkObject(body, lastRequest, rel, 'requête');
    } else if (lang === 'json') {
      const json = lenientParse(code);
      if (json === undefined) continue;
      // Un contexte OData fait foi ; s'il ne désigne pas une ressource (ex. #Edm.Guid), on ne contrôle pas le bloc.
      const target = json && typeof json['@odata.context'] === 'string' ? contextType(json['@odata.context']) : lastRequest;
      if (target) checkObject(json, target, rel, 'réponse');
    }
  }
}

for (const s of staleFields) problems.push(`${s.page} : le champ \`${s.field}\` (${s.where}) n’existe plus sur \`${s.type}\`.`);

// Un nom technique différent du nom métier ne s'écrit qu'en monospace (`Mail`, pas Mail).
const fold = text => text.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
// verifierNomTechnique: false pour un nom technique qui est aussi un mot courant de la doc (ex. l'univers Planification).
const technicalNames = [...pages]
  .filter(([key, page]) => page.nom && page.verifierNomTechnique !== false && fold(page.nom) !== fold(key.replace(/^\w+\//, '')))
  .map(([key, page]) => ({ name: key.replace(/^\w+\//, ''), nom: page.nom }));
const blank = match => match.replace(/[^\n]/g, ' ');
const bareTechnicalNames = [];
for (const file of walkPages(srcDir)) {
  const rel = path.relative(srcDir, file).split(path.sep).join('/');
  const prose = fs.readFileSync(file, 'utf8')
    .replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n/, blank)
    .replace(/```[\s\S]*?```/g, blank)
    .replace(/<!--[\s\S]*?-->/g, blank)
    .replace(/`[^`\n]*`/g, blank)
    .replace(/\]\([^)]*\)/g, blank)
    .replace(/^\[[^\]]+\]:.*$/gm, blank);
  for (const { name, nom } of technicalNames) {
    for (const m of prose.matchAll(new RegExp(`(?<![\\w/.-])${name}(?![\\w-])`, 'g'))) {
      const line = prose.slice(0, m.index).split('\n').length;
      bareTechnicalNames.push({ page: rel, line, name, nom });
    }
  }
}
for (const t of bareTechnicalNames) problems.push(`${t.page}:${t.line} : « ${t.name} » est un nom technique, écrire « ${t.nom} » ou \`${t.name}\`.`);

// Règles de rédaction, dans les pages (parties générées comprises) et dans les descriptions du modèle (openapi.json) :
// « identifiant » et non « id », « champ » et non « propriété », et un nom de champ toujours en chasse fixe. Seuls les
// noms en CamelCase (NomUsage, ApprenantId) sont contrôlés : Nom, Code ou Date sont aussi des mots français.
const fieldNames = new Set();
for (const route of model.routes) for (const type of Object.values(route.types)) for (const p of type.properties ?? []) fieldNames.add(p.name);
const STYLE_RULES = [
  // « Microsoft Entra ID » est un nom de produit.
  { re: /(?<![\w.$/-])(?<!Entra )(?:id|Id|ID|ids|Ids)(?![\w-])/g, message: () => 'écrire « identifiant » plutôt que « id »' },
  { re: /\bpropriétés?\b/gi, message: () => 'écrire « champ » plutôt que « propriété »' },
  { re: /(?<![\w.$/@-])[A-Z][a-z0-9]+(?:[A-Z][a-z0-9]*)+(?![\w-])/g, keep: w => fieldNames.has(w), message: w => `mettre le champ \`${w}\` en chasse fixe` },
];
const styleIssues = [];
function checkStyle(text, where) {
  for (const rule of STYLE_RULES) {
    for (const m of text.matchAll(rule.re)) {
      if (rule.keep && !rule.keep(m[0])) continue;
      styleIssues.push({ where: typeof where === 'function' ? where(m.index) : where, word: m[0], message: rule.message(m[0]) });
    }
  }
}
for (const file of walkPages(srcDir)) {
  const rel = path.relative(srcDir, file).split(path.sep).join('/');
  const prose = fs.readFileSync(file, 'utf8')
    .replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n/, blank)
    .replace(/<script[\s\S]*?<\/script>/g, blank)
    .replace(/```[\s\S]*?```/g, blank)
    .replace(/<!--[\s\S]*?-->/g, blank)
    .replace(/`[^`\n]*`/g, blank)
    .replace(/<[^>\n]+>/g, blank)
    .replace(/\]\([^)]*\)/g, blank)
    .replace(/\{[.#][^}\n]*\}/g, blank)
    .replace(/https?:\/\/\S+/g, blank)
    .replace(/^\[[^\]]+\]:.*$/gm, blank);
  checkStyle(prose, index => `${rel}:${prose.slice(0, index).split('\n').length}`);
}
for (const route of model.routes) {
  for (const [typeName, type] of Object.entries(route.types)) {
    const owner = type.clrType ?? typeName;
    for (const [member, text] of [['', type.description], ['', type.remarks], ...(type.properties ?? []).flatMap(p => [[p.name, p.description], [p.name, p.remarks]])]) {
      if (text) checkStyle(text.replace(/`[^`]*`/g, m => m.replace(/./g, ' ')), `${owner}${member ? `.${member}` : ''}`);
    }
  }
  // Textes des méthodes de contrôleur affichés dans les pages : notes, réponses, titres des navigations et actions.
  for (const set of route.entitySets) {
    for (const o of set.operations) {
      const texts = [o.remarks, o.returns, o.kind === 'navigation' || o.kind === 'custom' ? o.summary : null];
      for (const text of texts) if (text) checkStyle(text.replace(/`[^`]*`/g, m => m.replace(/./g, ' ')).replace(/\]\([^)]*\)/g, m => m.replace(/./g, ' ')), `${set.controller ?? set.name}.${o.method}`);
    }
  }
}
// Résumés tautologiques (« Libellé du contrat » pour Contrat.Libelle) : à retirer, ou à remplacer par une vraie information.
for (const t of tautologies(model)) problems.push(`${t.clrType}.${t.champ} : résumé « ${t.description} » tautologique, le retirer ou dire ce que le nom ne dit pas.`);
const uniqueStyleIssues = [...new Map(styleIssues.map(s => [`${s.where}|${s.word}`, s])).values()];
for (const s of uniqueStyleIssues) problems.push(`${s.where} : « ${s.word} », ${s.message}.`);
for (const s of manualSections) problems.push(s);
for (const u of untitledOperations) problems.push(`${u} : sans titre, ajouter un <summary> à la méthode du contrôleur (« Lister les … »).`);
for (const m of requiredMismatches) {
  problems.push(`${m.page} : « Données obligatoires » diffère de l'API publique${m.missing.length ? ` (manquent ${m.missing.join(', ')})` : ''}${m.extra.length ? ` (en trop ${m.extra.join(', ')})` : ''}.`);
}

// Entity sets publiés par l'API mais ni documentés ni volontairement ignorés.
const unsorted = [...sets.keys()].filter(k => !pages.has(k) && !isIgnored(k));
if (unsorted.length) warnings.push(`${unsorted.length} entity sets ne sont ni documentés ni ignorés (reference/pages.json).`);

// ---------------------------------------------------------------------------------------------------------------------
// Sorties

if (reportFile) fs.writeFileSync(path.resolve(reportFile), renderReport());

if (checkMode && outdated.length) problems.unshift(`Pages à régénérer (npm run reference) : ${outdated.join(', ')}`);
for (const w of warnings) console.warn(`avertissement : ${w}`);
for (const p of problems) console.error(`erreur : ${p}`);
if (!checkMode) console.log(`${pages.size} pages traitées, ${outdated.length} fichiers mis à jour.`);
// La génération n'échoue pas : les problèmes vont dans le rapport (et la PR automatique). Seul --check bloque.
if (checkMode && problems.length) process.exitCode = 1;

function renderReport() {
  const lines = ['# GraphV1 : ce qu’il reste à documenter', '', `Modèle exporté de GraphV1 ${model.assemblyVersion}.`, ''];
  const missingRequired = [...pages.keys()].map(k => sets.get(k)).filter(Boolean)
    .filter(e => e.set.operations.some(o => o.verbs.includes('POST') && o.kind === 'collection') && !requiredOnCreate(e.route, e.typeName).length);
  // Un champ sans résumé est voulu quand il n'y a rien à dire de plus que son nom : seules les tautologies sont listées.
  const redondants = tautologies(model);

  lines.push('## Champs d’exemples qui n’existent plus', '');
  lines.push(...(staleFields.length ? ['| Page | Champ | Type | Où |', '|---|---|---|---|', ...staleFields.map(s => `| ${s.page} | \`${s.field}\` | ${s.type} | ${s.where} |`)] : ['Aucun.']), '');
  lines.push('## Noms techniques hors monospace', '', 'Utiliser le nom métier, ou le nom technique entre `` ` ``.', '');
  lines.push(...(bareTechnicalNames.length ? ['| Page | Ligne | Nom technique | Nom métier |', '|---|---|---|---|',
    ...bareTechnicalNames.map(t => `| ${t.page} | ${t.line} | ${t.name} | ${t.nom} |`)] : ['Aucun.']), '');
  lines.push('## « Données obligatoires » différentes de GraphV1', '');
  lines.push(...(requiredMismatches.length ? ['| Page | Manquent dans la page | En trop dans la page |', '|---|---|---|',
    ...requiredMismatches.map(m => `| ${m.page} | ${m.missing.map(f => `\`${f}\``).join(', ')} | ${m.extra.map(f => `\`${f}\``).join(', ')} |`)] : ['Aucune.']), '');
  lines.push('## Champs obligatoires à la création non renseignés dans GraphV1', '', 'À compléter avec `[RequiredOnCreate(...)]` sur la classe du modèle.', '');
  lines.push(...(missingRequired.length ? missingRequired.map(e => `- \`${e.key}\` (${e.set.controller ?? 'sans contrôleur'})`) : ['Aucun.']), '');
  lines.push('## Résumés tautologiques', '', 'Le `/// <summary>` ne dit rien de plus que le nom du champ : le retirer, ou dire ce que le nom ne dit pas.', '');
  lines.push(...(redondants.length ? ['| Champ | Résumé |', '|---|---|', ...redondants.map(t => `| \`${t.clrType}.${t.champ}\` | ${t.description} |`)] : ['Aucun.']), '');
  lines.push('## Entity sets à trier', '', 'À ajouter dans `reference/pages.json`, soit dans `pages` (une page sera créée), soit dans `ignore`.', '');
  const byNamespace = new Map();
  for (const key of unsorted) {
    const controller = sets.get(key).set.controller ?? '';
    const ns = controller.replace(/^GraphV1\.Controllers\.?/, '').replace(/\.?[^.]+$/, '') || 'Core';
    byNamespace.set(ns, [...(byNamespace.get(ns) ?? []), key]);
  }
  if (!unsorted.length) lines.push('Aucun.', '');
  else lines.push('| Domaine | Entity sets |', '|---|---|', ...[...byNamespace].sort().map(([ns, keys]) => `| ${ns} | ${keys.map(k => `\`${k}\``).join(', ')} |`), '');
  lines.push('## Méthodes de contrôleur non routées', '', 'Une méthode `Get…` sans navigation du même nom dans le type, ou une action non déclarée dans le modèle OData : aucune URL ne l’atteint, la page ne la montre pas.', '');
  lines.push(...(unroutedOperations.length ? unroutedOperations.map(u => `- \`${u}\``) : ['Aucune.']), '');
  lines.push('## Opérations absentes d’openapi.json', '', 'Leur URL ne se déduit pas du contrôleur (ni `key` ni `id`) : à décrire à la main ou à router par convention OData.', '');
  lines.push(...(openApi.skipped.length ? openApi.skipped.map(s => `- \`${s}\``) : ['Aucune.']), '');
  return lines.join('\n');
}
