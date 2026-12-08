# Minimum social

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

::: info À savoir

La création (POST) et la modification (PUT) ne renvoient pas l'entité mais un booléen : `true` si l'enregistrement a réussi, `false` s'il est refusé (par exemple `Code` ou `Nom` manquant). Il n'y a pas de liste : la lecture se fait par identifiant (`MinimumSocial(1234567)`).

:::

## Récupérer un minimum social avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/MinimumSocial/2504480 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#MinimumSocial/$entity",
  "Id": 2504480,
  "Nom": "",
  "Code": "",
  "NomExterne": ""
}
```

:::

## Créer un minimum social

### Données obligatoires

- `Nom`, nom ou libellé de la ressource
- `Code`, code de la ressource

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/MinimumSocial \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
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
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#MinimumSocial/$entity",
  "Id": 2504480,
  "Nom": "Nom",
  "Code": "CODE",
  "NomExterne": ""
}
```

:::

## Modifier un minimum social

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/MinimumSocial/2504480 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "Nom",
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
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#MinimumSocial/$entity",
  "Id": 2504480,
  "Nom": "Nom",
  "Code": "CODE",
  "NomExterne": ""
}
```

:::

## Supprimer un minimum social

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/MinimumSocial/2504480 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
