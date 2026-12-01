# Modalité de séance

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

## Lister les modalités de séance

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Modalite \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Modalite",
  "value": [
    {
      "Id": 2024866,
      "Nom": "",
      "Code": "",
      "LibelleExterne": null,
      "Presentiel": false,
      "Distanciel": false
    }
  ]
}
```

:::

## Récupérer une modalité de séance avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Modalite/2024866 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Modalite/$entity",
  "Id": 2024866,
  "Nom": "",
  "Code": "",
  "LibelleExterne": null,
  "Presentiel": false,
  "Distanciel": false
}
```

:::

## Créer une modalité de séance

### Champs particuliers

#### `Code`

Code de la ressource. Doit être unique parmi les modalités de séance.

### Données obligatoires

- `Nom`, nom ou libellé de la ressource
- `Code`, code de la ressource

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Modalite \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "Nom",
  "Code": "CODE"
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Modalite/$entity",
  "Id": 2024866,
  "Nom": "Nom",
  "Code": "CODE",
  "LibelleExterne": null,
  "Presentiel": false,
  "Distanciel": false
}
```

:::

## Modifier une modalité de séance

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Modalite/2024866 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "Nom",
  "Code": "CODE",
  "LibelleExterne": null,
  "Presentiel": false,
  "Distanciel": false
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Modalite/$entity",
  "Id": 2024866,
  "Nom": "Nom",
  "Code": "CODE",
  "LibelleExterne": null,
  "Presentiel": false,
  "Distanciel": false
}
```

:::

## Supprimer une modalité de séance

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Modalite/2024866 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
