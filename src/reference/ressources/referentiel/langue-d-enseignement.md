# Langue d’enseignement

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

## Lister les langues d’enseignement

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/LangueEnseignement \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#LangueEnseignement",
  "value": [
    {
      "Id": 2230197,
      "Nom": "",
      "Code": "",
      "NomLg": ""
    }
  ]
}
```

:::

## Récupérer une langue d’enseignement avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/LangueEnseignement/2230197 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#LangueEnseignement/$entity",
  "Id": 2230197,
  "Nom": "",
  "Code": "",
  "NomLg": ""
}
```

:::

## Créer une langue d’enseignement

### Données obligatoires

- `Nom`, nom ou libellé de la ressource
- `Code`, code de la ressource

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/LangueEnseignement \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "Nom",
  "Code": "CODE"
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#LangueEnseignement/$entity",
  "Id": 2230197,
  "Nom": "Nom",
  "Code": "CODE",
  "NomLg": ""
}
```

:::

## Modifier une langue d’enseignement

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/LangueEnseignement/2230197 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "Nom",
  "Code": "CODE",
  "NomLg": ""
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#LangueEnseignement/$entity",
  "Id": 2230197,
  "Nom": "Nom",
  "Code": "CODE",
  "NomLg": ""
}
```

:::

## Supprimer une langue d’enseignement

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/LangueEnseignement/2230197 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
