# Parcours

## Récupérer un parcours avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Parcours/2215168
    -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Parcours/$entity",
  "Id": 2215168,
  "Nom": "23-26 Parcours",
  "Code": "",
  "ProgrammeId": 2215158
}
```

:::

## Lister les périodes du parcours

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Parcours/2215168?$expand=ParcoursPeriodes
    -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Parcours(ParcoursPeriodes())/$entity",
  "Id": 2215168,
  "Nom": "23-26 Parcours",
  "Code": "",
  "ProgrammeId": 2215158,
  "ParcoursPeriodes": [
    {
      "Id": 2215169,
      "Nom": "2023/2024",
      "Code": "",
      "ParcoursId": 2215168,
      "PeriodeId": 1326,
      "AnneeScolaire": 1,
      "LibellePeriode": "2023/2024",
      "Debut": "2023-09-01T00:00:00+02:00",
      "Fin": "2024-08-31T00:00:00+02:00",
      "LibellePeriodeSpecifique": "",
      "SpecialiteId": 0
    },
    {
      "Id": 2215170,
      "Nom": "2024/2025",
      "Code": "",
      "ParcoursId": 2215168,
      "PeriodeId": 1327,
      "AnneeScolaire": 2,
      "LibellePeriode": "2024/2025",
      "Debut": "2024-09-01T00:00:00+02:00",
      "Fin": "2025-08-31T00:00:00+02:00",
      "LibellePeriodeSpecifique": "",
      "SpecialiteId": 0
    },
    {
      "Id": 2215171,
      "Nom": "2025/2026",
      "Code": "",
      "ParcoursId": 2215168,
      "PeriodeId": 2215069,
      "AnneeScolaire": 3,
      "LibellePeriode": "2025/2026",
      "Debut": "2025-09-01T00:00:00+02:00",
      "Fin": "2026-08-31T00:00:00+02:00",
      "LibellePeriodeSpecifique": "",
      "SpecialiteId": 0
    }
  ]
}
```

:::

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

::: info À savoir

Un enregistrement refusé renvoie un `Id` négatif (code d'erreur), pas -1.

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

<!-- reference:end -->
