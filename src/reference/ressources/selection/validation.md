# Validation

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

::: info À savoir

Un refus renvoie un identifiant négatif.

:::

## Récupérer une validation avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/Validation/2018573 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/selection/$metadata#Validation/$entity",
  "Id": 2018573,
  "Nom": "",
  "Code": "",
  "TypeValidation": "",
  "IdReference": 0,
  "Date": "2026-12-01T14:03:47.111953+01:00",
  "Rejete": false
}
```

:::

## Créer une validation

### Champs particuliers

#### `IdReference`

Identifiant de l'objet validé. Doit être strictement positif : la valeur 0 est refusée. Non modifiable après la création.

#### `Date`

Date de la validation. Date et heure courantes si absente à la création.

### Données obligatoires

- `TypeValidation`, type de validation
- `IdReference`, identifiant de l'objet validé

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/Validation \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "TypeValidation": "texte",
  "IdReference": 2057597
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/selection/$metadata#Validation/$entity",
  "Id": 2018573,
  "Nom": "",
  "Code": "",
  "TypeValidation": "texte",
  "IdReference": 2057597,
  "Date": "2026-12-01T14:03:47.111953+01:00",
  "Rejete": false
}
```

:::

## Modifier une validation

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/Validation/2018573 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "",
  "Code": "",
  "TypeValidation": "texte",
  "IdReference": 2057597,
  "Date": "2026-12-01T14:03:47.111953+01:00",
  "Rejete": false
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/selection/$metadata#Validation/$entity",
  "Id": 2018573,
  "Nom": "",
  "Code": "",
  "TypeValidation": "texte",
  "IdReference": 2057597,
  "Date": "2026-12-01T14:03:47.111953+01:00",
  "Rejete": false
}
```

:::

## Supprimer une validation

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/Validation/2018573 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
