# Référence externe

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

::: info À savoir

L'enregistrement est retrouvé par le couple `RefExterne` et `Type`, pas par son identifiant : en modification, changer `RefExterne` ou `Type` crée une autre correspondance (ou met à jour celle qui porte déjà ce couple) au lieu de modifier celle de l'URL. `RefExterne` est limité à 20 caractères et `Type` à 15. Un refus renvoie un identifiant négatif.

:::

## Récupérer une référence externe avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/ReferenceExterne/2771656 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/selection/$metadata#ReferenceExterne/$entity",
  "Id": 2771656,
  "Nom": "",
  "Code": "",
  "DateMAJ": null,
  "RefExterne": "",
  "Type": "",
  "CRC": "",
  "IdObjet": 0
}
```

:::

## Créer une référence externe

### Champs particuliers

#### `DateMAJ`

Date de dernière mise à jour de la correspondance. Posée par le serveur à chaque enregistrement : la valeur envoyée est ignorée.

#### `RefExterne`

Identifiant dans le système externe. Unique pour un même `Type` : une création avec un couple `RefExterne` et `Type` déjà connu met à jour la correspondance existante.

#### `IdObjet`

Identifiant de l'objet de l'application référencé. Une valeur 0 est enregistrée telle quelle et détache la correspondance de son objet.

### Données obligatoires

- `RefExterne`, identifiant dans le système externe
- `Type`, type de l'objet référencé

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/ReferenceExterne \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "RefExterne": "texte",
  "Type": "texte"
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/selection/$metadata#ReferenceExterne/$entity",
  "Id": 2771656,
  "Nom": "",
  "Code": "",
  "DateMAJ": null,
  "RefExterne": "texte",
  "Type": "texte",
  "CRC": "",
  "IdObjet": 0
}
```

:::

## Modifier une référence externe

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/ReferenceExterne/2771656 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "",
  "Code": "",
  "DateMAJ": null,
  "RefExterne": "texte",
  "Type": "texte",
  "CRC": "",
  "IdObjet": 0
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/selection/$metadata#ReferenceExterne/$entity",
  "Id": 2771656,
  "Nom": "",
  "Code": "",
  "DateMAJ": null,
  "RefExterne": "texte",
  "Type": "texte",
  "CRC": "",
  "IdObjet": 0
}
```

:::

## Supprimer une référence externe

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/ReferenceExterne/2771656 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
