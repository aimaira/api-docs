# État de démarche

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

## Récupérer un état de démarche avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/EtatDemarche/2055328 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#EtatDemarche/$entity",
  "Id": 2055328,
  "Nom": "",
  "Code": ""
}
```

:::

## Créer un état de démarche

### Données obligatoires

- `Nom`, nom ou libellé de la ressource

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/EtatDemarche \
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
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#EtatDemarche/$entity",
  "Id": 2055328,
  "Nom": "Nom",
  "Code": ""
}
```

:::

## Modifier un état de démarche

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/EtatDemarche/2055328 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "Nom",
  "Code": ""
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#EtatDemarche/$entity",
  "Id": 2055328,
  "Nom": "Nom",
  "Code": ""
}
```

:::

## Supprimer un état de démarche

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/EtatDemarche/2055328 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
