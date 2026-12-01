# Modalité de paiement d’une prestation

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

## Récupérer une modalité de paiement d’une prestation avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/ModalitePourPrestation/2618823 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#ModalitePourPrestation/$entity",
  "Id": 2618823,
  "Nom": "",
  "Code": "",
  "PrestationId": 0,
  "ModalitePaiementId": 0,
  "TypePaiementId": 0,
  "Total": 0,
  "TotalRemisesFrais": 0,
  "Acompte": null
}
```

:::

## Créer une modalité de paiement d’une prestation

### Champs particuliers

#### `Total`

Montant total de la prestation selon cette modalité. Lecture seule.

#### `TotalRemisesFrais`

Total des remises et frais de la modalité. Calculé par le serveur. Lecture seule.

### Données obligatoires

- `PrestationId`, identifiant de la prestation *(voir [Prestation](/reference/ressources/finance/prestation))*
- `ModalitePaiementId`, identifiant de la modalité de paiement *(voir [Modalité de paiement](/reference/ressources/finance/modalite-de-paiement))*
- `TypePaiementId`, identifiant du type de paiement *(voir [Type de paiement](/reference/ressources/finance/type-de-paiement))*

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/ModalitePourPrestation \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "PrestationId": 2524007,
  "ModalitePaiementId": 2578666,
  "TypePaiementId": 2129229
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#ModalitePourPrestation/$entity",
  "Id": 2618823,
  "Nom": "",
  "Code": "",
  "PrestationId": 2524007,
  "ModalitePaiementId": 2578666,
  "TypePaiementId": 2129229,
  "Total": 0,
  "TotalRemisesFrais": 0,
  "Acompte": null
}
```

:::

## Modifier une modalité de paiement d’une prestation

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/ModalitePourPrestation/2618823 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "",
  "Code": "",
  "PrestationId": 2524007,
  "ModalitePaiementId": 2578666,
  "TypePaiementId": 2129229,
  "Acompte": null
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#ModalitePourPrestation/$entity",
  "Id": 2618823,
  "Nom": "",
  "Code": "",
  "PrestationId": 2524007,
  "ModalitePaiementId": 2578666,
  "TypePaiementId": 2129229,
  "Total": 0,
  "TotalRemisesFrais": 0,
  "Acompte": null
}
```

:::

## Supprimer une modalité de paiement d’une prestation

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/ModalitePourPrestation/2618823 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
