# Dossier

## Afficher les informations d’un dossier à partir d’un chemin

### Obtenir le `FileSystemShareName`

Chaque dossier est lié à un système de fichiers. Le nom de ce partage de fichier est disponible dans l’entité `Instance`
et récupérable via un appel au [point d’entrée Instance][instance].

### Récupérer un dossier de l’arborescence

`FilePath` correspond à un dossier dans l’arborescence disponible dans l’interface d’administration (par exemple 
A00001).

::: warning Note

Si l’option de requête `$filter=path eq ...` n’est pas spécifiée, ce point d’entrée retourne systématiquement une liste
vide.

:::

::: code-group

```bash [cURL]
curl 'https://myapi.aimaira.net/GraphV1/Directory?$filter=path eq {FileSystemShareName}\{FilePath}'  \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Dossier racine

Le dossier racine est récupérable en passant uniquement le `FileSystemShareName` comme suit.

::: code-group

```bash [cURL]
curl 'https://myapi.aimaira.net/GraphV1/Directory?$filter=path eq {FileSystemShareName}'  \
  -u 'nomdutilisateur:motdepasse'
```

:::

#### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Directory",
  "value": [
    {
      "Streamid": "4ad48217-bd62-43bb-82ac-91187c7994ef",
      "Name": "moncampus",
      "Creation_time": "2015-07-15T00:00:00+02:00",
      "Update_time": null,
      "Delete_time": null,
      "Last_access_time": null,
      "Isdirectory": true,
      "File_extension": "",
      "Path": "moncampus",
      "Size": 0,
      "stream": "",
      "Id": 2
    }
  ]
}
```

:::

## Créer un dossier

Il est parfois nécessaire de créer un dossier de l’arborescence s’il n’existe pas encore.
Le champ `Streamid` correspond à l’identifiant du dossier parent. 

Si ce dossier doit être à la racine, le `Streamid` correspond au dossier racine.

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Directory  \
  --request POST \
  --data '{
  "Name": "A00001",
  "Streamid": "4ad48217-bd62-43bb-82ac-91187c7994ef"
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
    "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Edm.Guid",
    "value": "60ab4e78-ff61-4e90-a230-b91346ad17b7"
}
```

:::

`value` correspond à l’identifiant du dossier créé.

## Lister les dossiers et fichiers d’un dossier

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Directory/e41f31cf-faaa-4afe-a12f-5ec61cc5beaa \
  -u 'nomdutilisateur:motdepasse'
```

### Réponse

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Directory",
  "value": [
    {
      "Streamid": "d967ef6f-0b68-42a6-8c30-3f95101e141d",
      "Name": "A00550.jpg",
      "Creation_time": "2026-02-16T17:34:16.14Z",
      "Update_time": "2026-02-16T17:34:16.14Z",
      "Delete_time": null,
      "Last_access_time": "2026-02-16T17:34:16.14Z",
      "Isdirectory": false,
      "File_extension": ".jpg",
      "Path": null,
      "Size": 0,
      "stream": "",
      "Id": 133018
    },
    {
      "Streamid": "213de897-28cd-4471-bcd7-e0dea2cbc5d4",
      "Name": "DossierA",
      "Creation_time": "2026-02-16T17:34:16.2433333Z",
      "Update_time": "2026-02-16T17:34:16.2433333Z",
      "Delete_time": null,
      "Last_access_time": "2026-02-16T17:34:16.2433333Z",
      "Isdirectory": true,
      "File_extension": "",
      "Path": null,
      "Size": 0,
      "stream": "",
      "Id": 133019
    }
  ]
}
```

[instance]: /reference/ressources/core/instance

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

::: info À savoir

La liste ne renvoie un dossier que si la requête filtre sur `Path` avec une égalité (`$filter=Path eq 'Partage\Dossier'`) ; sans ce filtre elle est vide. La lecture par identifiant renvoie la liste des dossiers et fichiers contenus dans le dossier. La création (POST) ne renvoie pas le dossier mais son identifiant (`Streamid`) seul ; la modification (PUT) renvoie un booléen : `true` si le dossier a été modifié, `false` sinon.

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
