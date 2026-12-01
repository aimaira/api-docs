# Forme juridique

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

## Lister les formes juridiques

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/FormeJuridique \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#FormeJuridique",
  "value": [
    {
      "Id": 1234567,
      "Nom": "",
      "Code": "",
      "AppellationInsee": ""
    }
  ]
}
```

:::

## Récupérer une forme juridique avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/FormeJuridique/1234567 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#FormeJuridique/$entity",
  "Id": 1234567,
  "Nom": "",
  "Code": "",
  "AppellationInsee": ""
}
```

:::

## Créer une forme juridique

### Données obligatoires

- `Nom`, nom ou libellé de la ressource
- `Code`, code de la ressource

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/FormeJuridique \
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
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#FormeJuridique/$entity",
  "Id": 1234567,
  "Nom": "Nom",
  "Code": "CODE",
  "AppellationInsee": ""
}
```

:::

## Modifier une forme juridique

Comme pour toute autre mise à jour de données, [cette mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees) s’applique.

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/FormeJuridique/1234567 \
  --request PUT \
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
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#FormeJuridique/$entity",
  "Id": 1234567,
  "Nom": "Nom",
  "Code": "CODE",
  "AppellationInsee": ""
}
```

:::

## Supprimer une forme juridique

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/FormeJuridique/1234567 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
