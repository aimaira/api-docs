# Baccalauréat

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

## Récupérer un baccalauréat avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/Baccalaureat/2515802 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/selection/$metadata#Baccalaureat/$entity",
  "Id": 2515802,
  "Nom": "",
  "Code": "",
  "IdLink": 0
}
```

:::

## Créer un baccalauréat

### Données obligatoires

- `Code`, code de la ressource
- `Nom`, nom ou libellé de la ressource

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/Baccalaureat \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "Code": "CODE",
  "Nom": "Nom"
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/selection/$metadata#Baccalaureat/$entity",
  "Id": 2515802,
  "Nom": "Nom",
  "Code": "CODE",
  "IdLink": 0
}
```

:::

## Modifier un baccalauréat

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/Baccalaureat/2515802 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "Nom",
  "Code": "CODE",
  "IdLink": 0
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/selection/$metadata#Baccalaureat/$entity",
  "Id": 2515802,
  "Nom": "Nom",
  "Code": "CODE",
  "IdLink": 0
}
```

:::

## Supprimer un baccalauréat

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/Baccalaureat/2515802 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
