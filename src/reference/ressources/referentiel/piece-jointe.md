# Pièce jointe

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

## Récupérer une pièce jointe avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/messages/Attachment/2792059 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/messages/$metadata#Attachment/$entity",
  "Id": 2792059,
  "Nom": "",
  "Code": "",
  "MessageId": 0,
  "Fichier": "00000000-0000-0000-0000-000000000000",
  "Path": "",
  "Libelle": "",
  "Contenu": null,
  "LegacyNumMail": 0
}
```

:::

## Créer une pièce jointe

### Champs particuliers

#### `Fichier`

Identifiant du fichier de la pièce jointe dans le stockage. Si absent et que `Contenu` est fourni, le serveur dépose le fichier dans le stockage et pose cet identifiant.

#### `Contenu`

Contenu du fichier, encodé en base64. Déposé dans le stockage de fichiers, pas enregistré avec la pièce jointe.

#### `LegacyNumMail`

Identifiant de l'e-mail sortant historique dont provient la pièce jointe. Non enregistré à l'écriture. Lecture seule.

### Données obligatoires

- `MessageId`, identifiant du message de la pièce jointe *(voir [Message](/reference/ressources/referentiel/message))*

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/messages/Attachment \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "MessageId": 2181193
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/messages/$metadata#Attachment/$entity",
  "Id": 2792059,
  "Nom": "",
  "Code": "",
  "MessageId": 2181193,
  "Fichier": "00000000-0000-0000-0000-000000000000",
  "Path": "",
  "Libelle": "",
  "Contenu": null,
  "LegacyNumMail": 0
}
```

:::

## Modifier une pièce jointe

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/messages/Attachment/2792059 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "",
  "Code": "",
  "MessageId": 2181193,
  "Fichier": "00000000-0000-0000-0000-000000000000",
  "Path": "",
  "Libelle": "",
  "Contenu": null
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/messages/$metadata#Attachment/$entity",
  "Id": 2792059,
  "Nom": "",
  "Code": "",
  "MessageId": 2181193,
  "Fichier": "00000000-0000-0000-0000-000000000000",
  "Path": "",
  "Libelle": "",
  "Contenu": null,
  "LegacyNumMail": 0
}
```

:::

## Supprimer une pièce jointe

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/messages/Attachment/2792059 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
