# Lien entre un `Client` et une `Affaire`

`ClientPourAffaire` est l’entité qui représente la relation entre un [`Client`][client] et une [`Affaire`][affaire].

Afin d’indiquer qu’un `Client` est le répondant financier pour une `Affaire`, il faut utiliser le champ `Principal`.

## Récupérer l’identifiant de l’affaire

Afin de créer un `ClientPourAffaire`, il vous faudra un `AffaireId` et un `ClientId`.

Dans la plupart des cas, l’`AffaireId` sera récupéré depuis une [`Inscription`][inscription] ou un [`Dossier`][dossier].
Ces deux entités portent un champ `AffaireId` avec la valeur nécessaire. 

## Créer un `ClientPourAffaire`

### Données obligatoires

- `AffaireId`
- `ClientId`

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/ClientPourAffaire \
    --request POST \
    --header 'Content-Type: application/json' \
    --data '{
    "AffaireId": 1234567,
    "ClientId": 7654321,
    "Principal": true
}' \
    -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#ClientPourAffaire/$entity",
  "Id": 1234568,
  "Nom": "",
  "Code": "",
  "AffaireId": 1234567,
  "ClientId": 7654321,
  "Principal": true,
  "Contentieux": false,
  "HorsReleve": false,
  "SituationParticuliere": false,
  "Solde": null,
  "TauxTVA": 0.0,
  "NotePourFactureId": 0,
  "ApprenantId": 0,
  "EntiteJuridiqueId": null,
  "Relance": false
}
```

:::

[client]: /reference/ressources/finance/client
[affaire]: /reference/ressources/finance/affaire
[inscription]: /reference/ressources/inscription/inscription
[dossier]: /reference/ressources/admission/dossier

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

<!-- reference:end -->
