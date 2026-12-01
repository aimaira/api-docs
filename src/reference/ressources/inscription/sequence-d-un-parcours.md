# Séquence d’un parcours

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

## Récupérer une séquence d’un parcours avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/ParcoursSequence/1234567 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#ParcoursSequence/$entity",
  "Id": 1234567,
  "Nom": "",
  "Code": "",
  "ParcoursId": 0,
  "SequenceId": 0,
  "CodesGroupes": ""
}
```

:::

## Créer une séquence d’un parcours

### Données obligatoires

- `ParcoursId`, identifiant du parcours *(voir [Parcours](/reference/ressources/inscription/parcours))*
- `SequenceId`, identifiant de la séquence *(voir [Séquence](/reference/ressources/pedagogie/sequence))*

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/ParcoursSequence \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "ParcoursId": 1234567,
  "SequenceId": 1234567
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#ParcoursSequence/$entity",
  "Id": 1234567,
  "Nom": "",
  "Code": "",
  "ParcoursId": 1234567,
  "SequenceId": 1234567,
  "CodesGroupes": ""
}
```

:::

## Modifier une séquence d’un parcours

Comme pour toute autre mise à jour de données, [cette mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees) s’applique.

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/ParcoursSequence/1234567 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "ParcoursId": 1234567,
  "SequenceId": 1234567
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#ParcoursSequence/$entity",
  "Id": 1234567,
  "Nom": "",
  "Code": "",
  "ParcoursId": 1234567,
  "SequenceId": 1234567,
  "CodesGroupes": ""
}
```

:::

## Supprimer une séquence d’un parcours

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/ParcoursSequence/1234567 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
