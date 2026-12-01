# Cible d’une voie d’admission

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

## Récupérer une cible d’une voie d’admission avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/CibleSessionRecrutement/1234567 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#CibleSessionRecrutement/$entity",
  "Id": 1234567,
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
  "CibleId": 1234567,
  "SessionRecrutementId": 1234567
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#CibleSessionRecrutement/$entity",
  "Id": 1234567,
  "Nom": "",
  "Code": "",
  "CibleId": 1234567,
  "SessionRecrutementId": 1234567
}
```

:::

## Modifier une cible d’une voie d’admission

Comme pour toute autre mise à jour de données, [cette mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees) s’applique.

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/CibleSessionRecrutement/1234567 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "CibleId": 1234567,
  "SessionRecrutementId": 1234567
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#CibleSessionRecrutement/$entity",
  "Id": 1234567,
  "Nom": "",
  "Code": "",
  "CibleId": 1234567,
  "SessionRecrutementId": 1234567
}
```

:::

## Supprimer une cible d’une voie d’admission

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/CibleSessionRecrutement/1234567 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
