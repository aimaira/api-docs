# Type de contrat

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

## Récupérer un type de contrat avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/TypeContrat/2572904 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#TypeContrat/$entity",
  "Id": 2572904,
  "Nom": "",
  "Code": "",
  "EntiteJuridiqueId": 0,
  "CodesPieces": "",
  "IntegrerInterventionSurContratAEnveloppeSignature": false
}
```

:::

## Créer un type de contrat

### Données obligatoires

- `Nom`, nom ou libellé de la ressource
- `Code`, code de la ressource
- `EntiteJuridiqueId`, identifiant du campus du type de contrat *(voir [Campus](/reference/ressources/core/campus))*

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/TypeContrat \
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
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#TypeContrat/$entity",
  "Id": 2572904,
  "Nom": "Nom",
  "Code": "CODE",
  "EntiteJuridiqueId": 2064583,
  "CodesPieces": "",
  "IntegrerInterventionSurContratAEnveloppeSignature": false
}
```

:::

## Modifier un type de contrat

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/TypeContrat/2572904 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "Nom",
  "Code": "CODE",
  "EntiteJuridiqueId": 2064583,
  "CodesPieces": "",
  "IntegrerInterventionSurContratAEnveloppeSignature": false
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#TypeContrat/$entity",
  "Id": 2572904,
  "Nom": "Nom",
  "Code": "CODE",
  "EntiteJuridiqueId": 2064583,
  "CodesPieces": "",
  "IntegrerInterventionSurContratAEnveloppeSignature": false
}
```

:::

## Supprimer un type de contrat

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/TypeContrat/2572904 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
