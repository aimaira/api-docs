# Export de virements

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

## Récupérer un export de virements avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/SessionExportVirement/2683729 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#SessionExportVirement/$entity",
  "Id": 2683729,
  "Nom": "",
  "Code": "",
  "EntiteJuridiqueId": 0,
  "IBAN": "",
  "ICS": "",
  "Adresse": "",
  "CP": "",
  "Ville": "",
  "BIC": "",
  "Pays": "",
  "Reference": "",
  "DateOperation": null,
  "DateGeneration": null
}
```

:::

## Créer un export de virements

### Données obligatoires

- `EntiteJuridiqueId`, identifiant du campus émetteur des virements *(voir [Campus](/reference/ressources/core/campus))*
- `DateOperation`, date d'opération des virements

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/SessionExportVirement \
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
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#SessionExportVirement/$entity",
  "Id": 2683729,
  "Nom": "",
  "Code": "",
  "EntiteJuridiqueId": 2064583,
  "IBAN": "",
  "ICS": "",
  "Adresse": "",
  "CP": "",
  "Ville": "",
  "BIC": "",
  "Pays": "",
  "Reference": "",
  "DateOperation": "2026-09-01T08:00:00+02:00",
  "DateGeneration": null
}
```

:::

## Modifier un export de virements

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/SessionExportVirement/2683729 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "",
  "Code": "",
  "EntiteJuridiqueId": 2064583,
  "IBAN": "",
  "ICS": "",
  "Adresse": "",
  "CP": "",
  "Ville": "",
  "BIC": "",
  "Pays": "",
  "Reference": "",
  "DateOperation": "2026-09-01T08:00:00+02:00",
  "DateGeneration": null
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#SessionExportVirement/$entity",
  "Id": 2683729,
  "Nom": "",
  "Code": "",
  "EntiteJuridiqueId": 2064583,
  "IBAN": "",
  "ICS": "",
  "Adresse": "",
  "CP": "",
  "Ville": "",
  "BIC": "",
  "Pays": "",
  "Reference": "",
  "DateOperation": "2026-09-01T08:00:00+02:00",
  "DateGeneration": null
}
```

:::

## Supprimer un export de virements

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/SessionExportVirement/2683729 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
