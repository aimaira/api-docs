# Niveau du public

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

::: info À savoir

Le `Code` tient sur un seul caractère.

:::

## Lister les niveaux du public

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/NiveauPublic \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#NiveauPublic",
  "value": [
    {
      "Id": 2358286,
      "Nom": "",
      "Code": ""
    }
  ]
}
```

:::

## Récupérer un niveau du public avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/NiveauPublic/2358286 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#NiveauPublic/$entity",
  "Id": 2358286,
  "Nom": "",
  "Code": ""
}
```

:::

## Créer un niveau du public

### Données obligatoires

- `Nom`, nom ou libellé de la ressource
- `Code`, code de la ressource

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/NiveauPublic \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "Nom",
  "Code": "A"
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#NiveauPublic/$entity",
  "Id": 2358286,
  "Nom": "Nom",
  "Code": "A"
}
```

:::

## Modifier un niveau du public

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/NiveauPublic/2358286 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "Nom",
  "Code": "A"
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#NiveauPublic/$entity",
  "Id": 2358286,
  "Nom": "Nom",
  "Code": "A"
}
```

:::

## Supprimer un niveau du public

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/NiveauPublic/2358286 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
