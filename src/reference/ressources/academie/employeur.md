# Employeur

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

## Récupérer un employeur avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Employeur/2573305 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Employeur/$entity",
  "Id": 2573305,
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
  "NumeroURSSAF": "",
  "EntrepriseId": 0
}
```

:::

## Créer un employeur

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

#### `IndividuId`

Identifiant de la fiche individu de l'employeur. La fiche individu est créée ou mise à jour avec l'employeur ; à la création, le serveur pose cet identifiant.

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Employeur \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "Nom",
  "Code": "CODE",
  "Login": "texte",
  "Prenoms": "texte",
  "NomUsage": "texte",
  "PrenomUsage": "texte",
  "Prenom2": "texte",
  "Prenom3": "texte",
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
  "HasChosenRGPD": false,
  "HasChosenMarketing": false,
  "TiersTemps": false,
  "TiersTempsPrecision": "texte",
  "IndividuId": 2209238,
  "NumeroURSSAF": "texte",
  "EntrepriseId": 2698637
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Employeur/$entity",
  "Id": 2573305,
  "Nom": "Nom",
  "Code": "CODE",
  "Login": "texte",
  "Prenoms": "texte",
  "NomUsage": "texte",
  "PrenomUsage": "texte",
  "Prenom2": "texte",
  "Prenom3": "texte",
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
  "HasChosenRGPD": false,
  "HasChosenMarketing": false,
  "TiersTemps": false,
  "TiersTempsPrecision": "texte",
  "IndividuId": 2209238,
  "NumeroURSSAF": "texte",
  "EntrepriseId": 2698637
}
```

:::

## Modifier un employeur

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Employeur/2573305 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "Nom",
  "Code": "CODE",
  "Login": "texte",
  "Prenoms": "texte",
  "NomUsage": "texte",
  "PrenomUsage": "texte",
  "Prenom2": "texte",
  "Prenom3": "texte",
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
  "HasChosenRGPD": false,
  "HasChosenMarketing": false,
  "TiersTemps": false,
  "TiersTempsPrecision": "texte",
  "IndividuId": 2209238,
  "NumeroURSSAF": "texte",
  "EntrepriseId": 2698637
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Employeur/$entity",
  "Id": 2573305,
  "Nom": "Nom",
  "Code": "CODE",
  "Login": "texte",
  "Prenoms": "texte",
  "NomUsage": "texte",
  "PrenomUsage": "texte",
  "Prenom2": "texte",
  "Prenom3": "texte",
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
  "HasChosenRGPD": false,
  "HasChosenMarketing": false,
  "TiersTemps": false,
  "TiersTempsPrecision": "texte",
  "IndividuId": 2209238,
  "NumeroURSSAF": "texte",
  "EntrepriseId": 2698637
}
```

:::

## Supprimer un employeur

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Employeur/2573305 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
