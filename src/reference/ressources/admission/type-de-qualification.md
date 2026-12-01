# Type de qualification

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

## Récupérer un type de qualification avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/TypeQualification/2540946 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#TypeQualification/$entity",
  "Id": 2540946,
  "Nom": "",
  "Code": "",
  "EntiteJuridiqueId": 0
}
```

:::

## Créer un type de qualification

### Données obligatoires

- `Nom`, nom ou libellé de la ressource
- `EntiteJuridiqueId`, identifiant du campus du type de qualification *(voir [Campus](/reference/ressources/core/campus))*

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/TypeQualification \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "Nom",
  "EntiteJuridiqueId": 2064583
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#TypeQualification/$entity",
  "Id": 2540946,
  "Nom": "Nom",
  "Code": "",
  "EntiteJuridiqueId": 2064583
}
```

:::

## Modifier un type de qualification

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/TypeQualification/2540946 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "Nom",
  "Code": "",
  "EntiteJuridiqueId": 2064583
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#TypeQualification/$entity",
  "Id": 2540946,
  "Nom": "Nom",
  "Code": "",
  "EntiteJuridiqueId": 2064583
}
```

:::

## Supprimer un type de qualification

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/TypeQualification/2540946 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
