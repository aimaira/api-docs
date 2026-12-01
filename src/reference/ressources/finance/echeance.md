# Échéance

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

## Récupérer une échéance avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Echeance/1234567 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Echeance/$entity",
  "Id": 1234567,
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
  "MontantHT": 0,
  "Date": "2026-09-01T00:00:00+02:00",
  "ModalitePourPrestationId": 1234567
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Echeance/$entity",
  "Id": 1234567,
  "Nom": "",
  "Code": "",
  "MontantHT": 0,
  "Date": "2026-09-01T00:00:00+02:00",
  "CreditON": false,
  "Compte": "",
  "CodeAnalytique": "",
  "ModalitePourPrestationId": 1234567,
  "LibellePeriode": "",
  "Debut": null,
  "Fin": null
}
```

:::

## Modifier une échéance

Comme pour toute autre mise à jour de données, [cette mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees) s’applique.

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Echeance/1234567 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "MontantHT": 0,
  "Date": "2026-09-01T00:00:00+02:00",
  "ModalitePourPrestationId": 1234567
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Echeance/$entity",
  "Id": 1234567,
  "Nom": "",
  "Code": "",
  "MontantHT": 0,
  "Date": "2026-09-01T00:00:00+02:00",
  "CreditON": false,
  "Compte": "",
  "CodeAnalytique": "",
  "ModalitePourPrestationId": 1234567,
  "LibellePeriode": "",
  "Debut": null,
  "Fin": null
}
```

:::

## Supprimer une échéance

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Echeance/1234567 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
