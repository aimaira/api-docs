# Balance client

## Lister les lignes de balance d’un client

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/BalanceClient \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#BalanceClient",
  "value": [
    {
      "Id": 1234567,
      "Nom": "Chèque bancaire",
      "Code": null,
      "Montant": 6000.0,
      "MontantHT": 6000.0,
      "TauxTVA": 0.0,
      "Date": "2024-06-01T00:00:00+02:00",
      "CreditON": true,
      "PaiementON": true,
      "RejetON": false,
      "ODON": false,
      "OperationId": null,
      "LibelleOperation": null,
      "EnNotrePossessionON": false,
      "Compte": "1234567",
      "CodeAnalytique": null,
      "ReferenceTransaction": null,
      "Detail": null,
      "ClientId": 1234567,
      "AffaireId": 1234567,
      "SessionExportPrelevementId": null,
      "SessionExportComptaId": null,
      "FactureId": null,
      "MailId": null,
      "MandatSEPAId": null,
      "TypePaiementId": 2215922,
      "CategoriePrestationId": null,
      "PrestationId": null,
      "LibellePeriode": "2023/2024",
      "RefBalanceLiee": null,
      "ModalitePourPrestationId": null,
      "PeriodeId": 1326,
      "Debut": null,
      "Fin": null,
      "Relance1": null,
      "Relance2": null,
      "Relance3": null,
      "ReferenceDossier": null,
      "NoteDetailId": null
    }
  ]
}

```

:::

## Lister les balances client d’une affaire

::: warning Note

L’URL de la requête ci-dessous n'est pas encodée pour en faciliter la lecture. Avant de faire l’appel via cURL ou tout
autre outil, n’oubliez pas d'encoder correctement les caractères de l’URL.

Par exemple, l'URL de la requête ci-dessous une fois encodée est `https://myapi.aimaira.net/GraphV1/BalanceClient?%24filter%3DAffaireId%20eq%20123456%20and%20CreditON%20eq%20true%26%24orderby%3DDate%20desc`

:::

Il est possible d’utiliser les instructions `$filter` et `$orderby` du protocole OData pour récupérer uniquement les
lignes de balances clients liées à une [affaire](/reference/ressources/finance/affaire) pour faire les calculs liées aux données financières du [dossier de
candidature](/reference/ressources/admission/dossier).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/BalanceClient?$filter=AffaireId eq 123456 and CreditON eq true&$orderby=Date desc \
  --request GET \
  -u 'nomdutilisateur:motdepasse'
```

:::

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

::: info À savoir

En création, `TypePaiementId` ou `CategoriePrestationId` est obligatoire (l'un ou l'autre).

:::

## Récupérer une ligne de balance client avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/BalanceClient/2589228 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#BalanceClient/$entity",
  "Id": 2589228,
  "Nom": "",
  "Code": "",
  "Montant": 0,
  "MontantHT": 0,
  "TauxTVA": 0,
  "Date": null,
  "CreditON": false,
  "PaiementON": false,
  "RejetON": false,
  "ODON": false,
  "OperationId": null,
  "LibelleOperation": "Null",
  "EnNotrePossessionON": false,
  "Compte": "",
  "CodeAnalytique": "",
  "ReferenceTransaction": "",
  "Detail": "",
  "ClientId": 0,
  "AffaireId": 0,
  "SessionExportPrelevementId": 0,
  "SessionExportComptaId": 0,
  "FactureId": 0,
  "MailId": 0,
  "MandatSEPAId": 0,
  "TypePaiementId": 0,
  "CategoriePrestationId": 0,
  "PrestationId": 0,
  "LibellePeriode": "",
  "RefBalanceLiee": 0,
  "ModalitePourPrestationId": 0,
  "PeriodeId": 0,
  "Debut": null,
  "Fin": null,
  "Relance1": null,
  "Relance2": null,
  "Relance3": null,
  "ReferenceDossier": "",
  "NoteDetailId": null
}
```

:::

## Créer une ligne de balance client

### Champs particuliers

#### `Montant`

Montant TTC de la ligne. Toujours positif : le sens de la ligne est donné par `CreditON`.

#### `RejetON`

Indique si la ligne est un rejet de paiement. Ignoré en écriture.

#### `OperationId`

Identifiant du type d'opération de la ligne. Toujours vide : utiliser `LibelleOperation`. Ignoré en écriture.

#### `LibelleOperation`

Type d'opération de la ligne. Déduit de `CreditON`, `PaiementON` et `RejetON` : `Facture`, `Avoir`, `Paiement`, `Remboursement` ou `Rejet`. Lecture seule.

#### `EnNotrePossessionON`

Indique si le règlement a été reçu. Forcé à `true` à la création d'un avoir.

#### `ClientId`

Identifiant du client. Le client doit être lié à l'affaire (voir `ClientPourAffaire`), sinon la ligne n'est pas créée. Voir [Client](/reference/ressources/finance/client).

#### `TypePaiementId`

Identifiant du type de paiement de la ligne. À la création, `TypePaiementId` ou `CategoriePrestationId` doit être renseigné, sinon la ligne est refusée. Voir [Type de paiement](/reference/ressources/finance/type-de-paiement).

#### `CategoriePrestationId`

Identifiant de la catégorie de prestation de la ligne. À la création, `TypePaiementId` ou `CategoriePrestationId` doit être renseigné, sinon la ligne est refusée. Voir [Catégorie de prestation](/reference/ressources/finance/categorie-de-prestation).

#### `LibellePeriode`

Libellé de la période de la ligne (ex. `2023/2024`). Déduit de l'affaire et de la date par le serveur si ni `LibellePeriode` ni `PeriodeId` ne sont fournis.

#### `PeriodeId`

Identifiant de la période de la ligne. Déduit de l'affaire et de la date par le serveur si ni `LibellePeriode` ni `PeriodeId` ne sont fournis. Voir [Période](/reference/ressources/core/periode).

#### `Debut`

Date de début de la période couverte par la ligne. Toujours vide : le champ n'est ni lu ni enregistré par le serveur.

#### `Fin`

Date de fin de la période couverte par la ligne. Toujours vide : le champ n'est ni lu ni enregistré par le serveur.

#### `ReferenceDossier`

Référence du dossier lié à l'affaire. Lecture seule.

### Données obligatoires

- `Date`, date de la ligne de balance
- `ClientId`, identifiant du client *(voir [Client](/reference/ressources/finance/client))*
- `AffaireId`, identifiant de l'affaire *(voir [Affaire](/reference/ressources/finance/affaire))*

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/BalanceClient \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "Date": "2026-09-01T08:00:00+02:00",
  "ClientId": 2314915,
  "AffaireId": 2238518,
  "Debut": "2026-09-01T08:00:00+02:00",
  "Fin": "2026-09-01T10:00:00+02:00"
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#BalanceClient/$entity",
  "Id": 2589228,
  "Nom": "",
  "Code": "",
  "Montant": 0,
  "MontantHT": 0,
  "TauxTVA": 0,
  "Date": "2026-09-01T08:00:00+02:00",
  "CreditON": false,
  "PaiementON": false,
  "RejetON": false,
  "ODON": false,
  "OperationId": null,
  "LibelleOperation": "Null",
  "EnNotrePossessionON": false,
  "Compte": "",
  "CodeAnalytique": "",
  "ReferenceTransaction": "",
  "Detail": "",
  "ClientId": 2314915,
  "AffaireId": 2238518,
  "SessionExportPrelevementId": 0,
  "SessionExportComptaId": 0,
  "FactureId": 0,
  "MailId": 0,
  "MandatSEPAId": 0,
  "TypePaiementId": 0,
  "CategoriePrestationId": 0,
  "PrestationId": 0,
  "LibellePeriode": "",
  "RefBalanceLiee": 0,
  "ModalitePourPrestationId": 0,
  "PeriodeId": 2507678,
  "Debut": "2026-09-01T08:00:00+02:00",
  "Fin": "2026-09-01T10:00:00+02:00",
  "Relance1": null,
  "Relance2": null,
  "Relance3": null,
  "ReferenceDossier": "",
  "NoteDetailId": null
}
```

:::

## Modifier une ligne de balance client

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/BalanceClient/2589228 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "",
  "Code": "",
  "Montant": 0,
  "MontantHT": 0,
  "TauxTVA": 0,
  "Date": "2026-09-01T08:00:00+02:00",
  "CreditON": false,
  "PaiementON": false,
  "RejetON": false,
  "ODON": false,
  "OperationId": null,
  "EnNotrePossessionON": false,
  "Compte": "",
  "CodeAnalytique": "",
  "ReferenceTransaction": "",
  "Detail": "",
  "ClientId": 2314915,
  "AffaireId": 2238518,
  "SessionExportPrelevementId": 0,
  "SessionExportComptaId": 0,
  "FactureId": 0,
  "MailId": 0,
  "MandatSEPAId": 0,
  "TypePaiementId": 0,
  "CategoriePrestationId": 0,
  "PrestationId": 0,
  "LibellePeriode": "",
  "RefBalanceLiee": 0,
  "ModalitePourPrestationId": 0,
  "PeriodeId": 2507678,
  "Debut": "2026-09-01T08:00:00+02:00",
  "Fin": "2026-09-01T10:00:00+02:00",
  "Relance1": null,
  "Relance2": null,
  "Relance3": null,
  "NoteDetailId": null
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#BalanceClient/$entity",
  "Id": 2589228,
  "Nom": "",
  "Code": "",
  "Montant": 0,
  "MontantHT": 0,
  "TauxTVA": 0,
  "Date": "2026-09-01T08:00:00+02:00",
  "CreditON": false,
  "PaiementON": false,
  "RejetON": false,
  "ODON": false,
  "OperationId": null,
  "LibelleOperation": "Null",
  "EnNotrePossessionON": false,
  "Compte": "",
  "CodeAnalytique": "",
  "ReferenceTransaction": "",
  "Detail": "",
  "ClientId": 2314915,
  "AffaireId": 2238518,
  "SessionExportPrelevementId": 0,
  "SessionExportComptaId": 0,
  "FactureId": 0,
  "MailId": 0,
  "MandatSEPAId": 0,
  "TypePaiementId": 0,
  "CategoriePrestationId": 0,
  "PrestationId": 0,
  "LibellePeriode": "",
  "RefBalanceLiee": 0,
  "ModalitePourPrestationId": 0,
  "PeriodeId": 2507678,
  "Debut": "2026-09-01T08:00:00+02:00",
  "Fin": "2026-09-01T10:00:00+02:00",
  "Relance1": null,
  "Relance2": null,
  "Relance3": null,
  "ReferenceDossier": "",
  "NoteDetailId": null
}
```

:::

## Supprimer une ligne de balance client

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/BalanceClient/2589228 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
