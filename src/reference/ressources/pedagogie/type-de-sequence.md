# Type de séquence

## Lister les types de séquences

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/TypeSequence \
    -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#TypeSequence",
  "value": [
    {
      "Id": 798,
      "Nom": "Enseignement",
      "Code": "COURS"
    },
    {
      "Id": 122519,
      "Nom": "Césure",
      "Code": "C"
    },
    {
      "Id": 122650,
      "Nom": "Période en entreprise",
      "Code": "S"
    },
    {
      "Id": 576079,
      "Nom": "En université partenaire",
      "Code": "OUTGOING"
    },
    {
      "Id": 2215053,
      "Nom": "Parcours",
      "Code": "PARCOURS"
    },
    {
      "Id": 17044838,
      "Nom": "Segmenté",
      "Code": "SEGMENTE"
    }
  ]
}
```

:::

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

::: info À savoir

Le `Code` fait 10 caractères au plus.

:::

## Récupérer un type de séquence avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/TypeSequence/2564000 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#TypeSequence/$entity",
  "Id": 2564000,
  "Nom": "",
  "Code": ""
}
```

:::

## Créer un type de séquence

### Données obligatoires

- `Nom`, nom ou libellé de la ressource
- `Code`, code de la ressource

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/TypeSequence \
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
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#TypeSequence/$entity",
  "Id": 2564000,
  "Nom": "Nom",
  "Code": "CODE"
}
```

:::

## Modifier un type de séquence

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/TypeSequence/2564000 \
  --request PUT \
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
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#TypeSequence/$entity",
  "Id": 2564000,
  "Nom": "Nom",
  "Code": "CODE"
}
```

:::

## Supprimer un type de séquence

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/TypeSequence/2564000 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
