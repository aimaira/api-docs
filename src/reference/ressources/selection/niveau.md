# Niveau

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

## Récupérer un niveau avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/Niveau/2755856 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/selection/$metadata#Niveau/$entity",
  "Id": 2755856,
  "Nom": "",
  "Code": "",
  "IdLink": 0
}
```

:::

## Créer un niveau

### Données obligatoires

- `Code`, code de la ressource
- `Nom`, nom ou libellé de la ressource

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/Niveau \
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
  "@odata.context": "https://myapi.aimaira.net/GraphV1/selection/$metadata#Niveau/$entity",
  "Id": 2755856,
  "Nom": "Nom",
  "Code": "CODE",
  "IdLink": 0
}
```

:::

## Modifier un niveau

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/Niveau/2755856 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "Nom",
  "Code": "CODE",
  "IdLink": 0
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/selection/$metadata#Niveau/$entity",
  "Id": 2755856,
  "Nom": "Nom",
  "Code": "CODE",
  "IdLink": 0
}
```

:::

## Supprimer un niveau

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/Niveau/2755856 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
