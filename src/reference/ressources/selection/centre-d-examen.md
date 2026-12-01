# Centre d’examen

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

## Lister les centres d’examen

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/CentreExamen \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/selection/$metadata#CentreExamen",
  "value": [
    {
      "Id": 2136721,
      "Nom": "",
      "Code": "",
      "EcoleId": 0,
      "IdLink": 0
    }
  ]
}
```

:::

## Récupérer un centre d’examen avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/CentreExamen/2136721 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/selection/$metadata#CentreExamen/$entity",
  "Id": 2136721,
  "Nom": "",
  "Code": "",
  "EcoleId": 0,
  "IdLink": 0
}
```

:::

## Créer un centre d’examen

### Données obligatoires

- `Code`, code de la ressource
- `Nom`, nom ou libellé de la ressource

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/CentreExamen \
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
  "@odata.context": "https://myapi.aimaira.net/GraphV1/selection/$metadata#CentreExamen/$entity",
  "Id": 2136721,
  "Nom": "Nom",
  "Code": "CODE",
  "EcoleId": 0,
  "IdLink": 0
}
```

:::

## Modifier un centre d’examen

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/CentreExamen/2136721 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "Nom",
  "Code": "CODE",
  "EcoleId": 0,
  "IdLink": 0
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/selection/$metadata#CentreExamen/$entity",
  "Id": 2136721,
  "Nom": "Nom",
  "Code": "CODE",
  "EcoleId": 0,
  "IdLink": 0
}
```

:::

## Supprimer un centre d’examen

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/CentreExamen/2136721 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
