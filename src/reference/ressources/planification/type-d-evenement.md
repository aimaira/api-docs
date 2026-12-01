# Type d’événement du calendrier

## Lister les types d’événements du calendrier

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/TypePlanification \
    --request GET \
    -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
    "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#TypePlanification",
    "value": [
        {
            "Id": 334214,
            "Nom": "Seance de cours",
            "Code": "SEANCE"
        },
        {
            "Id": 334215,
            "Nom": "Examen",
            "Code": "EXAMEN"
        },
        {
            "Id": 1540986,
            "Nom": "Evenement commun",
            "Code": "EVENEMENT"
        },
        {
            "Id": 1540987,
            "Nom": "Reservation",
            "Code": "RESERVATIO"
        }
    ]
}
```

:::

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

## Récupérer un type d’événement du calendrier avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/TypePlanification/2105814 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#TypePlanification/$entity",
  "Id": 2105814,
  "Nom": "",
  "Code": ""
}
```

:::

## Créer un type d’événement du calendrier

### Données obligatoires

- `Nom`, nom ou libellé de la ressource
- `Code`, code de la ressource

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/TypePlanification \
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
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#TypePlanification/$entity",
  "Id": 2105814,
  "Nom": "Nom",
  "Code": "CODE"
}
```

:::

## Modifier un type d’événement du calendrier

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/TypePlanification/2105814 \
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
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#TypePlanification/$entity",
  "Id": 2105814,
  "Nom": "Nom",
  "Code": "CODE"
}
```

:::

## Supprimer un type d’événement du calendrier

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/TypePlanification/2105814 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
