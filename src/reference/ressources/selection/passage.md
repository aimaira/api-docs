# Passage

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

## Récupérer un passage avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/Passage/2514598 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/selection/$metadata#Passage/$entity",
  "Id": 2514598,
  "Nom": "",
  "Code": "",
  "CandidatId": 0,
  "OrganisationEpreuveId": 0,
  "OrganisationEpreuveOralId": 0,
  "SalleId": 0,
  "SalleMJId": 0,
  "SalleEntretienId": 0,
  "Place": 0,
  "HoraireMJ": null,
  "HoraireEntretien": null
}
```

:::

## Créer un passage

### Champs particuliers

#### `HoraireMJ`

Horaire de passage MJ. Heure au format durée ISO 8601, par exemple `PT8H30M`.

#### `HoraireEntretien`

Horaire de l'entretien. Heure au format durée ISO 8601, par exemple `PT8H30M`.

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/Passage \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "CandidatId": 2159126,
  "OrganisationEpreuveId": 2490522,
  "OrganisationEpreuveOralId": 2292526,
  "SalleId": 2591193,
  "SalleMJId": 2605422,
  "SalleEntretienId": 2824313,
  "Place": 1,
  "HoraireMJ": "PT1H30M",
  "HoraireEntretien": "PT1H30M",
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
  "@odata.context": "https://myapi.aimaira.net/GraphV1/selection/$metadata#Passage/$entity",
  "Id": 2514598,
  "Nom": "Nom",
  "Code": "CODE",
  "CandidatId": 2159126,
  "OrganisationEpreuveId": 2490522,
  "OrganisationEpreuveOralId": 2292526,
  "SalleId": 2591193,
  "SalleMJId": 2605422,
  "SalleEntretienId": 2824313,
  "Place": 1,
  "HoraireMJ": "PT1H30M",
  "HoraireEntretien": "PT1H30M"
}
```

:::

## Modifier un passage

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/Passage/2514598 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "Nom",
  "Code": "CODE",
  "CandidatId": 2159126,
  "OrganisationEpreuveId": 2490522,
  "OrganisationEpreuveOralId": 2292526,
  "SalleId": 2591193,
  "SalleMJId": 2605422,
  "SalleEntretienId": 2824313,
  "Place": 1,
  "HoraireMJ": "PT1H30M",
  "HoraireEntretien": "PT1H30M"
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/selection/$metadata#Passage/$entity",
  "Id": 2514598,
  "Nom": "Nom",
  "Code": "CODE",
  "CandidatId": 2159126,
  "OrganisationEpreuveId": 2490522,
  "OrganisationEpreuveOralId": 2292526,
  "SalleId": 2591193,
  "SalleMJId": 2605422,
  "SalleEntretienId": 2824313,
  "Place": 1,
  "HoraireMJ": "PT1H30M",
  "HoraireEntretien": "PT1H30M"
}
```

:::

## Supprimer un passage

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/Passage/2514598 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
