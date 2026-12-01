# Test

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

## Récupérer un test avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Test/2492869 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Test/$entity",
  "Id": 2492869,
  "Nom": "",
  "Code": "",
  "Minimum": 0,
  "Maximum": 0,
  "TypeTestId": 0,
  "RegroupementTestId": 0
}
```

:::

## Créer un test

### Champs particuliers

#### `RegroupementTestId`

Identifiant du regroupement de tests. Enregistré seulement si `TypeTestId` est renseigné.

### Données obligatoires

- `Nom`, nom ou libellé de la ressource

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Test \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "Nom"
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Test/$entity",
  "Id": 2492869,
  "Nom": "Nom",
  "Code": "",
  "Minimum": 0,
  "Maximum": 0,
  "TypeTestId": 0,
  "RegroupementTestId": 0
}
```

:::

## Modifier un test

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Test/2492869 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "Nom",
  "Code": "",
  "Minimum": 0,
  "Maximum": 0,
  "TypeTestId": 0,
  "RegroupementTestId": 0
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Test/$entity",
  "Id": 2492869,
  "Nom": "Nom",
  "Code": "",
  "Minimum": 0,
  "Maximum": 0,
  "TypeTestId": 0,
  "RegroupementTestId": 0
}
```

:::

## Supprimer un test

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Test/2492869 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
