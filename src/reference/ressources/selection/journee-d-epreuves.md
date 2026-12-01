# Journée d’épreuves

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

## Lister les journées d’épreuves

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/OrganisationEpreuve \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/selection/$metadata#OrganisationEpreuve",
  "value": [
    {
      "Id": 2868406,
      "Nom": "",
      "Code": "",
      "TypeId": 0,
      "Creneau": null,
      "SessionId": 0,
      "EcoleId": 0,
      "Date": null,
      "DebutChoix": null,
      "FinChoix": null,
      "DelaiChangementChoix": 0,
      "CollecteVoeuxOuverteJureTypeUn": true,
      "CollecteVoeuxOuverteJureTypeDeux": true,
      "CollecteVoeuxOuverteJureTypeTrois": true,
      "Journee": false,
      "NbCandidats": 0
    }
  ]
}
```

:::

## Récupérer une journée d’épreuves avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/OrganisationEpreuve/2868406 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/selection/$metadata#OrganisationEpreuve/$entity",
  "Id": 2868406,
  "Nom": "",
  "Code": "",
  "TypeId": 0,
  "Creneau": null,
  "SessionId": 0,
  "EcoleId": 0,
  "Date": null,
  "DebutChoix": null,
  "FinChoix": null,
  "DelaiChangementChoix": 0,
  "CollecteVoeuxOuverteJureTypeUn": true,
  "CollecteVoeuxOuverteJureTypeDeux": true,
  "CollecteVoeuxOuverteJureTypeTrois": true,
  "Journee": false,
  "NbCandidats": 0
}
```

:::

## Créer une journée d’épreuves

### Champs particuliers

#### `NbCandidats`

Nombre de candidats de la journée d'épreuves. Calculé par le serveur. Lecture seule.

### Données obligatoires

- `Date`, date de la journée d'épreuves

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/OrganisationEpreuve \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "Date": "2026-09-01T08:00:00+02:00"
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/selection/$metadata#OrganisationEpreuve/$entity",
  "Id": 2868406,
  "Nom": "",
  "Code": "",
  "TypeId": 0,
  "Creneau": null,
  "SessionId": 0,
  "EcoleId": 0,
  "Date": "2026-09-01T08:00:00+02:00",
  "DebutChoix": null,
  "FinChoix": null,
  "DelaiChangementChoix": 0,
  "CollecteVoeuxOuverteJureTypeUn": true,
  "CollecteVoeuxOuverteJureTypeDeux": true,
  "CollecteVoeuxOuverteJureTypeTrois": true,
  "Journee": false,
  "NbCandidats": 0
}
```

:::

## Modifier une journée d’épreuves

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/OrganisationEpreuve/2868406 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "",
  "Code": "",
  "TypeId": 0,
  "Creneau": null,
  "SessionId": 0,
  "EcoleId": 0,
  "Date": "2026-09-01T08:00:00+02:00",
  "DebutChoix": null,
  "FinChoix": null,
  "DelaiChangementChoix": 0,
  "CollecteVoeuxOuverteJureTypeUn": true,
  "CollecteVoeuxOuverteJureTypeDeux": true,
  "CollecteVoeuxOuverteJureTypeTrois": true,
  "Journee": false
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/selection/$metadata#OrganisationEpreuve/$entity",
  "Id": 2868406,
  "Nom": "",
  "Code": "",
  "TypeId": 0,
  "Creneau": null,
  "SessionId": 0,
  "EcoleId": 0,
  "Date": "2026-09-01T08:00:00+02:00",
  "DebutChoix": null,
  "FinChoix": null,
  "DelaiChangementChoix": 0,
  "CollecteVoeuxOuverteJureTypeUn": true,
  "CollecteVoeuxOuverteJureTypeDeux": true,
  "CollecteVoeuxOuverteJureTypeTrois": true,
  "Journee": false,
  "NbCandidats": 0
}
```

:::

## Supprimer une journée d’épreuves

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/OrganisationEpreuve/2868406 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
