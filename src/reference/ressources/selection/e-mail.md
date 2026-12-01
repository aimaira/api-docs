# E-mail

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

## Récupérer un e-mail avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/Mail/2364397 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/selection/$metadata#Mail/$entity",
  "Id": 2364397,
  "Nom": "",
  "Code": "",
  "Adresse": ""
}
```

:::

## Créer un e-mail

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/Mail \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "Adresse": "texte",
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
  "@odata.context": "https://myapi.aimaira.net/GraphV1/selection/$metadata#Mail/$entity",
  "Id": 2364397,
  "Nom": "Nom",
  "Code": "CODE",
  "Adresse": "texte"
}
```

:::

## Modifier un e-mail

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/Mail/2364397 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "Nom",
  "Code": "CODE",
  "Adresse": "texte"
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/selection/$metadata#Mail/$entity",
  "Id": 2364397,
  "Nom": "Nom",
  "Code": "CODE",
  "Adresse": "texte"
}
```

:::

## Supprimer un e-mail

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/Mail/2364397 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
