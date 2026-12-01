# Lien entre un `Client` et une `Affaire`

`ClientPourAffaire` est l’entité qui représente la relation entre un [`Client`][client] et une [`Affaire`][affaire].

Afin d’indiquer qu’un `Client` est le répondant financier pour une `Affaire`, il faut utiliser le champ `Principal`.
[client]: /reference/ressources/finance/client
[affaire]: /reference/ressources/finance/affaire

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

::: info À savoir

La liste ne renvoie des liaisons que si la requête filtre sur l'affaire : `$filter=AffaireId eq 1234567`. Sans ce filtre, la liste est vide.

:::

## Lister les liens entre un client et une affaire

::: code-group

```bash [cURL]
curl 'https://myapi.aimaira.net/GraphV1/ClientPourAffaire?$filter=AffaireId%20eq%202238518' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#ClientPourAffaire",
  "value": [
    {
      "Id": 2061540,
      "Nom": "",
      "Code": "",
      "AffaireId": 0,
      "ClientId": 0,
      "Principal": false,
      "Contentieux": false,
      "HorsReleve": false,
      "SituationParticuliere": false,
      "Solde": null,
      "TauxTVA": 0,
      "NotePourFactureId": 0,
      "ApprenantId": 0,
      "EntiteJuridiqueId": null,
      "Relance": false
    }
  ]
}
```

:::

## Récupérer un lien entre un client et une affaire avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/ClientPourAffaire/2061540 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#ClientPourAffaire/$entity",
  "Id": 2061540,
  "Nom": "",
  "Code": "",
  "AffaireId": 0,
  "ClientId": 0,
  "Principal": false,
  "Contentieux": false,
  "HorsReleve": false,
  "SituationParticuliere": false,
  "Solde": null,
  "TauxTVA": 0,
  "NotePourFactureId": 0,
  "ApprenantId": 0,
  "EntiteJuridiqueId": null,
  "Relance": false
}
```

:::

## Créer un lien entre un client et une affaire

### Champs particuliers

#### `AffaireId`

Se reprend en général du champ `AffaireId` d'une [Inscription](/reference/ressources/inscription/inscription) ou d'un [Dossier de candidature](/reference/ressources/admission/dossier). Voir [Affaire](/reference/ressources/finance/affaire).

#### `Solde`

Somme des débits moins la somme des crédits des lignes de balance actives du client sur l'affaire. Calculé par le serveur. Lecture seule.

#### `TauxTVA`

Taux de TVA appliqué au client sur l'affaire. À la création, un taux à 0 est remplacé par le taux par défaut paramétré sur la société de facturation de l'affaire.

#### `ApprenantId`

Lecture seule.

### Données obligatoires

- `AffaireId` *(voir [Affaire](/reference/ressources/finance/affaire))*
- `ClientId` *(voir [Client](/reference/ressources/finance/client))*

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/ClientPourAffaire \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "AffaireId": 2238518,
  "ClientId": 2314915
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#ClientPourAffaire/$entity",
  "Id": 2061540,
  "Nom": "",
  "Code": "",
  "AffaireId": 2238518,
  "ClientId": 2314915,
  "Principal": false,
  "Contentieux": false,
  "HorsReleve": false,
  "SituationParticuliere": false,
  "Solde": null,
  "TauxTVA": 0,
  "NotePourFactureId": 0,
  "ApprenantId": 0,
  "EntiteJuridiqueId": null,
  "Relance": false
}
```

:::

## Modifier un lien entre un client et une affaire

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/ClientPourAffaire/2061540 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "",
  "Code": "",
  "AffaireId": 2238518,
  "ClientId": 2314915,
  "Principal": false,
  "Contentieux": false,
  "HorsReleve": false,
  "SituationParticuliere": false,
  "TauxTVA": 0,
  "NotePourFactureId": 0,
  "EntiteJuridiqueId": null,
  "Relance": false
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#ClientPourAffaire/$entity",
  "Id": 2061540,
  "Nom": "",
  "Code": "",
  "AffaireId": 2238518,
  "ClientId": 2314915,
  "Principal": false,
  "Contentieux": false,
  "HorsReleve": false,
  "SituationParticuliere": false,
  "Solde": null,
  "TauxTVA": 0,
  "NotePourFactureId": 0,
  "ApprenantId": 0,
  "EntiteJuridiqueId": null,
  "Relance": false
}
```

:::

## Supprimer un lien entre un client et une affaire

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/ClientPourAffaire/2061540 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

## Lister les lignes de balance du client sur l'affaire

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/ClientPourAffaire/2061540/BalanceClients \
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
  ]
}
```

:::

<!-- reference:end -->
