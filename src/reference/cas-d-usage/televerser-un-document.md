# Téléverser un document

Les fichiers liés à un apprenant, à un candidat ou à une convention doivent être déposés dans une arborescence dont les
noms de dossiers suivent des règles strictes. Si un des dossiers de l’arborescence n’existe pas, il faut le créer.

## Arborescence

Les chemins partent du partage de fichiers de l’instance (`FileSystemShareName`, voir [instance][instance]), ici
`moncampus` :

| Entité                  | Dossier                                                    | Exemple                        |
|-------------------------|------------------------------------------------------------|--------------------------------|
| Apprenant               | code de l’apprenant                                        | `moncampus\A00001`             |
| Photo de l’apprenant    | fichier `{code}.jpg` dans le dossier de l’apprenant        | `moncampus\A00001\A00001.jpg`  |
| Candidat                | code du candidat                                           | `moncampus\C00001`             |
| Dossier de candidature  | numéro du dossier, dans le dossier du candidat             | `moncampus\C00001\C00001-1`    |
| Convention              | code de la convention, dans le dossier `Convention`        | `moncampus\Convention\CS00001` |

## Enchaînement

| Étape | Requête                                                                    | Objectif                                                                        |
|-------|----------------------------------------------------------------------------|---------------------------------------------------------------------------------|
| 1     | `GET /Apprenant/{id}/Directory` (ou `Candidat`, `Dossier`)                 | Trouver le dossier d’un apprenant, d’un candidat ou d’un dossier de candidature |
| 1 bis | `GET /Directory?$filter=Path eq '…'`, sinon `POST /Directory` (convention) | Trouver ou créer le dossier d’une convention                                    |
| 2     | `POST /File`                                                               | Déposer le fichier                                                              |
| 3     | `POST /Description`                                                        | Rattacher le fichier à son entité et à son type de pièce                        |

## 1. Récupérer le dossier de l’entité

Pour un [apprenant][apprenant], un [candidat][candidat] ou un [dossier de candidature][dossier], demandez directement
le dossier de l’entité. Le serveur le crée s’il n’existe pas encore :

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Apprenant/2253466/Directory \
  -u 'nomdutilisateur:motdepasse'
```

:::

La réponse est le dossier : gardez son `Streamid`. Les mêmes requêtes existent pour un candidat
(`GET /Candidat/{id}/Directory`) et pour un dossier de candidature (`GET /Dossier/{id}/Directory`).

### Dossier d’une convention

Une convention n’a pas cette requête. Récupérez le `FileSystemShareName` de l’[instance][instance], puis
[cherchez le dossier par son chemin][recuperer-un-dossier] :

::: code-group

```bash [cURL]
curl 'https://myapi.aimaira.net/GraphV1/Directory?$filter=Path%20eq%20%27moncampus%5CConvention%5CCS00001%27' \
  -u 'nomdutilisateur:motdepasse'
```

:::

Sans filtre sur le chemin, la liste des dossiers est vide. Si le dossier n’existe pas encore,
[créez-le][creer-un-dossier] dans le dossier `Convention` : `Name` porte le code de la convention et `Streamid`
l’identifiant du dossier parent. La création répond seulement l’identifiant (`Streamid`) du dossier créé.

## 2. Créer le fichier

[Créez le fichier][creer-un-fichier] : `Streamid` porte l’identifiant du dossier parent, `Name` le nom du fichier avec
son extension, et `stream` son contenu encodé en base 64.

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/File \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "Streamid": "5c4d60ce-7ab2-4ddd-8d89-2c956b012d4a",
  "Name": "Convention signée.pdf",
  "stream": "JVBERi0xLjcKJeLjz9MKMSAwIG9iago8PC9UeXBlL0NhdGFsb2cvUGFnZXMgMiAwIFI+PgplbmRvYmoK"
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

La réponse renvoie le fichier créé avec son propre `Streamid` : c’est lui qu’il faut décrire à l’étape suivante. Si le
fichier n’a pas pu être créé, la requête répond en erreur.

::: warning Convention en saisie

Tant qu’une convention est dans un état de code `SAISIE`, chaque enregistrement de la convention met à la corbeille les
fichiers de son dossier dont le nom contient « convention » ou « usign ». Déposez la convention signée une fois la
convention sortie de cet état.

:::

## 3. Décrire le fichier

[Créez la description][creer-une-description] du fichier, pour le rattacher à son entité et à son type de pièce :

- `Streamid` : l’identifiant du fichier créé à l’étape 2 ;
- `Contexte` : le code de l’entité liée (apprenant, candidat, convention…) ;
- `Regroupement` : le code du type de pièce, consultable dans l’interface d’administration, **Référentiel / Paramètres
  / Type de pièce** ;
- `DossierCible` : le chemin du dossier où classer le fichier, conforme à l’arborescence ci-dessus.

Pour enregistrer le document comme validé, ajoutez `Statut` à `1`, `DateValidation` et `Valideur`.

[instance]: /reference/ressources/core/instance#recuperer-les-informations-de-l-instance
[apprenant]: /reference/ressources/inscription/apprenant
[candidat]: /reference/ressources/admission/candidat
[dossier]: /reference/ressources/admission/dossier
[recuperer-un-dossier]: /reference/ressources/file/directory#afficher-les-informations-d-un-dossier-a-partir-d-un-chemin
[creer-un-dossier]: /reference/ressources/file/directory#creer-un-dossier
[creer-un-fichier]: /reference/ressources/file/file#creer-un-fichier
[creer-une-description]: /reference/ressources/file/description#creer-une-description
