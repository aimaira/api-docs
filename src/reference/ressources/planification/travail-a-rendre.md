# Travail à rendre

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

## Récupérer un travail à rendre avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Travaux/2398638 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Travaux/$entity",
  "Id": 2398638,
  "Nom": "",
  "Code": "",
  "CoursId": 0,
  "GroupeId": 0,
  "TypeTravauxId": 0,
  "Date": null,
  "DescriptifId": 0,
  "SeanceId": 0,
  "DateDernierUpload": null
}
```

:::

## Créer un travail à rendre

### Données obligatoires

- `CoursId`, identifiant du cours du travail à rendre *(voir [Cours](/reference/ressources/pedagogie/cours))*
- `Date`, date du travail à rendre

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Travaux \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "CoursId": 2058904,
  "Date": "2026-09-01T08:00:00+02:00"
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Travaux/$entity",
  "Id": 2398638,
  "Nom": "",
  "Code": "",
  "CoursId": 2058904,
  "GroupeId": 0,
  "TypeTravauxId": 0,
  "Date": "2026-09-01T08:00:00+02:00",
  "DescriptifId": 0,
  "SeanceId": 0,
  "DateDernierUpload": null
}
```

:::

## Modifier un travail à rendre

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Travaux/2398638 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "",
  "Code": "",
  "CoursId": 2058904,
  "GroupeId": 0,
  "TypeTravauxId": 0,
  "Date": "2026-09-01T08:00:00+02:00",
  "DescriptifId": 0,
  "SeanceId": 0,
  "DateDernierUpload": null
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Travaux/$entity",
  "Id": 2398638,
  "Nom": "",
  "Code": "",
  "CoursId": 2058904,
  "GroupeId": 0,
  "TypeTravauxId": 0,
  "Date": "2026-09-01T08:00:00+02:00",
  "DescriptifId": 0,
  "SeanceId": 0,
  "DateDernierUpload": null
}
```

:::

## Supprimer un travail à rendre

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Travaux/2398638 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
