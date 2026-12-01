# Type de concours

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

## Récupérer un type de concours avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/TypeConcours/2543600 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/selection/$metadata#TypeConcours/$entity",
  "Id": 2543600,
  "Nom": "",
  "Code": "",
  "IdLink": 0,
  "CodeDroit": "",
  "EcoleId": 0,
  "ChoixSession": false,
  "ChoixCreneau": false,
  "ChoixHoraire": false,
  "MasquerCreneau": false,
  "MasquerOrganisation": false,
  "UrlAPI": "",
  "Delai": null,
  "NbHeuresDelaisNotation": 0
}
```

:::

## Créer un type de concours

### Champs particuliers

#### `NbHeuresDelaisNotation`

Délai de notation accordé au jury, en heures. Omis dans une modification, remis à 0.

### Données obligatoires

- `Code`, code de la ressource
- `Nom`, nom ou libellé de la ressource

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/TypeConcours \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "Code": "CODE",
  "Nom": "Nom"
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/selection/$metadata#TypeConcours/$entity",
  "Id": 2543600,
  "Nom": "Nom",
  "Code": "CODE",
  "IdLink": 0,
  "CodeDroit": "",
  "EcoleId": 0,
  "ChoixSession": false,
  "ChoixCreneau": false,
  "ChoixHoraire": false,
  "MasquerCreneau": false,
  "MasquerOrganisation": false,
  "UrlAPI": "",
  "Delai": null,
  "NbHeuresDelaisNotation": 0
}
```

:::

## Modifier un type de concours

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/TypeConcours/2543600 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "Nom",
  "Code": "CODE",
  "IdLink": 0,
  "CodeDroit": "",
  "EcoleId": 0,
  "ChoixSession": false,
  "ChoixCreneau": false,
  "ChoixHoraire": false,
  "MasquerCreneau": false,
  "MasquerOrganisation": false,
  "UrlAPI": "",
  "Delai": null,
  "NbHeuresDelaisNotation": 0
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/selection/$metadata#TypeConcours/$entity",
  "Id": 2543600,
  "Nom": "Nom",
  "Code": "CODE",
  "IdLink": 0,
  "CodeDroit": "",
  "EcoleId": 0,
  "ChoixSession": false,
  "ChoixCreneau": false,
  "ChoixHoraire": false,
  "MasquerCreneau": false,
  "MasquerOrganisation": false,
  "UrlAPI": "",
  "Delai": null,
  "NbHeuresDelaisNotation": 0
}
```

:::

## Supprimer un type de concours

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/TypeConcours/2543600 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
