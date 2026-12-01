# Adresse

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

## Récupérer une adresse avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/Adresse/2289831 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/selection/$metadata#Adresse/$entity",
  "Id": 2289831,
  "Nom": "",
  "Code": "",
  "Adresse1": "",
  "Adresse2": "",
  "Adresse3": "",
  "Adresse4": "",
  "CodePostal": "",
  "Ville": "",
  "Cedex": "",
  "PaysId": 0,
  "DatePeremption": null
}
```

:::

## Créer une adresse

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/Adresse \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "Adresse1": "texte",
  "Adresse2": "texte",
  "Adresse3": "texte",
  "Adresse4": "texte",
  "CodePostal": "texte",
  "Ville": "texte",
  "Cedex": "texte",
  "PaysId": 2513811,
  "DatePeremption": "2026-09-01T08:00:00+02:00",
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
  "@odata.context": "https://myapi.aimaira.net/GraphV1/selection/$metadata#Adresse/$entity",
  "Id": 2289831,
  "Nom": "Nom",
  "Code": "CODE",
  "Adresse1": "texte",
  "Adresse2": "texte",
  "Adresse3": "texte",
  "Adresse4": "texte",
  "CodePostal": "texte",
  "Ville": "texte",
  "Cedex": "texte",
  "PaysId": 2513811,
  "DatePeremption": "2026-09-01T08:00:00+02:00"
}
```

:::

## Modifier une adresse

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/Adresse/2289831 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "Nom",
  "Code": "CODE",
  "Adresse1": "texte",
  "Adresse2": "texte",
  "Adresse3": "texte",
  "Adresse4": "texte",
  "CodePostal": "texte",
  "Ville": "texte",
  "Cedex": "texte",
  "PaysId": 2513811,
  "DatePeremption": "2026-09-01T08:00:00+02:00"
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/selection/$metadata#Adresse/$entity",
  "Id": 2289831,
  "Nom": "Nom",
  "Code": "CODE",
  "Adresse1": "texte",
  "Adresse2": "texte",
  "Adresse3": "texte",
  "Adresse4": "texte",
  "CodePostal": "texte",
  "Ville": "texte",
  "Cedex": "texte",
  "PaysId": 2513811,
  "DatePeremption": "2026-09-01T08:00:00+02:00"
}
```

:::

## Supprimer une adresse

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/Adresse/2289831 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
