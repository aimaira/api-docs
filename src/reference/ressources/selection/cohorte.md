# Cohorte

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

## Lister les cohortes

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/Cohorte \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/selection/$metadata#Cohorte",
  "value": [
    {
      "Id": 2319818,
      "Nom": "",
      "Code": ""
    }
  ]
}
```

:::

## Récupérer une cohorte avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/Cohorte/2319818 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/selection/$metadata#Cohorte/$entity",
  "Id": 2319818,
  "Nom": "",
  "Code": ""
}
```

:::

## Créer une cohorte

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/Cohorte \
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
  "@odata.context": "https://myapi.aimaira.net/GraphV1/selection/$metadata#Cohorte/$entity",
  "Id": 2319818,
  "Nom": "Nom",
  "Code": "CODE"
}
```

:::

## Modifier une cohorte

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/Cohorte/2319818 \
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
  "@odata.context": "https://myapi.aimaira.net/GraphV1/selection/$metadata#Cohorte/$entity",
  "Id": 2319818,
  "Nom": "Nom",
  "Code": "CODE"
}
```

:::

## Supprimer une cohorte

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/Cohorte/2319818 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
