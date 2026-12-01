# Candidat

L’entité `Candidat` représente un individu qui souhaite s’inscrire à un ou plusieurs programmes.

Les candidats aux concours de **Sélection** sont une autre ressource : voir
[Candidat de Sélection](/reference/ressources/selection/candidat).

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

::: info À savoir

Une création refusée (par exemple sans `Nom`, ou sans `Numero` avec l'algorithme `NONE`) renvoie le candidat avec l'identifiant 0 ; une modification refusée le renvoie sans l'avoir enregistré. L'identifiant -1 signale un manque de droits.

:::

## Lister les candidats

Seuls les candidats qui ont au moins un [Dossier de candidature](/reference/ressources/admission/dossier) sont listés.

Pour retrouver un candidat par e-mail : `?$expand=Mail&$filter=Mail/Adresse eq 'jean.dupont@ecole.fr'`.

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Candidat \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Candidat",
  "value": [
    {
      "Id": 2683835,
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
      "Numero": "",
      "Password": "",
      "Tuteur1Id": 0,
      "IndividuId": 0,
      "Tuteur2Id": 0,
      "CanalAcquisitionId": 0,
      "ResidencePaysId": 0,
      "ResidenceProvinceId": 0
    }
  ]
}
```

:::

## Récupérer un candidat avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Candidat/2683835 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Candidat/$entity",
  "Id": 2683835,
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
  "Numero": "",
  "Password": "",
  "Tuteur1Id": 0,
  "IndividuId": 0,
  "Tuteur2Id": 0,
  "CanalAcquisitionId": 0,
  "ResidencePaysId": 0,
  "ResidenceProvinceId": 0
}
```

:::

## Créer un candidat

Pour renseigner `MailId`, créer d'abord l'[E-mail](/reference/ressources/core/e-mail) du candidat. Créer ensuite un [Dossier de candidature](/reference/ressources/admission/dossier) pour le candidat : sans dossier, il n'apparaît pas dans la liste des candidats.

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

#### `Numero`

Numéro du candidat, en général de la forme `C00000`. Généré par le serveur à la création selon l'algorithme de codification du campus : la valeur envoyée est alors ignorée, sauf avec l'algorithme `NONE` qui garde la valeur envoyée. L'algorithme se choisit dans Référentiel / Système / Campus / Code Système / Candidat.

#### `IndividuId`

Identifiant de l'individu (identité et coordonnées) du candidat. Un individu est créé automatiquement s'il n'est pas fourni à la création. À renvoyer tel que lu dans une modification : omis, un nouvel individu est créé et rattaché au candidat.

#### `CanalAcquisitionId`

Identifiant du canal d'acquisition (provenance) du candidat. Les canaux se paramètrent dans Référentiel / Paramètre / Admission / Canal d'acquisition. Voir [Canal d’acquisition](/reference/ressources/admission/canal-acquisition).

### Données obligatoires

- `Nom`, nom ou libellé de la ressource

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Candidat \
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
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Candidat/$entity",
  "Id": 2683835,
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
  "Numero": "",
  "Password": "",
  "Tuteur1Id": 0,
  "IndividuId": 0,
  "Tuteur2Id": 0,
  "CanalAcquisitionId": 0,
  "ResidencePaysId": 0,
  "ResidenceProvinceId": 0
}
```

:::

## Modifier un candidat

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Candidat/2683835 \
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
  "Numero": "",
  "Password": "",
  "Tuteur1Id": 0,
  "IndividuId": 0,
  "Tuteur2Id": 0,
  "CanalAcquisitionId": 0,
  "ResidencePaysId": 0,
  "ResidenceProvinceId": 0
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Candidat/$entity",
  "Id": 2683835,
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
  "Numero": "",
  "Password": "",
  "Tuteur1Id": 0,
  "IndividuId": 0,
  "Tuteur2Id": 0,
  "CanalAcquisitionId": 0,
  "ResidencePaysId": 0,
  "ResidenceProvinceId": 0
}
```

:::

## Supprimer un candidat

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Candidat/2683835 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

## Créer le client d'un candidat

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Candidat/2683835/Client \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "client": {}
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

Le [Client](/reference/ressources/finance/client) créé.

## Récupérer le répertoire de fichiers d'un candidat

Le répertoire est créé s'il n'existe pas encore.

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Candidat/2683835/Directory \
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

## Lister les dossiers d'un candidat

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Candidat/2683835/Dossiers \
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

<!-- reference:end -->
