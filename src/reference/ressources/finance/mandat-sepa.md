# Mandat SEPA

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

## Créer un mandat SEPA

### Champs particuliers

#### `Compte`

IBAN du compte bancaire à prélever. L'IBAN, le BIC et le titulaire sont contrôlés à l'enregistrement : un IBAN invalide fait échouer la requête.

#### `RUM`

Référence unique du mandat (RUM). Générée selon la règle de la société de facturation si elle n'est pas fournie ; non modifiable après la création.

#### `Date`

Date de signature du mandat. Date du jour si elle n'est pas fournie.

### Données obligatoires

- `ClientId`, identifiant du client débiteur *(voir [Client](/reference/ressources/finance/client))*
- `Compte`, iBAN du compte bancaire à prélever
- `BIC`, code BIC de la banque
- `Titulaire`, titulaire du compte bancaire

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/MandatSEPA \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "ClientId": 2314915,
  "Compte": "texte",
  "BIC": "texte",
  "Titulaire": "texte"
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
