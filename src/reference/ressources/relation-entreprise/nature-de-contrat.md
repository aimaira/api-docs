# Nature de contrat

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

::: info À savoir

La création (POST) et la modification (PUT) ne renvoient pas l'entité mais un booléen : `true` si l'enregistrement a réussi, `false` s'il est refusé (par exemple `Code` manquant).

:::

## Récupérer une nature de contrat avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/NatureContrat/2085945 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#NatureContrat/$entity",
  "Id": 2085945,
  "Nom": "",
  "Code": "",
  "NomExterne": ""
}
```

:::

## Créer une nature de contrat

### Données obligatoires

- `Code`, code de la ressource

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/NatureContrat \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "Code": "CODE"
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#NatureContrat/$entity",
  "Id": 2085945,
  "Nom": "",
  "Code": "CODE",
  "NomExterne": ""
}
```

:::

## Modifier une nature de contrat

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/NatureContrat/2085945 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "",
  "Code": "CODE",
  "NomExterne": ""
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#NatureContrat/$entity",
  "Id": 2085945,
  "Nom": "",
  "Code": "CODE",
  "NomExterne": ""
}
```

:::

## Supprimer une nature de contrat

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/NatureContrat/2085945 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
