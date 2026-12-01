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
      "Code": "",
      "Nom": "",
      "IdLink": 0,
      "Type": "Admission",
      "Ref": "",
      "Id": 1234567
    }
  ]
}
```

:::

## Récupérer un statut avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/Statut/1234567 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/selection/$metadata#Statut/$entity",
  "Code": "",
  "Nom": "",
  "IdLink": 0,
  "Type": "Admission",
  "Ref": "",
  "Id": 1234567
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
  "Code": "CODE",
  "Nom": "Nom",
  "IdLink": 0,
  "Type": "Admission",
  "Ref": "",
  "Id": 1234567
}
```

:::

## Modifier un statut

Comme pour toute autre mise à jour de données, [cette mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees) s’applique.

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/Statut/1234567 \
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
  "@odata.context": "https://myapi.aimaira.net/GraphV1/selection/$metadata#Statut/$entity",
  "Code": "CODE",
  "Nom": "Nom",
  "IdLink": 0,
  "Type": "Admission",
  "Ref": "",
  "Id": 1234567
}
```

:::

## Supprimer un statut

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/Statut/1234567 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
