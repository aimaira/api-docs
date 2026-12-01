# Type d’épreuve

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

## Récupérer un type d’épreuve avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/Type/1234567 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/selection/$metadata#Type/$entity",
  "Code": "",
  "Nom": "",
  "IdLink": 0,
  "Id": 1234567
}
```

:::

## Créer un type d’épreuve

### Données obligatoires

- `Code`, code de la ressource
- `Nom`, nom ou libellé de la ressource

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/Type \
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
  "@odata.context": "https://myapi.aimaira.net/GraphV1/selection/$metadata#Type/$entity",
  "Code": "CODE",
  "Nom": "Nom",
  "IdLink": 0,
  "Id": 1234567
}
```

:::

## Modifier un type d’épreuve

Comme pour toute autre mise à jour de données, [cette mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees) s’applique.

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/Type/1234567 \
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
  "@odata.context": "https://myapi.aimaira.net/GraphV1/selection/$metadata#Type/$entity",
  "Code": "CODE",
  "Nom": "Nom",
  "IdLink": 0,
  "Id": 1234567
}
```

:::

## Supprimer un type d’épreuve

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/Type/1234567 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
