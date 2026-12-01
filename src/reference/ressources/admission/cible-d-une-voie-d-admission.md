# Cible d’une voie d’admission

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

## Récupérer une cible d’une voie d’admission avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/CibleSessionRecrutement/2460162 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#CibleSessionRecrutement/$entity",
  "Id": 2460162,
  "Nom": "",
  "Code": "",
  "CibleId": 0,
  "SessionRecrutementId": 0
}
```

:::

## Créer une cible d’une voie d’admission

### Données obligatoires

- `CibleId`, identifiant de la cible *(voir [Cible](/reference/ressources/admission/cible))*
- `SessionRecrutementId`, identifiant de la voie d'admission *(voir [Voie d’admission](/reference/ressources/admission/voie-d-admission))*

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/CibleSessionRecrutement \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "CibleId": 2110563,
  "SessionRecrutementId": 2013068
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#CibleSessionRecrutement/$entity",
  "Id": 2460162,
  "Nom": "",
  "Code": "",
  "CibleId": 2110563,
  "SessionRecrutementId": 2013068
}
```

:::

## Modifier une cible d’une voie d’admission

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/CibleSessionRecrutement/2460162 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "",
  "Code": "",
  "CibleId": 2110563,
  "SessionRecrutementId": 2013068
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#CibleSessionRecrutement/$entity",
  "Id": 2460162,
  "Nom": "",
  "Code": "",
  "CibleId": 2110563,
  "SessionRecrutementId": 2013068
}
```

:::

## Supprimer une cible d’une voie d’admission

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/CibleSessionRecrutement/2460162 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
