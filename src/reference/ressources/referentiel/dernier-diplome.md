# Dernier diplôme

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

## Lister les derniers diplômes

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/DernierDiplome \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#DernierDiplome",
  "value": [
    {
      "Id": 2367532,
      "Nom": "",
      "Code": ""
    }
  ]
}
```

:::

## Récupérer un dernier diplôme avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/DernierDiplome/2367532 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#DernierDiplome/$entity",
  "Id": 2367532,
  "Nom": "",
  "Code": ""
}
```

:::

## Créer un dernier diplôme

### Données obligatoires

- `Nom`, nom ou libellé de la ressource

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/DernierDiplome \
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
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#DernierDiplome/$entity",
  "Id": 2367532,
  "Nom": "Nom",
  "Code": ""
}
```

:::

## Modifier un dernier diplôme

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/DernierDiplome/2367532 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "Nom",
  "Code": ""
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#DernierDiplome/$entity",
  "Id": 2367532,
  "Nom": "Nom",
  "Code": ""
}
```

:::

## Supprimer un dernier diplôme

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/DernierDiplome/2367532 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
