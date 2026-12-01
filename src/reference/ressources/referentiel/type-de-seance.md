# Type de séance

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

## Lister les types de séance

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/TypeSeance \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#TypeSeance",
  "value": [
    {
      "Id": 2579142,
      "Nom": "",
      "Code": "",
      "LibelleExterne": null
    }
  ]
}
```

:::

## Récupérer un type de séance avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/TypeSeance/2579142 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#TypeSeance/$entity",
  "Id": 2579142,
  "Nom": "",
  "Code": "",
  "LibelleExterne": null
}
```

:::

## Créer un type de séance

### Données obligatoires

- `Nom`, nom ou libellé de la ressource
- `Code`, code de la ressource

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/TypeSeance \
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
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#TypeSeance/$entity",
  "Id": 2579142,
  "Nom": "Nom",
  "Code": "CODE",
  "LibelleExterne": null
}
```

:::

## Modifier un type de séance

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/TypeSeance/2579142 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "Nom",
  "Code": "CODE",
  "LibelleExterne": null
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#TypeSeance/$entity",
  "Id": 2579142,
  "Nom": "Nom",
  "Code": "CODE",
  "LibelleExterne": null
}
```

:::

## Supprimer un type de séance

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/TypeSeance/2579142 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
