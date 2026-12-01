# Civilité

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

## Récupérer une civilité avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/Civilite/2180243 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/selection/$metadata#Civilite/$entity",
  "Id": 2180243,
  "Nom": "",
  "Code": "",
  "NomLong": "",
  "GenreMale": false,
  "IdLink": 0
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
  "Id": 2180243,
  "Nom": "Nom",
  "Code": "",
  "NomLong": "",
  "GenreMale": false,
  "IdLink": 0
}
```

:::

## Modifier une civilité

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/Civilite/2180243 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "Nom",
  "Code": "",
  "NomLong": "",
  "GenreMale": false,
  "IdLink": 0
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/selection/$metadata#Civilite/$entity",
  "Id": 2180243,
  "Nom": "Nom",
  "Code": "",
  "NomLong": "",
  "GenreMale": false,
  "IdLink": 0
}
```

:::

## Supprimer une civilité

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/Civilite/2180243 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
