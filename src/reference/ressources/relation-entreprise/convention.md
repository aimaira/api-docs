# Convention

L’entité `Convention` contient les informations d’une convention de stage, d’un contrat d’apprentissage ou de
professionnalisation.

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

::: info À savoir

La liste ne renvoie qu'une convention, recherchée par son code (`$filter=Code eq 'CS00000079'`) ; sans ce filtre, elle est vide.

L'organisme financeur d'une convention se rattache en créant un [Organisme financeur d’une convention](/reference/ressources/relation-entreprise/organisme-financeur-d-une-convention).

Les échéances d'une convention se listent avec `$filter=ConventionId eq 1234567` : sur [Échéance d’apprentissage d’une convention](/reference/ressources/relation-entreprise/echeance-d-apprentissage-d-une-convention) pour un contrat d'apprentissage, sur [Échéance de convention](/reference/ressources/relation-entreprise/echeance-de-convention) pour les autres conventions.

:::

## Lister les conventions

::: code-group

```bash [cURL]
curl 'https://myapi.aimaira.net/GraphV1/Convention?$filter=Code%20eq%20%27CS00000079%27' \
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

## Récupérer une convention avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Convention/2071026 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Convention/$entity",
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
```

:::

## Créer une convention

### Champs particuliers

#### `SequenceId`

Identifiant de la séquence de formation suivie par l'apprenant. À la création, le nombre d'heures de formation, les dates de formation et le référent école sont repris de la séquence s'ils ne sont pas fournis. Voir [Séquence](/reference/ressources/pedagogie/sequence).

#### `Remuneration`

Rémunération mensuelle à l'embauche, dans la devise de la convention. Brute ou nette selon `RemunerationNette`. Laissée à 0 quand la rémunération est horaire (`RemunerationHoraire`).

#### `EstLieuDeFormationPrincipal`

Indique si l'organisme de formation est le lieu principal de la formation. Vaut `true` par défaut. À `false`, le lieu principal est indiqué par `AutreLieuFormationId`.

#### `DateDebut`

Calculée par le serveur : date de début de la première période de la convention. Lecture seule.

#### `DateFin`

Calculée par le serveur : date de fin de la dernière période de la convention. Lecture seule.

#### `EtatConventionId`

Identifiant de l'état de la convention dans son circuit de validation. À la création, s'il n'est pas fourni, le serveur place la convention dans l'état actif de plus petit ordre. Voir [État de convention](/reference/ressources/relation-entreprise/etat-de-convention).

#### `NbHeureFormation`

Nombre total d'heures de formation. À la création, le serveur le remplace par la durée de formation de la séquence.

#### `ReferentEcoleId`

Identifiant du référent école qui suit la convention. À la création, s'il n'est pas fourni, le serveur reprend le référent école de la séquence. Voir [Référent école](/reference/ressources/pedagogie/referent-ecole).

#### `RemunerationHoraire`

Rémunération horaire, dans la devise de la convention. Brute ou nette selon `RemunerationNette`. Laissée à 0 quand la rémunération est mensuelle (`Remuneration`).

#### `DebutFormation`

Date de début de la formation. Si elle n'est pas fournie, le serveur reprend la date de début de la séquence.

#### `FinFormation`

Date de fin de la formation. Si elle n'est pas fournie, le serveur reprend la date de fin de la séquence.

#### `Devise`

Devise de la rémunération. Vaut `Euro` si elle n'est pas renseignée.

#### `PeriodeConventionId`

Ignoré en écriture : les périodes se gèrent par la ressource période de convention. Voir [Période de convention](/reference/ressources/relation-entreprise/periode-de-convention).

#### `NombreOrganismeFormation`

Nombre d'organismes de formation intervenant dans la formation. Vaut 1 par défaut.

#### `MotifAvenant`

Motif de l'avenant, en texte libre. Enregistré dans la note désignée par `IdMotifAvenant`, créée au besoin.

#### `LanId`

Identifiant du livret d'apprentissage de la convention. Lecture seule.

#### `DateConclusion`

Date de conclusion du contrat. Seule la date est conservée, l'heure est ignorée.

#### `ModeContractuelId`

Identifiant du mode contractuel de l'apprentissage. Pour un contrat d'apprentissage enregistré sans mode contractuel, le serveur applique le mode par défaut. Voir [Mode contractuel](/reference/ressources/relation-entreprise/mode-contractuel).

#### `DernierDiplomeLibelle`

Libellé du dernier diplôme ou de la situation de l'apprenti l'année précédente. À la création, le serveur le calcule à partir de l'inscription de l'apprenant sur la période précédente.

### Données obligatoires

- `ApprenantId` *(voir [Apprenant](/reference/ressources/inscription/apprenant))*
- `SequenceId`, identifiant de la séquence de formation suivie par l'apprenant *(voir [Séquence](/reference/ressources/pedagogie/sequence))*
- `TypeConventionId`, identifiant du type de convention (stage, contrat d'apprentissage, de professionnalisation…) *(voir [Type de convention](/reference/ressources/relation-entreprise/type-de-convention))*

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Convention \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "ApprenantId": 2434719,
  "SequenceId": 2608789,
  "TypeConventionId": 2505879
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Convention/$entity",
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
  "ApprenantId": 2434719,
  "SequenceId": 2608789,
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
  "TypeConventionId": 2505879,
  "MinimumSocialProfessionnalisationId": 0,
  "EtatConventionId": 2334507,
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
  "ReferentEcoleId": 2643545,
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
  "ModeContractuelId": 2258891,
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
```

:::

## Modifier une convention

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Convention/2071026 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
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
  "ApprenantId": 2434719,
  "SequenceId": 2608789,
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
  "TypeConventionId": 2505879,
  "MinimumSocialProfessionnalisationId": 0,
  "EtatConventionId": 2334507,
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
  "ReferentEcoleId": 2643545,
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
  "IdClasseAnneeDerniere": null,
  "IdDepartement": null,
  "IntitulePrecisDiplomeCERFA": null,
  "CodeRNCP": null,
  "CodeDIPLOM": null,
  "DateConclusion": null,
  "ModeContractuelId": 2258891,
  "DateDebutPratique": null,
  "AdresseFacturationId": 0,
  "TelephoneFacturationId": 0,
  "MailFacturationId": 0,
  "ContactFacturation": null,
  "FonctionFacturation": null,
  "StatutCFADOCK": null,
  "DateMajStatutCFADOCK": null,
  "DernierDiplomeLibelle": null
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Convention/$entity",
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
  "ApprenantId": 2434719,
  "SequenceId": 2608789,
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
  "TypeConventionId": 2505879,
  "MinimumSocialProfessionnalisationId": 0,
  "EtatConventionId": 2334507,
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
  "ReferentEcoleId": 2643545,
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
  "ModeContractuelId": 2258891,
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
```

:::

## Supprimer une convention

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Convention/2071026 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

## Créer les données de facturation d'une convention

Crée ou met à jour, dans l'affaire de l'apprenant, un client pour l'entreprise et un pour l'organisme financeur de la convention, selon les échéances qui leur sont affectées, ainsi que les prestations correspondantes. Sans échéance, rien n'est créé. Ces clients se retrouvent sur [Client](/reference/ressources/finance/client) avec `$filter=ReferenceId eq 1234567` (identifiant de la convention).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Convention/2071026/SynchronisationAffaire \
  --request POST \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

Une réponse vide, code HTTP 200, si la synchronisation a réussi.

<!-- reference:end -->
