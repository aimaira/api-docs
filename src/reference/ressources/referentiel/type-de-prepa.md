# Type de prépa

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

## Lister les types de prépa

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/TypePrepa \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#TypePrepa",
  "value": [
    {
      "Id": 2267793,
      "Nom": "",
      "Code": "",
      "Famille": ""
    }
  ]
}
```

:::

## Récupérer un type de prépa avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/TypePrepa/2267793 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#TypePrepa/$entity",
  "Id": 2267793,
  "Nom": "",
  "Code": "",
  "Famille": ""
}
```

:::

## Créer un type de prépa

### Données obligatoires

- `Nom`, nom ou libellé de la ressource
- `Code`, code de la ressource

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/TypePrepa \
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
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#TypePrepa/$entity",
  "Id": 2267793,
  "Nom": "Nom",
  "Code": "CODE",
  "Famille": ""
}
```

:::

## Modifier un type de prépa

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/TypePrepa/2267793 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "Nom",
  "Code": "CODE",
  "Famille": ""
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#TypePrepa/$entity",
  "Id": 2267793,
  "Nom": "Nom",
  "Code": "CODE",
  "Famille": ""
}
```

:::

## Supprimer un type de prépa

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/TypePrepa/2267793 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
