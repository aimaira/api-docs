# Détail de balance

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

## Récupérer un détail de balance avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/DetailBalance/2862408 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#DetailBalance/$entity",
  "Id": 2862408,
  "Nom": "",
  "Code": "",
  "EntiteJuridiqueId": 0,
  "PaiementON": true
}
```

:::

## Créer un détail de balance

### Données obligatoires

- `Nom`, nom ou libellé de la ressource
- `EntiteJuridiqueId`, identifiant de l'entité juridique (société de facturation) du détail *(voir [Campus](/reference/ressources/core/campus))*

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/DetailBalance \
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
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#DetailBalance/$entity",
  "Id": 2862408,
  "Nom": "Nom",
  "Code": "",
  "EntiteJuridiqueId": 2064583,
  "PaiementON": true
}
```

:::

## Modifier un détail de balance

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/DetailBalance/2862408 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "Nom",
  "Code": "",
  "EntiteJuridiqueId": 2064583,
  "PaiementON": true
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#DetailBalance/$entity",
  "Id": 2862408,
  "Nom": "Nom",
  "Code": "",
  "EntiteJuridiqueId": 2064583,
  "PaiementON": true
}
```

:::

## Supprimer un détail de balance

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/DetailBalance/2862408 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
