# Dossier

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

::: info À savoir

La liste ne renvoie un dossier que si la requête filtre sur `Path` avec une égalité (`$filter=Path eq 'Partage\Dossier'`) ; sans ce filtre elle est vide. La lecture par identifiant renvoie la liste des dossiers et fichiers contenus dans le dossier. La création (POST) ne renvoie pas le dossier mais son identifiant (`Streamid`) seul ; la modification (PUT) renvoie un booléen : `true` si le dossier a été modifié, `false` sinon.

:::

## Lister les dossiers

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Directory \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Directory",
  "value": [
    {
      "Id": 2383368,
      "Streamid": "00000000-0000-0000-0000-000000000000",
      "Name": "",
      "Creation_time": null,
      "Update_time": null,
      "Delete_time": null,
      "Last_access_time": null,
      "Isdirectory": false,
      "File_extension": "",
      "Path": "",
      "Size": 0,
      "stream": null
    }
  ]
}
```

:::

## Récupérer un dossier avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Directory/2383368 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Directory/$entity",
  "Id": 2383368,
  "Streamid": "00000000-0000-0000-0000-000000000000",
  "Name": "",
  "Creation_time": null,
  "Update_time": null,
  "Delete_time": null,
  "Last_access_time": null,
  "Isdirectory": false,
  "File_extension": "",
  "Path": "",
  "Size": 0,
  "stream": null
}
```

:::

## Créer un dossier

### Champs particuliers

#### `Streamid`

Identifiant du dossier. À la création, contient l'identifiant du dossier parent (celui du dossier racine pour un dossier à la racine) ; l'identifiant du dossier créé est renvoyé en réponse. En modification, c'est l'identifiant de l'URL qui est pris en compte.

#### `Creation_time`

Date et heure de création. Lecture seule.

#### `Update_time`

Date et heure de dernière modification. Lecture seule.

#### `Delete_time`

Date et heure de mise à la corbeille. Lecture seule.

#### `Last_access_time`

Date et heure du dernier accès. Lecture seule.

#### `Isdirectory`

Indique si l'élément est un dossier. Lecture seule.

#### `File_extension`

Extension du fichier, point compris (vide pour un dossier). Lecture seule.

#### `Path`

Chemin du dossier, sous la forme `{FileSystemShareName}\{FilePath}`. `FileSystemShareName` se lit sur [Instance](/reference/ressources/core/instance) ; `FilePath` est un dossier de l'arborescence de l'interface d'administration, par exemple `A00001`. Le seul `FileSystemShareName` désigne le dossier racine. Renseigné seulement dans la réponse à une recherche par chemin. Lecture seule.

#### `Size`

Taille en octets. Lecture seule.

#### `stream`

Contenu du fichier, encodé en base64 (vide pour un dossier). Lecture seule.

### Données obligatoires

- `Streamid`, identifiant du dossier
- `Name`, nom du dossier ou du fichier

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Directory \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "Streamid": "00000000-0000-0000-0000-000000000000",
  "Name": "texte"
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Directory/$entity",
  "Id": 2383368,
  "Streamid": "00000000-0000-0000-0000-000000000000",
  "Name": "texte",
  "Creation_time": null,
  "Update_time": null,
  "Delete_time": null,
  "Last_access_time": null,
  "Isdirectory": false,
  "File_extension": "",
  "Path": "",
  "Size": 0,
  "stream": null
}
```

:::

## Modifier un dossier

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Directory/2383368 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Streamid": "00000000-0000-0000-0000-000000000000",
  "Name": "texte"
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Directory/$entity",
  "Id": 2383368,
  "Streamid": "00000000-0000-0000-0000-000000000000",
  "Name": "texte",
  "Creation_time": null,
  "Update_time": null,
  "Delete_time": null,
  "Last_access_time": null,
  "Isdirectory": false,
  "File_extension": "",
  "Path": "",
  "Size": 0,
  "stream": null
}
```

:::

## Supprimer un dossier

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Directory/2383368 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
