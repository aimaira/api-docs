# Pause

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

## Lister les pauses

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/Pause \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/selection/$metadata#Pause",
  "value": [
    {
      "Id": 2033320,
      "Nom": "",
      "Code": "",
      "Debut": "PT0S",
      "Fin": "PT0S",
      "EpreuveId": 0
    }
  ]
}
```

:::

## Récupérer une pause avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/Pause/2033320 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/selection/$metadata#Pause/$entity",
  "Id": 2033320,
  "Nom": "",
  "Code": "",
  "Debut": "PT0S",
  "Fin": "PT0S",
  "EpreuveId": 0
}
```

:::

## Créer une pause

### Champs particuliers

#### `Debut`

Heure de début de la pause. Heure au format durée ISO 8601, par exemple `PT8H30M`. Omise dans une modification, remise à minuit.

#### `Fin`

Heure de fin de la pause. Heure au format durée ISO 8601, par exemple `PT8H30M`. Omise dans une modification, remise à minuit.

### Données obligatoires

- `EpreuveId`, identifiant de l'épreuve

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/Pause \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "Debut": "PT1H30M",
  "Fin": "PT1H30M",
  "EpreuveId": 2338732
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/selection/$metadata#Pause/$entity",
  "Id": 2033320,
  "Nom": "",
  "Code": "",
  "Debut": "PT1H30M",
  "Fin": "PT1H30M",
  "EpreuveId": 2338732
}
```

:::

## Modifier une pause

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/Pause/2033320 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "",
  "Code": "",
  "Debut": "PT1H30M",
  "Fin": "PT1H30M",
  "EpreuveId": 2338732
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/selection/$metadata#Pause/$entity",
  "Id": 2033320,
  "Nom": "",
  "Code": "",
  "Debut": "PT1H30M",
  "Fin": "PT1H30M",
  "EpreuveId": 2338732
}
```

:::

## Supprimer une pause

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/Pause/2033320 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
