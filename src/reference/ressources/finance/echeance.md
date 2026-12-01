# Échéance

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

## Récupérer une échéance avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Echeance/2494421 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Echeance/$entity",
  "Id": 2494421,
  "Nom": "",
  "Code": "",
  "MontantHT": 0,
  "Date": null,
  "CreditON": false,
  "Compte": "",
  "CodeAnalytique": "",
  "ModalitePourPrestationId": 0,
  "LibellePeriode": "",
  "Debut": null,
  "Fin": null
}
```

:::

## Créer une échéance

### Champs particuliers

#### `MontantHT`

Montant hors taxes de l'échéance. Doit être strictement positif.

### Données obligatoires

- `MontantHT`, montant hors taxes de l'échéance
- `Date`, date de l'échéance
- `ModalitePourPrestationId`, identifiant de la modalité de paiement de la prestation

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Echeance \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "MontantHT": 10,
  "Date": "2026-09-01T08:00:00+02:00",
  "ModalitePourPrestationId": 2497482,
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
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Echeance/$entity",
  "Id": 2494421,
  "Nom": "",
  "Code": "",
  "MontantHT": 10,
  "Date": "2026-09-01T08:00:00+02:00",
  "CreditON": false,
  "Compte": "",
  "CodeAnalytique": "",
  "ModalitePourPrestationId": 2497482,
  "LibellePeriode": "",
  "Debut": "2026-09-01T08:00:00+02:00",
  "Fin": "2026-09-01T10:00:00+02:00"
}
```

:::

## Modifier une échéance

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Echeance/2494421 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "",
  "Code": "",
  "MontantHT": 10,
  "Date": "2026-09-01T08:00:00+02:00",
  "CreditON": false,
  "Compte": "",
  "CodeAnalytique": "",
  "ModalitePourPrestationId": 2497482,
  "LibellePeriode": "",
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
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Echeance/$entity",
  "Id": 2494421,
  "Nom": "",
  "Code": "",
  "MontantHT": 10,
  "Date": "2026-09-01T08:00:00+02:00",
  "CreditON": false,
  "Compte": "",
  "CodeAnalytique": "",
  "ModalitePourPrestationId": 2497482,
  "LibellePeriode": "",
  "Debut": "2026-09-01T08:00:00+02:00",
  "Fin": "2026-09-01T10:00:00+02:00"
}
```

:::

## Supprimer une échéance

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Echeance/2494421 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
