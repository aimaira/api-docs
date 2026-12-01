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
      "Code": "",
      "Nom": "",
      "EcoleId": 0,
      "IdLink": 0,
      "Id": 1234567
    }
  ]
}
```

:::

## Récupérer un centre d’examen avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/CentreExamen/1234567 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/selection/$metadata#CentreExamen/$entity",
  "Code": "",
  "Nom": "",
  "EcoleId": 0,
  "IdLink": 0,
  "Id": 1234567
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
  "Code": "CODE",
  "Nom": "Nom",
  "EcoleId": 0,
  "IdLink": 0,
  "Id": 1234567
}
```

:::

## Modifier un centre d’examen

Comme pour toute autre mise à jour de données, [cette mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees) s’applique.

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/CentreExamen/1234567 \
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
  "@odata.context": "https://myapi.aimaira.net/GraphV1/selection/$metadata#CentreExamen/$entity",
  "Code": "CODE",
  "Nom": "Nom",
  "EcoleId": 0,
  "IdLink": 0,
  "Id": 1234567
}
```

:::

## Supprimer un centre d’examen

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/CentreExamen/1234567 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
