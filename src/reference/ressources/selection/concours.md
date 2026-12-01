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
      "Id": 2844496,
      "Nom": "",
      "Code": "",
      "LibelleExterne": "",
      "Annee": "",
      "TypeConcoursId": 0,
      "Archive": false
    }
  ]
}
```

:::

## Récupérer un concours avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/Concours/2844496 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/selection/$metadata#Concours/$entity",
  "Id": 2844496,
  "Nom": "",
  "Code": "",
  "LibelleExterne": "",
  "Annee": "",
  "TypeConcoursId": 0,
  "Archive": false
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
  "Id": 2844496,
  "Nom": "Nom",
  "Code": "CODE",
  "LibelleExterne": "",
  "Annee": "",
  "TypeConcoursId": 0,
  "Archive": false
}
```

:::

## Modifier un concours

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/Concours/2844496 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "Nom",
  "Code": "CODE",
  "LibelleExterne": "",
  "Annee": "",
  "TypeConcoursId": 0,
  "Archive": false
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/selection/$metadata#Concours/$entity",
  "Id": 2844496,
  "Nom": "Nom",
  "Code": "CODE",
  "LibelleExterne": "",
  "Annee": "",
  "TypeConcoursId": 0,
  "Archive": false
}
```

:::

## Supprimer un concours

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/Concours/2844496 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
