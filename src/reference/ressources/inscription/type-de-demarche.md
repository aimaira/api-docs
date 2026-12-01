# Type de démarche

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

## Récupérer un type de démarche avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/TypeDemarche/2631012 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#TypeDemarche/$entity",
  "Id": 2631012,
  "Nom": "",
  "Code": "",
  "OuvertIntranetON": false,
  "NonEuropeenON": false,
  "Description": ""
}
```

:::

## Créer un type de démarche

### Champs particuliers

#### `Description`

Description de la démarche. Ignoré en écriture.

### Données obligatoires

- `Nom`, nom ou libellé de la ressource
- `Code`, code de la ressource

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/TypeDemarche \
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
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#TypeDemarche/$entity",
  "Id": 2631012,
  "Nom": "Nom",
  "Code": "CODE",
  "OuvertIntranetON": false,
  "NonEuropeenON": false,
  "Description": ""
}
```

:::

## Modifier un type de démarche

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/TypeDemarche/2631012 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "Nom",
  "Code": "CODE",
  "OuvertIntranetON": false,
  "NonEuropeenON": false,
  "Description": ""
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#TypeDemarche/$entity",
  "Id": 2631012,
  "Nom": "Nom",
  "Code": "CODE",
  "OuvertIntranetON": false,
  "NonEuropeenON": false,
  "Description": ""
}
```

:::

## Supprimer un type de démarche

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/TypeDemarche/2631012 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
