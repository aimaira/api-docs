# Inscription à une séquence

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

::: info À savoir

À la création, le serveur inscrit aussi l'apprenant aux cours et aux sous-séquences obligatoires de la séquence. La liste `GET InscriptionSequence` exige un filtre sur l'apprenant ou sur la séquence : `$filter=ApprenantId eq 1234567` ou `$filter=SequenceId eq 1234567`. Sans l'un de ces filtres ni inscription dans le corps de la requête (voir la liste), la liste est vide. En modification, une clé absente du corps garde sa valeur enregistrée ; une clé présente à `null` n'efface que les moyennes, crédits, résultats et identifiants de lien (`NoteSurcharge: null` retire une surcharge) ; pour les autres champs, `null` est ignoré.

:::

## Lister les inscriptions aux séquences

Filtrer sur `ApprenantId` ou `SequenceId`. Sans ces filtres, la liste lit l'inscription dans le corps de la requête GET : `{"Id": 1234567}`, où `Id` est l'identifiant de l'[Inscription](/reference/ressources/inscription/inscription), et renvoie ses inscriptions aux séquences. Sans filtre ni corps, la liste est vide.

::: code-group

```bash [cURL]
curl 'https://myapi.aimaira.net/GraphV1/InscriptionSequence?$filter=ApprenantId%20eq%202434719' \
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
      "Id": 2406136,
      "Nom": "",
      "Code": "",
      "ApprenantId": 0,
      "SequenceId": 0,
      "RedoublementPartiel": false,
      "PourcentageCorrectionNote": 0,
      "PointsCorrectionNote": null,
      "CreditBonus": null,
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
      "Note": null,
      "NoteAvantRattrapage": null,
      "Valide": false,
      "Rattrape": false,
      "NbCredits": null,
      "DetailValidation": null,
      "SommePonderation": null,
      "NoteFinale": null,
      "CreditFinal": null,
      "NoteSurcharge": null,
      "CreditAvantRattrapage": null,
      "CreditSurcharge": null,
      "NoteRetenu": null,
      "CreditRetenu": null,
      "DecisionJuryId": 0,
      "CreditMax": null
    }
  ]
}
```

:::

## Récupérer une inscription à une séquence avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/InscriptionSequence/2406136 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#InscriptionSequence/$entity",
  "Id": 2406136,
  "Nom": "",
  "Code": "",
  "ApprenantId": 0,
  "SequenceId": 0,
  "RedoublementPartiel": false,
  "PourcentageCorrectionNote": 0,
  "PointsCorrectionNote": null,
  "CreditBonus": null,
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
  "Note": null,
  "NoteAvantRattrapage": null,
  "Valide": false,
  "Rattrape": false,
  "NbCredits": null,
  "DetailValidation": null,
  "SommePonderation": null,
  "NoteFinale": null,
  "CreditFinal": null,
  "NoteSurcharge": null,
  "CreditAvantRattrapage": null,
  "CreditSurcharge": null,
  "NoteRetenu": null,
  "CreditRetenu": null,
  "DecisionJuryId": 0,
  "CreditMax": null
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

Calculés par le serveur : `CreditFinal` si renseigné, sinon `CreditSurcharge` ou à défaut `NbCredits` (ou `CreditAvantRattrapage`), plus `CreditBonus`. Lecture seule.

### Données obligatoires

- `ApprenantId` *(voir [Apprenant](/reference/ressources/inscription/apprenant))*
- `SequenceId` *(voir [Séquence](/reference/ressources/pedagogie/sequence))*

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/InscriptionSequence \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "ApprenantId": 2434719,
  "SequenceId": 2608789
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#InscriptionSequence/$entity",
  "Id": 2406136,
  "Nom": "",
  "Code": "",
  "ApprenantId": 2434719,
  "SequenceId": 2608789,
  "RedoublementPartiel": false,
  "PourcentageCorrectionNote": 0,
  "PointsCorrectionNote": null,
  "CreditBonus": null,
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
  "Note": null,
  "NoteAvantRattrapage": null,
  "Valide": false,
  "Rattrape": false,
  "NbCredits": null,
  "DetailValidation": null,
  "SommePonderation": null,
  "NoteFinale": null,
  "CreditFinal": null,
  "NoteSurcharge": null,
  "CreditAvantRattrapage": null,
  "CreditSurcharge": null,
  "NoteRetenu": null,
  "CreditRetenu": null,
  "DecisionJuryId": 0,
  "CreditMax": null
}
```

:::

## Modifier une inscription à une séquence

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/InscriptionSequence/2406136 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "",
  "Code": "",
  "ApprenantId": 2434719,
  "SequenceId": 2608789,
  "RedoublementPartiel": false,
  "PourcentageCorrectionNote": 0,
  "PointsCorrectionNote": null,
  "CreditBonus": null,
  "CreditJury": 0,
  "Precision": "",
  "AppreciationId": 0,
  "EtatCandidatureParcoursId": 0,
  "ReponseSurveyCandidatureId": 0,
  "ValidationInfosPerso": null,
  "ValidationGlobale": null,
  "DateDesinscription": null,
  "Note": null,
  "NoteAvantRattrapage": null,
  "Valide": false,
  "Rattrape": false,
  "NbCredits": null,
  "DetailValidation": null,
  "SommePonderation": null,
  "NoteFinale": null,
  "CreditFinal": null,
  "NoteSurcharge": null,
  "CreditAvantRattrapage": null,
  "CreditSurcharge": null,
  "DecisionJuryId": 0,
  "CreditMax": null
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#InscriptionSequence/$entity",
  "Id": 2406136,
  "Nom": "",
  "Code": "",
  "ApprenantId": 2434719,
  "SequenceId": 2608789,
  "RedoublementPartiel": false,
  "PourcentageCorrectionNote": 0,
  "PointsCorrectionNote": null,
  "CreditBonus": null,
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
  "Note": null,
  "NoteAvantRattrapage": null,
  "Valide": false,
  "Rattrape": false,
  "NbCredits": null,
  "DetailValidation": null,
  "SommePonderation": null,
  "NoteFinale": null,
  "CreditFinal": null,
  "NoteSurcharge": null,
  "CreditAvantRattrapage": null,
  "CreditSurcharge": null,
  "NoteRetenu": null,
  "CreditRetenu": null,
  "DecisionJuryId": 0,
  "CreditMax": null
}
```

:::

## Supprimer une inscription à une séquence

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/InscriptionSequence/2406136 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

## Lister les inscriptions aux cours d'une inscription à une séquence

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/InscriptionSequence/2406136/InscriptionCours \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#InscriptionCours",
  "value": [
    {
      "Id": 2680509,
      "Nom": "",
      "Code": "",
      "ApprenantId": 0,
      "CoursId": 0,
      "AppreciationId": 0,
      "Valide": false,
      "Rattrape": false,
      "Note": null,
      "Bonus": null,
      "NoteAvantRattrapage": null,
      "NbAbsencesJustifiees": 0,
      "NbAbsencesInjustifiees": 0,
      "NoteECTS": "",
      "Ponderation": 0,
      "CreditAvantRattrapage": null,
      "NbCredits": null,
      "CreditSurcharge": null,
      "CreditFinal": null,
      "DateDesinscription": null,
      "Precision": "",
      "DetailValidation": "",
      "NoteFinale": null,
      "NoteRetenu": null,
      "CreditRetenu": null
    }
  ]
}
```

:::

<!-- reference:end -->
