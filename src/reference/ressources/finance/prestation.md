# Prestation

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

## Récupérer une prestation avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Prestation/2874314 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Prestation/$entity",
  "Id": 2874314,
  "Nom": "",
  "Code": "",
  "PhraseExplicative": "",
  "PrestationDescription": null,
  "CategoriePrestationId": 0,
  "Automatique": false,
  "Total": 0
}
```

:::

## Créer une prestation

### Champs particuliers

#### `Automatique`

Indique si la prestation est appliquée automatiquement. Lecture seule.

#### `Total`

Montant total de la prestation. Lecture seule.

### Données obligatoires

- `Nom`, nom ou libellé de la ressource
- `CategoriePrestationId`, identifiant de la catégorie de prestation *(voir [Catégorie de prestation](/reference/ressources/finance/categorie-de-prestation))*

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Prestation \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "Nom",
  "CategoriePrestationId": 2898798
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Prestation/$entity",
  "Id": 2874314,
  "Nom": "Nom",
  "Code": "",
  "PhraseExplicative": "",
  "PrestationDescription": null,
  "CategoriePrestationId": 2898798,
  "Automatique": false,
  "Total": 0
}
```

:::

## Modifier une prestation

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Prestation/2874314 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "Nom",
  "Code": "",
  "PhraseExplicative": "",
  "PrestationDescription": null,
  "CategoriePrestationId": 2898798
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Prestation/$entity",
  "Id": 2874314,
  "Nom": "Nom",
  "Code": "",
  "PhraseExplicative": "",
  "PrestationDescription": null,
  "CategoriePrestationId": 2898798,
  "Automatique": false,
  "Total": 0
}
```

:::

## Supprimer une prestation

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Prestation/2874314 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
