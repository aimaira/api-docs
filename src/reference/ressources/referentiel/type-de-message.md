# Type de message

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

## Lister les types de message

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/messages/MessageType \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/messages/$metadata#MessageType",
  "value": [
    {
      "Id": 2815045,
      "Nom": "",
      "Code": "",
      "Type": "None"
    }
  ]
}
```

:::

## Récupérer un type de message avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/messages/MessageType/2815045 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/messages/$metadata#MessageType/$entity",
  "Id": 2815045,
  "Nom": "",
  "Code": "",
  "Type": "None"
}
```

:::

## Créer un type de message

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/messages/MessageType \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "Type": "None",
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
  "@odata.context": "https://myapi.aimaira.net/GraphV1/messages/$metadata#MessageType/$entity",
  "Id": 2815045,
  "Nom": "Nom",
  "Code": "CODE",
  "Type": "None"
}
```

:::

## Modifier un type de message

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/messages/MessageType/2815045 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "Nom",
  "Code": "CODE",
  "Type": "None"
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/messages/$metadata#MessageType/$entity",
  "Id": 2815045,
  "Nom": "Nom",
  "Code": "CODE",
  "Type": "None"
}
```

:::

## Supprimer un type de message

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/messages/MessageType/2815045 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
