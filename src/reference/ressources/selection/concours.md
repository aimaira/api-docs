# Concours

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

## Lister les concours

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/Concours \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/selection/$metadata#Concours",
  "value": [
    {
      "Code": "",
      "Nom": "",
      "LibelleExterne": "",
      "Annee": "",
      "TypeConcoursId": 0,
      "Archive": false,
      "Id": 1234567
    }
  ]
}
```

:::

## Récupérer un concours avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/Concours/1234567 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/selection/$metadata#Concours/$entity",
  "Code": "",
  "Nom": "",
  "LibelleExterne": "",
  "Annee": "",
  "TypeConcoursId": 0,
  "Archive": false,
  "Id": 1234567
}
```

:::

## Créer un concours

### Champs particuliers

#### `Archive`

Indique si le concours est archivé. Omis dans une modification, remis à `false` : le concours est alors désarchivé.

### Données obligatoires

- `Code`, code de la ressource
- `Nom`, nom ou libellé de la ressource

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/Concours \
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
  "@odata.context": "https://myapi.aimaira.net/GraphV1/selection/$metadata#Concours/$entity",
  "Code": "CODE",
  "Nom": "Nom",
  "LibelleExterne": "",
  "Annee": "",
  "TypeConcoursId": 0,
  "Archive": false,
  "Id": 1234567
}
```

:::

## Modifier un concours

Comme pour toute autre mise à jour de données, [cette mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees) s’applique.

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/Concours/1234567 \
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
  "@odata.context": "https://myapi.aimaira.net/GraphV1/selection/$metadata#Concours/$entity",
  "Code": "CODE",
  "Nom": "Nom",
  "LibelleExterne": "",
  "Annee": "",
  "TypeConcoursId": 0,
  "Archive": false,
  "Id": 1234567
}
```

:::

## Supprimer un concours

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/Concours/1234567 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
