# Niveau d’enseignement

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

::: info À savoir

Le `Code` tient sur un seul caractère.

:::

## Lister les niveaux d’enseignement

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/NiveauEnseignement \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#NiveauEnseignement",
  "value": [
    {
      "Id": 2300969,
      "Nom": "",
      "Code": ""
    }
  ]
}
```

:::

## Récupérer un niveau d’enseignement avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/NiveauEnseignement/2300969 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#NiveauEnseignement/$entity",
  "Id": 2300969,
  "Nom": "",
  "Code": ""
}
```

:::

## Créer un niveau d’enseignement

### Données obligatoires

- `Nom`, nom ou libellé de la ressource
- `Code`, code de la ressource

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/NiveauEnseignement \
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
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#NiveauEnseignement/$entity",
  "Id": 2300969,
  "Nom": "Nom",
  "Code": "A"
}
```

:::

## Modifier un niveau d’enseignement

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/NiveauEnseignement/2300969 \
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
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#NiveauEnseignement/$entity",
  "Id": 2300969,
  "Nom": "Nom",
  "Code": "A"
}
```

:::

## Supprimer un niveau d’enseignement

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/NiveauEnseignement/2300969 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
