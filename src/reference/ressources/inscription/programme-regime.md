# Liaison entre un programme et le régime de l’apprenant

L’entité `ProgrammeRegime` représente la liaison entre un [`Programme`](/reference/ressources/core/programme) et un [`RegimeInscription`](/reference/ressources/inscription/regime-de-l-apprenant). Elle porte également
la liaison vers la [société de facturation](/reference/ressources/finance/societe-de-facturation) et le taux de TVA associé au programme.

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

## Lister les liaisons entre un programme et un régime

Le filtre sur le programme est obligatoire : `$filter=ProgrammeId eq 1234567`. Sans lui, la liste est vide.

::: code-group

```bash [cURL]
curl 'https://myapi.aimaira.net/GraphV1/ProgrammeRegime?$filter=ProgrammeId%20eq%202619888' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#ProgrammeRegime",
  "value": [
    {
      "Id": 2674154,
      "Nom": "",
      "Code": "",
      "EntiteJuridiqueId": 0,
      "ProgrammeId": 0,
      "RegimeInscriptionId": 0,
      "TauxTVA": null
    }
  ]
}
```

:::

## Récupérer une liaison entre un programme et un régime avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/ProgrammeRegime/2674154 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#ProgrammeRegime/$entity",
  "Id": 2674154,
  "Nom": "",
  "Code": "",
  "EntiteJuridiqueId": 0,
  "ProgrammeId": 0,
  "RegimeInscriptionId": 0,
  "TauxTVA": null
}
```

:::

## Créer une liaison entre un programme et un régime

### Champs particuliers

#### `TauxTVA`

Taux de TVA appliqué. Fraction décimale (`0.2` pour 20 %), enregistrée avec deux décimales au plus.

### Données obligatoires

- `Nom`, nom ou libellé de la ressource
- `EntiteJuridiqueId`, identifiant de la société de facturation cible *(voir [Campus](/reference/ressources/core/campus))*
- `ProgrammeId`, identifiant du programme lié au régime *(voir [Programme](/reference/ressources/core/programme))*
- `RegimeInscriptionId`, identifiant du régime de l'apprenant *(voir [Régime de l’apprenant](/reference/ressources/inscription/regime-de-l-apprenant))*
- `TauxTVA`, taux de TVA appliqué

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/ProgrammeRegime \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "Nom",
  "EntiteJuridiqueId": 2064583,
  "ProgrammeId": 2619888,
  "RegimeInscriptionId": 2573417,
  "TauxTVA": 10
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#ProgrammeRegime/$entity",
  "Id": 2674154,
  "Nom": "Nom",
  "Code": "",
  "EntiteJuridiqueId": 2064583,
  "ProgrammeId": 2619888,
  "RegimeInscriptionId": 2573417,
  "TauxTVA": 10
}
```

:::

## Modifier une liaison entre un programme et un régime

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/ProgrammeRegime/2674154 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "Nom",
  "Code": "",
  "EntiteJuridiqueId": 2064583,
  "ProgrammeId": 2619888,
  "RegimeInscriptionId": 2573417,
  "TauxTVA": 10
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#ProgrammeRegime/$entity",
  "Id": 2674154,
  "Nom": "Nom",
  "Code": "",
  "EntiteJuridiqueId": 2064583,
  "ProgrammeId": 2619888,
  "RegimeInscriptionId": 2573417,
  "TauxTVA": 10
}
```

:::

## Supprimer une liaison entre un programme et un régime

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/ProgrammeRegime/2674154 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
