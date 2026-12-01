# Diplôme préparé

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

::: info À savoir

Le nom doit être unique dans le campus : une création ou une modification qui reprend le nom d'un autre diplôme préparé du campus est rejetée.

:::

## Lister les diplômes préparés

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/DiplomePrepare \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#DiplomePrepare",
  "value": [
    {
      "Id": 2588000,
      "Nom": "",
      "Code": "",
      "EntiteJuridiqueId": 0,
      "NomLong": "",
      "EnseignementSup": false,
      "CGE": false
    }
  ]
}
```

:::

## Récupérer un diplôme préparé avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/DiplomePrepare/2588000 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#DiplomePrepare/$entity",
  "Id": 2588000,
  "Nom": "",
  "Code": "",
  "EntiteJuridiqueId": 0,
  "NomLong": "",
  "EnseignementSup": false,
  "CGE": false
}
```

:::

## Créer un diplôme préparé

### Données obligatoires

- `Nom`, nom ou libellé de la ressource
- `Code`, code de la ressource
- `EntiteJuridiqueId`, identifiant du campus du diplôme préparé *(voir [Campus](/reference/ressources/core/campus))*

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/DiplomePrepare \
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
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#DiplomePrepare/$entity",
  "Id": 2588000,
  "Nom": "Nom",
  "Code": "CODE",
  "EntiteJuridiqueId": 2064583,
  "NomLong": "",
  "EnseignementSup": false,
  "CGE": false
}
```

:::

## Modifier un diplôme préparé

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/DiplomePrepare/2588000 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "Nom",
  "Code": "CODE",
  "EntiteJuridiqueId": 2064583,
  "NomLong": "",
  "EnseignementSup": false,
  "CGE": false
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#DiplomePrepare/$entity",
  "Id": 2588000,
  "Nom": "Nom",
  "Code": "CODE",
  "EntiteJuridiqueId": 2064583,
  "NomLong": "",
  "EnseignementSup": false,
  "CGE": false
}
```

:::

## Supprimer un diplôme préparé

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/DiplomePrepare/2588000 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
