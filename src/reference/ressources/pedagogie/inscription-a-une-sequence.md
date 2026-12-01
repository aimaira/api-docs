# Inscription à une séquence

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

## Lister les inscriptions aux séquences

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/InscriptionSequence \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#InscriptionSequence",
  "value": [
    {
      "Id": 1234567,
      "Nom": "",
      "Code": "",
      "ApprenantId": 0,
      "SequenceId": 0,
      "RedoublementPartiel": false,
      "PourcentageCorrectionNote": 0,
      "PointsCorrectionNote": 0,
      "CreditBonus": 0,
      "CreditJury": 0,
      "Precision": "",
      "AppreciationId": 0,
      "EtatCandidatureParcoursId": 0,
      "ReponseSurveyCandidatureId": 0,
      "ValidationInfosPerso": null,
      "ValidationGlobale": null,
      "DateDesinscription": null,
      "RelanceApprenant": false,
      "ContentieuxApprenant": false,
      "Note": 0,
      "NoteAvantRattrapage": 0,
      "Valide": false,
      "Rattrape": false,
      "NbCredits": 0,
      "DetailValidation": "",
      "SommePonderation": 0,
      "NoteFinale": 0,
      "CreditFinal": 0,
      "NoteSurcharge": 0,
      "CreditAvantRattrapage": 0,
      "CreditSurcharge": 0,
      "NoteRetenu": 0,
      "CreditRetenu": 0,
      "DecisionJuryId": 0,
      "CreditMax": 0
    }
  ]
}
```

:::

## Récupérer une inscription à une séquence avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/InscriptionSequence/1234567 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#InscriptionSequence/$entity",
  "Id": 1234567,
  "Nom": "",
  "Code": "",
  "ApprenantId": 0,
  "SequenceId": 0,
  "RedoublementPartiel": false,
  "PourcentageCorrectionNote": 0,
  "PointsCorrectionNote": 0,
  "CreditBonus": 0,
  "CreditJury": 0,
  "Precision": "",
  "AppreciationId": 0,
  "EtatCandidatureParcoursId": 0,
  "ReponseSurveyCandidatureId": 0,
  "ValidationInfosPerso": null,
  "ValidationGlobale": null,
  "DateDesinscription": null,
  "RelanceApprenant": false,
  "ContentieuxApprenant": false,
  "Note": 0,
  "NoteAvantRattrapage": 0,
  "Valide": false,
  "Rattrape": false,
  "NbCredits": 0,
  "DetailValidation": "",
  "SommePonderation": 0,
  "NoteFinale": 0,
  "CreditFinal": 0,
  "NoteSurcharge": 0,
  "CreditAvantRattrapage": 0,
  "CreditSurcharge": 0,
  "NoteRetenu": 0,
  "CreditRetenu": 0,
  "DecisionJuryId": 0,
  "CreditMax": 0
}
```

:::

## Créer une inscription à une séquence

### Champs particuliers

#### `Precision`

Précision libre sur l'inscription. Une valeur vide n'efface pas la précision existante.

#### `RelanceApprenant`

Indique si l'apprenant fait l'objet d'une relance. Calculé par le serveur. Lecture seule.

#### `ContentieuxApprenant`

Indique si l'apprenant fait l'objet d'un contentieux. Calculé par le serveur. Lecture seule.

#### `NoteRetenu`

Moyenne retenue pour la séquence. Calculée par le serveur : `NoteFinale` si renseignée, sinon `NoteSurcharge` ou à défaut `Note` (ou `NoteAvantRattrapage`), plus `PointsCorrectionNote`. Lecture seule.

#### `CreditRetenu`

Crédits retenus pour la séquence. Calculés par le serveur : `CreditFinal` si renseigné, sinon `CreditSurcharge` ou à défaut `NbCredits` (ou `CreditAvantRattrapage`), plus `CreditBonus`. Lecture seule.

### Données obligatoires

- `ApprenantId`, identifiant de l'apprenant inscrit *(voir [Apprenant](/reference/ressources/inscription/apprenant))*
- `SequenceId`, identifiant de la séquence *(voir [Séquence](/reference/ressources/pedagogie/sequence))*

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/InscriptionSequence \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "ApprenantId": 1234567,
  "SequenceId": 1234567
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#InscriptionSequence/$entity",
  "Id": 1234567,
  "Nom": "",
  "Code": "",
  "ApprenantId": 1234567,
  "SequenceId": 1234567,
  "RedoublementPartiel": false,
  "PourcentageCorrectionNote": 0,
  "PointsCorrectionNote": 0,
  "CreditBonus": 0,
  "CreditJury": 0,
  "Precision": "",
  "AppreciationId": 0,
  "EtatCandidatureParcoursId": 0,
  "ReponseSurveyCandidatureId": 0,
  "ValidationInfosPerso": null,
  "ValidationGlobale": null,
  "DateDesinscription": null,
  "RelanceApprenant": false,
  "ContentieuxApprenant": false,
  "Note": 0,
  "NoteAvantRattrapage": 0,
  "Valide": false,
  "Rattrape": false,
  "NbCredits": 0,
  "DetailValidation": "",
  "SommePonderation": 0,
  "NoteFinale": 0,
  "CreditFinal": 0,
  "NoteSurcharge": 0,
  "CreditAvantRattrapage": 0,
  "CreditSurcharge": 0,
  "NoteRetenu": 0,
  "CreditRetenu": 0,
  "DecisionJuryId": 0,
  "CreditMax": 0
}
```

:::

## Modifier une inscription à une séquence

Comme pour toute autre mise à jour de données, [cette mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees) s’applique.

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/InscriptionSequence/1234567 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "ApprenantId": 1234567,
  "SequenceId": 1234567
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#InscriptionSequence/$entity",
  "Id": 1234567,
  "Nom": "",
  "Code": "",
  "ApprenantId": 1234567,
  "SequenceId": 1234567,
  "RedoublementPartiel": false,
  "PourcentageCorrectionNote": 0,
  "PointsCorrectionNote": 0,
  "CreditBonus": 0,
  "CreditJury": 0,
  "Precision": "",
  "AppreciationId": 0,
  "EtatCandidatureParcoursId": 0,
  "ReponseSurveyCandidatureId": 0,
  "ValidationInfosPerso": null,
  "ValidationGlobale": null,
  "DateDesinscription": null,
  "RelanceApprenant": false,
  "ContentieuxApprenant": false,
  "Note": 0,
  "NoteAvantRattrapage": 0,
  "Valide": false,
  "Rattrape": false,
  "NbCredits": 0,
  "DetailValidation": "",
  "SommePonderation": 0,
  "NoteFinale": 0,
  "CreditFinal": 0,
  "NoteSurcharge": 0,
  "CreditAvantRattrapage": 0,
  "CreditSurcharge": 0,
  "NoteRetenu": 0,
  "CreditRetenu": 0,
  "DecisionJuryId": 0,
  "CreditMax": 0
}
```

:::

## Supprimer une inscription à une séquence

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/InscriptionSequence/1234567 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
