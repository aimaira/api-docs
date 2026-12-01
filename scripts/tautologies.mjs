// Résumés de champ tautologiques : la description (<summary>) ne dit rien de plus que le nom du champ et celui de
// l'entité (« Libellé du contrat » pour Contrat.Libelle, « Identifiant du pays » pour PaysId). Un champ sans rien de
// plus à dire n'a pas de résumé : on n'en écrit un que s'il apporte une information.
//
// Comparaison mot à mot, sans accents ni petits mots ; deux mots sont égaux s'ils partagent leurs 5 premières lettres
// (pluriels, féminins : « inscriptions » / « inscription », « commandée » / « commande »).

const PETITS_MOTS = new Set('le la les l de du des d un une au aux a à en et ou par pour sur dans ce cette son sa ses leur indique si est sont'.split(' '));
const SYNONYMES = { identifiant: 'id', identifiants: 'id', numero: 'num' };

const sansAccents = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
const mots = s => sansAccents(s).replace(/[^a-z0-9]+/g, ' ').split(' ').filter(w => w && !PETITS_MOTS.has(w)).map(w => SYNONYMES[w] ?? w);
const motsDuNom = s => mots(s.replace(/([a-z0-9])([A-Z])/g, '$1 $2').replace(/([A-Z]+)([A-Z][a-z])/g, '$1 $2'));
const proches = (a, b) => a === b || (a.length >= 4 && b.length >= 4 && a.slice(0, 5) === b.slice(0, 5));

export function estTautologique(description, champ, entite) {
  const resume = mots(description ?? '');
  if (!resume.length) return false;
  const reference = [...motsDuNom(champ), ...motsDuNom(entite)];
  return resume.every(w => reference.some(r => proches(w, r)));
}

// Champs du modèle exporté dont le résumé est tautologique, propres ou redocumentés (inheritedDocs).
export function tautologies(model) {
  const trouves = new Map();
  for (const route of model.routes) {
    for (const [typeName, type] of Object.entries(route.types)) {
      const entite = typeName.split('.').pop();
      for (const p of [...(type.properties ?? []), ...(type.inheritedDocs ?? [])]) {
        if (!p.description || !estTautologique(p.description, p.name, entite)) continue;
        const cle = `${type.clrType ?? typeName}.${p.name}`;
        if (!trouves.has(cle)) trouves.set(cle, { clrType: type.clrType ?? typeName, entite, champ: p.name, description: p.description });
      }
    }
  }
  return [...trouves.values()];
}
