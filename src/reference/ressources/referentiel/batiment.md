# Bâtiment

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

## Lister les bâtiments

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Batiment \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Batiment",
  "value": [
    {
      "Id": 2019319,
      "Nom": "",
      "Code": "",
      "AdresseId": 0,
      "SiteId": 0,
      "EntiteJuridiqueId": 0,
      "NomExterne": "",
      "Latitude": 0,
      "Longitude": 0,
      "ReferenceExterne": ""
    }
  ]
}
```

:::

## Récupérer un bâtiment avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Batiment/2019319 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Batiment/$entity",
  "Id": 2019319,
  "Nom": "",
  "Code": "",
  "AdresseId": 0,
  "SiteId": 0,
  "EntiteJuridiqueId": 0,
  "NomExterne": "",
  "Latitude": 0,
  "Longitude": 0,
  "ReferenceExterne": ""
}
```

:::

## Créer un bâtiment

### Champs particuliers

#### `ReferenceExterne`

Référence du bâtiment dans un système externe. 50 caractères au plus.

### Données obligatoires

- `Nom`, nom ou libellé de la ressource

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Batiment \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "Nom"
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Batiment/$entity",
  "Id": 2019319,
  "Nom": "Nom",
  "Code": "",
  "AdresseId": 0,
  "SiteId": 0,
  "EntiteJuridiqueId": 0,
  "NomExterne": "",
  "Latitude": 0,
  "Longitude": 0,
  "ReferenceExterne": ""
}
```

:::

## Modifier un bâtiment

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Batiment/2019319 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "Nom",
  "Code": "",
  "AdresseId": 0,
  "SiteId": 0,
  "EntiteJuridiqueId": 0,
  "NomExterne": "",
  "Latitude": 0,
  "Longitude": 0,
  "ReferenceExterne": ""
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Batiment/$entity",
  "Id": 2019319,
  "Nom": "Nom",
  "Code": "",
  "AdresseId": 0,
  "SiteId": 0,
  "EntiteJuridiqueId": 0,
  "NomExterne": "",
  "Latitude": 0,
  "Longitude": 0,
  "ReferenceExterne": ""
}
```

:::

## Supprimer un bâtiment

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Batiment/2019319 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
