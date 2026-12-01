# Ligne de prélèvement

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

## Récupérer une ligne de prélèvement avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/LignePrelevement/2235617 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#LignePrelevement/$entity",
  "Id": 2235617,
  "Nom": "",
  "Code": "",
  "IBAN": "",
  "ICS": "",
  "BIC": "",
  "Reference": "",
  "RUM": "",
  "DateRUM": null,
  "First": false,
  "Montant": 0,
  "NomDebiteur": "",
  "BalanceClientId": 0,
  "SessionExportPrelevementId": 0
}
```

:::

## Créer une ligne de prélèvement

### Champs particuliers

#### `ICS`

Identifiant créancier SEPA (ICS). Lecture seule.

### Données obligatoires

- `Montant`, montant prélevé
- `SessionExportPrelevementId`, identifiant de l'export de prélèvements *(voir [Export de prélèvements](/reference/ressources/finance/export-de-prelevements))*

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/LignePrelevement \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "Montant": 10,
  "SessionExportPrelevementId": 2832905
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#LignePrelevement/$entity",
  "Id": 2235617,
  "Nom": "",
  "Code": "",
  "IBAN": "",
  "ICS": "",
  "BIC": "",
  "Reference": "",
  "RUM": "",
  "DateRUM": null,
  "First": false,
  "Montant": 10,
  "NomDebiteur": "",
  "BalanceClientId": 0,
  "SessionExportPrelevementId": 2832905
}
```

:::

## Modifier une ligne de prélèvement

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/LignePrelevement/2235617 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "",
  "Code": "",
  "IBAN": "",
  "BIC": "",
  "Reference": "",
  "RUM": "",
  "DateRUM": null,
  "First": false,
  "Montant": 10,
  "NomDebiteur": "",
  "BalanceClientId": 0,
  "SessionExportPrelevementId": 2832905
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#LignePrelevement/$entity",
  "Id": 2235617,
  "Nom": "",
  "Code": "",
  "IBAN": "",
  "ICS": "",
  "BIC": "",
  "Reference": "",
  "RUM": "",
  "DateRUM": null,
  "First": false,
  "Montant": 10,
  "NomDebiteur": "",
  "BalanceClientId": 0,
  "SessionExportPrelevementId": 2832905
}
```

:::

## Supprimer une ligne de prélèvement

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/LignePrelevement/2235617 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
