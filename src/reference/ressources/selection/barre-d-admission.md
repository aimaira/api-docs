# Barre d’admission

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

## Récupérer une barre d’admission avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/Barres/1234567 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/selection/$metadata#Barres/$entity",
  "SessionId": 0,
  "EcoleId": 0,
  "Admission": 0,
  "Attente": 0,
  "Id": 1234567,
  "Nom": "",
  "Code": ""
}
```

:::

## Créer une barre d’admission

### Champs particuliers

#### `SessionId`

Identifiant de la session. Lecture seule : ignoré à la création et à la modification. Voir [Session](/reference/ressources/selection/session).

#### `EcoleId`

Identifiant de l'école. Lecture seule : ignoré à la création et à la modification. Voir [École](/reference/ressources/selection/ecole).

#### `Admission`

Note minimale d'admission en liste principale. Doit être strictement positive et supérieure ou égale à `Attente`.

#### `Attente`

Note minimale d'inscription en liste d'attente. Doit être strictement positive et inférieure ou égale à `Admission`.

### Données obligatoires

- `Admission`, note minimale d'admission en liste principale
- `Attente`, note minimale d'inscription en liste d'attente

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/Barres \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "Admission": 0,
  "Attente": 0
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/selection/$metadata#Barres/$entity",
  "SessionId": 0,
  "EcoleId": 0,
  "Admission": 0,
  "Attente": 0,
  "Id": 1234567,
  "Nom": "",
  "Code": ""
}
```

:::

## Modifier une barre d’admission

Comme pour toute autre mise à jour de données, [cette mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees) s’applique.

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/Barres/1234567 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Admission": 0,
  "Attente": 0
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/selection/$metadata#Barres/$entity",
  "SessionId": 0,
  "EcoleId": 0,
  "Admission": 0,
  "Attente": 0,
  "Id": 1234567,
  "Nom": "",
  "Code": ""
}
```

:::

## Supprimer une barre d’admission

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/Barres/1234567 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
