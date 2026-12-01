# Note

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

## Récupérer une note avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/Note/2114666 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/selection/$metadata#Note/$entity",
  "Id": 2114666,
  "Nom": "",
  "Code": "",
  "Notes": ""
}
```

:::

## Créer une note

### Données obligatoires

- `Notes`, texte de la note

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/Note \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "Notes": "texte"
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/selection/$metadata#Note/$entity",
  "Id": 2114666,
  "Nom": "",
  "Code": "",
  "Notes": "texte"
}
```

:::

## Modifier une note

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/Note/2114666 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "",
  "Code": "",
  "Notes": "texte"
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/selection/$metadata#Note/$entity",
  "Id": 2114666,
  "Nom": "",
  "Code": "",
  "Notes": "texte"
}
```

:::

## Supprimer une note

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/Note/2114666 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
