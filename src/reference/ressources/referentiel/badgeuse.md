# Badgeuse

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

## Récupérer une badgeuse avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Terminal/2586641 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Terminal/$entity",
  "Id": 2586641,
  "Nom": "",
  "Code": "",
  "CodeTerminal": "",
  "Desactive": false,
  "DateStartup": null,
  "DateLastseen": null
}
```

:::

## Créer une badgeuse

### Données obligatoires

- `Code`, code de la ressource
- `CodeTerminal`, identifiant système de la badgeuse

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Terminal \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "Code": "CODE",
  "CodeTerminal": "texte"
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Terminal/$entity",
  "Id": 2586641,
  "Nom": "",
  "Code": "CODE",
  "CodeTerminal": "texte",
  "Desactive": false,
  "DateStartup": null,
  "DateLastseen": null
}
```

:::

## Modifier une badgeuse

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Terminal/2586641 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "",
  "Code": "CODE",
  "CodeTerminal": "texte",
  "Desactive": false,
  "DateStartup": null,
  "DateLastseen": null
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Terminal/$entity",
  "Id": 2586641,
  "Nom": "",
  "Code": "CODE",
  "CodeTerminal": "texte",
  "Desactive": false,
  "DateStartup": null,
  "DateLastseen": null
}
```

:::

## Supprimer une badgeuse

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Terminal/2586641 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
