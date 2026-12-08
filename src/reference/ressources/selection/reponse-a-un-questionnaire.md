# Réponse à un questionnaire

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

## Lister les réponses aux questionnaires

::: code-group

```bash [cURL]
curl 'https://myapi.aimaira.net/GraphV1/selection/ResponseSurvey?$filter=RefId%20eq%20194543' \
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
      "Id": 2658635,
      "Nom": "",
      "Code": "",
      "JsonResponse": "",
      "RefId": 0,
      "UserID": 0,
      "JsonSurvey": "",
      "DateComplete": null,
      "SurveyId": 0
    }
  ]
}
```

:::

## Récupérer une réponse à un questionnaire avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/ResponseSurvey/2658635 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/selection/$metadata#ResponseSurvey/$entity",
  "Id": 2658635,
  "Nom": "",
  "Code": "",
  "JsonResponse": "",
  "RefId": 0,
  "UserID": 0,
  "JsonSurvey": "",
  "DateComplete": null,
  "SurveyId": 0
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
  "SurveyId": 2852778
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/selection/$metadata#ResponseSurvey/$entity",
  "Id": 2658635,
  "Nom": "",
  "Code": "",
  "JsonResponse": "",
  "RefId": 0,
  "UserID": 0,
  "JsonSurvey": "",
  "DateComplete": null,
  "SurveyId": 2852778
}
```

:::

## Modifier une réponse à un questionnaire

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/ResponseSurvey/2658635 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "",
  "Code": "",
  "JsonResponse": "",
  "RefId": 0,
  "UserID": 0,
  "JsonSurvey": "",
  "DateComplete": null,
  "SurveyId": 2852778
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/selection/$metadata#ResponseSurvey/$entity",
  "Id": 2658635,
  "Nom": "",
  "Code": "",
  "JsonResponse": "",
  "RefId": 0,
  "UserID": 0,
  "JsonSurvey": "",
  "DateComplete": null,
  "SurveyId": 2852778
}
```

:::

## Supprimer une réponse à un questionnaire

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/ResponseSurvey/2658635 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
