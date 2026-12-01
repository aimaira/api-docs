# Session de rattrapage

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

## Récupérer une session de rattrapage avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/SessionRattrapage/2574288 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#SessionRattrapage/$entity",
  "Id": 2574288,
  "Nom": "",
  "Code": "",
  "CoursId": 0,
  "Date": null,
  "RattrapagePublie": false
}
```

:::

## Créer une session de rattrapage

### Données obligatoires

- `Nom`, nom ou libellé de la ressource
- `CoursId`, identifiant du cours rattrapé *(voir [Cours](/reference/ressources/pedagogie/cours))*

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/SessionRattrapage \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "Nom",
  "CoursId": 2058904
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#SessionRattrapage/$entity",
  "Id": 2574288,
  "Nom": "Nom",
  "Code": "",
  "CoursId": 2058904,
  "Date": null,
  "RattrapagePublie": false
}
```

:::

## Modifier une session de rattrapage

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/SessionRattrapage/2574288 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "Nom",
  "Code": "",
  "CoursId": 2058904,
  "Date": null,
  "RattrapagePublie": false
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#SessionRattrapage/$entity",
  "Id": 2574288,
  "Nom": "Nom",
  "Code": "",
  "CoursId": 2058904,
  "Date": null,
  "RattrapagePublie": false
}
```

:::

## Supprimer une session de rattrapage

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/SessionRattrapage/2574288 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
