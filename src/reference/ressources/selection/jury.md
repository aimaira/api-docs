# Jury

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

## Récupérer un jury avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/Jury/2291062 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/selection/$metadata#Jury/$entity",
  "Id": 2291062,
  "Nom": "",
  "Code": "",
  "EpreuveOrganisationId": 0,
  "JureEcoleId": 0,
  "JureEntrepriseId": 0,
  "JureInviteId": 0,
  "SalleId": 0,
  "ContactVisioId": 0,
  "Matin": false,
  "Description": null
}
```

:::

## Créer un jury

### Champs particuliers

#### `Description`

Description du jury : salle et demi-journée. Calculée par le serveur. Lecture seule.

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/Jury \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "EpreuveOrganisationId": 2079766,
  "JureEcoleId": 2715396,
  "JureEntrepriseId": 2151369,
  "JureInviteId": 2801953,
  "SalleId": 2591193,
  "ContactVisioId": 2158014,
  "Matin": false,
  "Description": "texte",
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
  "@odata.context": "https://myapi.aimaira.net/GraphV1/selection/$metadata#Jury/$entity",
  "Id": 2291062,
  "Nom": "Nom",
  "Code": "CODE",
  "EpreuveOrganisationId": 2079766,
  "JureEcoleId": 2715396,
  "JureEntrepriseId": 2151369,
  "JureInviteId": 2801953,
  "SalleId": 2591193,
  "ContactVisioId": 2158014,
  "Matin": false,
  "Description": "texte"
}
```

:::

## Modifier un jury

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/Jury/2291062 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "Nom",
  "Code": "CODE",
  "EpreuveOrganisationId": 2079766,
  "JureEcoleId": 2715396,
  "JureEntrepriseId": 2151369,
  "JureInviteId": 2801953,
  "SalleId": 2591193,
  "ContactVisioId": 2158014,
  "Matin": false
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/selection/$metadata#Jury/$entity",
  "Id": 2291062,
  "Nom": "Nom",
  "Code": "CODE",
  "EpreuveOrganisationId": 2079766,
  "JureEcoleId": 2715396,
  "JureEntrepriseId": 2151369,
  "JureInviteId": 2801953,
  "SalleId": 2591193,
  "ContactVisioId": 2158014,
  "Matin": false,
  "Description": "texte"
}
```

:::

## Supprimer un jury

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/Jury/2291062 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
