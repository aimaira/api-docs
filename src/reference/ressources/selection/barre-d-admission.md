# Barre d’admission

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

::: info À savoir

Renseigner `SessionId` et `EcoleId` à la création : sans eux, la barre n'est rattachée à rien. Un refus renvoie un identifiant négatif.

:::

## Récupérer une barre d’admission avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/Barres/2399271 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/selection/$metadata#Barres/$entity",
  "Id": 2399271,
  "Nom": "",
  "Code": "",
  "SessionId": 0,
  "EcoleId": 0,
  "Admission": 0,
  "Attente": 0
}
```

:::

## Créer une barre d’admission

### Champs particuliers

#### `SessionId`

Identifiant de la session. Omis dans une modification, la session enregistrée est conservée. Voir [Session](/reference/ressources/selection/session).

#### `EcoleId`

Identifiant de l'école. Omis dans une modification, l'école enregistrée est conservée. Voir [École](/reference/ressources/selection/ecole).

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
  "Admission": 10,
  "Attente": 10
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/selection/$metadata#Barres/$entity",
  "Id": 2399271,
  "Nom": "",
  "Code": "",
  "SessionId": 0,
  "EcoleId": 0,
  "Admission": 10,
  "Attente": 10
}
```

:::

## Modifier une barre d’admission

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/Barres/2399271 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "",
  "Code": "",
  "SessionId": 0,
  "EcoleId": 0,
  "Admission": 10,
  "Attente": 10
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/selection/$metadata#Barres/$entity",
  "Id": 2399271,
  "Nom": "",
  "Code": "",
  "SessionId": 0,
  "EcoleId": 0,
  "Admission": 10,
  "Attente": 10
}
```

:::

## Supprimer une barre d’admission

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/Barres/2399271 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
