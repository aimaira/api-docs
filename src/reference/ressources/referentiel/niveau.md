# Niveau

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

## Récupérer un niveau avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Niveau/2853731 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Niveau/$entity",
  "Id": 2853731,
  "Nom": "",
  "Code": "",
  "EntiteJuridiqueId": 0
}
```

:::

## Créer un niveau

### Données obligatoires

- `Nom`, nom ou libellé de la ressource
- `EntiteJuridiqueId`, identifiant de l'entité juridique à laquelle le niveau est rattaché *(voir [Campus](/reference/ressources/core/campus))*

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Niveau \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "Nom",
  "EntiteJuridiqueId": 2064583
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Niveau/$entity",
  "Id": 2853731,
  "Nom": "Nom",
  "Code": "",
  "EntiteJuridiqueId": 2064583
}
```

:::

## Modifier un niveau

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Niveau/2853731 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "Nom",
  "Code": "",
  "EntiteJuridiqueId": 2064583
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Niveau/$entity",
  "Id": 2853731,
  "Nom": "Nom",
  "Code": "",
  "EntiteJuridiqueId": 2064583
}
```

:::

## Supprimer un niveau

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Niveau/2853731 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
