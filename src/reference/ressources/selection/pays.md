# Pays

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

## Récupérer un pays avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/Pays/1234567 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/selection/$metadata#Pays/$entity",
  "Code": "",
  "Nom": "",
  "ContinentId": 0,
  "Prioritaire": false,
  "Europeen": false,
  "CodeSISE": "",
  "IdLink": 0,
  "Id": 1234567
}
```

:::

## Créer un pays

### Données obligatoires

- `Code`, code de la ressource
- `Nom`, nom ou libellé de la ressource

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/Pays \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "Code": "CODE",
  "Nom": "Nom"
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/selection/$metadata#Pays/$entity",
  "Code": "CODE",
  "Nom": "Nom",
  "ContinentId": 0,
  "Prioritaire": false,
  "Europeen": false,
  "CodeSISE": "",
  "IdLink": 0,
  "Id": 1234567
}
```

:::

## Modifier un pays

Comme pour toute autre mise à jour de données, [cette mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees) s’applique.

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/Pays/1234567 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Code": "CODE",
  "Nom": "Nom"
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/selection/$metadata#Pays/$entity",
  "Code": "CODE",
  "Nom": "Nom",
  "ContinentId": 0,
  "Prioritaire": false,
  "Europeen": false,
  "CodeSISE": "",
  "IdLink": 0,
  "Id": 1234567
}
```

:::

## Supprimer un pays

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/Pays/1234567 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
