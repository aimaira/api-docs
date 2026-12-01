# Pays

## Lister les pays

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Pays
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Pays",
  "value": [
    {
      "Id": 1155,
      "Nom": "France",
      "Code": "FR",
      "ContinentId": 1,
      "Nationalite": "française",
      "Prioritaire": true,
      "Europeen": true,
      "CodeSISE": "100",
      "CodeAlpha3": "FRA"
    }
  ]
}
```

:::

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

## Récupérer un pays avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Pays/2469102 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Pays/$entity",
  "Id": 2469102,
  "Nom": "",
  "Code": "",
  "ContinentId": 0,
  "Nationalite": "",
  "Prioritaire": false,
  "Europeen": false,
  "CodeSISE": "",
  "CodeAlpha3": ""
}
```

:::

## Créer un pays

### Données obligatoires

- `Nom`, nom ou libellé de la ressource
- `Code`, code de la ressource

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Pays \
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
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Pays/$entity",
  "Id": 2469102,
  "Nom": "Nom",
  "Code": "CODE",
  "ContinentId": 0,
  "Nationalite": "",
  "Prioritaire": false,
  "Europeen": false,
  "CodeSISE": "",
  "CodeAlpha3": ""
}
```

:::

## Modifier un pays

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Pays/2469102 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "Nom",
  "Code": "CODE",
  "ContinentId": 0,
  "Nationalite": "",
  "Prioritaire": false,
  "Europeen": false,
  "CodeSISE": "",
  "CodeAlpha3": ""
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Pays/$entity",
  "Id": 2469102,
  "Nom": "Nom",
  "Code": "CODE",
  "ContinentId": 0,
  "Nationalite": "",
  "Prioritaire": false,
  "Europeen": false,
  "CodeSISE": "",
  "CodeAlpha3": ""
}
```

:::

## Supprimer un pays

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Pays/2469102 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
