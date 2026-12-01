# Résultat d’épreuve

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

## Lister les résultats d’épreuve

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/ResultatEpreuve \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/selection/$metadata#ResultatEpreuve",
  "value": [
    {
      "Id": 2781480,
      "Nom": "",
      "Code": "",
      "EpreuveId": 0,
      "CandidatId": 0,
      "EcoleId": 0,
      "SalleId": 0,
      "Place": 0,
      "Horaire": null,
      "OrganisationEpreuveId": 0,
      "Note": null,
      "Absent": false,
      "NoteHarmonise": null,
      "DoubleSaisie": null,
      "DoubleSaisieJury": null,
      "SourceSaisie": null,
      "NoteLettre": null,
      "Detail": "",
      "ComplementOrganisation": null,
      "EstADistance": false,
      "InfoVisioId": 0,
      "IdJury": 0,
      "EmargementPreparation": null,
      "EmargementJury": null
    }
  ]
}
```

:::

## Récupérer un résultat d’épreuve avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/ResultatEpreuve/2781480 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/selection/$metadata#ResultatEpreuve/$entity",
  "Id": 2781480,
  "Nom": "",
  "Code": "",
  "EpreuveId": 0,
  "CandidatId": 0,
  "EcoleId": 0,
  "SalleId": 0,
  "Place": 0,
  "Horaire": null,
  "OrganisationEpreuveId": 0,
  "Note": null,
  "Absent": false,
  "NoteHarmonise": null,
  "DoubleSaisie": null,
  "DoubleSaisieJury": null,
  "SourceSaisie": null,
  "NoteLettre": null,
  "Detail": "",
  "ComplementOrganisation": null,
  "EstADistance": false,
  "InfoVisioId": 0,
  "IdJury": 0,
  "EmargementPreparation": null,
  "EmargementJury": null
}
```

:::

## Créer un résultat d’épreuve

### Champs particuliers

#### `Horaire`

Horaire de passage. Heure au format durée ISO 8601, par exemple `PT8H30M`. En modification, une valeur absente efface l'horaire enregistré.

#### `NoteHarmonise`

Note après harmonisation. Calculée par le serveur. Lecture seule.

#### `ComplementOrganisation`

Complément d'organisation du passage. Lecture seule.

#### `IdJury`

Identifiant du jury. La valeur 0 est enregistrée comme une absence de jury : elle détache le résultat de son jury.

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/ResultatEpreuve \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "EpreuveId": 2338732,
  "CandidatId": 2159126,
  "EcoleId": 2481160,
  "SalleId": 2591193,
  "Place": 1,
  "Horaire": "PT1H30M",
  "OrganisationEpreuveId": 2490522,
  "Note": 10,
  "Absent": false,
  "NoteHarmonise": 10,
  "DoubleSaisie": "2026-09-01T08:00:00+02:00",
  "DoubleSaisieJury": "2026-09-01T08:00:00+02:00",
  "SourceSaisie": "texte",
  "NoteLettre": "texte",
  "Detail": "texte",
  "ComplementOrganisation": "texte",
  "EstADistance": false,
  "InfoVisioId": 2792488,
  "IdJury": 2671360,
  "EmargementPreparation": "2026-09-01T08:00:00+02:00",
  "EmargementJury": "2026-09-01T08:00:00+02:00",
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
  "@odata.context": "https://myapi.aimaira.net/GraphV1/selection/$metadata#ResultatEpreuve/$entity",
  "Id": 2781480,
  "Nom": "Nom",
  "Code": "CODE",
  "EpreuveId": 2338732,
  "CandidatId": 2159126,
  "EcoleId": 2481160,
  "SalleId": 2591193,
  "Place": 1,
  "Horaire": "PT1H30M",
  "OrganisationEpreuveId": 2490522,
  "Note": 10,
  "Absent": false,
  "NoteHarmonise": 10,
  "DoubleSaisie": "2026-09-01T08:00:00+02:00",
  "DoubleSaisieJury": "2026-09-01T08:00:00+02:00",
  "SourceSaisie": "texte",
  "NoteLettre": "texte",
  "Detail": "texte",
  "ComplementOrganisation": "texte",
  "EstADistance": false,
  "InfoVisioId": 2792488,
  "IdJury": 2671360,
  "EmargementPreparation": "2026-09-01T08:00:00+02:00",
  "EmargementJury": "2026-09-01T08:00:00+02:00"
}
```

:::

## Modifier un résultat d’épreuve

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/ResultatEpreuve/2781480 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "Nom",
  "Code": "CODE",
  "EpreuveId": 2338732,
  "CandidatId": 2159126,
  "EcoleId": 2481160,
  "SalleId": 2591193,
  "Place": 1,
  "Horaire": "PT1H30M",
  "OrganisationEpreuveId": 2490522,
  "Note": 10,
  "Absent": false,
  "DoubleSaisie": "2026-09-01T08:00:00+02:00",
  "DoubleSaisieJury": "2026-09-01T08:00:00+02:00",
  "SourceSaisie": "texte",
  "NoteLettre": "texte",
  "Detail": "texte",
  "EstADistance": false,
  "InfoVisioId": 2792488,
  "IdJury": 2671360,
  "EmargementPreparation": "2026-09-01T08:00:00+02:00",
  "EmargementJury": "2026-09-01T08:00:00+02:00"
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/selection/$metadata#ResultatEpreuve/$entity",
  "Id": 2781480,
  "Nom": "Nom",
  "Code": "CODE",
  "EpreuveId": 2338732,
  "CandidatId": 2159126,
  "EcoleId": 2481160,
  "SalleId": 2591193,
  "Place": 1,
  "Horaire": "PT1H30M",
  "OrganisationEpreuveId": 2490522,
  "Note": 10,
  "Absent": false,
  "NoteHarmonise": 10,
  "DoubleSaisie": "2026-09-01T08:00:00+02:00",
  "DoubleSaisieJury": "2026-09-01T08:00:00+02:00",
  "SourceSaisie": "texte",
  "NoteLettre": "texte",
  "Detail": "texte",
  "ComplementOrganisation": "texte",
  "EstADistance": false,
  "InfoVisioId": 2792488,
  "IdJury": 2671360,
  "EmargementPreparation": "2026-09-01T08:00:00+02:00",
  "EmargementJury": "2026-09-01T08:00:00+02:00"
}
```

:::

## Supprimer un résultat d’épreuve

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/ResultatEpreuve/2781480 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
