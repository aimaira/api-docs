# Régime de l’apprenant

## Lister les régimes

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/RegimeInscription
    -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#RegimeInscription",
  "value": [
    {
      "Id": 544,
      "Nom": "Etudiant",
      "Code": "10",
      "LibelleExterne": "",
      "CodeSISE": "10"
    },
    {
      "Id": 56647,
      "Nom": "FC hors contrat pro",
      "Code": "20",
      "LibelleExterne": "",
      "CodeSISE": "20"
    },
    {
      "Id": 56648,
      "Nom": "Contrat pro",
      "Code": "22",
      "LibelleExterne": "",
      "CodeSISE": "22"
    },
    {
      "Id": 345751,
      "Nom": "Apprenti",
      "Code": "12",
      "LibelleExterne": "",
      "CodeSISE": "12"
    },
    {
      "Id": 2196756,
      "Nom": "En attente de contrat",
      "Code": "En",
      "LibelleExterne": "",
      "CodeSISE": "En"
    }
  ]
}
```

:::

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

## Récupérer un régime de l’apprenant avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/RegimeInscription/2779460 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#RegimeInscription/$entity",
  "Id": 2779460,
  "Nom": "",
  "Code": "",
  "LibelleExterne": "",
  "CodeSISE": "",
  "CodeAnalytique": null
}
```

:::

## Créer un régime de l’apprenant

### Données obligatoires

- `Nom`, nom ou libellé de la ressource
- `Code`, code de la ressource

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/RegimeInscription \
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
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#RegimeInscription/$entity",
  "Id": 2779460,
  "Nom": "Nom",
  "Code": "CODE",
  "LibelleExterne": "",
  "CodeSISE": "",
  "CodeAnalytique": null
}
```

:::

## Modifier un régime de l’apprenant

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/RegimeInscription/2779460 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "Nom",
  "Code": "CODE",
  "LibelleExterne": "",
  "CodeSISE": "",
  "CodeAnalytique": null
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#RegimeInscription/$entity",
  "Id": 2779460,
  "Nom": "Nom",
  "Code": "CODE",
  "LibelleExterne": "",
  "CodeSISE": "",
  "CodeAnalytique": null
}
```

:::

## Supprimer un régime de l’apprenant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/RegimeInscription/2779460 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
