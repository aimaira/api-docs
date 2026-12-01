# Type de convention d’un programme

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

## Lister les types de convention des programmes

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/ProgrammeTypeConvention \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#ProgrammeTypeConvention",
  "value": [
    {
      "Id": 2324074,
      "Nom": "",
      "Code": "",
      "ProgrammeId": 0,
      "TypeConventionId": 0,
      "EntiteJuridiqueId": 0,
      "TauxTva": null
    }
  ]
}
```

:::

## Récupérer un type de convention d’un programme avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/ProgrammeTypeConvention/2324074 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#ProgrammeTypeConvention/$entity",
  "Id": 2324074,
  "Nom": "",
  "Code": "",
  "ProgrammeId": 0,
  "TypeConventionId": 0,
  "EntiteJuridiqueId": 0,
  "TauxTva": null
}
```

:::

## Créer un type de convention d’un programme

### Données obligatoires

- `ProgrammeId`, identifiant du programme *(voir [Programme](/reference/ressources/core/programme))*
- `TypeConventionId`, identifiant du type de convention *(voir [Type de convention](/reference/ressources/relation-entreprise/type-de-convention))*

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/ProgrammeTypeConvention \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "ProgrammeId": 2619888,
  "TypeConventionId": 2505879
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#ProgrammeTypeConvention/$entity",
  "Id": 2324074,
  "Nom": "",
  "Code": "",
  "ProgrammeId": 2619888,
  "TypeConventionId": 2505879,
  "EntiteJuridiqueId": 0,
  "TauxTva": null
}
```

:::

## Modifier un type de convention d’un programme

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/ProgrammeTypeConvention/2324074 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "",
  "Code": "",
  "ProgrammeId": 2619888,
  "TypeConventionId": 2505879,
  "EntiteJuridiqueId": 0,
  "TauxTva": null
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#ProgrammeTypeConvention/$entity",
  "Id": 2324074,
  "Nom": "",
  "Code": "",
  "ProgrammeId": 2619888,
  "TypeConventionId": 2505879,
  "EntiteJuridiqueId": 0,
  "TauxTva": null
}
```

:::

## Supprimer un type de convention d’un programme

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/ProgrammeTypeConvention/2324074 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
