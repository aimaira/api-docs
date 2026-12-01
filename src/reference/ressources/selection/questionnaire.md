# Questionnaire

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

## Récupérer un questionnaire avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/Survey/1234567 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/selection/$metadata#Survey/$entity",
  "Json": "",
  "Libelle": "",
  "DebutOuverture": null,
  "FinOuverture": null,
  "CategorieSurveyId": 0,
  "RefId": 0,
  "Id": 1234567,
  "Nom": "",
  "Code": ""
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
  "DebutOuverture": "2026-09-01T00:00:00+02:00"
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/selection/$metadata#Survey/$entity",
  "Json": "",
  "Libelle": "",
  "DebutOuverture": "2026-09-01T00:00:00+02:00",
  "FinOuverture": null,
  "CategorieSurveyId": 0,
  "RefId": 0,
  "Id": 1234567,
  "Nom": "",
  "Code": ""
}
```

:::

## Modifier un questionnaire

Comme pour toute autre mise à jour de données, [cette mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees) s’applique.

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/Survey/1234567 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "DebutOuverture": "2026-09-01T00:00:00+02:00"
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/selection/$metadata#Survey/$entity",
  "Json": "",
  "Libelle": "",
  "DebutOuverture": "2026-09-01T00:00:00+02:00",
  "FinOuverture": null,
  "CategorieSurveyId": 0,
  "RefId": 0,
  "Id": 1234567,
  "Nom": "",
  "Code": ""
}
```

:::

## Supprimer un questionnaire

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/Survey/1234567 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
