# Export comptable

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

## Récupérer un export comptable avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/SessionExportCompta/2752225 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#SessionExportCompta/$entity",
  "Id": 2752225,
  "Nom": "",
  "Code": "",
  "EntiteJuridiqueId": 0,
  "Piece": "",
  "Date": null,
  "ForceDate": false,
  "RegroupementContrePartie": false,
  "JAVente": "",
  "StatusId": null,
  "TypeExportComptaId": null,
  "DateGeneration": "0001-01-01T00:00:00Z",
  "EmailDemandeur": "",
  "Workflow": "",
  "UneFactureParLigne": true
}
```

:::

## Créer un export comptable

### Champs particuliers

#### `EntiteJuridiqueId`

Identifiant de l'entité juridique (société de facturation) de l'export. Absent en modification : l'entité juridique n'est pas modifiée.

#### `StatusId`

Statut de génération de l'export. Toujours vide. Ignoré en écriture.

#### `TypeExportComptaId`

Toujours vide. Ignoré en écriture.

### Données obligatoires

- `EntiteJuridiqueId`, identifiant de l'entité juridique (société de facturation) de l'export
- `Date`

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/SessionExportCompta \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "EntiteJuridiqueId": 2064583,
  "Date": "2026-09-01T08:00:00+02:00"
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#SessionExportCompta/$entity",
  "Id": 2752225,
  "Nom": "",
  "Code": "",
  "EntiteJuridiqueId": 2064583,
  "Piece": "",
  "Date": "2026-09-01T08:00:00+02:00",
  "ForceDate": false,
  "RegroupementContrePartie": false,
  "JAVente": "",
  "StatusId": null,
  "TypeExportComptaId": null,
  "DateGeneration": "0001-01-01T00:00:00Z",
  "EmailDemandeur": "",
  "Workflow": "",
  "UneFactureParLigne": true
}
```

:::

## Modifier un export comptable

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/SessionExportCompta/2752225 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "",
  "Code": "",
  "EntiteJuridiqueId": 2064583,
  "Piece": "",
  "Date": "2026-09-01T08:00:00+02:00",
  "ForceDate": false,
  "RegroupementContrePartie": false,
  "JAVente": "",
  "StatusId": null,
  "TypeExportComptaId": null,
  "DateGeneration": "0001-01-01T00:00:00Z",
  "EmailDemandeur": "",
  "Workflow": "",
  "UneFactureParLigne": true
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#SessionExportCompta/$entity",
  "Id": 2752225,
  "Nom": "",
  "Code": "",
  "EntiteJuridiqueId": 2064583,
  "Piece": "",
  "Date": "2026-09-01T08:00:00+02:00",
  "ForceDate": false,
  "RegroupementContrePartie": false,
  "JAVente": "",
  "StatusId": null,
  "TypeExportComptaId": null,
  "DateGeneration": "0001-01-01T00:00:00Z",
  "EmailDemandeur": "",
  "Workflow": "",
  "UneFactureParLigne": true
}
```

:::

## Supprimer un export comptable

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/SessionExportCompta/2752225 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
