# Parcours

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

::: info À savoir

Un enregistrement refusé renvoie un `Id` négatif (code d'erreur), pas -1.

Les périodes d'un parcours se lisent avec `$expand=ParcoursPeriodes`.

:::

## Lister les parcours

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Parcours \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Parcours",
  "value": [
    {
      "Id": 2667146,
      "Nom": "",
      "Code": "",
      "ProgrammeId": 0
    }
  ]
}
```

:::

## Récupérer un parcours avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Parcours/2667146 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Parcours/$entity",
  "Id": 2667146,
  "Nom": "",
  "Code": "",
  "ProgrammeId": 0
}
```

:::

## Créer un parcours

### Données obligatoires

- `Nom`, nom ou libellé de la ressource
- `ProgrammeId`, identifiant du programme auquel le parcours appartient *(voir [Programme](/reference/ressources/core/programme))*

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Parcours \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "Nom",
  "ProgrammeId": 2619888
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Parcours/$entity",
  "Id": 2667146,
  "Nom": "Nom",
  "Code": "",
  "ProgrammeId": 2619888
}
```

:::

## Modifier un parcours

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Parcours/2667146 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "Nom",
  "Code": "",
  "ProgrammeId": 2619888
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Parcours/$entity",
  "Id": 2667146,
  "Nom": "Nom",
  "Code": "",
  "ProgrammeId": 2619888
}
```

:::

## Supprimer un parcours

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Parcours/2667146 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

## Lister les séquences d'un parcours

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Parcours/2667146/ParcoursSequences \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#ParcoursSequence",
  "value": [
    {
      "Id": 2384099,
      "Nom": "",
      "Code": "",
      "ParcoursId": 0,
      "SequenceId": 0,
      "CodesGroupes": ""
    }
  ]
}
```

:::

<!-- reference:end -->
