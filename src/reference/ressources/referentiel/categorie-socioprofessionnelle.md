# Catégorie socioprofessionnelle

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

## Lister les catégories socioprofessionnelles

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/CSP \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#CSP",
  "value": [
    {
      "Id": 2046553,
      "Nom": "",
      "Code": ""
    }
  ]
}
```

:::

## Récupérer une catégorie socioprofessionnelle avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/CSP/2046553 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#CSP/$entity",
  "Id": 2046553,
  "Nom": "",
  "Code": ""
}
```

:::

## Créer une catégorie socioprofessionnelle

### Données obligatoires

- `Nom`, nom ou libellé de la ressource
- `Code`, code de la ressource

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/CSP \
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
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#CSP/$entity",
  "Id": 2046553,
  "Nom": "Nom",
  "Code": "CODE"
}
```

:::

## Modifier une catégorie socioprofessionnelle

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/CSP/2046553 \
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
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#CSP/$entity",
  "Id": 2046553,
  "Nom": "Nom",
  "Code": "CODE"
}
```

:::

## Supprimer une catégorie socioprofessionnelle

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/CSP/2046553 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
