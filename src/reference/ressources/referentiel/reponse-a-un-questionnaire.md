# Réponse à un questionnaire

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

::: info À savoir

Une réponse finalisée n'est plus modifiable, sauf si son questionnaire l'autorise : les modifications envoyées sont alors ignorées. Aucune liste n'est proposée, même filtrée : une réponse se lit uniquement par son identifiant (`ResponseSurvey/1234567`), et une lecture sans identifiant renvoie une erreur.

:::

## Récupérer une réponse à un questionnaire avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/ResponseSurvey/2194216 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#ResponseSurvey/$entity",
  "Id": 2194216,
  "Nom": "",
  "Code": "",
  "JsonResponse": "",
  "RefId": 0,
  "UserID": 0,
  "JsonSurvey": "",
  "DateComplete": null,
  "LastUpdate": null,
  "SurveyId": 0
}
```

:::

## Créer une réponse à un questionnaire

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/ResponseSurvey \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "Nom",
  "Code": "CODE",
  "JsonResponse": "texte",
  "RefId": 2140271,
  "UserID": 1,
  "JsonSurvey": "texte",
  "DateComplete": "2026-09-01T08:00:00+02:00",
  "LastUpdate": "2026-09-01T08:00:00+02:00",
  "SurveyId": 2852778
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#ResponseSurvey/$entity",
  "Id": 2194216,
  "Nom": "Nom",
  "Code": "CODE",
  "JsonResponse": "texte",
  "RefId": 2140271,
  "UserID": 1,
  "JsonSurvey": "texte",
  "DateComplete": "2026-09-01T08:00:00+02:00",
  "LastUpdate": "2026-09-01T08:00:00+02:00",
  "SurveyId": 2852778
}
```

:::

## Modifier une réponse à un questionnaire

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/ResponseSurvey/2194216 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "Nom",
  "Code": "CODE",
  "JsonResponse": "texte",
  "RefId": 2140271,
  "UserID": 1,
  "JsonSurvey": "texte",
  "DateComplete": "2026-09-01T08:00:00+02:00",
  "LastUpdate": "2026-09-01T08:00:00+02:00",
  "SurveyId": 2852778
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#ResponseSurvey/$entity",
  "Id": 2194216,
  "Nom": "Nom",
  "Code": "CODE",
  "JsonResponse": "texte",
  "RefId": 2140271,
  "UserID": 1,
  "JsonSurvey": "texte",
  "DateComplete": "2026-09-01T08:00:00+02:00",
  "LastUpdate": "2026-09-01T08:00:00+02:00",
  "SurveyId": 2852778
}
```

:::

## Supprimer une réponse à un questionnaire

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/ResponseSurvey/2194216 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
