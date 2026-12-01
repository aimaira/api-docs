# Modalité de paiement

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

## Récupérer une modalité de paiement avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/ModalitePaiement/2471335 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#ModalitePaiement/$entity",
  "Id": 2471335,
  "Nom": "",
  "Code": "",
  "EntiteJuridiqueId": 0,
  "NomLong": "",
  "ParDefaut": false
}
```

:::

## Créer une modalité de paiement

### Données obligatoires

- `Nom`, nom ou libellé de la ressource
- `EntiteJuridiqueId`, identifiant de l'entité juridique (société de facturation) de la modalité *(voir [Campus](/reference/ressources/core/campus))*

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/ModalitePaiement \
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
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#ModalitePaiement/$entity",
  "Id": 2471335,
  "Nom": "Nom",
  "Code": "",
  "EntiteJuridiqueId": 2064583,
  "NomLong": "",
  "ParDefaut": false
}
```

:::

## Modifier une modalité de paiement

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/ModalitePaiement/2471335 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "Nom",
  "Code": "",
  "EntiteJuridiqueId": 2064583,
  "NomLong": "",
  "ParDefaut": false
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#ModalitePaiement/$entity",
  "Id": 2471335,
  "Nom": "Nom",
  "Code": "",
  "EntiteJuridiqueId": 2064583,
  "NomLong": "",
  "ParDefaut": false
}
```

:::

## Supprimer une modalité de paiement

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/ModalitePaiement/2471335 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
