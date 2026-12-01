# Séquence

## Récupérer une séquence avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Sequence/1234567 \
    -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Sequence/$entity",
  "Id": 1234567,
  "Nom": "26-27 PGE 1 - PROFESSIONNALISATION",
  "Code": "",
  "ProgrammeId": 123456,
  "TypeSequenceId": 122650,
  "EtablissementId": 0,
  "CycleId": 0,
  "Debut": "2024-02-02T00:00:00+01:00",
  "Fin": "2024-08-31T00:00:00+02:00",
  "Concomitant": false,
  "CreditsAuGlobal": false,
  "BulletinSurIntranet": false,
  "ReleveSurIntranet": false,
  "LibelleExterne": "26/27 - Professionnalisation",
  "ReferentEcoleId": 0,
  "CodesPieces": "",
  "CodesPiecesOptionnelles": "",
  "OuvertCandidature": false,
  "DisplayPlanning": false,
  "SurveyId": 0,
  "SurveyCalendrierId": 0,
  "SurveyEntrepriseId": 0,
  "ScenarioLANId": 0,
  "ReferentLANEcoleIds": [],
  "LibelleDemarche": "",
  "TitreDemarche": "",
  "DescriptifDemarche": "",
  "DebutPeriodeCandidature": "2023-08-03T00:00:00+02:00",
  "FinPeriodeCandidature": "2023-08-03T00:00:00+02:00",
  "MobiliteDebut": "2023-08-03T00:00:00+02:00",
  "MobiliteFin": "2023-08-03T00:00:00+02:00",
  "ConclusionDemarche": "",
  "EcheancierFacturationApprentissageId": 0,
  "EcheancierFacturationProId": 0,
  "CompetencesAcquerirId": 0,
  "NbSequenceFille": 0,
  "NbSequencePere": 0,
  "Campus": null,
  "Marque": null,
  "LibellePeriode": "2026/2027",
  "Credits": 0.0,
  "Coefficient": 0.0,
  "RegleId": 0,
  "MoyenneNotes": 0.0,
  "NoteMin": 0.0,
  "NoteMax": 0.0,
  "DateJurySession1": "2023-08-03T00:00:00+02:00",
  "DateJurySession2": "2023-08-03T00:00:00+02:00",
  "DureeFormation": null,
  "NbHeureFormationDistancielle": null
}
```

:::

## Lister les séquences d'une inscription

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/InscriptionSequence \
  --header 'Content-Type: application/json' \
  --data '{
  "Id": 2220515
}' \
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
      "Id": 2267402,
      "Nom": "",
      "Code": "",
      "ApprenantId": 2220513,
      "SequenceId": 2232383,
      "RedoublementPartiel": false,
      "PourcentageCorrectionNote": 0.0,
      "PointsCorrectionNote": null,
      "CreditBonus": null,
      "CreditJury": 0.0,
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
      "DetailValidation": "",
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
    },
    {
      "Id": 2267509,
      "Nom": "",
      "Code": "",
      "ApprenantId": 2220513,
      "SequenceId": 2232385,
      "RedoublementPartiel": false,
      "PourcentageCorrectionNote": 0.0,
      "PointsCorrectionNote": null,
      "CreditBonus": null,
      "CreditJury": 0.0,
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
      "DetailValidation": "",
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
    },
    ...
  ]
}
```

:::

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

## Lister les séquences

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Sequence \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Sequence",
  "value": [
    {
      "Id": 1234567,
      "Nom": "",
      "Code": "",
      "ProgrammeId": 0,
      "TypeSequenceId": 0,
      "EtablissementId": 0,
      "CycleId": 0,
      "Debut": null,
      "Fin": null,
      "Concomitant": false,
      "CreditsAuGlobal": false,
      "BulletinSurIntranet": false,
      "ReleveSurIntranet": false,
      "LibelleExterne": "",
      "ReferentEcoleId": 0,
      "CodesPieces": "",
      "CodesPiecesOptionnelles": "",
      "OuvertCandidature": false,
      "DisplayPlanning": false,
      "SurveyId": 0,
      "SurveyCalendrierId": 0,
      "SurveyEntrepriseId": 0,
      "ScenarioLANId": 0,
      "ReferentLANEcoleIds": [],
      "LibelleDemarche": "",
      "TitreDemarche": "",
      "DescriptifDemarche": "",
      "DebutPeriodeCandidature": null,
      "FinPeriodeCandidature": null,
      "MobiliteDebut": null,
      "MobiliteFin": null,
      "ConclusionDemarche": "",
      "EcheancierFacturationApprentissageId": 0,
      "EcheancierFacturationProId": 0,
      "CompetencesAcquerirId": 0,
      "NbSequenceFille": 0,
      "NbSequencePere": 0,
      "Campus": "",
      "Marque": "",
      "LibellePeriode": "",
      "Credits": 0,
      "Coefficient": 0,
      "RegleId": 0,
      "MoyenneNotes": 0,
      "NoteMin": 0,
      "NoteMax": 0,
      "DateJurySession1": null,
      "DateJurySession2": null,
      "DureeFormation": 0,
      "NbHeureFormationDistancielle": 0
    }
  ]
}
```

:::

## Créer une séquence

### Champs particuliers

#### `ScenarioLANId`

Identifiant du scénario LAN de la séquence. À 0, le scénario existant est conservé.

#### `NbSequenceFille`

Nombre de sous-séquences de la séquence. Calculé par le serveur. Lecture seule.

#### `NbSequencePere`

Nombre de séquences dont la séquence est une sous-séquence. Calculé par le serveur. Lecture seule.

#### `Campus`

Campus de la séquence. Lecture seule.

#### `Marque`

Marque de la séquence. Lecture seule.

#### `RegleId`

Identifiant de la règle de calcul de la séquence. À 0, la règle existante est conservée.

#### `MoyenneNotes`

Moyenne des notes de la séquence. Lecture seule.

#### `NoteMin`

Note minimale de la séquence. Lecture seule.

#### `NoteMax`

Note maximale de la séquence. Lecture seule.

### Données obligatoires

- `Nom`, nom ou libellé de la ressource
- `ProgrammeId`, identifiant du programme de la séquence *(voir [Programme](/reference/ressources/core/programme))*
- `TypeSequenceId`, identifiant du type de séquence *(voir [Type de séquence](/reference/ressources/pedagogie/type-de-sequence))*
- `Debut`, date de début de la séquence
- `Fin`, date de fin de la séquence

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Sequence \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "Nom",
  "ProgrammeId": 1234567,
  "TypeSequenceId": 1234567,
  "Debut": "2026-09-01T00:00:00+02:00",
  "Fin": "2026-09-01T00:00:00+02:00"
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Sequence/$entity",
  "Id": 1234567,
  "Nom": "Nom",
  "Code": "",
  "ProgrammeId": 1234567,
  "TypeSequenceId": 1234567,
  "EtablissementId": 0,
  "CycleId": 0,
  "Debut": "2026-09-01T00:00:00+02:00",
  "Fin": "2026-09-01T00:00:00+02:00",
  "Concomitant": false,
  "CreditsAuGlobal": false,
  "BulletinSurIntranet": false,
  "ReleveSurIntranet": false,
  "LibelleExterne": "",
  "ReferentEcoleId": 0,
  "CodesPieces": "",
  "CodesPiecesOptionnelles": "",
  "OuvertCandidature": false,
  "DisplayPlanning": false,
  "SurveyId": 0,
  "SurveyCalendrierId": 0,
  "SurveyEntrepriseId": 0,
  "ScenarioLANId": 0,
  "ReferentLANEcoleIds": [],
  "LibelleDemarche": "",
  "TitreDemarche": "",
  "DescriptifDemarche": "",
  "DebutPeriodeCandidature": null,
  "FinPeriodeCandidature": null,
  "MobiliteDebut": null,
  "MobiliteFin": null,
  "ConclusionDemarche": "",
  "EcheancierFacturationApprentissageId": 0,
  "EcheancierFacturationProId": 0,
  "CompetencesAcquerirId": 0,
  "NbSequenceFille": 0,
  "NbSequencePere": 0,
  "Campus": "",
  "Marque": "",
  "LibellePeriode": "",
  "Credits": 0,
  "Coefficient": 0,
  "RegleId": 0,
  "MoyenneNotes": 0,
  "NoteMin": 0,
  "NoteMax": 0,
  "DateJurySession1": null,
  "DateJurySession2": null,
  "DureeFormation": 0,
  "NbHeureFormationDistancielle": 0
}
```

:::

## Modifier une séquence

Comme pour toute autre mise à jour de données, [cette mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees) s’applique.

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Sequence/1234567 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "Nom",
  "ProgrammeId": 1234567,
  "TypeSequenceId": 1234567,
  "Debut": "2026-09-01T00:00:00+02:00",
  "Fin": "2026-09-01T00:00:00+02:00"
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Sequence/$entity",
  "Id": 1234567,
  "Nom": "Nom",
  "Code": "",
  "ProgrammeId": 1234567,
  "TypeSequenceId": 1234567,
  "EtablissementId": 0,
  "CycleId": 0,
  "Debut": "2026-09-01T00:00:00+02:00",
  "Fin": "2026-09-01T00:00:00+02:00",
  "Concomitant": false,
  "CreditsAuGlobal": false,
  "BulletinSurIntranet": false,
  "ReleveSurIntranet": false,
  "LibelleExterne": "",
  "ReferentEcoleId": 0,
  "CodesPieces": "",
  "CodesPiecesOptionnelles": "",
  "OuvertCandidature": false,
  "DisplayPlanning": false,
  "SurveyId": 0,
  "SurveyCalendrierId": 0,
  "SurveyEntrepriseId": 0,
  "ScenarioLANId": 0,
  "ReferentLANEcoleIds": [],
  "LibelleDemarche": "",
  "TitreDemarche": "",
  "DescriptifDemarche": "",
  "DebutPeriodeCandidature": null,
  "FinPeriodeCandidature": null,
  "MobiliteDebut": null,
  "MobiliteFin": null,
  "ConclusionDemarche": "",
  "EcheancierFacturationApprentissageId": 0,
  "EcheancierFacturationProId": 0,
  "CompetencesAcquerirId": 0,
  "NbSequenceFille": 0,
  "NbSequencePere": 0,
  "Campus": "",
  "Marque": "",
  "LibellePeriode": "",
  "Credits": 0,
  "Coefficient": 0,
  "RegleId": 0,
  "MoyenneNotes": 0,
  "NoteMin": 0,
  "NoteMax": 0,
  "DateJurySession1": null,
  "DateJurySession2": null,
  "DureeFormation": 0,
  "NbHeureFormationDistancielle": 0
}
```

:::

## Supprimer une séquence

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Sequence/1234567 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
