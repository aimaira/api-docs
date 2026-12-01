# Situation précédente

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

## Lister les situations précédentes

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/SituationPrecedente \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#SituationPrecedente",
  "value": [
    {
      "Id": 2679224,
      "Nom": "",
      "Code": ""
    }
  ]
}
```

:::

## Récupérer une situation précédente avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/SituationPrecedente/2679224 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#SituationPrecedente/$entity",
  "Id": 2679224,
  "Nom": "",
  "Code": ""
}
```

:::

## Créer une situation précédente

### Champs particuliers

#### `Code`

Code de la situation. Un seul caractère : un code plus long est tronqué à son premier caractère.

### Données obligatoires

- `Nom`, nom ou libellé de la ressource
- `Code`, code de la situation

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/SituationPrecedente \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "Nom",
  "Code": "A"
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#SituationPrecedente/$entity",
  "Id": 2679224,
  "Nom": "Nom",
  "Code": "A"
}
```

:::

## Modifier une situation précédente

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/SituationPrecedente/2679224 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "Nom",
  "Code": "A"
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#SituationPrecedente/$entity",
  "Id": 2679224,
  "Nom": "Nom",
  "Code": "A"
}
```

:::

## Supprimer une situation précédente

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/SituationPrecedente/2679224 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
