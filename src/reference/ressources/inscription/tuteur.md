# Tuteur

Un tuteur représente un individu qui est lié à un [apprenant](/reference/ressources/inscription/apprenant).

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

::: info À savoir

Un enregistrement refusé faute de `Nom` n'est pas signalé par `Id` à -1 : une création refusée renvoie `Id` à 0, une modification refusée renvoie le tuteur sans l'avoir enregistré.

:::

## Lister les tuteurs

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Tuteur \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Tuteur",
  "value": [
    {
      "Id": 2344870,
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
      "AutoriseON": false,
      "DiplomeON": false,
      "CSPId": 0,
      "Profession": "",
      "Promotion": "",
      "Type": null,
      "NatureTuteurId": 0
    }
  ]
}
```

:::

## Récupérer un tuteur avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Tuteur/2344870 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Tuteur/$entity",
  "Id": 2344870,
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
  "AutoriseON": false,
  "DiplomeON": false,
  "CSPId": 0,
  "Profession": "",
  "Promotion": "",
  "Type": null,
  "NatureTuteurId": 0
}
```

:::

## Créer un tuteur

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

#### `Type`

Type technique de l'objet. Ignoré en écriture.

### Données obligatoires

- `Nom`, nom ou libellé de la ressource

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Tuteur \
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
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Tuteur/$entity",
  "Id": 2344870,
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
  "AutoriseON": false,
  "DiplomeON": false,
  "CSPId": 0,
  "Profession": "",
  "Promotion": "",
  "Type": null,
  "NatureTuteurId": 0
}
```

:::

## Modifier un tuteur

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Tuteur/2344870 \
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
  "AutoriseON": false,
  "DiplomeON": false,
  "CSPId": 0,
  "Profession": "",
  "Promotion": "",
  "Type": null,
  "NatureTuteurId": 0
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Tuteur/$entity",
  "Id": 2344870,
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
  "AutoriseON": false,
  "DiplomeON": false,
  "CSPId": 0,
  "Profession": "",
  "Promotion": "",
  "Type": null,
  "NatureTuteurId": 0
}
```

:::

## Supprimer un tuteur

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Tuteur/2344870 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
