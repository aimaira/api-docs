# Civilité

## Lister les civilités

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Civilite
    -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Civilite",
  "value": [
    {
      "Id": 1539,
      "Nom": "Mle",
      "Code": "MLE",
      "NomLong": "Mademoiselle",
      "GenreMale": false
    },
    {
      "Id": 1540,
      "Nom": "Mme",
      "Code": "MME",
      "NomLong": "Madame",
      "GenreMale": false
    },
    {
      "Id": 1541,
      "Nom": "M",
      "Code": "M",
      "NomLong": "Monsieur",
      "GenreMale": true
    }
  ]
}
```

:::

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

## Récupérer une civilité avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Civilite/2464960 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Civilite/$entity",
  "Id": 2464960,
  "Nom": "",
  "Code": "",
  "NomLong": "",
  "GenreMale": false
}
```

:::

## Créer une civilité

### Données obligatoires

- `Nom`, nom ou libellé de la ressource

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Civilite \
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
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Civilite/$entity",
  "Id": 2464960,
  "Nom": "Nom",
  "Code": "",
  "NomLong": "",
  "GenreMale": false
}
```

:::

## Modifier une civilité

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Civilite/2464960 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "Nom",
  "Code": "",
  "NomLong": "",
  "GenreMale": false
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Civilite/$entity",
  "Id": 2464960,
  "Nom": "Nom",
  "Code": "",
  "NomLong": "",
  "GenreMale": false
}
```

:::

## Supprimer une civilité

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Civilite/2464960 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
