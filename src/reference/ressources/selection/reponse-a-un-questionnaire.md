# Réponse à un questionnaire

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

## Lister les réponses aux questionnaires

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/ResponseSurvey \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/selection/$metadata#ResponseSurvey",
  "value": [
    {
      "JsonResponse": "",
      "RefId": 0,
      "UserID": 0,
      "JsonSurvey": "",
      "DateComplete": null,
      "SurveyId": 0,
      "Id": 1234567,
      "Nom": "",
      "Code": ""
    }
  ]
}
```

:::

## Récupérer une réponse à un questionnaire avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/ResponseSurvey/1234567 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/selection/$metadata#ResponseSurvey/$entity",
  "JsonResponse": "",
  "RefId": 0,
  "UserID": 0,
  "JsonSurvey": "",
  "DateComplete": null,
  "SurveyId": 0,
  "Id": 1234567,
  "Nom": "",
  "Code": ""
}
```

:::

## Créer une réponse à un questionnaire

### Données obligatoires

- `SurveyId`, identifiant du questionnaire *(voir [Questionnaire](/reference/ressources/selection/questionnaire))*

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/ResponseSurvey \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "SurveyId": 1234567
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/selection/$metadata#ResponseSurvey/$entity",
  "JsonResponse": "",
  "RefId": 0,
  "UserID": 0,
  "JsonSurvey": "",
  "DateComplete": null,
  "SurveyId": 1234567,
  "Id": 1234567,
  "Nom": "",
  "Code": ""
}
```

:::

## Modifier une réponse à un questionnaire

Comme pour toute autre mise à jour de données, [cette mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees) s’applique.

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/ResponseSurvey/1234567 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "SurveyId": 1234567
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/selection/$metadata#ResponseSurvey/$entity",
  "JsonResponse": "",
  "RefId": 0,
  "UserID": 0,
  "JsonSurvey": "",
  "DateComplete": null,
  "SurveyId": 1234567,
  "Id": 1234567,
  "Nom": "",
  "Code": ""
}
```

:::

## Supprimer une réponse à un questionnaire

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/ResponseSurvey/1234567 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
