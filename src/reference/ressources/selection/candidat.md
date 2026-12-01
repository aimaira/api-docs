# Candidat

L’entité `Candidat` de **Sélection** représente un candidat aux concours. Ses points de terminaison sont préfixés par
`/selection` : `/GraphV1/selection/Candidat`.

Pour les candidats en admission, voir [Candidat](/reference/ressources/admission/candidat) : les deux ressources n’ont
pas les mêmes champs ni les mêmes données obligatoires.

À la création, renseignez `Numero`, et `NomUsage` plutôt que `Nom` : le nom d’usage sert aussi de nom quand celui-ci
est vide.

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

## Lister les candidats

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/Candidat \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/selection/$metadata#Candidat",
  "value": [
    {
      "Id": 2095104,
      "Nom": "",
      "Code": "",
      "Numero": "",
      "DernierEtablissementId": 0,
      "StatutId": 0,
      "AdresseParentId": 0,
      "TelephonePereId": 0,
      "TelephoneMereId": 0,
      "ProfessionPere": "",
      "ProfessionMere": "",
      "BaccalaureatId": 0,
      "MentionId": 0,
      "EstBoursier": false,
      "AnneeObtention": "",
      "EnCoursObtention": false,
      "LangueMaternelle": "",
      "Echelon": "",
      "TelephoneInternationalId": 0,
      "NiveauLv1Id": 0,
      "NiveauLv2Id": 0,
      "NiveauLv3Id": 0,
      "Lv1": "",
      "Lv2": "",
      "Lv3": "",
      "Orientation1ComplementId": 0,
      "Orientation2ComplementId": 0,
      "Orientation3ComplementId": 0,
      "Orientation4ComplementId": 0,
      "Orientation5ComplementId": 0,
      "BaccalaureatAutreId": 0,
      "IdLink": 0,
      "NumeroDossier": "",
      "Annee": "",
      "RangAdmissibilite": 0,
      "RangAdmission": 0,
      "RangFinal": 0,
      "StatutAdmissibiliteId": 0,
      "CentreExamenId": 0,
      "CohorteId": 0,
      "EpreuveOptionId": 0,
      "NationaliteId": 0,
      "DateImport": null,
      "DateReceptionDossier": null,
      "TiersTemps": false,
      "DernierDiplome": "",
      "ContactVisioId": 0,
      "MoyenneAdmissibilite": null,
      "MoyenneAdmission": null,
      "MoyenneFinale": null,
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
  ]
}
```

:::

## Récupérer un candidat avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/Candidat/2095104 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/selection/$metadata#Candidat/$entity",
  "Id": 2095104,
  "Nom": "",
  "Code": "",
  "Numero": "",
  "DernierEtablissementId": 0,
  "StatutId": 0,
  "AdresseParentId": 0,
  "TelephonePereId": 0,
  "TelephoneMereId": 0,
  "ProfessionPere": "",
  "ProfessionMere": "",
  "BaccalaureatId": 0,
  "MentionId": 0,
  "EstBoursier": false,
  "AnneeObtention": "",
  "EnCoursObtention": false,
  "LangueMaternelle": "",
  "Echelon": "",
  "TelephoneInternationalId": 0,
  "NiveauLv1Id": 0,
  "NiveauLv2Id": 0,
  "NiveauLv3Id": 0,
  "Lv1": "",
  "Lv2": "",
  "Lv3": "",
  "Orientation1ComplementId": 0,
  "Orientation2ComplementId": 0,
  "Orientation3ComplementId": 0,
  "Orientation4ComplementId": 0,
  "Orientation5ComplementId": 0,
  "BaccalaureatAutreId": 0,
  "IdLink": 0,
  "NumeroDossier": "",
  "Annee": "",
  "RangAdmissibilite": 0,
  "RangAdmission": 0,
  "RangFinal": 0,
  "StatutAdmissibiliteId": 0,
  "CentreExamenId": 0,
  "CohorteId": 0,
  "EpreuveOptionId": 0,
  "NationaliteId": 0,
  "DateImport": null,
  "DateReceptionDossier": null,
  "TiersTemps": false,
  "DernierDiplome": "",
  "ContactVisioId": 0,
  "MoyenneAdmissibilite": null,
  "MoyenneAdmission": null,
  "MoyenneFinale": null,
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

## Créer un candidat

### Champs particuliers

#### `NumeroDossier`

Un filtre `$filter=NumeroDossier eq '…'` est traité par une recherche dédiée.

#### `MoyenneAdmissibilite`

Moyenne des notes définitives des épreuves d'admissibilité, pondérée par leurs coefficients. Calculée par le serveur. Lecture seule.

#### `MoyenneAdmission`

Moyenne des notes définitives des épreuves d'admission, pondérée par leurs coefficients. Calculée par le serveur. Lecture seule.

#### `MoyenneFinale`

Moyenne des notes définitives des épreuves d'admissibilité et d'admission, pondérée par leurs coefficients. Calculée par le serveur. Lecture seule.

#### `Login`

Identifiant de connexion de la personne. Renseigné par le serveur avec l'adresse e-mail lors de la création automatique du compte utilisateur.

#### `Prenoms`

Prénom(s) de la personne. Mis en forme par le serveur : initiale de chaque mot en majuscule, le reste en minuscules.

#### `NomUsage`

Converti en majuscules. Sert aussi de nom (`Nom`) si celui-ci est vide.

#### `PrenomUsage`

Mis en forme par le serveur : initiale de chaque mot en majuscule, le reste en minuscules.

#### `CodeCommuneNaissance`

Non géré : toujours vide en lecture sur un candidat ou un juré, et ignoré en écriture.

#### `RefSysteme`

Identifiant du compte utilisateur associé à la personne. Posé par le serveur : à l'enregistrement, un compte utilisateur est créé (ou retrouvé par son e-mail) si ce champ est vide et qu'une adresse e-mail est connue.

#### `AutoriseCRM`

Indique si la personne accepte d'être contactée par la relation client. Non géré : toujours vide en lecture sur un candidat ou un juré, et ignoré en écriture.

### Données obligatoires

- `Numero`

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/Candidat \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "Numero": "texte"
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/selection/$metadata#Candidat/$entity",
  "Id": 2095104,
  "Nom": "",
  "Code": "",
  "Numero": "texte",
  "DernierEtablissementId": 0,
  "StatutId": 0,
  "AdresseParentId": 0,
  "TelephonePereId": 0,
  "TelephoneMereId": 0,
  "ProfessionPere": "",
  "ProfessionMere": "",
  "BaccalaureatId": 0,
  "MentionId": 0,
  "EstBoursier": false,
  "AnneeObtention": "",
  "EnCoursObtention": false,
  "LangueMaternelle": "",
  "Echelon": "",
  "TelephoneInternationalId": 0,
  "NiveauLv1Id": 0,
  "NiveauLv2Id": 0,
  "NiveauLv3Id": 0,
  "Lv1": "",
  "Lv2": "",
  "Lv3": "",
  "Orientation1ComplementId": 0,
  "Orientation2ComplementId": 0,
  "Orientation3ComplementId": 0,
  "Orientation4ComplementId": 0,
  "Orientation5ComplementId": 0,
  "BaccalaureatAutreId": 0,
  "IdLink": 0,
  "NumeroDossier": "",
  "Annee": "",
  "RangAdmissibilite": 0,
  "RangAdmission": 0,
  "RangFinal": 0,
  "StatutAdmissibiliteId": 0,
  "CentreExamenId": 0,
  "CohorteId": 0,
  "EpreuveOptionId": 0,
  "NationaliteId": 0,
  "DateImport": null,
  "DateReceptionDossier": null,
  "TiersTemps": false,
  "DernierDiplome": "",
  "ContactVisioId": 0,
  "MoyenneAdmissibilite": null,
  "MoyenneAdmission": null,
  "MoyenneFinale": null,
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

## Modifier un candidat

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/Candidat/2095104 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "",
  "Code": "",
  "Numero": "texte",
  "DernierEtablissementId": 0,
  "StatutId": 0,
  "AdresseParentId": 0,
  "TelephonePereId": 0,
  "TelephoneMereId": 0,
  "ProfessionPere": "",
  "ProfessionMere": "",
  "BaccalaureatId": 0,
  "MentionId": 0,
  "EstBoursier": false,
  "AnneeObtention": "",
  "EnCoursObtention": false,
  "LangueMaternelle": "",
  "Echelon": "",
  "TelephoneInternationalId": 0,
  "NiveauLv1Id": 0,
  "NiveauLv2Id": 0,
  "NiveauLv3Id": 0,
  "Lv1": "",
  "Lv2": "",
  "Lv3": "",
  "Orientation1ComplementId": 0,
  "Orientation2ComplementId": 0,
  "Orientation3ComplementId": 0,
  "Orientation4ComplementId": 0,
  "Orientation5ComplementId": 0,
  "BaccalaureatAutreId": 0,
  "IdLink": 0,
  "NumeroDossier": "",
  "Annee": "",
  "RangAdmissibilite": 0,
  "RangAdmission": 0,
  "RangFinal": 0,
  "StatutAdmissibiliteId": 0,
  "CentreExamenId": 0,
  "CohorteId": 0,
  "EpreuveOptionId": 0,
  "NationaliteId": 0,
  "DateImport": null,
  "DateReceptionDossier": null,
  "TiersTemps": false,
  "DernierDiplome": "",
  "ContactVisioId": 0,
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
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/selection/$metadata#Candidat/$entity",
  "Id": 2095104,
  "Nom": "",
  "Code": "",
  "Numero": "texte",
  "DernierEtablissementId": 0,
  "StatutId": 0,
  "AdresseParentId": 0,
  "TelephonePereId": 0,
  "TelephoneMereId": 0,
  "ProfessionPere": "",
  "ProfessionMere": "",
  "BaccalaureatId": 0,
  "MentionId": 0,
  "EstBoursier": false,
  "AnneeObtention": "",
  "EnCoursObtention": false,
  "LangueMaternelle": "",
  "Echelon": "",
  "TelephoneInternationalId": 0,
  "NiveauLv1Id": 0,
  "NiveauLv2Id": 0,
  "NiveauLv3Id": 0,
  "Lv1": "",
  "Lv2": "",
  "Lv3": "",
  "Orientation1ComplementId": 0,
  "Orientation2ComplementId": 0,
  "Orientation3ComplementId": 0,
  "Orientation4ComplementId": 0,
  "Orientation5ComplementId": 0,
  "BaccalaureatAutreId": 0,
  "IdLink": 0,
  "NumeroDossier": "",
  "Annee": "",
  "RangAdmissibilite": 0,
  "RangAdmission": 0,
  "RangFinal": 0,
  "StatutAdmissibiliteId": 0,
  "CentreExamenId": 0,
  "CohorteId": 0,
  "EpreuveOptionId": 0,
  "NationaliteId": 0,
  "DateImport": null,
  "DateReceptionDossier": null,
  "TiersTemps": false,
  "DernierDiplome": "",
  "ContactVisioId": 0,
  "MoyenneAdmissibilite": null,
  "MoyenneAdmission": null,
  "MoyenneFinale": null,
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

## Supprimer un candidat

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/Candidat/2095104 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
