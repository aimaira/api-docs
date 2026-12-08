# Groupe

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

::: info À savoir

La création exige un rattachement : `PeriodeId`, `SequenceId` ou `CoursId`. À l'enregistrement, le serveur met à jour les apprenants des séances planifiées du groupe.

:::

## Récupérer un groupe avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Groupe/2251179 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Groupe/$entity",
  "Id": 2251179,
  "Nom": "",
  "Code": "",
  "PeriodeId": 0,
  "SequenceId": 0,
  "CoursId": 0,
  "Capacite": 0,
  "ReferenceSequences": null,
  "AppreciationId": null,
  "Effectif": 0
}
```

:::

## Créer un groupe

### Champs particuliers

#### `AppreciationId`

Identifiant de la note (texte) d'appréciation du groupe. Non enregistré par l'API. Lecture seule. Voir [Note](/reference/ressources/core/note).

#### `Effectif`

Nombre d'apprenants inscrits dans le groupe. Calculé par le serveur. Lecture seule.

### Données obligatoires

- `Nom`, nom ou libellé de la ressource
- `Code`, code de la ressource

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Groupe \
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
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Groupe/$entity",
  "Id": 2251179,
  "Nom": "Nom",
  "Code": "CODE",
  "PeriodeId": 0,
  "SequenceId": 0,
  "CoursId": 0,
  "Capacite": 0,
  "ReferenceSequences": null,
  "AppreciationId": null,
  "Effectif": 0
}
```

:::

## Modifier un groupe

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Groupe/2251179 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "Nom",
  "Code": "CODE",
  "PeriodeId": 0,
  "SequenceId": 0,
  "CoursId": 0,
  "Capacite": 0,
  "ReferenceSequences": null
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Groupe/$entity",
  "Id": 2251179,
  "Nom": "Nom",
  "Code": "CODE",
  "PeriodeId": 0,
  "SequenceId": 0,
  "CoursId": 0,
  "Capacite": 0,
  "ReferenceSequences": null,
  "AppreciationId": null,
  "Effectif": 0
}
```

:::

## Supprimer un groupe

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Groupe/2251179 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

## Lister les inscriptions à un groupe

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Groupe/2251179/InscriptionGroupes \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#InscriptionGroupe",
  "value": [
    {
      "Id": 2062939,
      "Nom": "",
      "Code": "",
      "ApprenantId": 0,
      "GroupeId": 0,
      "Herite": false,
      "GroupeFilsId": null
    }
  ]
}
```

:::

<!-- reference:end -->
