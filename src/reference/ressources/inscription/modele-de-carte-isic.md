# Modèle de carte ISIC

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

## Lister les modèles de carte ISIC

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/TemplateISIC \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#TemplateISIC",
  "value": [
    {
      "Id": 2104131,
      "Nom": "",
      "Code": "",
      "EntiteJuridiqueId": 0,
      "Field": "",
      "TypeCarte": 0,
      "IsiPortalId": null
    }
  ]
}
```

:::

## Récupérer un modèle de carte ISIC avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/TemplateISIC/2104131 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#TemplateISIC/$entity",
  "Id": 2104131,
  "Nom": "",
  "Code": "",
  "EntiteJuridiqueId": 0,
  "Field": "",
  "TypeCarte": 0,
  "IsiPortalId": null
}
```

:::

## Créer un modèle de carte ISIC

### Champs particuliers

#### `TypeCarte`

Type de carte du modèle. Toujours écrit : s'il est omis, il vaut 0 et remplace la valeur existante.

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/TemplateISIC \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "Nom",
  "Code": "CODE",
  "EntiteJuridiqueId": 2064583,
  "Field": "texte",
  "TypeCarte": 1,
  "IsiPortalId": 2316463
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#TemplateISIC/$entity",
  "Id": 2104131,
  "Nom": "Nom",
  "Code": "CODE",
  "EntiteJuridiqueId": 2064583,
  "Field": "texte",
  "TypeCarte": 1,
  "IsiPortalId": 2316463
}
```

:::

## Modifier un modèle de carte ISIC

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/TemplateISIC/2104131 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "Nom",
  "Code": "CODE",
  "EntiteJuridiqueId": 2064583,
  "Field": "texte",
  "TypeCarte": 1,
  "IsiPortalId": 2316463
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#TemplateISIC/$entity",
  "Id": 2104131,
  "Nom": "Nom",
  "Code": "CODE",
  "EntiteJuridiqueId": 2064583,
  "Field": "texte",
  "TypeCarte": 1,
  "IsiPortalId": 2316463
}
```

:::

## Supprimer un modèle de carte ISIC

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/TemplateISIC/2104131 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
