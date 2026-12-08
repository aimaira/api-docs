# Évaluation

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

::: info À savoir

À la création, le serveur crée une note vide pour chaque apprenant inscrit au cours.

Les notes d'un apprenant se lisent par son [Inscription à un cours](/reference/ressources/pedagogie/inscription-a-un-cours) : `GET InscriptionCours/1234567/ApprenantEvaluation` (voir le [cas d'usage](/reference/cas-d-usage/recuperer-les-notes-d-un-apprenant)).

:::

## Récupérer une évaluation avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Evaluation/2098367 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Evaluation/$entity",
  "Id": 2098367,
  "Nom": "",
  "Code": "",
  "CoursId": 0,
  "TypeEvaluationId": 0,
  "NotesPubliees": false,
  "Ponderation": 0,
  "Excusable": false,
  "Anonyme": false,
  "Duree": 0,
  "IdEvaluationParent": 0,
  "DateFinalisation": null
}
```

:::

## Créer une évaluation

### Données obligatoires

- `Nom`, nom ou libellé de la ressource
- `CoursId`
- `TypeEvaluationId`

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Evaluation \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "Nom",
  "CoursId": 2058904,
  "TypeEvaluationId": 2124458
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Evaluation/$entity",
  "Id": 2098367,
  "Nom": "Nom",
  "Code": "",
  "CoursId": 2058904,
  "TypeEvaluationId": 2124458,
  "NotesPubliees": false,
  "Ponderation": 0,
  "Excusable": false,
  "Anonyme": false,
  "Duree": 0,
  "IdEvaluationParent": 0,
  "DateFinalisation": null
}
```

:::

## Modifier une évaluation

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Evaluation/2098367 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "Nom",
  "Code": "",
  "CoursId": 2058904,
  "TypeEvaluationId": 2124458,
  "NotesPubliees": false,
  "Ponderation": 0,
  "Excusable": false,
  "Anonyme": false,
  "Duree": 0,
  "IdEvaluationParent": 0,
  "DateFinalisation": null
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Evaluation/$entity",
  "Id": 2098367,
  "Nom": "Nom",
  "Code": "",
  "CoursId": 2058904,
  "TypeEvaluationId": 2124458,
  "NotesPubliees": false,
  "Ponderation": 0,
  "Excusable": false,
  "Anonyme": false,
  "Duree": 0,
  "IdEvaluationParent": 0,
  "DateFinalisation": null
}
```

:::

## Supprimer une évaluation

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Evaluation/2098367 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
