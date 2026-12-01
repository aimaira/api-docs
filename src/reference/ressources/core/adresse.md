# Adresse

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

::: info À savoir

Une adresse n'est enregistrée que si au moins `Adresse1`, `Ville` ou `PaysId` est renseigné. Un refus (données incomplètes ou droits insuffisants) renvoie un `Id` négatif, code d'erreur différent de -1 ; un échec de l'enregistrement renvoie l'`Id` d'origine : 0 en création, l'identifiant inchangé en modification.

:::

## Récupérer une adresse avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Adresse/2881678 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Adresse/$entity",
  "Id": 2881678,
  "Nom": "",
  "Code": "",
  "Adresse1": "",
  "Adresse2": "",
  "Adresse3": "",
  "Adresse4": "",
  "CodePostal": "",
  "Ville": "",
  "Cedex": "",
  "PaysId": 0,
  "DatePeremption": null
}
```

:::

## Créer une adresse

### Champs particuliers

#### `CodePostal`

8 caractères au plus.

#### `Ville`

32 caractères au plus.

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Adresse \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "Nom",
  "Code": "CODE",
  "Adresse1": "texte",
  "Adresse2": "texte",
  "Adresse3": "texte",
  "Adresse4": "texte",
  "CodePostal": "texte",
  "Ville": "texte",
  "Cedex": "texte",
  "PaysId": 2513811,
  "DatePeremption": "2026-09-01T08:00:00+02:00"
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Adresse/$entity",
  "Id": 2881678,
  "Nom": "Nom",
  "Code": "CODE",
  "Adresse1": "texte",
  "Adresse2": "texte",
  "Adresse3": "texte",
  "Adresse4": "texte",
  "CodePostal": "texte",
  "Ville": "texte",
  "Cedex": "texte",
  "PaysId": 2513811,
  "DatePeremption": "2026-09-01T08:00:00+02:00"
}
```

:::

## Modifier une adresse

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Adresse/2881678 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "Nom",
  "Code": "CODE",
  "Adresse1": "texte",
  "Adresse2": "texte",
  "Adresse3": "texte",
  "Adresse4": "texte",
  "CodePostal": "texte",
  "Ville": "texte",
  "Cedex": "texte",
  "PaysId": 2513811,
  "DatePeremption": "2026-09-01T08:00:00+02:00"
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Adresse/$entity",
  "Id": 2881678,
  "Nom": "Nom",
  "Code": "CODE",
  "Adresse1": "texte",
  "Adresse2": "texte",
  "Adresse3": "texte",
  "Adresse4": "texte",
  "CodePostal": "texte",
  "Ville": "texte",
  "Cedex": "texte",
  "PaysId": 2513811,
  "DatePeremption": "2026-09-01T08:00:00+02:00"
}
```

:::

## Supprimer une adresse

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Adresse/2881678 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
