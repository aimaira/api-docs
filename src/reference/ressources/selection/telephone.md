# Téléphone

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

## Récupérer un téléphone avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/Telephone/2828822 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/selection/$metadata#Telephone/$entity",
  "Id": 2828822,
  "Nom": "",
  "Code": "",
  "Numero": ""
}
```

:::

## Créer un téléphone

### Champs particuliers

#### `Numero`

Numéro de téléphone. En modification, une valeur vide supprime le téléphone.

### Données obligatoires

- `Numero`, numéro de téléphone

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/Telephone \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "Numero": "texte"
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/selection/$metadata#Telephone/$entity",
  "Id": 2828822,
  "Nom": "",
  "Code": "",
  "Numero": "texte"
}
```

:::

## Modifier un téléphone

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/Telephone/2828822 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "",
  "Code": "",
  "Numero": "texte"
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/selection/$metadata#Telephone/$entity",
  "Id": 2828822,
  "Nom": "",
  "Code": "",
  "Numero": "texte"
}
```

:::

## Supprimer un téléphone

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/Telephone/2828822 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
