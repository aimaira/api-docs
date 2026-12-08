#!/usr/bin/env node
// Capture, pour chaque ressource, l'« entité vide » que GraphV1 renvoie pour un identifiant inconnu : un GET
// /Ressource/{inconnu} répond 200 avec l'entité par défaut (valeurs des constructeurs C# : "" ou null, 0, true, "Euro"…).
// Le mode test de la documentation part de ces valeurs pour les champs qu'une requête ne renseigne pas : elles
// collent ainsi au C# sans être recopiées à la main.
//
//   AIMAIRA_API_URL=… AIMAIRA_API_USER=… AIMAIRA_API_PASSWORD=… node scripts/entites-vides.mjs
//
// Lecture seule. À relancer sur une instance de test quand le modèle de GraphV1 change : `npm run reference:check`
// signale les ressources dont l'entité vide manque.
import fs from 'node:fs';
import path from 'node:path';

const repo = path.resolve(import.meta.dirname, '..');
const sortie = path.join(repo, 'reference', 'entites-vides.json');
const model = JSON.parse(fs.readFileSync(path.join(repo, 'reference', 'reference-api.json'), 'utf8').replace(/^﻿/, ''));

const url = process.env.AIMAIRA_API_URL?.replace(/\/+$/, '');
const auth = process.env.AIMAIRA_API_KEY
  ? { 'X-ApiKey': process.env.AIMAIRA_API_KEY }
  : { Authorization: `Basic ${Buffer.from(`${process.env.AIMAIRA_API_USER}:${process.env.AIMAIRA_API_PASSWORD}`).toString('base64')}` };
if (!url || (!process.env.AIMAIRA_API_KEY && !process.env.AIMAIRA_API_USER)) {
  console.error('Définir AIMAIRA_API_URL et AIMAIRA_API_USER / AIMAIRA_API_PASSWORD (ou AIMAIRA_API_KEY).');
  process.exit(1);
}

// Un identifiant qui n'existe sur aucune instance.
const INCONNU = 999999999; // tient dans un int, certaines clés en sont
const GUID_INCONNU = '00000000-0000-0000-0000-000000000000';

// Type de la clé (Streamid de File est un Guid), en remontant les types de base.
function typeDeCle(route, typeName) {
  for (let name = typeName; name && route.types[name]; name = route.types[name].baseType) {
    const t = route.types[name];
    if (t.key) {
      for (let n = typeName; n && route.types[n]; n = route.types[n].baseType) {
        const p = route.types[n].properties.find(x => x.name === t.key[0]);
        if (p) return p.type;
      }
    }
  }
  return 'Edm.Int64';
}
// Piles d'appels vidées : elles changent à chaque déploiement et ne disent rien du comportement.
const sansPile = v => Array.isArray(v) ? v.map(sansPile) : v && typeof v === 'object'
  ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, !/^stacktrace$/i.test(k) ? sansPile(x) : x && typeof x === 'object' ? { ...x, Value: '' } : '']))
  : v;

const vides = {};
const echecs = [];
for (const route of model.routes) {
  for (const set of route.entitySets) {
    const key = route.prefix ? `${route.prefix}/${set.name}` : set.name;
    // Lecture par clé dans la route, ou action de liste qui prend la clé dans la chaîne de requête (TypeSignature : ?id=).
    const parCle = set.operations.some(o => o.kind === 'entity' && o.verbs.includes('GET'));
    const parRequete = set.operations.find(o => o.kind === 'collection' && o.verbs.includes('GET') && o.parameters.length === 1 && o.returnsCollection === false);
    if (!parCle && !parRequete) continue;
    const inconnu = typeDeCle(route, set.entityType) === 'Edm.Guid' ? GUID_INCONNU : INCONNU;
    const adresse = parCle ? `${url}/${key}/${inconnu}` : `${url}/${key}?${parRequete.parameters[0]}=${inconnu}`;
    try {
      const response = await fetch(adresse, { headers: { ...auth, Accept: 'application/json' } });
      if (!response.ok) {
        // Certaines ressources répondent une erreur pour un identifiant inconnu : le mode test la rejoue telle quelle,
        // piles d'appels vidées (le fichier est publié avec le site). Une erreur de passerelle (502, 503, 504) est
        // passagère : elle n'est pas un comportement de GraphV1.
        echecs.push(`${key} : ${response.status}`);
        if (response.status >= 502) continue;
        const type = response.headers.get('content-type') ?? '';
        const texte = await response.text();
        let corps = type.startsWith('text/html') ? texte.slice(0, 300) : '';
        try {
          const json = JSON.parse(texte);
          corps = JSON.stringify(sansPile(json));
        } catch { /* corps non JSON : HTML ou vide */ }
        vides[key] = { erreur: { statut: response.status, type, corps } };
        continue;
      }
      const { '@odata.context': _, ...entite } = await response.json();
      vides[key] = { entite };
    } catch (e) {
      echecs.push(`${key} : ${e.message}`);
    }
  }
}

fs.writeFileSync(sortie, JSON.stringify(vides, null, 2) + '\n');
console.log(`${Object.keys(vides).length} entités vides écrites dans ${path.relative(repo, sortie)}.`);
for (const e of echecs) console.warn(`non capturée : ${e}`);
