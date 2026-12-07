# Fichier

Cette entité représente un fichier lié à une autre entité et disponible dans l’onglet Fichier de l’interface
d’administration.

La valeur du champ `StreamId` correspond au `Streamid` [dossier](/reference/ressources/file/directory) et le champ `stream` correspond contenu du fichier encodé
en base64.

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

::: info À savoir

La lecture ne renvoie rien pour un dossier ni pour un fichier supprimé de la corbeille. La modification (PUT) ne renvoie pas le fichier mais un booléen : `true` si le fichier a été modifié, `false` sinon. La suppression (DELETE) met le fichier à la corbeille ; l'action `File({identifiant})/DeleteFileHard` le supprime définitivement.

:::

## Récupérer un fichier avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/File/2307075 \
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
  "Name": "",
  "Creation_time": null,
  "Update_time": null,
  "Delete_time": null,
  "Last_access_time": null,
  "Isdirectory": false,
  "File_extension": "",
  "Size": 0,
  "stream": null
}
```

:::

## Créer un fichier

### Champs particuliers

#### `Streamid`

Identifiant du fichier. À la création, contient l'identifiant du dossier parent ; la réponse renvoie le fichier créé avec son propre identifiant. En modification, c'est l'identifiant de l'URL qui est pris en compte.

#### `Creation_time`

Date et heure de création. Lecture seule.

#### `Update_time`

Date et heure de dernière modification. Lecture seule.

#### `Delete_time`

Date et heure de mise à la corbeille. Lecture seule.

#### `Last_access_time`

Date et heure du dernier accès. Lecture seule.

#### `Isdirectory`

Indique si l'élément est un dossier (toujours faux pour un fichier renvoyé). Lecture seule.

#### `File_extension`

Extension du fichier, point compris. Déduite du nom par le serveur. Lecture seule.

#### `Size`

Taille du fichier en octets. Calculée par le serveur. Lecture seule.

### Données obligatoires

- `Streamid`, identifiant du fichier
- `Name`, nom du fichier, extension comprise
- `stream`, contenu du fichier, encodé en base64

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/File \
  --request POST \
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

## Supprimer définitivement un fichier

Place le fichier dans la corbeille s'il n'y est pas déjà, puis le masque aussi de la corbeille. Un dossier est refusé (400) ; un fichier introuvable renvoie 404.

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/File/2307075/DeleteFileHard \
  --request POST \
  -u 'nomdutilisateur:motdepasse'
```

:::

## Récupérer la description d'un fichier

Même résultat que `$expand=Description` sur la lecture du fichier.

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/File/2307075/Description \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Description/$entity",
  "Streamid": "00000000-0000-0000-0000-000000000000",
  "DateCreation": "0001-01-01T00:00:00Z",
  "DateValidation": null,
  "Contexte": null,
  "Regroupement": null,
  "DossierTemp": null,
  "DossierCible": null,
  "Statut": 0,
  "Valideur": null
}
```

:::

<!-- reference:end -->
