# Fichier

Cette entité représente un fichier lié à une autre entité et disponible dans l’onglet Fichier de l’interface
d’administration.

La valeur du champ `StreamId` correspond au `Streamid` [dossier](/reference/ressources/file/directory) et le champ `stream` correspond contenu du fichier encodé
en base64.

## Récupérer un fichier avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/File/5c4d60ce-7ab2-4ddd-8d89-2c956b012d4a \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#File/$entity",
  "Streamid": "1eaf9480-8680-4370-be16-6ce4d67b79fc",
  "Name": "A00005.jpg",
  "Creation_time": "2024-05-21T10:17:57.3766667Z",
  "Update_time": "2024-05-21T10:17:57.3766667Z",
  "Delete_time": null,
  "Last_access_time": "2024-05-21T10:17:57.3766667Z",
  "Isdirectory": false,
  "File_extension": ".jpg",
  "Size": 3178,
  "stream": "NjIxNiA6IA0KIC0gTW....................0aW9ubmFpcmUNCg==",
  "Id": 32
}
```

:::

## Créer un fichier

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/File  \
  --request POST \
  --data '{
  "Streamid": "5c4d60ce-7ab2-4ddd-8d89-2c956b012d4a",
  "Name": "A00005.jpg",
  "File_extension": ".jpg",
  "stream": "NjIxNiA6IA0KIC0gTW....................0aW9ubmFpcmUNCg=="
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#File/$entity",
  "Streamid": "1eaf9480-8680-4370-be16-6ce4d67b79fc",
  "Name": "A00005.jpg",
  "Creation_time": "2024-05-21T10:17:57.3766667Z",
  "Update_time": "2024-05-21T10:17:57.3766667Z",
  "Delete_time": null,
  "Last_access_time": "2024-05-21T10:17:57.3766667Z",
  "Isdirectory": false,
  "File_extension": ".jpg",
  "Size": 3178,
  "stream": "NjIxNiA6IA0KIC0gTW....................0aW9ubmFpcmUNCg==",
  "Id": 32
}
```

:::

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

::: info À savoir

La lecture ne renvoie rien pour un dossier ni pour un fichier supprimé de la corbeille. La modification (PUT) ne renvoie pas le fichier mais un booléen : `true` si le fichier a été modifié, `false` sinon. La suppression (DELETE) met le fichier à la corbeille ; l'action `File({identifiant})/DeleteFileHard` le supprime définitivement.

:::

## Modifier un fichier

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/File/2307075 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Streamid": "00000000-0000-0000-0000-000000000000",
  "Name": "texte",
  "stream": "SGVsbG8="
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#File/$entity",
  "Id": 2307075,
  "Streamid": "00000000-0000-0000-0000-000000000000",
  "Name": "texte",
  "Creation_time": null,
  "Update_time": null,
  "Delete_time": null,
  "Last_access_time": null,
  "Isdirectory": false,
  "File_extension": "",
  "Size": 0,
  "stream": "SGVsbG8="
}
```

:::

## Supprimer un fichier

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/File/2307075 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
