# Nature du tuteur

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

## Lister les natures du tuteur

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/NatureTuteur \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#NatureTuteur",
  "value": [
    {
      "Id": 2091597,
      "Nom": "",
      "Code": ""
    }
  ]
}
```

:::

## Récupérer une nature du tuteur avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/NatureTuteur/2091597 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#NatureTuteur/$entity",
  "Id": 2091597,
  "Nom": "",
  "Code": ""
}
```

:::

## Créer une nature du tuteur

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/NatureTuteur \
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
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#NatureTuteur/$entity",
  "Id": 2091597,
  "Nom": "Nom",
  "Code": "CODE"
}
```

:::

## Modifier une nature du tuteur

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/NatureTuteur/2091597 \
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
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#NatureTuteur/$entity",
  "Id": 2091597,
  "Nom": "Nom",
  "Code": "CODE"
}
```

:::

## Supprimer une nature du tuteur

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/NatureTuteur/2091597 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
