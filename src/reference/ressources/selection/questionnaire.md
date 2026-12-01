# Questionnaire

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

## Récupérer un questionnaire avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/Survey/2022264 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/selection/$metadata#Survey/$entity",
  "Id": 2022264,
  "Nom": "",
  "Code": "",
  "Json": "",
  "Libelle": null,
  "DebutOuverture": null,
  "FinOuverture": null,
  "CategorieSurveyId": 0,
  "RefId": null
}
```

:::

## Créer un questionnaire

### Champs particuliers

#### `CategorieSurveyId`

Catégorie du questionnaire. Valeurs possibles : 0 (par défaut), 1 (convention), 2 (pédagogie), 100 (évaluation de candidat).

### Données obligatoires

- `DebutOuverture`, date d'ouverture du questionnaire

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/Survey \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "DebutOuverture": "2026-09-01T08:00:00+02:00"
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/selection/$metadata#Survey/$entity",
  "Id": 2022264,
  "Nom": "",
  "Code": "",
  "Json": "",
  "Libelle": null,
  "DebutOuverture": "2026-09-01T08:00:00+02:00",
  "FinOuverture": null,
  "CategorieSurveyId": 0,
  "RefId": null
}
```

:::

## Modifier un questionnaire

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/Survey/2022264 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "",
  "Code": "",
  "Json": "",
  "Libelle": null,
  "DebutOuverture": "2026-09-01T08:00:00+02:00",
  "FinOuverture": null,
  "CategorieSurveyId": 0,
  "RefId": null
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/selection/$metadata#Survey/$entity",
  "Id": 2022264,
  "Nom": "",
  "Code": "",
  "Json": "",
  "Libelle": null,
  "DebutOuverture": "2026-09-01T08:00:00+02:00",
  "FinOuverture": null,
  "CategorieSurveyId": 0,
  "RefId": null
}
```

:::

## Supprimer un questionnaire

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/Survey/2022264 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
