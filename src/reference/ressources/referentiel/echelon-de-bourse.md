# Échelon de bourse

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

## Récupérer un échelon de bourse avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/EchelonBourse/1234567 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#EchelonBourse/$entity",
  "Id": 1234567,
  "Nom": "",
  "Code": ""
}
```

:::

## Créer un échelon de bourse

### Données obligatoires

- `Code`, code de la ressource

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/EchelonBourse \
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
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#EchelonBourse/$entity",
  "Id": 1234567,
  "Nom": "",
  "Code": "CODE"
}
```

:::

## Modifier un échelon de bourse

Comme pour toute autre mise à jour de données, [cette mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees) s’applique.

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/EchelonBourse/1234567 \
  --request PUT \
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
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#EchelonBourse/$entity",
  "Id": 1234567,
  "Nom": "",
  "Code": "CODE"
}
```

:::

## Supprimer un échelon de bourse

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/EchelonBourse/1234567 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
