# Inscription

L’entité `Inscription` lie un [apprenant][apprenant] à un [programme][programme] et représente son dossier d’inscription.
[apprenant]: /reference/ressources/inscription/apprenant
[programme]: /reference/ressources/core/programme

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

::: info À savoir

Pour lier une inscription à une période, créer une [Inscription à une période](/reference/ressources/inscription/inscription-a-une-periode).

:::

## Lister les inscriptions

Pour les inscriptions d'un apprenant : `$filter=ApprenantId eq 2253467`.

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Inscription \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Inscription",
  "value": [
    {
      "Id": 2503989,
      "Nom": "",
      "Code": "",
      "EntiteJuridiqueId": 0,
      "Date": null,
      "CommentaireId": 0,
      "Contentieux": false,
      "AffaireId": 0,
      "ApprenantId": 0,
      "ProgrammeId": 0,
      "RecrutementId": 0,
      "EtatInscriptionId": 0,
      "RegimeInscriptionId": 0,
      "DateInscription": null,
      "DateSortie": null,
      "OrigineId": 0,
      "SituationPrecedenteId": 0,
      "BaccalaureatId": 0,
      "MentionId": 0,
      "SpecialiteBaccalaureat1Id": 0,
      "SpecialiteBaccalaureat2Id": 0,
      "TypePrepaId": 0,
      "DernierDiplomeId": 0,
      "DomaineDiplomeId": 0,
      "DernierDiplomeLibelle": "",
      "CPDernierEtablissement": "",
      "VilleDernierEtablissement": "",
      "DernierEtablissement": "",
      "MotifDesinscription": "",
      "DiplomeRequis": false,
      "Convention": false,
      "PieceIdentite": false,
      "AttestationBourse": false,
      "ConditionsGenerales": false,
      "DernierReleveNote": false,
      "AttestationResponsabiliteCivile": false,
      "AccompteVerse": false,
      "ReferenceRecrutement": "",
      "DateArrivee": null,
      "LogistiqueArrivee": "",
      "NoteUrgenceId": 0,
      "NoteDiversAdministratifId": 0,
      "MailEcoleId": 0,
      "AnneeBac": "",
      "DepartementBac": "",
      "VilleBac": "",
      "EtablissementBac": "",
      "SpecialiteBac": "",
      "NoteBac": null,
      "PaysBacId": 0,
      "PaysDernierEtablissementId": 0,
      "NumeroDiplome": "",
      "MentionDiplome": "",
      "DetailOrigine": "",
      "DatePremiereConnexion": null,
      "EtablissementDernierDiplomeId": 0,
      "ResponseSurveyId": 0,
      "EtablissementBaccalaureatId": 0,
      "DateJuryAdmission": null,
      "DerniereMiseAJourCRM": null,
      "OffreCrm": "",
      "EnCoursBac": false,
      "Numero": ""
    }
  ]
}
```

:::

## Récupérer une inscription avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Inscription/2503989 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Inscription/$entity",
  "Id": 2503989,
  "Nom": "",
  "Code": "",
  "EntiteJuridiqueId": 0,
  "Date": null,
  "CommentaireId": 0,
  "Contentieux": false,
  "AffaireId": 0,
  "ApprenantId": 0,
  "ProgrammeId": 0,
  "RecrutementId": 0,
  "EtatInscriptionId": 0,
  "RegimeInscriptionId": 0,
  "DateInscription": null,
  "DateSortie": null,
  "OrigineId": 0,
  "SituationPrecedenteId": 0,
  "BaccalaureatId": 0,
  "MentionId": 0,
  "SpecialiteBaccalaureat1Id": 0,
  "SpecialiteBaccalaureat2Id": 0,
  "TypePrepaId": 0,
  "DernierDiplomeId": 0,
  "DomaineDiplomeId": 0,
  "DernierDiplomeLibelle": "",
  "CPDernierEtablissement": "",
  "VilleDernierEtablissement": "",
  "DernierEtablissement": "",
  "MotifDesinscription": "",
  "DiplomeRequis": false,
  "Convention": false,
  "PieceIdentite": false,
  "AttestationBourse": false,
  "ConditionsGenerales": false,
  "DernierReleveNote": false,
  "AttestationResponsabiliteCivile": false,
  "AccompteVerse": false,
  "ReferenceRecrutement": "",
  "DateArrivee": null,
  "LogistiqueArrivee": "",
  "NoteUrgenceId": 0,
  "NoteDiversAdministratifId": 0,
  "MailEcoleId": 0,
  "AnneeBac": "",
  "DepartementBac": "",
  "VilleBac": "",
  "EtablissementBac": "",
  "SpecialiteBac": "",
  "NoteBac": null,
  "PaysBacId": 0,
  "PaysDernierEtablissementId": 0,
  "NumeroDiplome": "",
  "MentionDiplome": "",
  "DetailOrigine": "",
  "DatePremiereConnexion": null,
  "EtablissementDernierDiplomeId": 0,
  "ResponseSurveyId": 0,
  "EtablissementBaccalaureatId": 0,
  "DateJuryAdmission": null,
  "DerniereMiseAJourCRM": null,
  "OffreCrm": "",
  "EnCoursBac": false,
  "Numero": ""
}
```

:::

## Créer une inscription

### Champs particuliers

#### `EntiteJuridiqueId`

Identifiant de l'entité juridique (société de facturation) de l'affaire. Facultatif pour une inscription : s'il est absent, le serveur prend la société de facturation du couple programme / régime, à défaut l'entité juridique du programme. Voir [Campus](/reference/ressources/core/campus).

#### `Contentieux`

Toujours `false` : le champ n'est ni lu ni enregistré par le serveur.

#### `AffaireId`

Identifiant de l'affaire (dossier financier) de l'inscription. Créée par le serveur à la création de l'inscription si elle n'est pas fournie. Voir [Affaire](/reference/ressources/finance/affaire).

#### `RegimeInscriptionId`

Identifiant du régime de l'apprenant. Quand `EntiteJuridiqueId` n'est pas fourni, le serveur pose la société de facturation définie pour ce régime sur le programme, à défaut l'entité juridique du programme. Voir [Régime de l’apprenant](/reference/ressources/inscription/regime-de-l-apprenant).

#### `TypePrepaId`

Identifiant du type de classe préparatoire suivie par l'apprenant. Ignoré en écriture.

#### `DernierEtablissement`

Nom du dernier établissement fréquenté. Si `EtablissementDernierDiplomeId` n'est pas fourni, le serveur crée l'établissement à partir de ce nom, de `CPDernierEtablissement`, `VilleDernierEtablissement` et `PaysDernierEtablissementId`.

#### `EtablissementBac`

Nom de l'établissement où le baccalauréat a été passé. Si `EtablissementBaccalaureatId` n'est pas fourni, le serveur crée l'établissement à partir de ce nom, de `VilleBac`, `DepartementBac` et `PaysBacId`.

### Données obligatoires

- `ApprenantId` *(voir [Apprenant](/reference/ressources/inscription/apprenant))*
- `ProgrammeId`, identifiant du programme suivi *(voir [Programme](/reference/ressources/core/programme))*
- `RecrutementId`, identifiant de la voie d'entrée de l'inscription *(voir [Voie d’entrée ou de réinscription](/reference/ressources/inscription/voie-d-entree))*
- `EtatInscriptionId`, identifiant de l'issue ou état de l'inscription *(voir [Issue - état d’inscription](/reference/ressources/inscription/issue-etat-d-inscription))*
- `RegimeInscriptionId`, identifiant du régime de l'apprenant *(voir [Régime de l’apprenant](/reference/ressources/inscription/regime-de-l-apprenant))*
- `DateInscription`, date d'inscription effective de l'apprenant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Inscription \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "ApprenantId": 2434719,
  "ProgrammeId": 2619888,
  "RecrutementId": 2265350,
  "EtatInscriptionId": 2472020,
  "RegimeInscriptionId": 2573417,
  "DateInscription": "2026-09-01T08:00:00+02:00"
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Inscription/$entity",
  "Id": 2503989,
  "Nom": "",
  "Code": "",
  "EntiteJuridiqueId": 2064583,
  "Date": null,
  "CommentaireId": 0,
  "Contentieux": false,
  "AffaireId": 2238518,
  "ApprenantId": 2434719,
  "ProgrammeId": 2619888,
  "RecrutementId": 2265350,
  "EtatInscriptionId": 2472020,
  "RegimeInscriptionId": 2573417,
  "DateInscription": "2026-09-01T08:00:00+02:00",
  "DateSortie": null,
  "OrigineId": 0,
  "SituationPrecedenteId": 0,
  "BaccalaureatId": 0,
  "MentionId": 0,
  "SpecialiteBaccalaureat1Id": 0,
  "SpecialiteBaccalaureat2Id": 0,
  "TypePrepaId": 0,
  "DernierDiplomeId": 0,
  "DomaineDiplomeId": 0,
  "DernierDiplomeLibelle": "",
  "CPDernierEtablissement": "",
  "VilleDernierEtablissement": "",
  "DernierEtablissement": "",
  "MotifDesinscription": "",
  "DiplomeRequis": false,
  "Convention": false,
  "PieceIdentite": false,
  "AttestationBourse": false,
  "ConditionsGenerales": false,
  "DernierReleveNote": false,
  "AttestationResponsabiliteCivile": false,
  "AccompteVerse": false,
  "ReferenceRecrutement": "",
  "DateArrivee": null,
  "LogistiqueArrivee": "",
  "NoteUrgenceId": 0,
  "NoteDiversAdministratifId": 0,
  "MailEcoleId": 0,
  "AnneeBac": "",
  "DepartementBac": "",
  "VilleBac": "",
  "EtablissementBac": "",
  "SpecialiteBac": "",
  "NoteBac": null,
  "PaysBacId": 0,
  "PaysDernierEtablissementId": 0,
  "NumeroDiplome": "",
  "MentionDiplome": "",
  "DetailOrigine": "",
  "DatePremiereConnexion": null,
  "EtablissementDernierDiplomeId": 0,
  "ResponseSurveyId": 0,
  "EtablissementBaccalaureatId": 0,
  "DateJuryAdmission": null,
  "DerniereMiseAJourCRM": null,
  "OffreCrm": "",
  "EnCoursBac": false,
  "Numero": ""
}
```

:::

## Modifier une inscription

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Inscription/2503989 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "",
  "Code": "",
  "EntiteJuridiqueId": 2064583,
  "Date": null,
  "CommentaireId": 0,
  "Contentieux": false,
  "AffaireId": 2238518,
  "ApprenantId": 2434719,
  "ProgrammeId": 2619888,
  "RecrutementId": 2265350,
  "EtatInscriptionId": 2472020,
  "RegimeInscriptionId": 2573417,
  "DateInscription": "2026-09-01T08:00:00+02:00",
  "DateSortie": null,
  "OrigineId": 0,
  "SituationPrecedenteId": 0,
  "BaccalaureatId": 0,
  "MentionId": 0,
  "SpecialiteBaccalaureat1Id": 0,
  "SpecialiteBaccalaureat2Id": 0,
  "TypePrepaId": 0,
  "DernierDiplomeId": 0,
  "DomaineDiplomeId": 0,
  "DernierDiplomeLibelle": "",
  "CPDernierEtablissement": "",
  "VilleDernierEtablissement": "",
  "DernierEtablissement": "",
  "MotifDesinscription": "",
  "DiplomeRequis": false,
  "Convention": false,
  "PieceIdentite": false,
  "AttestationBourse": false,
  "ConditionsGenerales": false,
  "DernierReleveNote": false,
  "AttestationResponsabiliteCivile": false,
  "AccompteVerse": false,
  "ReferenceRecrutement": "",
  "DateArrivee": null,
  "LogistiqueArrivee": "",
  "NoteUrgenceId": 0,
  "NoteDiversAdministratifId": 0,
  "MailEcoleId": 0,
  "AnneeBac": "",
  "DepartementBac": "",
  "VilleBac": "",
  "EtablissementBac": "",
  "SpecialiteBac": "",
  "NoteBac": null,
  "PaysBacId": 0,
  "PaysDernierEtablissementId": 0,
  "NumeroDiplome": "",
  "MentionDiplome": "",
  "DetailOrigine": "",
  "DatePremiereConnexion": null,
  "EtablissementDernierDiplomeId": 0,
  "ResponseSurveyId": 0,
  "EtablissementBaccalaureatId": 0,
  "DateJuryAdmission": null,
  "DerniereMiseAJourCRM": null,
  "OffreCrm": "",
  "EnCoursBac": false,
  "Numero": ""
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Inscription/$entity",
  "Id": 2503989,
  "Nom": "",
  "Code": "",
  "EntiteJuridiqueId": 2064583,
  "Date": null,
  "CommentaireId": 0,
  "Contentieux": false,
  "AffaireId": 2238518,
  "ApprenantId": 2434719,
  "ProgrammeId": 2619888,
  "RecrutementId": 2265350,
  "EtatInscriptionId": 2472020,
  "RegimeInscriptionId": 2573417,
  "DateInscription": "2026-09-01T08:00:00+02:00",
  "DateSortie": null,
  "OrigineId": 0,
  "SituationPrecedenteId": 0,
  "BaccalaureatId": 0,
  "MentionId": 0,
  "SpecialiteBaccalaureat1Id": 0,
  "SpecialiteBaccalaureat2Id": 0,
  "TypePrepaId": 0,
  "DernierDiplomeId": 0,
  "DomaineDiplomeId": 0,
  "DernierDiplomeLibelle": "",
  "CPDernierEtablissement": "",
  "VilleDernierEtablissement": "",
  "DernierEtablissement": "",
  "MotifDesinscription": "",
  "DiplomeRequis": false,
  "Convention": false,
  "PieceIdentite": false,
  "AttestationBourse": false,
  "ConditionsGenerales": false,
  "DernierReleveNote": false,
  "AttestationResponsabiliteCivile": false,
  "AccompteVerse": false,
  "ReferenceRecrutement": "",
  "DateArrivee": null,
  "LogistiqueArrivee": "",
  "NoteUrgenceId": 0,
  "NoteDiversAdministratifId": 0,
  "MailEcoleId": 0,
  "AnneeBac": "",
  "DepartementBac": "",
  "VilleBac": "",
  "EtablissementBac": "",
  "SpecialiteBac": "",
  "NoteBac": null,
  "PaysBacId": 0,
  "PaysDernierEtablissementId": 0,
  "NumeroDiplome": "",
  "MentionDiplome": "",
  "DetailOrigine": "",
  "DatePremiereConnexion": null,
  "EtablissementDernierDiplomeId": 0,
  "ResponseSurveyId": 0,
  "EtablissementBaccalaureatId": 0,
  "DateJuryAdmission": null,
  "DerniereMiseAJourCRM": null,
  "OffreCrm": "",
  "EnCoursBac": false,
  "Numero": ""
}
```

:::

## Supprimer une inscription

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Inscription/2503989 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

## Lister les périodes d'une inscription

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Inscription/2503989/InscriptionPeriodes \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#InscriptionPeriode",
  "value": [
    {
      "Id": 2540867,
      "Nom": "",
      "Code": "",
      "InscriptionId": 0,
      "DecisionJuryId": 0,
      "PeriodeId": 0,
      "RegimeInscriptionId": 0,
      "DateInscriptionMutuelle": null,
      "EchelonBourseId": 0,
      "MutuelleId": 0,
      "Issue": "",
      "MotifExonerationMutuelle": "",
      "Boursier": false,
      "AttestationBourse": false,
      "AttestationExonerationSS": false,
      "Cesure": false,
      "Redoublant": false,
      "AnneeScolaire": 0,
      "DateEnvoiCertificat": null,
      "DateEnvoiBulletin": null,
      "DateFinResponsabiliteCivile": null,
      "EtatInscriptionId": 0,
      "RecrutementId": 0,
      "SpecialiteId": 0,
      "DateReinscription": null,
      "LibellePeriode": "",
      "Debut": null,
      "Fin": null,
      "DisplayLibellePeriode": "",
      "LibellePeriodeSpecifique": "",
      "CVEC": "",
      "CVECnomrenseigne": "",
      "CVECNumeroINE": null,
      "ModalitePaiementId": 0,
      "TypePaiementAcompteId": null,
      "TypePaiementId": 0,
      "AlternanceSouhaitee": false,
      "FraisValider": false,
      "Acompte": null,
      "DatePremiereConnexionReinscriptionIntranet": null,
      "LastRecrutementId": 0
    }
  ]
}
```

:::

## Lister les inscriptions aux séquences d'une inscription

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Inscription/2503989/InscriptionSequences \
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

## Lister les niveaux initiaux en langues d'une inscription

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Inscription/2503989/NiveauxLangues \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#NiveauLangueInitial",
  "value": [
    {
      "Id": 2825451,
      "Nom": "",
      "Code": "",
      "InscriptionId": 0,
      "LangueEnseignementId": 0,
      "NiveauEcrit": "",
      "NiveauOral": ""
    }
  ]
}
```

:::

<!-- reference:end -->
