# Épreuve d’une école

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

## Lister les épreuves des écoles

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/EpreuveEcole \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/selection/$metadata#EpreuveEcole",
  "value": [
    {
      "Id": 2177650,
      "Nom": "",
      "Code": "",
      "EpreuveId": 0,
      "EcoleId": 0,
      "TypeConcoursId": null,
      "Coefficient": 0
    }
  ]
}
```

:::

## Récupérer une épreuve d’une école avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/EpreuveEcole/2177650 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/selection/$metadata#EpreuveEcole/$entity",
  "Id": 2177650,
  "Nom": "",
  "Code": "",
  "EpreuveId": 0,
  "EcoleId": 0,
  "TypeConcoursId": null,
  "Coefficient": 0
}
```

:::

## Créer une épreuve d’une école

### Données obligatoires

- `EpreuveId`, identifiant de l'épreuve *(voir [Épreuve](/reference/ressources/selection/epreuve))*

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/EpreuveEcole \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "EpreuveId": 2338732
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/selection/$metadata#EpreuveEcole/$entity",
  "Id": 2177650,
  "Nom": "",
  "Code": "",
  "EpreuveId": 2338732,
  "EcoleId": 0,
  "TypeConcoursId": null,
  "Coefficient": 0
}
```

:::

## Modifier une épreuve d’une école

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/EpreuveEcole/2177650 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "",
  "Code": "",
  "EpreuveId": 2338732,
  "EcoleId": 0,
  "TypeConcoursId": null,
  "Coefficient": 0
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/selection/$metadata#EpreuveEcole/$entity",
  "Id": 2177650,
  "Nom": "",
  "Code": "",
  "EpreuveId": 2338732,
  "EcoleId": 0,
  "TypeConcoursId": null,
  "Coefficient": 0
}
```

:::

## Supprimer une épreuve d’une école

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/EpreuveEcole/2177650 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
