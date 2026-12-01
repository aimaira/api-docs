# Créneau d’une voie d’admission

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

## Récupérer un créneau d’une voie d’admission avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/CreneauSessionRecrutement/1234567 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#CreneauSessionRecrutement/$entity",
  "Id": 1234567,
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
  "CreneauId": 1234567,
  "SessionRecrutementId": 1234567
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#CreneauSessionRecrutement/$entity",
  "Id": 1234567,
  "Nom": "",
  "Code": "",
  "CreneauId": 1234567,
  "SessionRecrutementId": 1234567
}
```

:::

## Modifier un créneau d’une voie d’admission

Comme pour toute autre mise à jour de données, [cette mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees) s’applique.

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/CreneauSessionRecrutement/1234567 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "CreneauId": 1234567,
  "SessionRecrutementId": 1234567
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#CreneauSessionRecrutement/$entity",
  "Id": 1234567,
  "Nom": "",
  "Code": "",
  "CreneauId": 1234567,
  "SessionRecrutementId": 1234567
}
```

:::

## Supprimer un créneau d’une voie d’admission

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/CreneauSessionRecrutement/1234567 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
