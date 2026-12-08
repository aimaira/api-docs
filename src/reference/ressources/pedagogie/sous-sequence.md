# Sous-séquence

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

::: info À savoir

Une séquence ne peut être la sous-séquence que d'une seule séquence. Si la sous-séquence est obligatoire, le serveur y inscrit tous les apprenants de la séquence parente. La liste `GET SequenceSequence` attend la séquence parente dans le corps de la requête GET : `{"Id": 1234567}`, où `Id` est l'identifiant de la séquence parente. Sans ce corps, le serveur répond 400 ; `$filter` ne remplace pas le corps.

:::

## Lister les sous-séquences

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/SequenceSequence \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#SequenceSequence",
  "value": [
    {
      "Id": 2146037,
      "Nom": "",
      "Code": "",
      "SequenceId": 0,
      "SequenceFilsId": 0,
      "Obligatoire": false,
      "Globalisee": false,
      "Credits": null
    }
  ]
}
```

:::

## Récupérer une sous-séquence avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/SequenceSequence/2146037 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#SequenceSequence/$entity",
  "Id": 2146037,
  "Nom": "",
  "Code": "",
  "SequenceId": 0,
  "SequenceFilsId": 0,
  "Obligatoire": false,
  "Globalisee": false,
  "Credits": null
}
```

:::

## Créer une sous-séquence

### Champs particuliers

#### `Globalisee`

Indique si la sous-séquence est globalisée dans la séquence parente. Non enregistré par l'API. Lecture seule.

### Données obligatoires

- `SequenceId`, identifiant de la séquence parente *(voir [Séquence](/reference/ressources/pedagogie/sequence))*
- `SequenceFilsId`, identifiant de la sous-séquence

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/SequenceSequence \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "SequenceId": 2608789,
  "SequenceFilsId": 2653305
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#SequenceSequence/$entity",
  "Id": 2146037,
  "Nom": "",
  "Code": "",
  "SequenceId": 2608789,
  "SequenceFilsId": 2653305,
  "Obligatoire": false,
  "Globalisee": false,
  "Credits": null
}
```

:::

## Modifier une sous-séquence

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/SequenceSequence/2146037 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "",
  "Code": "",
  "SequenceId": 2608789,
  "SequenceFilsId": 2653305,
  "Obligatoire": false,
  "Credits": null
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#SequenceSequence/$entity",
  "Id": 2146037,
  "Nom": "",
  "Code": "",
  "SequenceId": 2608789,
  "SequenceFilsId": 2653305,
  "Obligatoire": false,
  "Globalisee": false,
  "Credits": null
}
```

:::

## Supprimer une sous-séquence

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/SequenceSequence/2146037 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
