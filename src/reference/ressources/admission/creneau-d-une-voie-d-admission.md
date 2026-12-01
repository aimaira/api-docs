# Créneau d’une voie d’admission

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

## Récupérer un créneau d’une voie d’admission avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/CreneauSessionRecrutement/2230740 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#CreneauSessionRecrutement/$entity",
  "Id": 2230740,
  "Nom": "",
  "Code": "",
  "CreneauId": 0,
  "SessionRecrutementId": 0
}
```

:::

## Créer un créneau d’une voie d’admission

### Données obligatoires

- `CreneauId`, identifiant du créneau *(voir [Créneau](/reference/ressources/admission/creneau))*
- `SessionRecrutementId`, identifiant de la voie d'admission *(voir [Voie d’admission](/reference/ressources/admission/voie-d-admission))*

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/CreneauSessionRecrutement \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "CreneauId": 2802041,
  "SessionRecrutementId": 2013068
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#CreneauSessionRecrutement/$entity",
  "Id": 2230740,
  "Nom": "",
  "Code": "",
  "CreneauId": 2802041,
  "SessionRecrutementId": 2013068
}
```

:::

## Modifier un créneau d’une voie d’admission

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/CreneauSessionRecrutement/2230740 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "",
  "Code": "",
  "CreneauId": 2802041,
  "SessionRecrutementId": 2013068
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#CreneauSessionRecrutement/$entity",
  "Id": 2230740,
  "Nom": "",
  "Code": "",
  "CreneauId": 2802041,
  "SessionRecrutementId": 2013068
}
```

:::

## Supprimer un créneau d’une voie d’admission

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/CreneauSessionRecrutement/2230740 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
