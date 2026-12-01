# Rattachement d’un enseignant à une catégorie

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

## Récupérer les informations de rattachement d’un enseignant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/EnseignantType/2132533 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#EnseignantType/$entity",
  "Id": 2132533,
  "Nom": "",
  "Code": "",
  "EnseignantId": 0,
  "TypeEnseignantId": 0
}
```

:::

## Rattacher un enseignant à une catégorie

### Données obligatoires

- `EnseignantId`, identifiant de l'enseignant *(voir [Enseignant](/reference/ressources/academie/enseignant))*
- `TypeEnseignantId`, identifiant de la catégorie d'enseignant *(voir [Catégorie d’enseignant](/reference/ressources/academie/categorie-d-enseignant))*

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/EnseignantType \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "EnseignantId": 2071848,
  "TypeEnseignantId": 2894336
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#EnseignantType/$entity",
  "Id": 2132533,
  "Nom": "",
  "Code": "",
  "EnseignantId": 2071848,
  "TypeEnseignantId": 2894336
}
```

:::

## Modifier le rattachement

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/EnseignantType/2132533 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "",
  "Code": "",
  "EnseignantId": 2071848,
  "TypeEnseignantId": 2894336
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#EnseignantType/$entity",
  "Id": 2132533,
  "Nom": "",
  "Code": "",
  "EnseignantId": 2071848,
  "TypeEnseignantId": 2894336
}
```

:::

## Supprimer le rattachement

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/EnseignantType/2132533 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
