# Client

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

::: info À savoir

La liste ne renvoie des clients que si la requête filtre sur l'entité liée : `$filter=ReferenceId eq 1234567`. Sans ce filtre, la liste est vide. Une création refusée (`Nom` ou `EntiteJuridiqueId` manquant) renvoie le client avec un `Id` à 0. Une modification refusée (par exemple sans `EntiteJuridiqueId`, alors remis à 0) renvoie le client avec son identifiant et les valeurs envoyées, sans rien enregistrer. Pour rattacher un client à une [Affaire](/reference/ressources/finance/affaire), créer un [Lien entre un client et une affaire](/reference/ressources/finance/client-pour-affaire).

:::

## Lister les clients

::: code-group

```bash [cURL]
curl 'https://myapi.aimaira.net/GraphV1/Client?$filter=ReferenceId%20eq%202735415' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Client",
  "value": [
    {
      "Id": 2631678,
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
      "SignataireId": null,
      "Douteux": false,
      "EntiteJuridiqueId": 0,
      "NatureClientId": 0,
      "ReferenceId": null,
      "ContactId": null,
      "TVAintracommunautaire": null
    }
  ]
}
```

:::

## Récupérer un client avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Client/2631678 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Client/$entity",
  "Id": 2631678,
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
  "SignataireId": null,
  "Douteux": false,
  "EntiteJuridiqueId": 0,
  "NatureClientId": 0,
  "ReferenceId": null,
  "ContactId": null,
  "TVAintracommunautaire": null
}
```

:::

## Créer un client

Sans `Code`, l'algorithme de codification client de la société de facturation l'attribue ; avec l'algorithme `NONE`, il reste vide.

Un client créé depuis un apprenant (`POST Apprenant/1234567/Client`) ou un candidat (`POST Candidat/1234567/Client`) ne reprend aucune de leurs données, sauf pour `Code` : selon l'algorithme, il est dérivé du code de l'apprenant ; pour un candidat, il vaut `CANDIDAT`.

Copier les coordonnées en créant une adresse, un e-mail et des téléphones propres au client : réutiliser les `AdresseId`, `MailId`, `TelephoneId` ou `MobileId` de l'apprenant ferait partager les mêmes enregistrements.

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

#### `SignataireId`

Identifiant de l'individu signataire pour le client. Toujours vide en lecture et ignoré en écriture.

#### `ContactId`

Toujours vide en lecture et ignoré en écriture.

### Données obligatoires

- `Nom`, nom ou libellé de la ressource
- `EntiteJuridiqueId`, identifiant de la société de facturation du client *(voir [Campus](/reference/ressources/core/campus))*

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Client \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "Nom",
  "EntiteJuridiqueId": 2064583
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Client/$entity",
  "Id": 2631678,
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
  "EntrepriseId": 0,
  "SignataireId": null,
  "Douteux": false,
  "EntiteJuridiqueId": 2064583,
  "NatureClientId": 0,
  "ReferenceId": null,
  "ContactId": null,
  "TVAintracommunautaire": null
}
```

:::

## Modifier un client

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Client/2631678 \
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
  "EntrepriseId": 0,
  "SignataireId": null,
  "Douteux": false,
  "EntiteJuridiqueId": 2064583,
  "NatureClientId": 0,
  "ReferenceId": null,
  "ContactId": null,
  "TVAintracommunautaire": null
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Client/$entity",
  "Id": 2631678,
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
  "EntrepriseId": 0,
  "SignataireId": null,
  "Douteux": false,
  "EntiteJuridiqueId": 2064583,
  "NatureClientId": 0,
  "ReferenceId": null,
  "ContactId": null,
  "TVAintracommunautaire": null
}
```

:::

## Supprimer un client

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Client/2631678 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
