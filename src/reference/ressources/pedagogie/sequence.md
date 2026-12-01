# Séquence

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

::: info À savoir

La liste `GET Sequence` attend le programme dans le corps de la requête GET : `{"Id": 1234567}`, où `Id` est l'identifiant du programme. Sans ce corps, le serveur répond 400 ; `$filter` ne remplace pas le corps. Pour lister les séquences d'un programme sans corps, utiliser `GET Programme/1234567/Sequences`. Les séquences d'une inscription se lisent avec [Inscription à une séquence](/reference/ressources/pedagogie/inscription-a-une-sequence), en envoyant l'inscription dans le corps de la requête GET : `{"Id": 1234567}`.

:::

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
      "Id": 2171560,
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
      "Campus": null,
      "Marque": null,
      "LibellePeriode": "",
      "Credits": null,
      "Coefficient": 0,
      "RegleId": 0,
      "MoyenneNotes": 0,
      "NoteMin": 0,
      "NoteMax": 0,
      "DateJurySession1": null,
      "DateJurySession2": null,
      "DureeFormation": null,
      "NbHeureFormationDistancielle": null
    }
  ]
}
```

:::

## Récupérer une séquence avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Sequence/2171560 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Sequence/$entity",
  "Id": 2171560,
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
  "Campus": null,
  "Marque": null,
  "LibellePeriode": "",
  "Credits": null,
  "Coefficient": 0,
  "RegleId": 0,
  "MoyenneNotes": 0,
  "NoteMin": 0,
  "NoteMax": 0,
  "DateJurySession1": null,
  "DateJurySession2": null,
  "DureeFormation": null,
  "NbHeureFormationDistancielle": null
}
```

:::

## Créer une séquence

### Champs particuliers

#### `ScenarioLANId`

À 0, le scénario existant est conservé.

#### `NbSequenceFille`

Nombre de sous-séquences de la séquence. Calculé par le serveur. Lecture seule.

#### `NbSequencePere`

Nombre de séquences dont la séquence est une sous-séquence. Calculé par le serveur. Lecture seule.

#### `Campus`

Lecture seule.

#### `Marque`

Lecture seule.

#### `RegleId`

Identifiant de la règle de calcul de la séquence. À 0, la règle existante est conservée.

#### `MoyenneNotes`

Lecture seule.

#### `NoteMin`

Note minimale de la séquence. Lecture seule.

#### `NoteMax`

Note maximale de la séquence. Lecture seule.

### Données obligatoires

- `Nom`, nom ou libellé de la ressource
- `ProgrammeId` *(voir [Programme](/reference/ressources/core/programme))*
- `TypeSequenceId` *(voir [Type de séquence](/reference/ressources/pedagogie/type-de-sequence))*
- `Debut`, date de début de la séquence
- `Fin`, date de fin de la séquence

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Sequence \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "Nom",
  "ProgrammeId": 2619888,
  "TypeSequenceId": 2363581,
  "Debut": "2026-09-01T08:00:00+02:00",
  "Fin": "2026-09-01T10:00:00+02:00"
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Sequence/$entity",
  "Id": 2171560,
  "Nom": "Nom",
  "Code": "",
  "ProgrammeId": 2619888,
  "TypeSequenceId": 2363581,
  "EtablissementId": 0,
  "CycleId": 0,
  "Debut": "2026-09-01T08:00:00+02:00",
  "Fin": "2026-09-01T10:00:00+02:00",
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
  "Campus": null,
  "Marque": null,
  "LibellePeriode": "",
  "Credits": null,
  "Coefficient": 0,
  "RegleId": 0,
  "MoyenneNotes": 0,
  "NoteMin": 0,
  "NoteMax": 0,
  "DateJurySession1": null,
  "DateJurySession2": null,
  "DureeFormation": null,
  "NbHeureFormationDistancielle": null
}
```

:::

## Modifier une séquence

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Sequence/2171560 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "Nom",
  "Code": "",
  "ProgrammeId": 2619888,
  "TypeSequenceId": 2363581,
  "EtablissementId": 0,
  "CycleId": 0,
  "Debut": "2026-09-01T08:00:00+02:00",
  "Fin": "2026-09-01T10:00:00+02:00",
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
  "LibellePeriode": "",
  "Credits": null,
  "Coefficient": 0,
  "RegleId": 0,
  "DateJurySession1": null,
  "DateJurySession2": null,
  "DureeFormation": null,
  "NbHeureFormationDistancielle": null
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Sequence/$entity",
  "Id": 2171560,
  "Nom": "Nom",
  "Code": "",
  "ProgrammeId": 2619888,
  "TypeSequenceId": 2363581,
  "EtablissementId": 0,
  "CycleId": 0,
  "Debut": "2026-09-01T08:00:00+02:00",
  "Fin": "2026-09-01T10:00:00+02:00",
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
  "Campus": null,
  "Marque": null,
  "LibellePeriode": "",
  "Credits": null,
  "Coefficient": 0,
  "RegleId": 0,
  "MoyenneNotes": 0,
  "NoteMin": 0,
  "NoteMax": 0,
  "DateJurySession1": null,
  "DateJurySession2": null,
  "DureeFormation": null,
  "NbHeureFormationDistancielle": null
}
```

:::

## Supprimer une séquence

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Sequence/2171560 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

## Lister les conventions d'une séquence

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Sequence/2171560/Conventions \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Convention",
  "value": [
    {
      "Id": 2071026,
      "Nom": "",
      "Code": "",
      "ProvenanceOffreId": 0,
      "FonctionExerceId": 0,
      "TypeContratApprentissageId": 0,
      "TypeContratProfessionnalisationId": null,
      "DiplomePlusEleveProfessionnalisationId": 0,
      "DernierDiplomePrepareProfessionalisationId": 0,
      "DiplomeViseId": 0,
      "DernierDiplomePrepareId": 0,
      "DiplomePlusEleveId": 0,
      "DerniereClasseId": 0,
      "SituationAvantContratApprentissageId": 0,
      "SituationAvantContratProfessionnalisationId": 0,
      "RythmeProfessionnalisationId": null,
      "RythmeApprentissageId": 0,
      "TypeDerogationId": 0,
      "ApprenantId": 0,
      "SequenceId": 0,
      "EnseignantId": 0,
      "EntrepriseId": 0,
      "SignataireId": 0,
      "MaitreId": 0,
      "MaitreBisId": 0,
      "ReferentId": 0,
      "Remuneration": 0,
      "CoutFormation": 0,
      "CoutFormationOrganismeFinanceur": 0,
      "CoutFormationResteChargeEntreprise": 0,
      "EstLieuDeFormationPrincipal": true,
      "AutreLieuFormationId": 0,
      "MissionId": 0,
      "DateRupture": null,
      "DateFinMaintienFormation": null,
      "MotifRuptureId": 0,
      "DateDebutSaisie": null,
      "Avenant": false,
      "ConventionOrigineId": 0,
      "DateValidationApprenant": null,
      "DateValidationEcole": null,
      "DateValidationEnseignant": null,
      "DateValidationEntreprise": null,
      "DateValidationMaitre": null,
      "DateDebut": null,
      "DateFin": null,
      "TypeConventionId": 0,
      "MinimumSocialProfessionnalisationId": 0,
      "EtatConventionId": 0,
      "NbJourPeriodeEssai": 0,
      "DureePoleEmploi": 0,
      "ClassificationEmploi": "",
      "Subrogation": false,
      "InscritPoleEmploi": false,
      "NbHeureFormation": 0,
      "NbHeureFormationDistancielle": null,
      "NbHeureEnseignement": 0,
      "NbHeureOPCA": 0,
      "NbHeureEntreprise": 0,
      "NumeroPoleEmploi": "",
      "Poste": "",
      "NiveauPoste": "",
      "CoeficientHierarchique": "",
      "ReferenceId": 0,
      "NatureContratId": 0,
      "OrganismeFormation": "",
      "TypeQualification": "",
      "OrigineContratId": 0,
      "ReferentEcoleId": 0,
      "CompetencesAcquerirId": 0,
      "NbJourConges": "",
      "NbJourPresence": 0,
      "AvantageAccordId": 0,
      "RemunerationHoraire": 0,
      "StageEtranger": false,
      "RemunerationNette": false,
      "CasParticulierId": 0,
      "CommentaireId": 0,
      "DureeEffective": 0,
      "DureeEffectiveHeure": 0,
      "DebutFormation": null,
      "FinFormation": null,
      "Devise": "Euro",
      "PeriodeConventionId": null,
      "NombreOrganismeFormation": 0,
      "OrganismeFormationInterne": false,
      "IdMotifAvenant": 0,
      "MotifAvenant": null,
      "TauxEntreprise": 0,
      "TauxOPCA": 0,
      "TravailHandicape": false,
      "ExtensionBOE": false,
      "EquivalenceJeunes": false,
      "InscritListeSportive": false,
      "QuotiteTempsTravail": null,
      "ProjetEntreprise": false,
      "RegimeSocial": "",
      "AssuranceChomage": false,
      "AvantageAutre": "",
      "AvantageLogement": null,
      "AvantageNourriture": null,
      "CaisseRetraite": "",
      "NumContrat": "",
      "NumCommande": "",
      "DateFinEssai": null,
      "DateAvenant": null,
      "TravailDangereux": false,
      "AttesteEnsembleDoc": false,
      "LanId": 0,
      "IdClasseAnneeDerniere": null,
      "IdDepartement": null,
      "IntitulePrecisDiplomeCERFA": null,
      "CodeRNCP": null,
      "CodeDIPLOM": null,
      "DateConclusion": null,
      "ModeContractuelId": 0,
      "DateDebutPratique": null,
      "AdresseFacturationId": 0,
      "TelephoneFacturationId": 0,
      "MailFacturationId": 0,
      "ContactFacturation": null,
      "FonctionFacturation": null,
      "StatutCFADOCK": null,
      "DateMajStatutCFADOCK": null,
      "DernierDiplomeLibelle": null
    }
  ]
}
```

:::

## Lister les cours d'une séquence

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Sequence/2171560/SequencesCours \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#SequenceCours",
  "value": [
    {
      "Id": 2816298,
      "Nom": "",
      "Code": "",
      "SequenceId": 0,
      "CoursId": 0,
      "Obligatoire": false,
      "Ponderation": null,
      "Nbcredits": null,
      "ModuleId": 0,
      "RegleCalculId": 0
    }
  ]
}
```

:::

<!-- reference:end -->
