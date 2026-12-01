# Apprenant

Un apprenant représente un individu qui est inscrit à un [programme][programme].
[programme]: /reference/ressources/core/programme

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

::: info À savoir

Un enregistrement refusé faute de `Nom` n'est pas signalé par `Id` à -1 : une création refusée renvoie `Id` à 0, une modification refusée renvoie l'apprenant sans l'avoir enregistré.

Les séquences et les cours auxquels un apprenant est inscrit se lisent sur [Inscription à une séquence](/reference/ressources/pedagogie/inscription-a-une-sequence) et [Inscription à un cours](/reference/ressources/pedagogie/inscription-a-un-cours), avec `$filter=ApprenantId eq 2253465`.

:::

## Lister les apprenants

Pour retrouver un apprenant, filtrer sur son code (`$filter=Code eq 'A01337'`), ses nom et prénoms (`$filter=Nom eq 'FERNANDEZ' and Prenoms eq 'Emmanuel'`) ou son e-mail (`$filter=Mail/Adresse eq 'emmanuel.fernandez@outlook.com'`).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Apprenant \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Apprenant",
  "value": [
    {
      "Id": 2367666,
      "Nom": "",
      "Code": "",
      "Login": "",
      "Prenoms": "",
      "NomUsage": "",
      "PrenomUsage": "",
      "Prenom2": "",
      "Prenom3": "",
      "NomJeuneFille": "",
      "Fonction": "",
      "VilleNaissance": "",
      "DepartementNaissance": "",
      "CodeCommuneNaissance": "",
      "CiviliteId": 0,
      "AdresseId": 0,
      "MailId": 0,
      "TelephoneId": 0,
      "MobileId": 0,
      "Nationalite1Id": 0,
      "Nationalite2Id": 0,
      "PaysNaissanceId": 0,
      "DateNaissance": null,
      "GenreMale": false,
      "Handicap": false,
      "RefSysteme": "",
      "AutoriseCRM": false,
      "HasChosenRGPD": false,
      "HasChosenMarketing": false,
      "TiersTemps": false,
      "TiersTempsPrecision": null,
      "Tuteur1Id": 0,
      "Tuteur2Id": 0,
      "EntrepriseId": 0,
      "ReferenceExterneId": 0,
      "IndividuId": 0,
      "NumeroIne": null,
      "NumeroInsee": "",
      "Photo": null,
      "RestreintPedagogie": false,
      "RestreintFinance": false,
      "ESI": ""
    }
  ]
}
```

:::

## Récupérer un apprenant avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Apprenant/2367666 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Apprenant/$entity",
  "Id": 2367666,
  "Nom": "",
  "Code": "",
  "Login": "",
  "Prenoms": "",
  "NomUsage": "",
  "PrenomUsage": "",
  "Prenom2": "",
  "Prenom3": "",
  "NomJeuneFille": "",
  "Fonction": "",
  "VilleNaissance": "",
  "DepartementNaissance": "",
  "CodeCommuneNaissance": "",
  "CiviliteId": 0,
  "AdresseId": 0,
  "MailId": 0,
  "TelephoneId": 0,
  "MobileId": 0,
  "Nationalite1Id": 0,
  "Nationalite2Id": 0,
  "PaysNaissanceId": 0,
  "DateNaissance": null,
  "GenreMale": false,
  "Handicap": false,
  "RefSysteme": "",
  "AutoriseCRM": false,
  "HasChosenRGPD": false,
  "HasChosenMarketing": false,
  "TiersTemps": false,
  "TiersTempsPrecision": null,
  "Tuteur1Id": 0,
  "Tuteur2Id": 0,
  "EntrepriseId": 0,
  "ReferenceExterneId": 0,
  "IndividuId": 0,
  "NumeroIne": null,
  "NumeroInsee": "",
  "Photo": null,
  "RestreintPedagogie": false,
  "RestreintFinance": false,
  "ESI": ""
}
```

:::

## Créer un apprenant

L'API ne crée pas le compte utilisateur de l'apprenant : pour le rattacher, renseigner `RefSysteme` avec l'identifiant d'un [Utilisateur](/reference/ressources/core/utilisateur) créé au préalable.

### Champs particuliers

#### `Prenoms`

Prénom de l'individu à l'état civil. Enregistré avec une majuscule au début de chaque mot et le reste en minuscules.

#### `NomUsage`

Enregistré en majuscules, hormis les particules (de, du, van…). Si `Nom` est vide, il reçoit le nom d'usage.

#### `PrenomUsage`

Enregistré avec une majuscule au début de chaque mot et le reste en minuscules.

#### `RefSysteme`

Référence de l'individu dans un système externe. Contient en pratique l'identifiant de l'[Utilisateur](/reference/ressources/core/utilisateur) lié à l'individu (son compte de connexion) : pour lier un compte, créer d'abord l'utilisateur, puis passer son identifiant dans ce champ.

#### `TiersTemps`

Indique si l'individu bénéficie d'un tiers-temps. Toujours écrit : s'il est omis, il vaut `false` et remplace la valeur existante.

#### `Tuteur1Id`

Identifiant du premier tuteur de l'apprenant, son représentant légal s'il est mineur. Absent ou null, le tuteur enregistré est gardé ; à 0, il est retiré. Voir [Tuteur](/reference/ressources/inscription/tuteur).

#### `Tuteur2Id`

Identifiant du second tuteur de l'apprenant. Absent ou null, le tuteur enregistré est gardé ; à 0, il est retiré. Voir [Tuteur](/reference/ressources/inscription/tuteur).

#### `EntrepriseId`

Absent ou null, l'entreprise enregistrée est gardée ; à 0, elle est retirée. Voir [Entreprise](/reference/ressources/relation-entreprise/entreprise).

#### `ReferenceExterneId`

Non enregistré par le serveur : lecture seule. Voir [Référence externe](/reference/ressources/core/reference-externe).

#### `IndividuId`

Identifiant de l'individu correspondant à l'apprenant. Posé par le serveur à la création de l'apprenant. En modification, absent ou à 0, l'individu enregistré est gardé.

#### `NumeroIne`

Identifiant national étudiant (INE) de l'apprenant. Enregistré en majuscules. Absent ou null, l'INE enregistré est gardé ; une chaîne vide l'efface.

#### `Photo`

Photo de l'apprenant, image JPEG encodée en base 64. Lecture seule.

### Données obligatoires

- `Nom`, nom ou libellé de la ressource

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Apprenant \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "Nom"
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Apprenant/$entity",
  "Id": 2367666,
  "Nom": "Nom",
  "Code": "",
  "Login": "",
  "Prenoms": "",
  "NomUsage": "",
  "PrenomUsage": "",
  "Prenom2": "",
  "Prenom3": "",
  "NomJeuneFille": "",
  "Fonction": "",
  "VilleNaissance": "",
  "DepartementNaissance": "",
  "CodeCommuneNaissance": "",
  "CiviliteId": 0,
  "AdresseId": 0,
  "MailId": 0,
  "TelephoneId": 0,
  "MobileId": 0,
  "Nationalite1Id": 0,
  "Nationalite2Id": 0,
  "PaysNaissanceId": 0,
  "DateNaissance": null,
  "GenreMale": false,
  "Handicap": false,
  "RefSysteme": "",
  "AutoriseCRM": false,
  "HasChosenRGPD": false,
  "HasChosenMarketing": false,
  "TiersTemps": false,
  "TiersTempsPrecision": null,
  "Tuteur1Id": 0,
  "Tuteur2Id": 0,
  "EntrepriseId": 0,
  "ReferenceExterneId": 0,
  "IndividuId": 2209238,
  "NumeroIne": null,
  "NumeroInsee": "",
  "Photo": null,
  "RestreintPedagogie": false,
  "RestreintFinance": false,
  "ESI": ""
}
```

:::

## Modifier un apprenant

Pour rattacher un compte utilisateur à l'apprenant, renseigner `RefSysteme` avec l'identifiant d'un [Utilisateur](/reference/ressources/core/utilisateur) créé au préalable.

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Apprenant/2367666 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "Nom",
  "Code": "",
  "Login": "",
  "Prenoms": "",
  "NomUsage": "",
  "PrenomUsage": "",
  "Prenom2": "",
  "Prenom3": "",
  "NomJeuneFille": "",
  "Fonction": "",
  "VilleNaissance": "",
  "DepartementNaissance": "",
  "CodeCommuneNaissance": "",
  "CiviliteId": 0,
  "AdresseId": 0,
  "MailId": 0,
  "TelephoneId": 0,
  "MobileId": 0,
  "Nationalite1Id": 0,
  "Nationalite2Id": 0,
  "PaysNaissanceId": 0,
  "DateNaissance": null,
  "GenreMale": false,
  "Handicap": false,
  "RefSysteme": "",
  "AutoriseCRM": false,
  "HasChosenRGPD": false,
  "HasChosenMarketing": false,
  "TiersTemps": false,
  "TiersTempsPrecision": null,
  "Tuteur1Id": 0,
  "Tuteur2Id": 0,
  "EntrepriseId": 0,
  "IndividuId": 2209238,
  "NumeroIne": null,
  "NumeroInsee": "",
  "RestreintPedagogie": false,
  "RestreintFinance": false,
  "ESI": ""
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Apprenant/$entity",
  "Id": 2367666,
  "Nom": "Nom",
  "Code": "",
  "Login": "",
  "Prenoms": "",
  "NomUsage": "",
  "PrenomUsage": "",
  "Prenom2": "",
  "Prenom3": "",
  "NomJeuneFille": "",
  "Fonction": "",
  "VilleNaissance": "",
  "DepartementNaissance": "",
  "CodeCommuneNaissance": "",
  "CiviliteId": 0,
  "AdresseId": 0,
  "MailId": 0,
  "TelephoneId": 0,
  "MobileId": 0,
  "Nationalite1Id": 0,
  "Nationalite2Id": 0,
  "PaysNaissanceId": 0,
  "DateNaissance": null,
  "GenreMale": false,
  "Handicap": false,
  "RefSysteme": "",
  "AutoriseCRM": false,
  "HasChosenRGPD": false,
  "HasChosenMarketing": false,
  "TiersTemps": false,
  "TiersTempsPrecision": null,
  "Tuteur1Id": 0,
  "Tuteur2Id": 0,
  "EntrepriseId": 0,
  "ReferenceExterneId": 0,
  "IndividuId": 2209238,
  "NumeroIne": null,
  "NumeroInsee": "",
  "Photo": null,
  "RestreintPedagogie": false,
  "RestreintFinance": false,
  "ESI": ""
}
```

:::

## Supprimer un apprenant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Apprenant/2367666 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

## Enregistrer le client d'un apprenant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Apprenant/2367666/Client \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "client": {}
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

Le client enregistré, avec son identifiant.

## Lister les cartes étudiantes d'un apprenant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Apprenant/2367666/Cartes \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Carte",
  "value": [
    {
      "Id": 2179934,
      "Nom": "",
      "Code": "",
      "EntiteJuridiqueId": 0,
      "IndividuId": 0,
      "DateCommande": null,
      "DateRetour": null,
      "DateRemise": null,
      "CSN": "",
      "NumeroISIC": "",
      "ReferenceCommande": "",
      "TemplateNom": "",
      "ReferencePorteur": 0,
      "Active": false,
      "Reference": "00000000-0000-0000-0000-000000000000",
      "Validite": []
    }
  ]
}
```

:::

## Lister les conventions d'un apprenant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Apprenant/2367666/Conventions \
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

## Récupérer le dossier de fichiers d'un apprenant

Le dossier est créé s'il n'existe pas encore.

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Apprenant/2367666/Directory \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#File/$entity",
  "Streamid": "00000000-0000-0000-0000-000000000000",
  "Name": "",
  "Creation_time": null,
  "Update_time": null,
  "Delete_time": null,
  "Last_access_time": null,
  "Isdirectory": false,
  "File_extension": "",
  "Size": 0,
  "stream": null,
  "Id": 2307075
}
```

:::

## Lister les événements communs d'un apprenant

Le filtre doit donner une plage de dates sur `Debut`, borne de début puis borne de fin : `$filter=Debut ge 2024-01-01T00:00:00Z and Debut le 2024-01-31T00:00:00Z`. Sans ce filtre, la liste est vide.

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Apprenant/2367666/EvenementCommuns \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#EvenementCommun",
  "value": [
    {
      "Id": 2343267,
      "Nom": "",
      "Code": "",
      "EntiteJuridiqueId": 0,
      "Debut": null,
      "Fin": null,
      "TypePlanificationId": 0,
      "Enseignants": "",
      "ReferenceExterne": "",
      "DateSynchronisation": null,
      "ReferenceMultiple": null,
      "Annule": false,
      "Realise": false,
      "CommentaireInterneId": 0,
      "CommentaireExterneId": 0,
      "ProgrammeId": 0,
      "SequenceId": 0,
      "GroupeId": 0
    }
  ]
}
```

:::

## Récupérer l'inscription d'un apprenant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Apprenant/2367666/Inscription \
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

## Lister les inscriptions aux groupes d'un apprenant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Apprenant/2367666/InscriptionGroupes \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#InscriptionGroupe",
  "value": [
    {
      "Id": 2062939,
      "Nom": "",
      "Code": "",
      "ApprenantId": 0,
      "GroupeId": 0,
      "Herite": false,
      "GroupeFilsId": null
    }
  ]
}
```

:::

## Récupérer la photo d'un apprenant

Image JPEG encodée en base 64, sans préfixe `data:`. Chaîne vide si l'apprenant n'a pas de photo.

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Apprenant/2367666/Photo \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Apprenant(2367666)/Photo",
  "value": ""
}
```

:::

## Lister les planifications d'un apprenant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Apprenant/2367666/PlanificationRessources \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#PlanificationRessource",
  "value": [
    {
      "Id": 2826677,
      "Nom": "",
      "Code": "",
      "PlanificationId": 0,
      "TypeRessourceId": 0,
      "Debut": null,
      "Fin": null,
      "PlanificationDebut": null,
      "PlanificationFin": null,
      "Presence": false,
      "Exclusion": false,
      "Depart": false,
      "Retard": false,
      "Reference": 0,
      "IdProgramme": 0,
      "IdSequence": 0,
      "Detail": "",
      "ControlePresence": null,
      "MotifId": 0,
      "ReferenceTraitement": "",
      "ProvenancePresence": "None",
      "CommentaireId": 0,
      "LibelleEtatInscription": "",
      "RessourceCampusId": 0,
      "GroupeId": 0
    }
  ]
}
```

:::

## Récupérer le compte utilisateur d'un apprenant

Le compte est retrouvé par le champ `RefSysteme` de l'apprenant.

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Apprenant/2367666/User \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#User/$entity",
  "Id": 2691250,
  "Nom": null,
  "Code": null,
  "Login": null,
  "Password": null,
  "Prenom": null,
  "Mail": null,
  "DateCreation": null,
  "DateModification": null,
  "DateSuppression": null,
  "ProfilUser": -1,
  "Actif": false,
  "TypeAuthentification": "Standalone",
  "Authorizations": []
}
```

:::

<!-- reference:end -->
