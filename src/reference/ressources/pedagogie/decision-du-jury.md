# Décision du jury

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

## Récupérer une décision du jury avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/DecisionJury/2592915 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#DecisionJury/$entity",
  "Id": 2592915,
  "Nom": "",
  "Code": "",
  "NumeroOrdre": 0,
  "LibelleExterne": null
}
```

:::

## Créer une décision du jury

### Données obligatoires

- `Nom`, nom ou libellé de la ressource
- `Code`, code de la ressource

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/DecisionJury \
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
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#DecisionJury/$entity",
  "Id": 2592915,
  "Nom": "Nom",
  "Code": "CODE",
  "NumeroOrdre": 0,
  "LibelleExterne": null
}
```

:::

## Modifier une décision du jury

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/DecisionJury/2592915 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "Nom",
  "Code": "CODE",
  "NumeroOrdre": 0,
  "LibelleExterne": null
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#DecisionJury/$entity",
  "Id": 2592915,
  "Nom": "Nom",
  "Code": "CODE",
  "NumeroOrdre": 0,
  "LibelleExterne": null
}
```

:::

## Supprimer une décision du jury

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/DecisionJury/2592915 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
