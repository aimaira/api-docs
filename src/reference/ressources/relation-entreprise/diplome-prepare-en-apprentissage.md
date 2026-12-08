# Diplôme préparé en apprentissage

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

## Lister les diplômes préparés en apprentissage

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/DiplomeApprentissage \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#DiplomeApprentissage",
  "value": [
    {
      "Id": 2336447,
      "Nom": "",
      "Code": "",
      "LibelleExterne": "",
      "Niveau": 0
    }
  ]
}
```

:::

## Récupérer un diplôme préparé en apprentissage avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/DiplomeApprentissage/2336447 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#DiplomeApprentissage/$entity",
  "Id": 2336447,
  "Nom": "",
  "Code": "",
  "LibelleExterne": "",
  "Niveau": 0
}
```

:::

## Créer un diplôme préparé en apprentissage

### Données obligatoires

- `Nom`, nom ou libellé de la ressource

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/DiplomeApprentissage \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "Nom"
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#DiplomeApprentissage/$entity",
  "Id": 2336447,
  "Nom": "Nom",
  "Code": "",
  "LibelleExterne": "",
  "Niveau": 0
}
```

:::

## Modifier un diplôme préparé en apprentissage

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/DiplomeApprentissage/2336447 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "Nom",
  "Code": "",
  "LibelleExterne": "",
  "Niveau": 0
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#DiplomeApprentissage/$entity",
  "Id": 2336447,
  "Nom": "Nom",
  "Code": "",
  "LibelleExterne": "",
  "Niveau": 0
}
```

:::

## Supprimer un diplôme préparé en apprentissage

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/DiplomeApprentissage/2336447 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
