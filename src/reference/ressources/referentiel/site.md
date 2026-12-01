# Site

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

## Lister les sites

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Site \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Site",
  "value": [
    {
      "Id": 2374030,
      "Nom": "",
      "Code": "",
      "AdresseId": 0,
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

## Récupérer un site avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Site/2374030 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Site/$entity",
  "Id": 2374030,
  "Nom": "",
  "Code": "",
  "AdresseId": 0,
  "EntiteJuridiqueId": 0,
  "NomExterne": "",
  "Latitude": 0,
  "Longitude": 0,
  "ReferenceExterne": ""
}
```

:::

## Créer un site

### Champs particuliers

#### `ReferenceExterne`

Référence du site dans un système externe. 50 caractères au plus.

### Données obligatoires

- `Nom`, nom ou libellé de la ressource

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Site \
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
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Site/$entity",
  "Id": 2374030,
  "Nom": "Nom",
  "Code": "",
  "AdresseId": 0,
  "EntiteJuridiqueId": 0,
  "NomExterne": "",
  "Latitude": 0,
  "Longitude": 0,
  "ReferenceExterne": ""
}
```

:::

## Modifier un site

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Site/2374030 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "Nom",
  "Code": "",
  "AdresseId": 0,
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
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Site/$entity",
  "Id": 2374030,
  "Nom": "Nom",
  "Code": "",
  "AdresseId": 0,
  "EntiteJuridiqueId": 0,
  "NomExterne": "",
  "Latitude": 0,
  "Longitude": 0,
  "ReferenceExterne": ""
}
```

:::

## Supprimer un site

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Site/2374030 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
