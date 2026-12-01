# Détail de prestation

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

## Récupérer un détail de prestation avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/DetailPrestation/2803931 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#DetailPrestation/$entity",
  "Id": 2803931,
  "Nom": "",
  "Code": "",
  "MontantHT": 0,
  "Date": null,
  "CreditON": false,
  "Compte": "",
  "CodeAnalytique": "",
  "PrestationId": 0,
  "PeriodeId": null
}
```

:::

## Créer un détail de prestation

### Champs particuliers

#### `MontantHT`

Montant hors taxes du détail. Doit être positif ou nul.

### Données obligatoires

- `PrestationId`, identifiant de la prestation *(voir [Prestation](/reference/ressources/finance/prestation))*

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/DetailPrestation \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "PrestationId": 2524007
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#DetailPrestation/$entity",
  "Id": 2803931,
  "Nom": "",
  "Code": "",
  "MontantHT": 0,
  "Date": null,
  "CreditON": false,
  "Compte": "",
  "CodeAnalytique": "",
  "PrestationId": 2524007,
  "PeriodeId": null
}
```

:::

## Modifier un détail de prestation

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/DetailPrestation/2803931 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "",
  "Code": "",
  "MontantHT": 0,
  "Date": null,
  "CreditON": false,
  "Compte": "",
  "CodeAnalytique": "",
  "PrestationId": 2524007,
  "PeriodeId": null
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#DetailPrestation/$entity",
  "Id": 2803931,
  "Nom": "",
  "Code": "",
  "MontantHT": 0,
  "Date": null,
  "CreditON": false,
  "Compte": "",
  "CodeAnalytique": "",
  "PrestationId": 2524007,
  "PeriodeId": null
}
```

:::

## Supprimer un détail de prestation

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/DetailPrestation/2803931 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
