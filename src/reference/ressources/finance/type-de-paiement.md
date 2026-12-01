# Type de paiement

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

## Récupérer un type de paiement avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/TypePaiement/2090448 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#TypePaiement/$entity",
  "Id": 2090448,
  "Nom": "",
  "Code": "",
  "EntiteJuridiqueId": 0,
  "Compte": "",
  "Credit": false,
  "ParDefaut": false,
  "Prelevement": false,
  "JA": "",
  "RegroupementContrePartie": false,
  "LibelleExterne": ""
}
```

:::

## Créer un type de paiement

### Données obligatoires

- `Nom`, nom ou libellé de la ressource
- `Code`, code de la ressource
- `EntiteJuridiqueId`, identifiant de l'entité juridique (société de facturation) du type de paiement *(voir [Campus](/reference/ressources/core/campus))*

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/TypePaiement \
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
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#TypePaiement/$entity",
  "Id": 2090448,
  "Nom": "Nom",
  "Code": "CODE",
  "EntiteJuridiqueId": 2064583,
  "Compte": "",
  "Credit": false,
  "ParDefaut": false,
  "Prelevement": false,
  "JA": "",
  "RegroupementContrePartie": false,
  "LibelleExterne": ""
}
```

:::

## Modifier un type de paiement

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/TypePaiement/2090448 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "Nom",
  "Code": "CODE",
  "EntiteJuridiqueId": 2064583,
  "Compte": "",
  "Credit": false,
  "ParDefaut": false,
  "Prelevement": false,
  "JA": "",
  "RegroupementContrePartie": false,
  "LibelleExterne": ""
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#TypePaiement/$entity",
  "Id": 2090448,
  "Nom": "Nom",
  "Code": "CODE",
  "EntiteJuridiqueId": 2064583,
  "Compte": "",
  "Credit": false,
  "ParDefaut": false,
  "Prelevement": false,
  "JA": "",
  "RegroupementContrePartie": false,
  "LibelleExterne": ""
}
```

:::

## Supprimer un type de paiement

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/TypePaiement/2090448 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
