# Professionnel

## Créer un professionnel

### Données obligatoires

- `Nom`

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Professionnel \
  --request POST \
  --header 'Content-Type: application/json'
  --data '{
  "CiviliteId": 1541,
  "Nom": "LATERAL",
  "Prenoms": "Antoine",
  "NomUsage": "LATERAL",
  "PrenomUsage": "Antoine"
}'
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Professionnel/$entity",
  "Id": 2410966,
  "Nom": "LATERAL",
  "Code": "",
  "Login": "",
  "Prenoms": "Antoine",
  "NomUsage": "LATERAL",
  "PrenomUsage": "Antoine",
  "Prenom2": "",
  "Prenom3": "",
  "NomJeuneFille": "",
  "Fonction": "Dirigeant",
  "VilleNaissance": "",
  "DepartementNaissance": "",
  "CodeCommuneNaissance": "",
  "CiviliteId": 1541,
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
  "IndividuId": 2410965,
  "EntrepriseId": 0,
  "DiplomeApprentissageId": 0,
  "InseeNumber": null,
  "Promotion": "",
  "CodeActiviteEntrepriseUtilisatriceNAF": null
}
```

:::

[lister-les-civilites]: /reference/ressources/core/civilite#lister-les-civilites

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

## Récupérer un professionnel avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Professionnel/2332154 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Professionnel/$entity",
  "Id": 2332154,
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
  "IndividuId": 0,
  "EntrepriseId": 0,
  "DiplomeApprentissageId": 0,
  "InseeNumber": null,
  "Promotion": "",
  "CodeActiviteEntrepriseUtilisatriceNAF": null,
  "EligibleTuteur": false
}
```

:::

## Modifier un professionnel

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Professionnel/2332154 \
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
  "IndividuId": 0,
  "EntrepriseId": 0,
  "DiplomeApprentissageId": 0,
  "InseeNumber": null,
  "Promotion": "",
  "CodeActiviteEntrepriseUtilisatriceNAF": null,
  "EligibleTuteur": false
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Professionnel/$entity",
  "Id": 2332154,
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
  "IndividuId": 0,
  "EntrepriseId": 0,
  "DiplomeApprentissageId": 0,
  "InseeNumber": null,
  "Promotion": "",
  "CodeActiviteEntrepriseUtilisatriceNAF": null,
  "EligibleTuteur": false
}
```

:::

## Supprimer un professionnel

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Professionnel/2332154 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
