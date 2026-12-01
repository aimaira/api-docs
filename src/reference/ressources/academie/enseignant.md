# Enseignant

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

::: info À savoir

À la création, un compte utilisateur est créé s'il n'est pas fourni ; un compte existant avec le même `Login` est réutilisé. Sans `Login`, l'adresse e-mail liée à `MailId` est utilisée, et sans `Code`, il est généré selon l'algorithme de codification du campus. `Code` est obligatoire quand le premier campus de `Campus` n'a pas d'algorithme de codification (ou l'algorithme `NONE`). Un refus se manifeste par une réponse HTTP 400 portant le motif, pas par un identifiant -1.

:::

## Lister les enseignants

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Enseignant \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Enseignant",
  "value": [
    {
      "Id": 2592093,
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
      "EntrepriseId": 0,
      "EntiteJuridiqueId": 0,
      "IndividuId": 0,
      "DiplomeON": false,
      "DoctoratON": false,
      "Profession": "",
      "Promotion": "",
      "Discipline": "",
      "NumeroINSEE": "",
      "NumeroURSSAF": "",
      "NumeroSIREN": "",
      "NumeroTVAintraCommunautaire": "",
      "DernierDiplome": "",
      "MatriculeRH": "",
      "NumeroRCS": "",
      "RepresentantCiviliteId": 0,
      "RepresentantNom": "",
      "RepresentantPrenom": "",
      "MailEcoleId": 0,
      "BatimentId": null,
      "Photo": null
    }
  ]
}
```

:::

## Récupérer un enseignant avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Enseignant/2592093 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Enseignant/$entity",
  "Id": 2592093,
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
  "EntrepriseId": 0,
  "EntiteJuridiqueId": 0,
  "IndividuId": 0,
  "DiplomeON": false,
  "DoctoratON": false,
  "Profession": "",
  "Promotion": "",
  "Discipline": "",
  "NumeroINSEE": "",
  "NumeroURSSAF": "",
  "NumeroSIREN": "",
  "NumeroTVAintraCommunautaire": "",
  "DernierDiplome": "",
  "MatriculeRH": "",
  "NumeroRCS": "",
  "RepresentantCiviliteId": 0,
  "RepresentantNom": "",
  "RepresentantPrenom": "",
  "MailEcoleId": 0,
  "BatimentId": null,
  "Photo": null
}
```

:::

## Créer un enseignant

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

#### `EntrepriseId`

Lecture seule. Voir [Entreprise](/reference/ressources/relation-entreprise/entreprise).

#### `EntiteJuridiqueId`

Identifiant du campus de l'enseignant. Ignoré en écriture : c'est le premier campus de la liste `Campus` qui est retenu. Voir [Campus](/reference/ressources/core/campus).

#### `IndividuId`

Identifiant de l'individu (identité et coordonnées) de l'enseignant. À renvoyer tel que lu dans une modification : omis, un nouvel individu est créé et rattaché à l'enseignant.

### Données obligatoires

- `Nom`, nom ou libellé de la ressource
- `Prenoms`, prénom de l'individu à l'état civil
- `NomUsage`
- `PrenomUsage`
- `CiviliteId` *(voir [Civilité](/reference/ressources/core/civilite))*
- `MailId`, identifiant de l'adresse e-mail de l'individu *(voir [E-mail](/reference/ressources/core/e-mail))*
- `DateNaissance`

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Enseignant \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "Nom",
  "Prenoms": "texte",
  "NomUsage": "texte",
  "PrenomUsage": "texte",
  "CiviliteId": 2178269,
  "MailId": 2592147,
  "DateNaissance": "2026-09-01T08:00:00+02:00"
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Enseignant/$entity",
  "Id": 2592093,
  "Nom": "Nom",
  "Code": "",
  "Login": "",
  "Prenoms": "texte",
  "NomUsage": "texte",
  "PrenomUsage": "texte",
  "Prenom2": "",
  "Prenom3": "",
  "NomJeuneFille": "",
  "Fonction": "",
  "VilleNaissance": "",
  "DepartementNaissance": "",
  "CodeCommuneNaissance": "",
  "CiviliteId": 2178269,
  "AdresseId": 0,
  "MailId": 2592147,
  "TelephoneId": 0,
  "MobileId": 0,
  "Nationalite1Id": 0,
  "Nationalite2Id": 0,
  "PaysNaissanceId": 0,
  "DateNaissance": "2026-09-01T08:00:00+02:00",
  "GenreMale": false,
  "Handicap": false,
  "RefSysteme": "",
  "AutoriseCRM": false,
  "HasChosenRGPD": false,
  "HasChosenMarketing": false,
  "TiersTemps": false,
  "TiersTempsPrecision": null,
  "EntrepriseId": 0,
  "EntiteJuridiqueId": 0,
  "IndividuId": 0,
  "DiplomeON": false,
  "DoctoratON": false,
  "Profession": "",
  "Promotion": "",
  "Discipline": "",
  "NumeroINSEE": "",
  "NumeroURSSAF": "",
  "NumeroSIREN": "",
  "NumeroTVAintraCommunautaire": "",
  "DernierDiplome": "",
  "MatriculeRH": "",
  "NumeroRCS": "",
  "RepresentantCiviliteId": 0,
  "RepresentantNom": "",
  "RepresentantPrenom": "",
  "MailEcoleId": 0,
  "BatimentId": null,
  "Photo": null
}
```

:::

## Modifier un enseignant

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Enseignant/2592093 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "Nom",
  "Code": "",
  "Login": "",
  "Prenoms": "texte",
  "NomUsage": "texte",
  "PrenomUsage": "texte",
  "Prenom2": "",
  "Prenom3": "",
  "NomJeuneFille": "",
  "Fonction": "",
  "VilleNaissance": "",
  "DepartementNaissance": "",
  "CodeCommuneNaissance": "",
  "CiviliteId": 2178269,
  "AdresseId": 0,
  "MailId": 2592147,
  "TelephoneId": 0,
  "MobileId": 0,
  "Nationalite1Id": 0,
  "Nationalite2Id": 0,
  "PaysNaissanceId": 0,
  "DateNaissance": "2026-09-01T08:00:00+02:00",
  "GenreMale": false,
  "Handicap": false,
  "RefSysteme": "",
  "AutoriseCRM": false,
  "HasChosenRGPD": false,
  "HasChosenMarketing": false,
  "TiersTemps": false,
  "TiersTempsPrecision": null,
  "EntiteJuridiqueId": 0,
  "IndividuId": 0,
  "DiplomeON": false,
  "DoctoratON": false,
  "Profession": "",
  "Promotion": "",
  "Discipline": "",
  "NumeroINSEE": "",
  "NumeroURSSAF": "",
  "NumeroSIREN": "",
  "NumeroTVAintraCommunautaire": "",
  "DernierDiplome": "",
  "MatriculeRH": "",
  "NumeroRCS": "",
  "RepresentantCiviliteId": 0,
  "RepresentantNom": "",
  "RepresentantPrenom": "",
  "MailEcoleId": 0,
  "BatimentId": null,
  "Photo": null
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Enseignant/$entity",
  "Id": 2592093,
  "Nom": "Nom",
  "Code": "",
  "Login": "",
  "Prenoms": "texte",
  "NomUsage": "texte",
  "PrenomUsage": "texte",
  "Prenom2": "",
  "Prenom3": "",
  "NomJeuneFille": "",
  "Fonction": "",
  "VilleNaissance": "",
  "DepartementNaissance": "",
  "CodeCommuneNaissance": "",
  "CiviliteId": 2178269,
  "AdresseId": 0,
  "MailId": 2592147,
  "TelephoneId": 0,
  "MobileId": 0,
  "Nationalite1Id": 0,
  "Nationalite2Id": 0,
  "PaysNaissanceId": 0,
  "DateNaissance": "2026-09-01T08:00:00+02:00",
  "GenreMale": false,
  "Handicap": false,
  "RefSysteme": "",
  "AutoriseCRM": false,
  "HasChosenRGPD": false,
  "HasChosenMarketing": false,
  "TiersTemps": false,
  "TiersTempsPrecision": null,
  "EntrepriseId": 0,
  "EntiteJuridiqueId": 0,
  "IndividuId": 0,
  "DiplomeON": false,
  "DoctoratON": false,
  "Profession": "",
  "Promotion": "",
  "Discipline": "",
  "NumeroINSEE": "",
  "NumeroURSSAF": "",
  "NumeroSIREN": "",
  "NumeroTVAintraCommunautaire": "",
  "DernierDiplome": "",
  "MatriculeRH": "",
  "NumeroRCS": "",
  "RepresentantCiviliteId": 0,
  "RepresentantNom": "",
  "RepresentantPrenom": "",
  "MailEcoleId": 0,
  "BatimentId": null,
  "Photo": null
}
```

:::

## Supprimer un enseignant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Enseignant/2592093 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

## Lister les campus d'un enseignant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Enseignant/2592093/Campus \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Campus",
  "value": [
    {
      "Id": 2125248,
      "Code": "",
      "Nom": "",
      "Adresse": null
    }
  ]
}
```

:::

## Lister les cartes d'un enseignant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Enseignant/2592093/Cartes \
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

## Récupérer le répertoire de fichiers d'un enseignant

Le répertoire est créé s'il n'existe pas encore.

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Enseignant/2592093/Directory \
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

## Lister les cours d'un enseignant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Enseignant/2592093/EnseignantsCours \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#EnseignantCours",
  "value": [
    {
      "Id": 2477861,
      "Nom": "",
      "Code": "",
      "EnseignantId": 0,
      "CoursId": 0,
      "Responsable": false,
      "NbGroupe": 0,
      "Intervenant": true,
      "CodesGroupes": ""
    }
  ]
}
```

:::

## Lister les catégories d'un enseignant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Enseignant/2592093/EnseignantsTypes \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#EnseignantType",
  "value": [
    {
      "Id": 2132533,
      "Nom": "",
      "Code": "",
      "EnseignantId": 0,
      "TypeEnseignantId": 0
    }
  ]
}
```

:::

## Récupérer la photo d'un enseignant

Image JPEG encodée en base 64 ; chaîne vide si l'enseignant n'a pas de photo.

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Enseignant/2592093/Photo \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Enseignant(2592093)/Photo",
  "value": ""
}
```

:::

## Lister les affectations d'un enseignant aux événements du calendrier

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Enseignant/2592093/PlanificationRessources \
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

## Récupérer le compte utilisateur d'un enseignant

Compte désigné par le champ `RefSysteme` de l'enseignant.

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Enseignant/2592093/User \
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
