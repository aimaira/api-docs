# Type de contrat d’apprentissage

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

## Lister les types de contrat d’apprentissage

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/TypeContratApprentissage \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#TypeContratApprentissage",
  "value": [
    {
      "Id": 2562912,
      "Nom": "",
      "Code": "",
      "LibelleExterne": ""
    }
  ]
}
```

:::

## Récupérer un type de contrat d’apprentissage avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/TypeContratApprentissage/2562912 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#TypeContratApprentissage/$entity",
  "Id": 2562912,
  "Nom": "",
  "Code": "",
  "LibelleExterne": ""
}
```

:::

## Créer un type de contrat d’apprentissage

### Données obligatoires

- `Nom`, nom ou libellé de la ressource
- `Code`, code de la ressource

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/TypeContratApprentissage \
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
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#TypeContratApprentissage/$entity",
  "Id": 2562912,
  "Nom": "Nom",
  "Code": "CODE",
  "LibelleExterne": ""
}
```

:::

## Modifier un type de contrat d’apprentissage

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/TypeContratApprentissage/2562912 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "Nom",
  "Code": "CODE",
  "LibelleExterne": ""
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#TypeContratApprentissage/$entity",
  "Id": 2562912,
  "Nom": "Nom",
  "Code": "CODE",
  "LibelleExterne": ""
}
```

:::

## Supprimer un type de contrat d’apprentissage

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/TypeContratApprentissage/2562912 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
