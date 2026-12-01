# Statut

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

## Lister les statuts

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/Statut \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/selection/$metadata#Statut",
  "value": [
    {
      "Id": 2097397,
      "Nom": "",
      "Code": "",
      "IdLink": 0,
      "Type": "Admission",
      "Ref": ""
    }
  ]
}
```

:::

## Récupérer un statut avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/Statut/2097397 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/selection/$metadata#Statut/$entity",
  "Id": 2097397,
  "Nom": "",
  "Code": "",
  "IdLink": 0,
  "Type": "Admission",
  "Ref": ""
}
```

:::

## Créer un statut

### Champs particuliers

#### `Type`

Type de statut. `Admission` par défaut : omis dans une modification, remis à `Admission`.

### Données obligatoires

- `Code`, code de la ressource
- `Nom`, nom ou libellé de la ressource

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/Statut \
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
  "@odata.context": "https://myapi.aimaira.net/GraphV1/selection/$metadata#Statut/$entity",
  "Id": 2097397,
  "Nom": "Nom",
  "Code": "CODE",
  "IdLink": 0,
  "Type": "Admission",
  "Ref": ""
}
```

:::

## Modifier un statut

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/Statut/2097397 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "Nom",
  "Code": "CODE",
  "IdLink": 0,
  "Type": "Admission",
  "Ref": ""
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/selection/$metadata#Statut/$entity",
  "Id": 2097397,
  "Nom": "Nom",
  "Code": "CODE",
  "IdLink": 0,
  "Type": "Admission",
  "Ref": ""
}
```

:::

## Supprimer un statut

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/Statut/2097397 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
