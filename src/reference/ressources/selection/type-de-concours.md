# Type de concours

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

## Récupérer un type de concours avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/TypeConcours/1234567 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/selection/$metadata#TypeConcours/$entity",
  "Code": "",
  "Nom": "",
  "IdLink": 0,
  "CodeDroit": "",
  "EcoleId": 0,
  "ChoixSession": false,
  "ChoixCreneau": false,
  "ChoixHoraire": false,
  "MasquerCreneau": false,
  "MasquerOrganisation": false,
  "UrlAPI": "",
  "Delai": 0,
  "NbHeuresDelaisNotation": 0,
  "Id": 1234567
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
  "Code": "CODE",
  "Nom": "Nom",
  "IdLink": 0,
  "CodeDroit": "",
  "EcoleId": 0,
  "ChoixSession": false,
  "ChoixCreneau": false,
  "ChoixHoraire": false,
  "MasquerCreneau": false,
  "MasquerOrganisation": false,
  "UrlAPI": "",
  "Delai": 0,
  "NbHeuresDelaisNotation": 0,
  "Id": 1234567
}
```

:::

## Modifier un type de concours

Comme pour toute autre mise à jour de données, [cette mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees) s’applique.

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/TypeConcours/1234567 \
  --request PUT \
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
  "Code": "CODE",
  "Nom": "Nom",
  "IdLink": 0,
  "CodeDroit": "",
  "EcoleId": 0,
  "ChoixSession": false,
  "ChoixCreneau": false,
  "ChoixHoraire": false,
  "MasquerCreneau": false,
  "MasquerOrganisation": false,
  "UrlAPI": "",
  "Delai": 0,
  "NbHeuresDelaisNotation": 0,
  "Id": 1234567
}
```

:::

## Supprimer un type de concours

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/TypeConcours/1234567 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
