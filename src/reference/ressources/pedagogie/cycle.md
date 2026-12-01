# Cycle

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

## Lister les cycles

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Cycle \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Cycle",
  "value": [
    {
      "Id": 2100465,
      "Nom": "",
      "Code": "",
      "@odata.type": "#GraphV1.Cycle",
      "EntiteJuridiqueId": 0
    }
  ]
}
```

:::

## Récupérer un cycle avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Cycle/2100465 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Cycle/$entity",
  "Id": 2100465,
  "Nom": "",
  "Code": "",
  "@odata.type": "#GraphV1.Cycle",
  "EntiteJuridiqueId": 0
}
```

:::

## Créer un cycle

### Données obligatoires

- `Nom`, nom ou libellé de la ressource
- `Code`, code de la ressource
- `EntiteJuridiqueId`, identifiant de l'entité juridique du cycle *(voir [Campus](/reference/ressources/core/campus))*

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Cycle \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "Nom",
  "Code": "CODE",
  "EntiteJuridiqueId": 2064583
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Cycle/$entity",
  "Id": 2100465,
  "Nom": "Nom",
  "Code": "CODE",
  "@odata.type": "#GraphV1.Cycle",
  "EntiteJuridiqueId": 2064583
}
```

:::

## Modifier un cycle

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Cycle/2100465 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "Nom",
  "Code": "CODE",
  "EntiteJuridiqueId": 2064583
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Cycle/$entity",
  "Id": 2100465,
  "Nom": "Nom",
  "Code": "CODE",
  "@odata.type": "#GraphV1.Cycle",
  "EntiteJuridiqueId": 2064583
}
```

:::

## Supprimer un cycle

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Cycle/2100465 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
