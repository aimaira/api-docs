# Inscription à une période

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

## Lister les inscriptions aux périodes

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/InscriptionPeriode \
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

## Récupérer une inscription à une période avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/InscriptionPeriode/2540867 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#InscriptionPeriode/$entity",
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
```

:::

## Créer une inscription à une période

### Champs particuliers

#### `PeriodeId`

Identifiant de la période concernée. À la création, `PeriodeId` ou `LibellePeriode` doit être renseigné. Voir [Période](/reference/ressources/core/periode).

#### `AttestationExonerationSS`

Indique si l'attestation d'exonération de sécurité sociale a été fournie. Non enregistré par le serveur : lecture seule.

#### `EtatInscriptionId`

Identifiant de l'issue ou état de l'inscription sur la période. Sur la période en cours, l'issue est répercutée sur l'inscription. En modification, un changement d'issue est tracé par un commentaire sur l'inscription. Voir [Issue - état d’inscription](/reference/ressources/inscription/issue-etat-d-inscription).

#### `LibellePeriode`

À la création, `PeriodeId` ou `LibellePeriode` doit être renseigné.

#### `DisplayLibellePeriode`

Libellé d'affichage de la période. Lecture seule.

#### `LibellePeriodeSpecifique`

Dates propres à l'apprenant quand elles diffèrent de celles de la période. Lecture seule.

#### `CVEC`

Numéro de l'attestation d'acquittement de la CVEC (contribution de vie étudiante et de campus). Enregistré en majuscules.

#### `CVECNumeroINE`

Numéro INE renseigné sur l'attestation CVEC. Enregistré en majuscules.

#### `LastRecrutementId`

Identifiant de la dernière voie d'entrée ou de réinscription de l'apprenant. Lecture seule.

### Données obligatoires

- `InscriptionId`, identifiant de l'inscription concernée *(voir [Inscription](/reference/ressources/inscription/inscription))*
- `Debut`, date de début de la période pour l'apprenant
- `Fin`, date de fin de la période pour l'apprenant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/InscriptionPeriode \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "InscriptionId": 2783568,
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
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#InscriptionPeriode/$entity",
  "Id": 2540867,
  "Nom": "",
  "Code": "",
  "InscriptionId": 2783568,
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
  "Debut": "2026-09-01T08:00:00+02:00",
  "Fin": "2026-09-01T10:00:00+02:00",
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
```

:::

## Modifier une inscription à une période

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/InscriptionPeriode/2540867 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "",
  "Code": "",
  "InscriptionId": 2783568,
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
  "Debut": "2026-09-01T08:00:00+02:00",
  "Fin": "2026-09-01T10:00:00+02:00",
  "CVEC": "",
  "CVECnomrenseigne": "",
  "CVECNumeroINE": null,
  "ModalitePaiementId": 0,
  "TypePaiementAcompteId": null,
  "TypePaiementId": 0,
  "AlternanceSouhaitee": false,
  "FraisValider": false,
  "Acompte": null,
  "DatePremiereConnexionReinscriptionIntranet": null
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#InscriptionPeriode/$entity",
  "Id": 2540867,
  "Nom": "",
  "Code": "",
  "InscriptionId": 2783568,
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
  "Debut": "2026-09-01T08:00:00+02:00",
  "Fin": "2026-09-01T10:00:00+02:00",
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
```

:::

## Supprimer une inscription à une période

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/InscriptionPeriode/2540867 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

## Récupérer l'inscription d'une inscription à une période

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/InscriptionPeriode/2540867/Inscription \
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

<!-- reference:end -->
