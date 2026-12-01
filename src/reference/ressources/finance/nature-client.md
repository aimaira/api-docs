# Nature du client

## Lister les natures de clients

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/NatureClient \
    -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#NatureClient/$entity",
  "value": [
    {
      "Id": 2214718,
      "Nom": "Organisme Financeur",
      "Code": "OPCO",
      "NbJourDelaiPaiement": 0,
      "NatureId": 0
    },
    {
      "Id": 2214719,
      "Nom": "Père",
      "Code": "PERE",
      "NbJourDelaiPaiement": 0,
      "NatureId": 0
    }
  ]
}
```

:::

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

## Récupérer une nature du client avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/NatureClient/2444969 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#NatureClient/$entity",
  "Id": 2444969,
  "Nom": "",
  "Code": "",
  "NbJourDelaiPaiement": 0,
  "NatureId": 0
}
```

:::

## Créer une nature du client

### Champs particuliers

#### `NatureId`

Catégorie de la nature. Valeurs possibles : `0` individu, `1` entreprise, `2` organisme financeur.

### Données obligatoires

- `Nom`, nom ou libellé de la ressource
- `Code`, code de la ressource

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/NatureClient \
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
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#NatureClient/$entity",
  "Id": 2444969,
  "Nom": "Nom",
  "Code": "CODE",
  "NbJourDelaiPaiement": 0,
  "NatureId": 0
}
```

:::

## Modifier une nature du client

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/NatureClient/2444969 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "Nom",
  "Code": "CODE",
  "NbJourDelaiPaiement": 0,
  "NatureId": 0
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#NatureClient/$entity",
  "Id": 2444969,
  "Nom": "Nom",
  "Code": "CODE",
  "NbJourDelaiPaiement": 0,
  "NatureId": 0
}
```

:::

## Supprimer une nature du client

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/NatureClient/2444969 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
