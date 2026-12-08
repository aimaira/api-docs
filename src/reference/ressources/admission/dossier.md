# Dossier de candidature

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

## Lister les dossiers de candidature

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Dossier \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Dossier",
  "value": [
    {
      "Id": 2753130,
      "Nom": "",
      "Code": "",
      "AffaireId": 0,
      "CandidatId": 0,
      "SessionRecrutementId": 0,
      "EtatCandidatureId": 0,
      "DateDebut": null,
      "DateFin": null,
      "DateEvaluation": null,
      "DecisionId": null,
      "DateDecision": null,
      "AnneeBac": "",
      "NoteBac": null,
      "SpecialiteBac": "",
      "SpecialiteBaccalaureatGeneral1Id": null,
      "SpecialiteBaccalaureatGeneral2Id": null,
      "EtablissementBac": "",
      "EtablissementVilleBac": "",
      "EtablissementNumeroUAIBac": "",
      "NumeroINEBac": "",
      "EnCoursBac": false,
      "PaysIdBac": null,
      "BaccalaureatId": null,
      "MentionId": null,
      "InscriptionId": null,
      "CreneauId": null,
      "SituationActuelleId": null,
      "DernierDiplomeId": null,
      "Numero": null,
      "ReferenceCRM": "",
      "Referent1Id": null,
      "Referent2Id": null,
      "SessionId": null,
      "ReponseQuestionnaireCandidatId": null,
      "ReponseQuestionnaireReferent1Id": null,
      "ReponseQuestionnaireReferent2Id": null,
      "ReponseQuestionnaireEvaluateurId": null,
      "CreneauLibre": null,
      "AgentId": null,
      "NiveauEtudeId": null,
      "EvaluateurId": null,
      "PourcentageAvancement": 0,
      "Parametres": []
    }
  ]
}
```

:::

## Récupérer un dossier de candidature avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Dossier/2753130 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Dossier/$entity",
  "Id": 2753130,
  "Nom": "",
  "Code": "",
  "AffaireId": 0,
  "CandidatId": 0,
  "SessionRecrutementId": 0,
  "EtatCandidatureId": 0,
  "DateDebut": null,
  "DateFin": null,
  "DateEvaluation": null,
  "DecisionId": null,
  "DateDecision": null,
  "AnneeBac": "",
  "NoteBac": null,
  "SpecialiteBac": "",
  "SpecialiteBaccalaureatGeneral1Id": null,
  "SpecialiteBaccalaureatGeneral2Id": null,
  "EtablissementBac": "",
  "EtablissementVilleBac": "",
  "EtablissementNumeroUAIBac": "",
  "NumeroINEBac": "",
  "EnCoursBac": false,
  "PaysIdBac": null,
  "BaccalaureatId": null,
  "MentionId": null,
  "InscriptionId": null,
  "CreneauId": null,
  "SituationActuelleId": null,
  "DernierDiplomeId": null,
  "Numero": null,
  "ReferenceCRM": "",
  "Referent1Id": null,
  "Referent2Id": null,
  "SessionId": null,
  "ReponseQuestionnaireCandidatId": null,
  "ReponseQuestionnaireReferent1Id": null,
  "ReponseQuestionnaireReferent2Id": null,
  "ReponseQuestionnaireEvaluateurId": null,
  "CreneauLibre": null,
  "AgentId": null,
  "NiveauEtudeId": null,
  "EvaluateurId": null,
  "PourcentageAvancement": 0,
  "Parametres": []
}
```

:::

## Créer un dossier de candidature

### Champs particuliers

#### `AffaireId`

Identifiant de l'affaire associée au dossier. Créée par le serveur avec le dossier si elle n'est pas fournie. À renvoyer tel que lu dans une modification : omis, une nouvelle affaire est créée et le dossier perd ses balances et ses clients. Voir [Affaire](/reference/ressources/finance/affaire).

#### `EtatCandidatureId`

Un changement d'état est tracé dans l'historique du dossier. Voir [État de candidature](/reference/ressources/admission/etat-de-candidature).

#### `DateDebut`

Date de début de la candidature. Vaut la date et l'heure courantes si elle n'est pas fournie.

#### `InscriptionId`

Identifiant de l'inscription issue du dossier. Lecture seule. Voir [Inscription](/reference/ressources/inscription/inscription).

#### `Numero`

Généré par le serveur s'il n'est pas fourni.

#### `SessionId`

Identifiant de la session de recrutement. Reprend la session de la voie d'admission si elle n'est pas fournie. Voir [Session](/reference/ressources/admission/session).

#### `ReponseQuestionnaireCandidatId`

Identifiant des réponses du candidat au questionnaire de la voie d'admission. Lecture seule. Voir [Réponse à un questionnaire](/reference/ressources/referentiel/reponse-a-un-questionnaire).

#### `ReponseQuestionnaireReferent1Id`

Identifiant des réponses du premier référent au questionnaire. Lecture seule. Voir [Réponse à un questionnaire](/reference/ressources/referentiel/reponse-a-un-questionnaire).

#### `ReponseQuestionnaireReferent2Id`

Identifiant des réponses du second référent au questionnaire. Lecture seule. Voir [Réponse à un questionnaire](/reference/ressources/referentiel/reponse-a-un-questionnaire).

#### `AgentId`

Identifiant de l'agent choisi pour cette candidature. L'agent doit être rattaché au même campus que le programme de la voie d'admission. Voir [Agent](/reference/ressources/admission/agent).

#### `NiveauEtudeId`

Identifiant du niveau d'études du candidat. Lecture seule. Voir [Niveau d’études](/reference/ressources/admission/niveau-d-etudes).

### Données obligatoires

- `CandidatId` *(voir [Candidat](/reference/ressources/admission/candidat))*
- `SessionRecrutementId`, identifiant de la voie d'admission sur laquelle porte la candidature *(voir [Voie d’admission](/reference/ressources/admission/voie-d-admission))*
- `EtatCandidatureId` *(voir [État de candidature](/reference/ressources/admission/etat-de-candidature))*

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Dossier \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "CandidatId": 2159126,
  "SessionRecrutementId": 2013068,
  "EtatCandidatureId": 2318462
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Dossier/$entity",
  "Id": 2753130,
  "Nom": "",
  "Code": "",
  "AffaireId": 2238518,
  "CandidatId": 2159126,
  "SessionRecrutementId": 2013068,
  "EtatCandidatureId": 2318462,
  "DateDebut": null,
  "DateFin": null,
  "DateEvaluation": null,
  "DecisionId": null,
  "DateDecision": null,
  "AnneeBac": "",
  "NoteBac": null,
  "SpecialiteBac": "",
  "SpecialiteBaccalaureatGeneral1Id": null,
  "SpecialiteBaccalaureatGeneral2Id": null,
  "EtablissementBac": "",
  "EtablissementVilleBac": "",
  "EtablissementNumeroUAIBac": "",
  "NumeroINEBac": "",
  "EnCoursBac": false,
  "PaysIdBac": null,
  "BaccalaureatId": null,
  "MentionId": null,
  "InscriptionId": null,
  "CreneauId": null,
  "SituationActuelleId": null,
  "DernierDiplomeId": null,
  "Numero": null,
  "ReferenceCRM": "",
  "Referent1Id": null,
  "Referent2Id": null,
  "SessionId": null,
  "ReponseQuestionnaireCandidatId": null,
  "ReponseQuestionnaireReferent1Id": null,
  "ReponseQuestionnaireReferent2Id": null,
  "ReponseQuestionnaireEvaluateurId": null,
  "CreneauLibre": null,
  "AgentId": null,
  "NiveauEtudeId": null,
  "EvaluateurId": null,
  "PourcentageAvancement": 0,
  "Parametres": []
}
```

:::

## Modifier un dossier de candidature

Partir du dossier récupéré et le renvoyer en entier : un champ omis peut perdre sa valeur (voir `AffaireId`).

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Dossier/2753130 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "",
  "Code": "",
  "AffaireId": 2238518,
  "CandidatId": 2159126,
  "SessionRecrutementId": 2013068,
  "EtatCandidatureId": 2318462,
  "DateDebut": null,
  "DateFin": null,
  "DateEvaluation": null,
  "DecisionId": null,
  "DateDecision": null,
  "AnneeBac": "",
  "NoteBac": null,
  "SpecialiteBac": "",
  "SpecialiteBaccalaureatGeneral1Id": null,
  "SpecialiteBaccalaureatGeneral2Id": null,
  "EtablissementBac": "",
  "EtablissementVilleBac": "",
  "EtablissementNumeroUAIBac": "",
  "NumeroINEBac": "",
  "EnCoursBac": false,
  "PaysIdBac": null,
  "BaccalaureatId": null,
  "MentionId": null,
  "CreneauId": null,
  "SituationActuelleId": null,
  "DernierDiplomeId": null,
  "Numero": null,
  "ReferenceCRM": "",
  "Referent1Id": null,
  "Referent2Id": null,
  "SessionId": null,
  "ReponseQuestionnaireEvaluateurId": null,
  "CreneauLibre": null,
  "AgentId": null,
  "EvaluateurId": null,
  "PourcentageAvancement": 0
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Dossier/$entity",
  "Id": 2753130,
  "Nom": "",
  "Code": "",
  "AffaireId": 2238518,
  "CandidatId": 2159126,
  "SessionRecrutementId": 2013068,
  "EtatCandidatureId": 2318462,
  "DateDebut": null,
  "DateFin": null,
  "DateEvaluation": null,
  "DecisionId": null,
  "DateDecision": null,
  "AnneeBac": "",
  "NoteBac": null,
  "SpecialiteBac": "",
  "SpecialiteBaccalaureatGeneral1Id": null,
  "SpecialiteBaccalaureatGeneral2Id": null,
  "EtablissementBac": "",
  "EtablissementVilleBac": "",
  "EtablissementNumeroUAIBac": "",
  "NumeroINEBac": "",
  "EnCoursBac": false,
  "PaysIdBac": null,
  "BaccalaureatId": null,
  "MentionId": null,
  "InscriptionId": null,
  "CreneauId": null,
  "SituationActuelleId": null,
  "DernierDiplomeId": null,
  "Numero": null,
  "ReferenceCRM": "",
  "Referent1Id": null,
  "Referent2Id": null,
  "SessionId": null,
  "ReponseQuestionnaireCandidatId": null,
  "ReponseQuestionnaireReferent1Id": null,
  "ReponseQuestionnaireReferent2Id": null,
  "ReponseQuestionnaireEvaluateurId": null,
  "CreneauLibre": null,
  "AgentId": null,
  "NiveauEtudeId": null,
  "EvaluateurId": null,
  "PourcentageAvancement": 0,
  "Parametres": []
}
```

:::

## Supprimer un dossier de candidature

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Dossier/2753130 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

## Lister les autres candidatures d'un dossier

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Dossier/2753130/AutresCandidatures \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#AutreCandidature",
  "value": [
    {
      "Id": 2834944,
      "Nom": "",
      "Code": "",
      "DossierId": 0,
      "AdresseId": 0,
      "Diplome": "",
      "Etablissement": ""
    }
  ]
}
```

:::

## Récupérer le répertoire de fichiers d'un dossier

Le répertoire du dossier se trouve dans celui de son candidat ; il est créé s'il n'existe pas encore.

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Dossier/2753130/Directory \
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

## Lister les expériences professionnelles d'un dossier

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Dossier/2753130/ExperiencesProfessionnelles \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#ExperienceProfessionnelle",
  "value": [
    {
      "Id": 2545937,
      "Nom": "",
      "Code": "",
      "DossierId": 0,
      "Debut": null,
      "Fin": null,
      "Position": "",
      "Entreprise": "",
      "MissionsId": 0,
      "TypeEmploiId": 0,
      "PaysId": 0,
      "Mois": null,
      "Internationale": false
    }
  ]
}
```

:::

## Lister les niveaux de langue d'un dossier

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Dossier/2753130/NiveauxLangues \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#NiveauLangue",
  "value": [
    {
      "Id": 2773133,
      "Nom": "",
      "Code": "",
      "DossierId": 0,
      "LangueEnseignementId": 0,
      "NiveauEcrit": "",
      "NiveauOral": "",
      "Langue": ""
    }
  ]
}
```

:::

## Lister les résultats de test d'un dossier

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Dossier/2753130/NiveauxTests \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#NiveauTest",
  "value": [
    {
      "Id": 2880183,
      "Nom": "",
      "Code": "",
      "DossierId": 0,
      "TestId": 0,
      "Resultat": "",
      "DatePassage": null,
      "GrilleEvaluation": null
    }
  ]
}
```

:::

## Lister les ouvertures d'un dossier

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Dossier/2753130/Ouvertures \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Ouverture",
  "value": [
    {
      "Id": 2868876,
      "Nom": "",
      "Code": "",
      "DossierId": 0,
      "Debut": null,
      "Fin": null,
      "Objet": "",
      "MissionsId": 0
    }
  ]
}
```

:::

## Lister les scolarités antérieures d'un dossier

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Dossier/2753130/Scolarite \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Scolarite",
  "value": [
    {
      "value": [],
      "Id": 2829177
    }
  ]
}
```

:::

## Récupérer la voie d'admission d'un dossier

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Dossier/2753130/SessionRecrutement \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#SessionRecrutement/$entity",
  "Id": 2227689,
  "Nom": "",
  "Code": "",
  "ProgrammeId": 0,
  "EtablissementId": 0,
  "Debut": null,
  "Fin": null,
  "Payant": false,
  "Frais": 0,
  "CodesPieces": "",
  "CodesPiecesOptionnelles": "",
  "LibelleExterne": "",
  "LibelleExterneEn": "",
  "ReferenceCRM": "",
  "ReferenceConcours": null,
  "CodesTests": "",
  "LibellePeriodeRentree": null,
  "DebutPeriodeRentree": null,
  "FinPeriodeRentree": null,
  "CibleId": 0,
  "PeriodeRentreeId": 0,
  "SurveyCandidatId": 0,
  "SurveyReferentId": 0,
  "SurveyEvaluateurId": 0,
  "SessionId": 0,
  "AutreInformation": "",
  "Parametres": []
}
```

:::

<!-- reference:end -->
