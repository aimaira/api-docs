# Mandat SEPA

## Créer un Mandat SEPA

### Génération automatique du RUM

Le RUM est automatiquement généré en fonction de la règle configurée sur la [société de facturation](/reference/ressources/finance/societe-de-facturation) s’il n'est pas fourni
lors de la création du mandat SEPA.

Le RUM ne peut être renseigné qu’à la création du mandat SEPA. Il n’est plus modifiable par la suite.

### Données obligatoires

- `ClientId`
- `Compte`, l’identifiant (IBAN ou SWIFT) du compte bancaire cible
- `BIC`
- `Titulaire`

Sans `Date`, le mandat est daté du jour.

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/MandatSEPA \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "ClientId": 19335784,
  "Compte": "FR1012739000404693178169I38",
  "BIC": "AGRIFRPPXXX",
  "RUM": "TEST-RUM",
  "Titulaire": "Test Titulaire",
  "Date": "2025-08-04T00:00:00+02:00"
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#MandatSEPA/$entity",
  "Id": 19387012,
  "Nom": "",
  "Code": "",
  "ClientId": 19335784,
  "Compte": "FR1012739000404693178169I38",
  "BIC": "AGRIFRPPXXX",
  "RUM": "TEST-RUM",
  "Titulaire": "Test Titulaire",
  "Banque": "",
  "Date": "2025-08-04T00:00:00+02:00",
  "DateFirstDowload": null,
  "DateUpload": null,
  "DateValidation": null,
  "GuidFichier": "00000000-0000-0000-0000-000000000000",
  "FirstON": false,
  "Remboursement": false
}
```

:::

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

::: info À savoir

La liste ne renvoie des mandats que si la requête filtre sur le client : `$filter=ClientId eq 1234567`. Sans ce filtre, la liste est vide.

:::

## Lister les mandats SEPA

::: code-group

```bash [cURL]
curl 'https://myapi.aimaira.net/GraphV1/MandatSEPA?$filter=ClientId%20eq%202314915' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#MandatSEPA",
  "value": [
    {
      "Id": 2824539,
      "Nom": "",
      "Code": "",
      "ClientId": 0,
      "Compte": "",
      "BIC": "",
      "RUM": "",
      "Titulaire": "",
      "Banque": "",
      "Date": null,
      "DateFirstDowload": null,
      "DateUpload": null,
      "DateValidation": null,
      "GuidFichier": "00000000-0000-0000-0000-000000000000",
      "FirstON": true,
      "Remboursement": false
    }
  ]
}
```

:::

## Récupérer un mandat SEPA avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/MandatSEPA/2824539 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#MandatSEPA/$entity",
  "Id": 2824539,
  "Nom": "",
  "Code": "",
  "ClientId": 0,
  "Compte": "",
  "BIC": "",
  "RUM": "",
  "Titulaire": "",
  "Banque": "",
  "Date": null,
  "DateFirstDowload": null,
  "DateUpload": null,
  "DateValidation": null,
  "GuidFichier": "00000000-0000-0000-0000-000000000000",
  "FirstON": true,
  "Remboursement": false
}
```

:::

## Modifier un mandat SEPA

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/MandatSEPA/2824539 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "",
  "Code": "",
  "ClientId": 2314915,
  "Compte": "texte",
  "BIC": "texte",
  "RUM": "",
  "Titulaire": "texte",
  "Banque": "",
  "Date": null,
  "DateFirstDowload": null,
  "DateUpload": null,
  "DateValidation": null,
  "GuidFichier": "00000000-0000-0000-0000-000000000000",
  "FirstON": true,
  "Remboursement": false
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#MandatSEPA/$entity",
  "Id": 2824539,
  "Nom": "",
  "Code": "",
  "ClientId": 2314915,
  "Compte": "texte",
  "BIC": "texte",
  "RUM": "",
  "Titulaire": "texte",
  "Banque": "",
  "Date": null,
  "DateFirstDowload": null,
  "DateUpload": null,
  "DateValidation": null,
  "GuidFichier": "00000000-0000-0000-0000-000000000000",
  "FirstON": true,
  "Remboursement": false
}
```

:::

## Supprimer un mandat SEPA

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/MandatSEPA/2824539 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
