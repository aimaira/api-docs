# Export de prélèvements

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

## Récupérer un export de prélèvements avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/SessionExportPrelevement/2741604 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#SessionExportPrelevement/$entity",
  "Id": 2741604,
  "Nom": "",
  "Code": "",
  "EntiteJuridiqueId": 0,
  "IBAN": "",
  "ICS": "",
  "EntNom": "",
  "EntAdresse": "",
  "EntCP": "",
  "EntVille": "",
  "BIC": "",
  "EntPays": "",
  "Reference": "",
  "DateOperation": null,
  "DateGeneration": null,
  "OperationSEPAId": null
}
```

:::

## Créer un export de prélèvements

### Champs particuliers

#### `EntiteJuridiqueId`

Identifiant de l'entité juridique (société de facturation) de l'export. Absent en modification : l'entité juridique n'est pas modifiée.

#### `OperationSEPAId`

Type d'opération SEPA (prélèvement ou virement). Toujours vide. Ignoré en écriture.

### Données obligatoires

- `EntiteJuridiqueId`, identifiant de l'entité juridique (société de facturation) de l'export
- `DateOperation`, date d'exécution des prélèvements

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/SessionExportPrelevement \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "EntiteJuridiqueId": 2064583,
  "DateOperation": "2026-09-01T08:00:00+02:00"
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#SessionExportPrelevement/$entity",
  "Id": 2741604,
  "Nom": "",
  "Code": "",
  "EntiteJuridiqueId": 2064583,
  "IBAN": "",
  "ICS": "",
  "EntNom": "",
  "EntAdresse": "",
  "EntCP": "",
  "EntVille": "",
  "BIC": "",
  "EntPays": "",
  "Reference": "",
  "DateOperation": "2026-09-01T08:00:00+02:00",
  "DateGeneration": null,
  "OperationSEPAId": null
}
```

:::

## Modifier un export de prélèvements

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/SessionExportPrelevement/2741604 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "",
  "Code": "",
  "EntiteJuridiqueId": 2064583,
  "IBAN": "",
  "ICS": "",
  "EntNom": "",
  "EntAdresse": "",
  "EntCP": "",
  "EntVille": "",
  "BIC": "",
  "EntPays": "",
  "Reference": "",
  "DateOperation": "2026-09-01T08:00:00+02:00",
  "DateGeneration": null,
  "OperationSEPAId": null
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#SessionExportPrelevement/$entity",
  "Id": 2741604,
  "Nom": "",
  "Code": "",
  "EntiteJuridiqueId": 2064583,
  "IBAN": "",
  "ICS": "",
  "EntNom": "",
  "EntAdresse": "",
  "EntCP": "",
  "EntVille": "",
  "BIC": "",
  "EntPays": "",
  "Reference": "",
  "DateOperation": "2026-09-01T08:00:00+02:00",
  "DateGeneration": null,
  "OperationSEPAId": null
}
```

:::

## Supprimer un export de prélèvements

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/SessionExportPrelevement/2741604 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
