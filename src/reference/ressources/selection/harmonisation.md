# Harmonisation

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

## Récupérer une harmonisation avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/Harmonisation/2396374 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/selection/$metadata#Harmonisation/$entity",
  "Id": 2396374,
  "Nom": "",
  "Code": "",
  "EpreuveId": 0,
  "OrganisationEpreuveId": 0,
  "PointHarmonisation": 0
}
```

:::

## Créer une harmonisation

### Données obligatoires

- `EpreuveId`, identifiant de l'épreuve *(voir [Épreuve](/reference/ressources/selection/epreuve))*
- `OrganisationEpreuveId`, identifiant de la journée d'épreuves *(voir [Journée d’épreuves](/reference/ressources/selection/journee-d-epreuves))*

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/Harmonisation \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "EpreuveId": 2338732,
  "OrganisationEpreuveId": 2490522
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/selection/$metadata#Harmonisation/$entity",
  "Id": 2396374,
  "Nom": "",
  "Code": "",
  "EpreuveId": 2338732,
  "OrganisationEpreuveId": 2490522,
  "PointHarmonisation": 0
}
```

:::

## Modifier une harmonisation

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/Harmonisation/2396374 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "",
  "Code": "",
  "EpreuveId": 2338732,
  "OrganisationEpreuveId": 2490522,
  "PointHarmonisation": 0
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/selection/$metadata#Harmonisation/$entity",
  "Id": 2396374,
  "Nom": "",
  "Code": "",
  "EpreuveId": 2338732,
  "OrganisationEpreuveId": 2490522,
  "PointHarmonisation": 0
}
```

:::

## Supprimer une harmonisation

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/Harmonisation/2396374 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
