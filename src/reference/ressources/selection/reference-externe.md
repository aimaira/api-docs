# Référence externe

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

## Récupérer une référence externe avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/ReferenceExterne/1234567 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/selection/$metadata#ReferenceExterne/$entity",
  "DateMAJ": null,
  "RefExterne": "",
  "Type": "",
  "CRC": "",
  "IdObjet": 0,
  "Id": 1234567,
  "Nom": "",
  "Code": ""
}
```

:::

## Créer une référence externe

### Champs particuliers

#### `DateMAJ`

Date de dernière mise à jour de la correspondance. Posée par le serveur à chaque enregistrement : la valeur envoyée est ignorée.

#### `RefExterne`

Identifiant dans le système externe. Unique pour un même `Type` : une création avec un couple `RefExterne` et `Type` déjà connu met à jour la correspondance existante.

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
  "DateMAJ": null,
  "RefExterne": "texte",
  "Type": "texte",
  "CRC": "",
  "IdObjet": 0,
  "Id": 1234567,
  "Nom": "",
  "Code": ""
}
```

:::

## Modifier une référence externe

Comme pour toute autre mise à jour de données, [cette mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees) s’applique.

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/ReferenceExterne/1234567 \
  --request PUT \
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
  "DateMAJ": null,
  "RefExterne": "texte",
  "Type": "texte",
  "CRC": "",
  "IdObjet": 0,
  "Id": 1234567,
  "Nom": "",
  "Code": ""
}
```

:::

## Supprimer une référence externe

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/ReferenceExterne/1234567 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
