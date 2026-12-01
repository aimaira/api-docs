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

const vides = {};
const echecs = [];
for (const route of model.routes) {
  for (const set of route.entitySets) {
    if (!set.operations.some(o => o.kind === 'entity' && o.verbs.includes('GET'))) continue;
    const key = route.prefix ? `${route.prefix}/${set.name}` : set.name;
    try {
      const response = await fetch(`${url}/${key}/${INCONNU}`, { headers: { ...auth, Accept: 'application/json' } });
      if (!response.ok) {
        // Certaines ressources répondent une erreur pour un identifiant inconnu : le mode test la rejoue. Seul le
        // message de premier niveau est gardé (le fichier est publié avec le site) : ni pile d'appels, ni innererror.
        // Une erreur de passerelle (502, 503, 504) est passagère : elle n'est pas un comportement de GraphV1.
        echecs.push(`${key} : ${response.status}`);
        if (response.status >= 502) continue;
        const type = response.headers.get('content-type') ?? 'text/plain';
        const texte = await response.text();
        let corps = type.startsWith('text/html') ? texte.slice(0, 300) : '';
        try {
          const json = JSON.parse(texte);
          if (json.error) corps = JSON.stringify({ error: { code: json.error.code ?? '', message: json.error.message ?? '' } });
          else if (json.ErrorCode !== undefined) corps = JSON.stringify({ ErrorCode: json.ErrorCode, Message: json.Message, Target: null, Details: null });
          else if (json.Message) corps = JSON.stringify({ Message: json.Message });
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
