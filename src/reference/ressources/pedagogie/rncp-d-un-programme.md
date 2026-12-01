# RNCP d'un programme

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

::: info À savoir

La liste se filtre par programme : `$filter=ProgrammeId eq {identifiant}`. Sans filtre, elle est vide. `CodeRncp`, `PublicationJobo`, `EcheanceEnregistrement` et `Etat` viennent du référentiel RNCP : ils sont en lecture seule. `Nom` et `Code` ne sont pas utilisés. Un enregistrement refusé répond 400 avec le motif, ou 404 si le RNCP n'existe pas ; il ne renvoie pas d'`Id` à -1.

:::

## Lister les RNCP des programmes

::: code-group

```bash [cURL]
curl 'https://myapi.aimaira.net/GraphV1/ProgrammeRncp?$filter=ProgrammeId%20eq%202619888' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#ProgrammeRncp",
  "value": [
    {
      "Id": 2809618,
      "Nom": "",
      "Code": "",
      "ProgrammeId": 0,
      "ReferentielCompetenceRncpId": 0,
      "CodeRncp": "",
      "CodeDiplome": "",
      "Libelle": "",
      "LibelleEn": "",
      "PublicationJobo": null,
      "EcheanceEnregistrement": null,
      "DateDebutExploit": null,
      "DateFinExploit": null,
      "Etat": false,
      "ParDefaut": false
    }
  ]
}
```

:::

## Récupérer un RNCP d'un programme avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/ProgrammeRncp/2809618 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#ProgrammeRncp/$entity",
  "Id": 2809618,
  "Nom": "",
  "Code": "",
  "ProgrammeId": 0,
  "ReferentielCompetenceRncpId": 0,
  "CodeRncp": "",
  "CodeDiplome": "",
  "Libelle": "",
  "LibelleEn": "",
  "PublicationJobo": null,
  "EcheanceEnregistrement": null,
  "DateDebutExploit": null,
  "DateFinExploit": null,
  "Etat": false,
  "ParDefaut": false
}
```

:::

## Créer un RNCP d'un programme

### Champs particuliers

#### `ProgrammeId`

Non modifiable après la création.

#### `ReferentielCompetenceRncpId`

Identifiant de la fiche du référentiel RNCP (voir la ressource `ReferentielCompetenceRncp`). Doit exister dans le référentiel RNCP. Non modifiable après la création : pour changer de RNCP, supprimer celui-ci et en ajouter un autre.

#### `CodeRncp`

Code RNCP (ex. `RNCP35512`). Repris du référentiel RNCP. Lecture seule.

#### `Libelle`

Libellé du RNCP pour ce programme, en français. Ne peut pas être vidé en modification.

#### `PublicationJobo`

Date de publication au Journal officiel. Repris du référentiel RNCP. Lecture seule.

#### `EcheanceEnregistrement`

Date d'échéance de l'enregistrement au RNCP. Repris du référentiel RNCP. Lecture seule.

#### `Etat`

État de la fiche dans le référentiel RNCP. Repris du référentiel RNCP. Lecture seule.

#### `ParDefaut`

Indique si c'est le RNCP par défaut du programme. À `true`, le code RNCP, le libellé et le code diplôme du programme sont mis à jour. Ne peut pas être remis à `false` : désigner un autre RNCP du programme par défaut.

### Données obligatoires

- `ProgrammeId`
- `ReferentielCompetenceRncpId`, identifiant de la fiche du référentiel RNCP (voir la ressource `ReferentielCompetenceRncp`)
- `Libelle`, libellé du RNCP pour ce programme, en français

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/ProgrammeRncp \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "ProgrammeId": 2619888,
  "ReferentielCompetenceRncpId": 2691015,
  "Libelle": "texte"
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#ProgrammeRncp/$entity",
  "Id": 2809618,
  "Nom": "",
  "Code": "",
  "ProgrammeId": 2619888,
  "ReferentielCompetenceRncpId": 2691015,
  "CodeRncp": "",
  "CodeDiplome": "",
  "Libelle": "texte",
  "LibelleEn": "",
  "PublicationJobo": null,
  "EcheanceEnregistrement": null,
  "DateDebutExploit": null,
  "DateFinExploit": null,
  "Etat": false,
  "ParDefaut": false
}
```

:::

## Modifier un RNCP d'un programme

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/ProgrammeRncp/2809618 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "",
  "Code": "",
  "ProgrammeId": 2619888,
  "ReferentielCompetenceRncpId": 2691015,
  "CodeDiplome": "",
  "Libelle": "texte",
  "LibelleEn": "",
  "DateDebutExploit": null,
  "DateFinExploit": null,
  "ParDefaut": false
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#ProgrammeRncp/$entity",
  "Id": 2809618,
  "Nom": "",
  "Code": "",
  "ProgrammeId": 2619888,
  "ReferentielCompetenceRncpId": 2691015,
  "CodeRncp": "",
  "CodeDiplome": "",
  "Libelle": "texte",
  "LibelleEn": "",
  "PublicationJobo": null,
  "EcheanceEnregistrement": null,
  "DateDebutExploit": null,
  "DateFinExploit": null,
  "Etat": false,
  "ParDefaut": false
}
```

:::

## Supprimer un RNCP d'un programme

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/ProgrammeRncp/2809618 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
