# Civilité

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

## Récupérer une civilité avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/Civilite/1234567 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/selection/$metadata#Civilite/$entity",
  "Nom": "",
  "NomLong": "",
  "GenreMale": false,
  "IdLink": 0,
  "Id": 1234567,
  "Code": ""
}
```

:::

## Créer une civilité

### Données obligatoires

- `Nom`, nom ou libellé de la ressource

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/Civilite \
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
  "@odata.context": "https://myapi.aimaira.net/GraphV1/selection/$metadata#Civilite/$entity",
  "Nom": "Nom",
  "NomLong": "",
  "GenreMale": false,
  "IdLink": 0,
  "Id": 1234567,
  "Code": ""
}
```

:::

## Modifier une civilité

Comme pour toute autre mise à jour de données, [cette mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees) s’applique.

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/Civilite/1234567 \
  --request PUT \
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
  "@odata.context": "https://myapi.aimaira.net/GraphV1/selection/$metadata#Civilite/$entity",
  "Nom": "Nom",
  "NomLong": "",
  "GenreMale": false,
  "IdLink": 0,
  "Id": 1234567,
  "Code": ""
}
```

:::

## Supprimer une civilité

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/Civilite/1234567 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
