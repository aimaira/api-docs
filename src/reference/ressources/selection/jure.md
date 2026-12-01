# Juré

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

## Récupérer un juré avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/Jure/2680586 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/selection/$metadata#Jure/$entity",
  "Id": 2680586,
  "Nom": "",
  "Code": "",
  "DateValidationDocument": null,
  "EntrepriseId": 0,
  "Promotion": "",
  "CommentaireId": 0,
  "CodeCRM": "",
  "DomaineId": 0,
  "NiveauAnglais": "Link.Entities.Concours.Ent_NiveauLangue",
  "TypeJureId": 0,
  "DiplomeON": false,
  "DemandeIntranet": false,
  "EcoleId": 0,
  "CommentaireInterneId": 0,
  "CommentaireSystemeId": 0,
  "DiplomeDetail": "",
  "ExperienceEntretien": "",
  "NbrMinimumVoeux": 0,
  "NbrMaximumVoeux": 0,
  "StatutJureId": 0,
  "SituationProfessionnelleId": 0,
  "SituationAdminstrativeId": 0,
  "RemunerationId": 0,
  "InformationId": 0,
  "Login": "",
  "Prenoms": "",
  "NomUsage": "",
  "PrenomUsage": "",
  "NomJeuneFille": "",
  "Fonction": "",
  "VilleNaissance": "",
  "DepartementNaissance": "",
  "CodeCommuneNaissance": null,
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
  "AutoriseCRM": null
}
```

:::

## Créer un juré

### Champs particuliers

#### `Promotion`

Promotion du juré. Non enregistré : ignoré à la création et à la modification.

#### `NbrMinimumVoeux`

Nombre minimal d'épreuves souhaitées par le juré. Omis dans une modification, remis à 0.

#### `NbrMaximumVoeux`

Nombre maximal d'épreuves souhaitées par le juré. Omis dans une modification, remis à 0.

#### `StatutJureId`

Identifiant du statut du juré. Lecture seule.

#### `SituationProfessionnelleId`

Identifiant de la situation professionnelle du juré. Lecture seule.

#### `SituationAdminstrativeId`

Identifiant de la situation administrative du juré. Lecture seule.

#### `RemunerationId`

Identifiant du mode de rémunération du juré. Lecture seule.

#### `Login`

Identifiant de connexion de la personne. Renseigné par le serveur avec l'adresse e-mail lors de la création automatique du compte utilisateur.

#### `Prenoms`

Prénom(s) de la personne. Mis en forme par le serveur : initiale de chaque mot en majuscule, le reste en minuscules.

#### `NomUsage`

Nom d'usage. Converti en majuscules. Sert aussi de nom (`Nom`) si celui-ci est vide.

#### `PrenomUsage`

Prénom d'usage. Mis en forme par le serveur : initiale de chaque mot en majuscule, le reste en minuscules.

#### `CodeCommuneNaissance`

Code de la commune de naissance. Non géré : toujours vide en lecture sur un candidat ou un juré, et ignoré en écriture.

#### `RefSysteme`

Identifiant du compte utilisateur associé à la personne. Posé par le serveur : à l'enregistrement, un compte utilisateur est créé (ou retrouvé par son e-mail) si ce champ est vide et qu'une adresse e-mail est connue.

#### `AutoriseCRM`

Indique si la personne accepte d'être contactée par la relation client. Non géré : toujours vide en lecture sur un candidat ou un juré, et ignoré en écriture.

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/Jure \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "DateValidationDocument": "2026-09-01T08:00:00+02:00",
  "EntrepriseId": 2698637,
  "Promotion": "texte",
  "CommentaireId": 2315864,
  "CodeCRM": "texte",
  "DomaineId": 2166641,
  "NiveauAnglais": "texte",
  "TypeJureId": 2175548,
  "DiplomeON": false,
  "DemandeIntranet": false,
  "EcoleId": 2481160,
  "CommentaireInterneId": 2870581,
  "CommentaireSystemeId": 2516062,
  "DiplomeDetail": "texte",
  "ExperienceEntretien": "texte",
  "NbrMinimumVoeux": 1,
  "NbrMaximumVoeux": 1,
  "StatutJureId": 2778287,
  "SituationProfessionnelleId": 2820822,
  "SituationAdminstrativeId": 2785991,
  "RemunerationId": 2399081,
  "InformationId": 2674288,
  "Login": "texte",
  "Prenoms": "texte",
  "NomUsage": "texte",
  "PrenomUsage": "texte",
  "NomJeuneFille": "texte",
  "Fonction": "texte",
  "VilleNaissance": "texte",
  "DepartementNaissance": "texte",
  "CodeCommuneNaissance": "texte",
  "CiviliteId": 2178269,
  "AdresseId": 2084627,
  "MailId": 2592147,
  "TelephoneId": 2118074,
  "MobileId": 2304762,
  "Nationalite1Id": 2398857,
  "Nationalite2Id": 2222856,
  "PaysNaissanceId": 2241674,
  "DateNaissance": "2026-09-01T08:00:00+02:00",
  "GenreMale": false,
  "Handicap": false,
  "RefSysteme": "texte",
  "AutoriseCRM": false,
  "Nom": "Nom",
  "Code": "CODE"
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/selection/$metadata#Jure/$entity",
  "Id": 2680586,
  "Nom": "Nom",
  "Code": "CODE",
  "DateValidationDocument": "2026-09-01T08:00:00+02:00",
  "EntrepriseId": 2698637,
  "Promotion": "texte",
  "CommentaireId": 2315864,
  "CodeCRM": "texte",
  "DomaineId": 2166641,
  "NiveauAnglais": "texte",
  "TypeJureId": 2175548,
  "DiplomeON": false,
  "DemandeIntranet": false,
  "EcoleId": 2481160,
  "CommentaireInterneId": 2870581,
  "CommentaireSystemeId": 2516062,
  "DiplomeDetail": "texte",
  "ExperienceEntretien": "texte",
  "NbrMinimumVoeux": 1,
  "NbrMaximumVoeux": 1,
  "StatutJureId": 2778287,
  "SituationProfessionnelleId": 2820822,
  "SituationAdminstrativeId": 2785991,
  "RemunerationId": 2399081,
  "InformationId": 2674288,
  "Login": "texte",
  "Prenoms": "texte",
  "NomUsage": "texte",
  "PrenomUsage": "texte",
  "NomJeuneFille": "texte",
  "Fonction": "texte",
  "VilleNaissance": "texte",
  "DepartementNaissance": "texte",
  "CodeCommuneNaissance": "texte",
  "CiviliteId": 2178269,
  "AdresseId": 2084627,
  "MailId": 2592147,
  "TelephoneId": 2118074,
  "MobileId": 2304762,
  "Nationalite1Id": 2398857,
  "Nationalite2Id": 2222856,
  "PaysNaissanceId": 2241674,
  "DateNaissance": "2026-09-01T08:00:00+02:00",
  "GenreMale": false,
  "Handicap": false,
  "RefSysteme": "texte",
  "AutoriseCRM": false
}
```

:::

## Modifier un juré

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/Jure/2680586 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "Nom",
  "Code": "CODE",
  "DateValidationDocument": "2026-09-01T08:00:00+02:00",
  "EntrepriseId": 2698637,
  "Promotion": "texte",
  "CommentaireId": 2315864,
  "CodeCRM": "texte",
  "DomaineId": 2166641,
  "NiveauAnglais": "texte",
  "TypeJureId": 2175548,
  "DiplomeON": false,
  "DemandeIntranet": false,
  "EcoleId": 2481160,
  "CommentaireInterneId": 2870581,
  "CommentaireSystemeId": 2516062,
  "DiplomeDetail": "texte",
  "ExperienceEntretien": "texte",
  "NbrMinimumVoeux": 1,
  "NbrMaximumVoeux": 1,
  "InformationId": 2674288,
  "Login": "texte",
  "Prenoms": "texte",
  "NomUsage": "texte",
  "PrenomUsage": "texte",
  "NomJeuneFille": "texte",
  "Fonction": "texte",
  "VilleNaissance": "texte",
  "DepartementNaissance": "texte",
  "CodeCommuneNaissance": "texte",
  "CiviliteId": 2178269,
  "AdresseId": 2084627,
  "MailId": 2592147,
  "TelephoneId": 2118074,
  "MobileId": 2304762,
  "Nationalite1Id": 2398857,
  "Nationalite2Id": 2222856,
  "PaysNaissanceId": 2241674,
  "DateNaissance": "2026-09-01T08:00:00+02:00",
  "GenreMale": false,
  "Handicap": false,
  "RefSysteme": "texte",
  "AutoriseCRM": false
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/selection/$metadata#Jure/$entity",
  "Id": 2680586,
  "Nom": "Nom",
  "Code": "CODE",
  "DateValidationDocument": "2026-09-01T08:00:00+02:00",
  "EntrepriseId": 2698637,
  "Promotion": "texte",
  "CommentaireId": 2315864,
  "CodeCRM": "texte",
  "DomaineId": 2166641,
  "NiveauAnglais": "texte",
  "TypeJureId": 2175548,
  "DiplomeON": false,
  "DemandeIntranet": false,
  "EcoleId": 2481160,
  "CommentaireInterneId": 2870581,
  "CommentaireSystemeId": 2516062,
  "DiplomeDetail": "texte",
  "ExperienceEntretien": "texte",
  "NbrMinimumVoeux": 1,
  "NbrMaximumVoeux": 1,
  "StatutJureId": 2778287,
  "SituationProfessionnelleId": 2820822,
  "SituationAdminstrativeId": 2785991,
  "RemunerationId": 2399081,
  "InformationId": 2674288,
  "Login": "texte",
  "Prenoms": "texte",
  "NomUsage": "texte",
  "PrenomUsage": "texte",
  "NomJeuneFille": "texte",
  "Fonction": "texte",
  "VilleNaissance": "texte",
  "DepartementNaissance": "texte",
  "CodeCommuneNaissance": "texte",
  "CiviliteId": 2178269,
  "AdresseId": 2084627,
  "MailId": 2592147,
  "TelephoneId": 2118074,
  "MobileId": 2304762,
  "Nationalite1Id": 2398857,
  "Nationalite2Id": 2222856,
  "PaysNaissanceId": 2241674,
  "DateNaissance": "2026-09-01T08:00:00+02:00",
  "GenreMale": false,
  "Handicap": false,
  "RefSysteme": "texte",
  "AutoriseCRM": false
}
```

:::

## Supprimer un juré

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/Jure/2680586 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
