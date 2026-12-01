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
      "Id": 1234567,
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
      "CVECNumeroINE": "",
      "ModalitePaiementId": 0,
      "TypePaiementAcompteId": 0,
      "TypePaiementId": 0,
      "AlternanceSouhaitee": false,
      "FraisValider": false,
      "Acompte": 0,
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
curl https://myapi.aimaira.net/GraphV1/InscriptionPeriode/1234567 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#InscriptionPeriode/$entity",
  "Id": 1234567,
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
  "CVECNumeroINE": "",
  "ModalitePaiementId": 0,
  "TypePaiementAcompteId": 0,
  "TypePaiementId": 0,
  "AlternanceSouhaitee": false,
  "FraisValider": false,
  "Acompte": 0,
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

Libellé de la période. À la création, `PeriodeId` ou `LibellePeriode` doit être renseigné.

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
  "InscriptionId": 1234567,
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
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#InscriptionPeriode/$entity",
  "Id": 1234567,
  "Nom": "",
  "Code": "",
  "InscriptionId": 1234567,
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
  "Debut": "2026-09-01T00:00:00+02:00",
  "Fin": "2026-09-01T00:00:00+02:00",
  "DisplayLibellePeriode": "",
  "LibellePeriodeSpecifique": "",
  "CVEC": "",
  "CVECnomrenseigne": "",
  "CVECNumeroINE": "",
  "ModalitePaiementId": 0,
  "TypePaiementAcompteId": 0,
  "TypePaiementId": 0,
  "AlternanceSouhaitee": false,
  "FraisValider": false,
  "Acompte": 0,
  "DatePremiereConnexionReinscriptionIntranet": null,
  "LastRecrutementId": 0
}
```

:::

## Modifier une inscription à une période

Comme pour toute autre mise à jour de données, [cette mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees) s’applique.

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/InscriptionPeriode/1234567 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "InscriptionId": 1234567,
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
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#InscriptionPeriode/$entity",
  "Id": 1234567,
  "Nom": "",
  "Code": "",
  "InscriptionId": 1234567,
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
  "Debut": "2026-09-01T00:00:00+02:00",
  "Fin": "2026-09-01T00:00:00+02:00",
  "DisplayLibellePeriode": "",
  "LibellePeriodeSpecifique": "",
  "CVEC": "",
  "CVECnomrenseigne": "",
  "CVECNumeroINE": "",
  "ModalitePaiementId": 0,
  "TypePaiementAcompteId": 0,
  "TypePaiementId": 0,
  "AlternanceSouhaitee": false,
  "FraisValider": false,
  "Acompte": 0,
  "DatePremiereConnexionReinscriptionIntranet": null,
  "LastRecrutementId": 0
}
```

:::

## Supprimer une inscription à une période

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/InscriptionPeriode/1234567 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
