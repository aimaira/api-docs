# Organisme financeur

Tantôt appelé OPCA (Organismes Paritaires Collecteurs Agréés), tantôt appelé OPCO (OPérateurs de COmpétences) dans
AIMAIRA pour des raisons historiques, l’entité appelée organisme financeur représentent le financeur d’une formation, en
relation avec une [convention](/reference/ressources/relation-entreprise/convention).

## Lister les organismes financeurs

::: code-group

```bash [cURL]
curl 'https://myapi.aimaira.net/GraphV1/OPCA' \
  -u 'nomdutilisateur:motdepasse'
```

:::

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#OPCA",
  "value": [
    {
      "Id": 2214763,
      "Nom": "AFDAS",
      "Code": "OFP1",
      "EntiteJuridiqueId": 74,
      "RefClient": 2214756,
      "AdresseId": 0,
      "EntrepriseId": null,
      "CommentaireId": 0,
      "ContactId": null,
      "NouvelleReference": 0,
      "LibelleExterne": "AFDAS",
      "ClefCFADock": "",
      "CFADockdossier": false,
      "CFADockfacture": false,
      "FA13v10": false
    },
    {
      "Id": 2214779,
      "Nom": "AKTO",
      "Code": "OFP2",
      "EntiteJuridiqueId": 74,
      "RefClient": 2214772,
      "AdresseId": 0,
      "EntrepriseId": null,
      "CommentaireId": 0,
      "ContactId": null,
      "NouvelleReference": 0,
      "LibelleExterne": "AKTO - OPCO DES ENTREPRISES ET DES SALARIÉS À FORTE INTENSITÉ DE MAIN-D’ŒUVRE",
      "ClefCFADock": "",
      "CFADockdossier": false,
      "CFADockfacture": false,
      "FA13v10": false
    },
    {
      "Id": 2214795,
      "Nom": "ATLAS",
      "Code": "OFP3",
      "EntiteJuridiqueId": 74,
      "RefClient": 2214788,
      "AdresseId": 0,
      "EntrepriseId": null,
      "CommentaireId": 0,
      "ContactId": null,
      "NouvelleReference": 0,
      "LibelleExterne": "ATLAS",
      "ClefCFADock": "",
      "CFADockdossier": false,
      "CFADockfacture": false,
      "FA13v10": false
    },
    ...
  ]
}
```

:::

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

::: info À savoir

Le code doit être unique au sein de l'entité juridique, sinon rien n'est enregistré.

:::

## Récupérer un organisme financeur avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/OPCA/2397726 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#OPCA/$entity",
  "Id": 2397726,
  "Nom": "",
  "Code": "",
  "EntiteJuridiqueId": 0,
  "RefClient": 0,
  "AdresseId": 0,
  "EntrepriseId": null,
  "CommentaireId": 0,
  "ContactId": null,
  "NouvelleReference": 0,
  "LibelleExterne": "",
  "ClefCFADock": "",
  "CleAuthentification_DateFinValidite": null,
  "CFADockdossier": false,
  "CFADockfacture": false,
  "FA13v10": false,
  "CodeAdressage": null
}
```

:::

## Créer un organisme financeur

### Champs particuliers

#### `RefClient`

Identifiant du client associé à l'organisme financeur. S'il n'est pas renseigné à la création, le serveur crée le client et y rattache l'organisme.

#### `CFADockdossier`

Indique si les dossiers sont transmis à l'organisme financeur par CFADOCK. Toujours écrit : s'il est omis, il vaut `false` et remplace la valeur existante.

#### `CFADockfacture`

Indique si les factures sont transmises à l'organisme financeur par CFADOCK. Toujours écrit : s'il est omis, il vaut `false` et remplace la valeur existante.

#### `FA13v10`

Indique si l'organisme financeur utilise le format de facture FA13 v10. Toujours écrit : s'il est omis, il vaut `false` et remplace la valeur existante.

### Données obligatoires

- `Nom`, nom ou libellé de la ressource
- `Code`, code de la ressource

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/OPCA \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "Nom",
  "Code": "CODE"
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#OPCA/$entity",
  "Id": 2397726,
  "Nom": "Nom",
  "Code": "CODE",
  "EntiteJuridiqueId": 0,
  "RefClient": 0,
  "AdresseId": 0,
  "EntrepriseId": null,
  "CommentaireId": 0,
  "ContactId": null,
  "NouvelleReference": 0,
  "LibelleExterne": "",
  "ClefCFADock": "",
  "CleAuthentification_DateFinValidite": null,
  "CFADockdossier": false,
  "CFADockfacture": false,
  "FA13v10": false,
  "CodeAdressage": null
}
```

:::

## Modifier un organisme financeur

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/OPCA/2397726 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "Nom",
  "Code": "CODE",
  "EntiteJuridiqueId": 0,
  "RefClient": 0,
  "AdresseId": 0,
  "EntrepriseId": null,
  "CommentaireId": 0,
  "ContactId": null,
  "NouvelleReference": 0,
  "LibelleExterne": "",
  "ClefCFADock": "",
  "CleAuthentification_DateFinValidite": null,
  "CFADockdossier": false,
  "CFADockfacture": false,
  "FA13v10": false,
  "CodeAdressage": null
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#OPCA/$entity",
  "Id": 2397726,
  "Nom": "Nom",
  "Code": "CODE",
  "EntiteJuridiqueId": 0,
  "RefClient": 0,
  "AdresseId": 0,
  "EntrepriseId": null,
  "CommentaireId": 0,
  "ContactId": null,
  "NouvelleReference": 0,
  "LibelleExterne": "",
  "ClefCFADock": "",
  "CleAuthentification_DateFinValidite": null,
  "CFADockdossier": false,
  "CFADockfacture": false,
  "FA13v10": false,
  "CodeAdressage": null
}
```

:::

## Supprimer un organisme financeur

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/OPCA/2397726 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
