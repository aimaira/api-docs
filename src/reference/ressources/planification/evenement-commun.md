# Événement commun

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

## Lister les événements communs

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/EvenementCommun \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#EvenementCommun",
  "value": [
    {
      "Id": 1234567,
      "Nom": "",
      "Code": "",
      "EntiteJuridiqueId": 0,
      "Debut": null,
      "Fin": null,
      "TypePlanificationId": 0,
      "Enseignants": "",
      "ReferenceExterne": "",
      "DateSynchronisation": null,
      "ReferenceMultiple": "00000000-0000-0000-0000-000000000000",
      "Annule": false,
      "Realise": false,
      "CommentaireInterneId": 0,
      "CommentaireExterneId": 0,
      "ProgrammeId": 0,
      "SequenceId": 0,
      "GroupeId": 0
    }
  ]
}
```

:::

## Récupérer un événement commun avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/EvenementCommun/1234567 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#EvenementCommun/$entity",
  "Id": 1234567,
  "Nom": "",
  "Code": "",
  "EntiteJuridiqueId": 0,
  "Debut": null,
  "Fin": null,
  "TypePlanificationId": 0,
  "Enseignants": "",
  "ReferenceExterne": "",
  "DateSynchronisation": null,
  "ReferenceMultiple": "00000000-0000-0000-0000-000000000000",
  "Annule": false,
  "Realise": false,
  "CommentaireInterneId": 0,
  "CommentaireExterneId": 0,
  "ProgrammeId": 0,
  "SequenceId": 0,
  "GroupeId": 0
}
```

:::

## Créer un événement commun

### Champs particuliers

#### `Debut`

Date et heure de début de l'événement. Format ISO 8601.

#### `Fin`

Date et heure de fin de l'événement. Format ISO 8601.

#### `Enseignants`

Enseignants affectés à l'événement. Calculé par le serveur et non enregistré à l'écriture. Lecture seule.

#### `ReferenceExterne`

Référence de l'événement dans un système externe. Si un autre événement porte déjà la même référence externe avec les mêmes dates de début et de fin, l'enregistrement est refusé.

#### `ReferenceMultiple`

Identifiant commun aux événements liés entre eux. Les événements qui partagent la même valeur s'affichent comme liés dans la planification.

#### `ProgrammeId`

Identifiant du programme associé à l'événement. Non enregistré à l'écriture. Lecture seule. Voir [Programme](/reference/ressources/core/programme).

#### `SequenceId`

Identifiant de la séquence associée à l'événement. Non enregistré à l'écriture. Lecture seule. Voir [Séquence](/reference/ressources/pedagogie/sequence).

#### `GroupeId`

Identifiant du groupe de l'événement commun. Non enregistré à l'écriture. Lecture seule. Voir [Groupe](/reference/ressources/pedagogie/groupe).

### Données obligatoires

- `EntiteJuridiqueId`, identifiant du campus de l'événement *(voir [Entité juridique](/reference/ressources/herite/entite-juridique))*
- `ProgrammeId`, identifiant du programme associé à l'événement *(voir [Programme](/reference/ressources/core/programme))*

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/EvenementCommun \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "EntiteJuridiqueId": 1234567,
  "ProgrammeId": 1234567
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#EvenementCommun/$entity",
  "Id": 1234567,
  "Nom": "",
  "Code": "",
  "EntiteJuridiqueId": 1234567,
  "Debut": null,
  "Fin": null,
  "TypePlanificationId": 0,
  "Enseignants": "",
  "ReferenceExterne": "",
  "DateSynchronisation": null,
  "ReferenceMultiple": "00000000-0000-0000-0000-000000000000",
  "Annule": false,
  "Realise": false,
  "CommentaireInterneId": 0,
  "CommentaireExterneId": 0,
  "ProgrammeId": 1234567,
  "SequenceId": 0,
  "GroupeId": 0
}
```

:::

## Modifier un événement commun

Comme pour toute autre mise à jour de données, [cette mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees) s’applique.

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/EvenementCommun/1234567 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "EntiteJuridiqueId": 1234567,
  "ProgrammeId": 1234567
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#EvenementCommun/$entity",
  "Id": 1234567,
  "Nom": "",
  "Code": "",
  "EntiteJuridiqueId": 1234567,
  "Debut": null,
  "Fin": null,
  "TypePlanificationId": 0,
  "Enseignants": "",
  "ReferenceExterne": "",
  "DateSynchronisation": null,
  "ReferenceMultiple": "00000000-0000-0000-0000-000000000000",
  "Annule": false,
  "Realise": false,
  "CommentaireInterneId": 0,
  "CommentaireExterneId": 0,
  "ProgrammeId": 1234567,
  "SequenceId": 0,
  "GroupeId": 0
}
```

:::

## Supprimer un événement commun

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/EvenementCommun/1234567 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
