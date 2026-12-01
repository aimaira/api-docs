---
name: aimaira-api
description: Lire et écrire les données d'une instance AIMAIRA (ERP de l'enseignement supérieur) avec son API publique OData (GraphV1) - apprenants, inscriptions, candidats, dossiers de candidature, programmes, séquences, cours, évaluations, conventions, entreprises, clients, factures, événements du calendrier, etc. À utiliser dès que l'utilisateur demande une donnée de son AIMAIRA, veut créer ou modifier un enregistrement, construire une requête ou une intégration avec l'API AIMAIRA, ou mentionne GraphV1, myapi.aimaira.net ou une ressource de l'API.
---

# API AIMAIRA (GraphV1)

API REST qui suit OData v4 : une URL par ressource, JSON en entrée et en sortie, verbes `GET`, `POST`, `PUT`,
`DELETE`. Documentation : https://aimaira.github.io/api-docs/

## Connexion

Les accès viennent de variables d'environnement, jamais de la conversation :

- `AIMAIRA_API_URL` : URL racine, par exemple `https://monecole-pp.aimaira.net/GraphV1` (pré-production) ;
- `AIMAIRA_API_USER` et `AIMAIRA_API_PASSWORD` (HTTP Basic), ou `AIMAIRA_API_KEY` (en-tête `X-ApiKey`).

Si elles manquent, demande à l'utilisateur de les définir dans son terminal ; ne lui demande pas de coller un mot de
passe dans la conversation. N'affiche, ne journalise et ne recopie jamais leur valeur : laisse le shell les développer.

```bash
# Basic
curl -s "$AIMAIRA_API_URL/Programme?\$top=5" -u "$AIMAIRA_API_USER:$AIMAIRA_API_PASSWORD"
# Clé d'API
curl -s "$AIMAIRA_API_URL/Programme?\$top=5" -H "X-ApiKey: $AIMAIRA_API_KEY"
```

```powershell
$auth = @{ Authorization = 'Basic ' + [Convert]::ToBase64String([Text.Encoding]::UTF8.GetBytes("$env:AIMAIRA_API_USER`:$env:AIMAIRA_API_PASSWORD")) }
Invoke-RestMethod "$env:AIMAIRA_API_URL/Programme?`$top=5" -Headers $auth
```

## Trouver la bonne ressource

- La description OpenAPI 3 de toute l'API : https://aimaira.github.io/api-docs/openapi.json. Cherches-y le chemin, les
  champs (avec leur description), les champs obligatoires et les verbes permis, plutôt que de deviner un nom.
- Une page par ressource, avec exemples : https://aimaira.github.io/api-docs/reference/ (index par univers).
- Sur l'instance elle-même : `GET $AIMAIRA_API_URL/` liste les ressources, `GET $AIMAIRA_API_URL/$metadata` donne le
  modèle complet.

## Lire

- Les options OData (`$filter`, `$top`, `$select`, `$orderby`) sont en général appliquées par le serveur **après**
  avoir lu toute la liste : elles réduisent la réponse, pas le temps de traitement. Lister une grosse ressource
  (apprenants, inscriptions…) reste lent même avec `$top=5`.
- Pour cibler, préfère dans l'ordre :
  1. une entité par son identifiant : `Ressource/{id}` ;
  2. une navigation depuis son parent : `Candidat/1234/Dossiers`, `Apprenant/1234/Conventions` ;
  3. un filtre d'égalité sur un code ou sur l'identifiant du parent, que beaucoup de ressources transmettent
     directement à la base : `Apprenant?$filter=Code eq 'APP001'`, `EcheanceConvention?$filter=ConventionId eq 1234`.
- Garde `$select` (champs utiles) et `$top` pour que la réponse reste lisible :
  `Apprenant?$filter=Nom eq 'Dupont'&$select=Id,Code,Nom,Prenoms&$top=20`.
- **Évite `$expand` sur une liste.** Chaque entité liée est chargée par une requête à part : sur une liste, cela fait
  une requête par élément, et c'est très lent. Récupère plutôt les listes séparément, puis rapproche-les toi-même par
  identifiant : par exemple `Inscription` (champs `ApprenantId`, `ProgrammeId`) d'un côté, `Apprenant` et `Programme`
  de l'autre, joints sur `Id`. `$expand` reste acceptable sur une seule entité (`Candidat/1234?$expand=Adresse`).
- Dans une URL de shell, échappe le `$` des options (`\$top`, ``` `$top ```).

## Écrire

Les écritures modifient des données réelles de l'établissement.

1. Avant tout `POST`, `PUT` ou `DELETE`, montre à l'utilisateur la requête exacte (méthode, URL, corps) et
   l'environnement visé, et attends son accord explicite. Préfère la pré-production ; en production, rappelle-le.
2. **Une mise à jour remplace l'entité entière** : un champ absent du corps est remis à zéro. Fais d'abord un `GET` de
   l'entité, modifie les champs voulus, puis renvoie l'entité complète.
3. **Contrôle `Id` dans la réponse, pas seulement le code HTTP.** Une écriture refusée (donnée obligatoire manquante,
   identifiant inconnu) répond souvent `200`, avec `"Id"` à -1, à 0 ou négatif, parfois un `400` ou `false`. Seul un `Id`
   positif prouve la réussite.
4. Les données obligatoires d'une création sont dans la page de la ressource (« Données obligatoires ») et dans
   `openapi.json` (`required`). Les champs décrits « Lecture seule » sont ignorés en écriture.
5. Ne supprime jamais en masse ; une suppression à la fois, chacune confirmée.

## Réponses

- Liste : `{ "@odata.context": …, "value": [ … ] }`. Entité : l'objet directement.
- Dates en ISO 8601 avec fuseau (`2026-09-01T00:00:00+02:00`).
- `401` : accès invalides ou absents. `403` : le compte n'a pas le droit sur cette ressource. `404` : ressource ou
  identifiant inconnu.

Pour une réponse volumineuse, écris-la dans un fichier et lis-en seulement la partie utile.
