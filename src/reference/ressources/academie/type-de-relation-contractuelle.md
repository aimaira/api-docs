# Type de relation contractuelle

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

## Récupérer un type de relation contractuelle avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/TypeRelationContractuelle/2787204 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#TypeRelationContractuelle/$entity",
  "Id": 2787204,
  "Nom": "",
  "Code": "",
  "EntiteJuridiqueId": 0,
  "CodesPiecesAutorisees": ""
}
```

:::

## Créer un type de relation contractuelle

### Données obligatoires

- `Nom`, nom ou libellé de la ressource
- `Code`, code de la ressource
- `EntiteJuridiqueId`, identifiant du campus du type de relation contractuelle *(voir [Campus](/reference/ressources/core/campus))*

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/TypeRelationContractuelle \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "Nom",
  "Code": "CODE",
  "EntiteJuridiqueId": 2064583
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#TypeRelationContractuelle/$entity",
  "Id": 2787204,
  "Nom": "Nom",
  "Code": "CODE",
  "EntiteJuridiqueId": 2064583,
  "CodesPiecesAutorisees": ""
}
```

:::

## Modifier un type de relation contractuelle

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/TypeRelationContractuelle/2787204 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "Nom",
  "Code": "CODE",
  "EntiteJuridiqueId": 2064583,
  "CodesPiecesAutorisees": ""
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#TypeRelationContractuelle/$entity",
  "Id": 2787204,
  "Nom": "Nom",
  "Code": "CODE",
  "EntiteJuridiqueId": 2064583,
  "CodesPiecesAutorisees": ""
}
```

:::

## Supprimer un type de relation contractuelle

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/TypeRelationContractuelle/2787204 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
