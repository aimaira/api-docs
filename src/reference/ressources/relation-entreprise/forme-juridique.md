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
      "Id": 2206442,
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
curl https://myapi.aimaira.net/GraphV1/FormeJuridique/2206442 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#FormeJuridique/$entity",
  "Id": 2206442,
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
  "Id": 2206442,
  "Nom": "Nom",
  "Code": "CODE",
  "AppellationInsee": ""
}
```

:::

## Modifier une forme juridique

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/FormeJuridique/2206442 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "Nom",
  "Code": "CODE",
  "AppellationInsee": ""
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#FormeJuridique/$entity",
  "Id": 2206442,
  "Nom": "Nom",
  "Code": "CODE",
  "AppellationInsee": ""
}
```

:::

## Supprimer une forme juridique

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/FormeJuridique/2206442 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
