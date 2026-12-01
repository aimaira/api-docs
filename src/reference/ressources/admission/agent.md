# Agent

Un agent est une personne mandatée par l’établissement pour recruter des candidats.

## Lister les agents

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Agent \
	-u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Agent",
  "value": [
    {
      "Id": 1234567,
      "Nom": "WEB",
      "Code": "WEB",
      "Login": "",
      "Prenoms": "",
      "NomUsage": "Site internet",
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
      "MailId": 1234566,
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
      "TiersTempsPrecision": "",
      "Actif": true,
      "IndividuId": 1234568,
      "EntrepriseId": 0,
      "EntiteJuridiqueId": 1234560
    },
    ...
  ]
}
```

:::

## Lister les agents d’un campus spécifique

Il vous faudra au préalable disposer de l’identifiant du [campus](/reference/ressources/core/campus) en question.

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Agent?$filter=EntiteJuridiqueId eq 1234560 \
	-u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Agent",
  "value": [
    {
      "Id": 1234567,
      "Nom": "WEB",
      "Code": "WEB",
      "Login": "",
      "Prenoms": "",
      "NomUsage": "Site internet",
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
      "MailId": 1234566,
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
      "TiersTempsPrecision": "",
      "Actif": true,
      "IndividuId": 1234568,
      "EntrepriseId": 0,
      "EntiteJuridiqueId": 1234560
    },
    {
      "Id": 1234572,
      "Nom": "PHONE",
      "Code": "PHONE",
      "Login": "",
      "Prenoms": "",
      "NomUsage": "Téléphone",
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
      "MailId": 1234570,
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
      "TiersTempsPrecision": "",
      "Actif": true,
      "IndividuId": 1234571,
      "EntrepriseId": 0,
      "EntiteJuridiqueId": 1234560
    }
  ]
}
```

:::

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

::: info À savoir

Une création refusée (par exemple sans `Code`) renvoie l'agent avec l'identifiant 0 ; une modification refusée le renvoie sans l'avoir enregistré. L'identifiant -1 signale un manque de droits.

:::

## Récupérer un agent avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Agent/2128870 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Agent/$entity",
  "Id": 2128870,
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
  "Actif": false,
  "IndividuId": 0,
  "EntrepriseId": 0,
  "EntiteJuridiqueId": 0
}
```

:::

## Créer un agent

### Champs particuliers

#### `Prenoms`

Prénom de l'individu à l'état civil. Enregistré avec une majuscule au début de chaque mot et le reste en minuscules.

#### `NomUsage`

Nom d'usage de l'individu. Enregistré en majuscules, hormis les particules (de, du, van…). Si `Nom` est vide, il reçoit le nom d'usage.

#### `PrenomUsage`

Prénom d'usage de l'individu. Enregistré avec une majuscule au début de chaque mot et le reste en minuscules.

#### `TiersTemps`

Indique si l'individu bénéficie d'un tiers-temps. Toujours écrit : s'il est omis, il vaut `false` et remplace la valeur existante.

#### `Actif`

Indique si l'agent est actif. Omis dans une modification, remis à `false` : l'agent est désactivé.

#### `IndividuId`

Identifiant de l'individu (identité et coordonnées) de l'agent. À renvoyer tel que lu dans une modification : omis, un nouvel individu est créé et rattaché à l'agent.

### Données obligatoires

- `Nom`, nom ou libellé de la ressource
- `Code`, code de la ressource
- `EntiteJuridiqueId`, identifiant du campus de l'agent *(voir [Campus](/reference/ressources/core/campus))*

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Agent \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "Nom",
  "Code": "CODE",
  "EntiteJuridiqueId": 2064583
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Agent/$entity",
  "Id": 2128870,
  "Nom": "Nom",
  "Code": "CODE",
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
  "Actif": true,
  "IndividuId": 0,
  "EntrepriseId": 0,
  "EntiteJuridiqueId": 2064583
}
```

:::

## Modifier un agent

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Agent/2128870 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "Nom",
  "Code": "CODE",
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
  "Actif": true,
  "IndividuId": 0,
  "EntrepriseId": 0,
  "EntiteJuridiqueId": 2064583
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Agent/$entity",
  "Id": 2128870,
  "Nom": "Nom",
  "Code": "CODE",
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
  "Actif": true,
  "IndividuId": 0,
  "EntrepriseId": 0,
  "EntiteJuridiqueId": 2064583
}
```

:::

## Supprimer un agent

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Agent/2128870 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
