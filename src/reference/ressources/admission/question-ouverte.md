# Question ouverte

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

## Récupérer une question ouverte avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/QuestionOuverte/2358393 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#QuestionOuverte/$entity",
  "Id": 2358393,
  "Nom": "",
  "Code": "",
  "SessionRecrutementId": 0,
  "Obligatoire": false
}
```

:::

## Créer une question ouverte

### Données obligatoires

- `SessionRecrutementId`, identifiant de la voie d'admission *(voir [Voie d’admission](/reference/ressources/admission/voie-d-admission))*

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/QuestionOuverte \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "SessionRecrutementId": 2013068
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#QuestionOuverte/$entity",
  "Id": 2358393,
  "Nom": "",
  "Code": "",
  "SessionRecrutementId": 2013068,
  "Obligatoire": false
}
```

:::

## Modifier une question ouverte

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/QuestionOuverte/2358393 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "",
  "Code": "",
  "SessionRecrutementId": 2013068,
  "Obligatoire": false
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#QuestionOuverte/$entity",
  "Id": 2358393,
  "Nom": "",
  "Code": "",
  "SessionRecrutementId": 2013068,
  "Obligatoire": false
}
```

:::

## Supprimer une question ouverte

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/QuestionOuverte/2358393 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
