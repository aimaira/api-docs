# Type de juré

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

## Récupérer un type de juré avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/TypeJure/2312906 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/selection/$metadata#TypeJure/$entity",
  "Id": 2312906,
  "Nom": "",
  "Code": "",
  "EcoleId": 0,
  "Un": false,
  "Deux": false,
  "Trois": false,
  "Apprenant": false,
  "Enseignant": false
}
```

:::

## Créer un type de juré

### Données obligatoires

- `Code`, code de la ressource
- `Nom`, nom ou libellé de la ressource

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/TypeJure \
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
  "@odata.context": "https://myapi.aimaira.net/GraphV1/selection/$metadata#TypeJure/$entity",
  "Id": 2312906,
  "Nom": "Nom",
  "Code": "CODE",
  "EcoleId": 0,
  "Un": false,
  "Deux": false,
  "Trois": false,
  "Apprenant": false,
  "Enseignant": false
}
```

:::

## Modifier un type de juré

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/TypeJure/2312906 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "Nom",
  "Code": "CODE",
  "EcoleId": 0,
  "Un": false,
  "Deux": false,
  "Trois": false,
  "Apprenant": false,
  "Enseignant": false
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/selection/$metadata#TypeJure/$entity",
  "Id": 2312906,
  "Nom": "Nom",
  "Code": "CODE",
  "EcoleId": 0,
  "Un": false,
  "Deux": false,
  "Trois": false,
  "Apprenant": false,
  "Enseignant": false
}
```

:::

## Supprimer un type de juré

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/TypeJure/2312906 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
