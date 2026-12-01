# Examen

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

::: info À savoir

La liste ne renvoie des examens que si la requête filtre sur un intervalle de `Debut`, sous la forme exacte de deux conditions jointes par `and`, la borne de début en premier : `$filter=Debut ge 2025-09-01T00:00:00Z and Debut le 2025-09-30T23:59:59Z`. Sans ce filtre, la liste est vide.

:::

## Lister les examens

::: code-group

```bash [cURL]
curl 'https://myapi.aimaira.net/GraphV1/Examen?$filter=Debut%20ge%202026-09-01T00:00:00Z%20and%20Debut%20le%202026-09-30T23:59:59Z' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Examen",
  "value": [
    {
      "Id": 2737025,
      "Nom": "",
      "Code": "",
      "EntiteJuridiqueId": 0,
      "Debut": null,
      "Fin": null,
      "TypePlanificationId": 0,
      "Enseignants": "",
      "ReferenceExterne": "",
      "DateSynchronisation": null,
      "ReferenceMultiple": null,
      "Annule": false,
      "Realise": false,
      "CommentaireInterneId": 0,
      "CommentaireExterneId": 0,
      "ProgrammeId": null,
      "SequenceId": null,
      "CoursId": 0,
      "EvaluationId": 0,
      "PlanificationId": 0
    }
  ]
}
```

:::

## Récupérer un examen avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Examen/2737025 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Examen/$entity",
  "Id": 2737025,
  "Nom": "",
  "Code": "",
  "EntiteJuridiqueId": 0,
  "Debut": null,
  "Fin": null,
  "TypePlanificationId": 0,
  "Enseignants": "",
  "ReferenceExterne": "",
  "DateSynchronisation": null,
  "ReferenceMultiple": null,
  "Annule": false,
  "Realise": false,
  "CommentaireInterneId": 0,
  "CommentaireExterneId": 0,
  "ProgrammeId": null,
  "SequenceId": null,
  "CoursId": 0,
  "EvaluationId": 0,
  "PlanificationId": 0
}
```

:::

## Créer un examen

### Champs particuliers

#### `Debut`

Date et heure de début de l'événement. Facultatif pour un examen : aucun contrôle ne l'exige à la création.

#### `Fin`

Date et heure de fin de l'événement. Facultatif pour un examen : aucun contrôle ne l'exige à la création.

#### `TypePlanificationId`

Identifiant du type d'événement du calendrier (séance, examen, événement commun, réservation…). Facultatif pour un examen : si absent à la création, le serveur pose le type « Examen ». Voir [Type d’événement du calendrier](/reference/ressources/planification/type-d-evenement).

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

#### `EvaluationId`

Identifiant de l'évaluation associée à l'examen. Quand une évaluation est renseignée, le serveur synchronise les apprenants de l'examen avec ceux de l'évaluation.

#### `PlanificationId`

Identifiant de l'événement du calendrier porté par l'examen. Si absent à la création, le serveur crée l'événement ; s'il est fourni, l'événement existant est mis à jour.

### Données obligatoires

- `EntiteJuridiqueId`, identifiant du campus de l'événement *(voir [Campus](/reference/ressources/core/campus))*
- `CoursId`, identifiant du cours de l'examen *(voir [Cours](/reference/ressources/pedagogie/cours))*

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Examen \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "EntiteJuridiqueId": 2064583,
  "Debut": "2026-09-01T08:00:00+02:00",
  "Fin": "2026-09-01T10:00:00+02:00",
  "CoursId": 2058904
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Examen/$entity",
  "Id": 2737025,
  "Nom": "",
  "Code": "",
  "EntiteJuridiqueId": 2064583,
  "Debut": "2026-09-01T08:00:00+02:00",
  "Fin": "2026-09-01T10:00:00+02:00",
  "TypePlanificationId": 2226315,
  "Enseignants": "",
  "ReferenceExterne": "",
  "DateSynchronisation": null,
  "ReferenceMultiple": null,
  "Annule": false,
  "Realise": false,
  "CommentaireInterneId": 0,
  "CommentaireExterneId": 0,
  "ProgrammeId": null,
  "SequenceId": null,
  "CoursId": 2058904,
  "EvaluationId": 2590674,
  "PlanificationId": 2188243
}
```

:::

## Modifier un examen

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Examen/2737025 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "",
  "Code": "",
  "EntiteJuridiqueId": 2064583,
  "Debut": "2026-09-01T08:00:00+02:00",
  "Fin": "2026-09-01T10:00:00+02:00",
  "TypePlanificationId": 2226315,
  "ReferenceExterne": "",
  "DateSynchronisation": null,
  "ReferenceMultiple": null,
  "Annule": false,
  "Realise": false,
  "CommentaireInterneId": 0,
  "CommentaireExterneId": 0,
  "CoursId": 2058904,
  "EvaluationId": 2590674,
  "PlanificationId": 2188243
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Examen/$entity",
  "Id": 2737025,
  "Nom": "",
  "Code": "",
  "EntiteJuridiqueId": 2064583,
  "Debut": "2026-09-01T08:00:00+02:00",
  "Fin": "2026-09-01T10:00:00+02:00",
  "TypePlanificationId": 2226315,
  "Enseignants": "",
  "ReferenceExterne": "",
  "DateSynchronisation": null,
  "ReferenceMultiple": null,
  "Annule": false,
  "Realise": false,
  "CommentaireInterneId": 0,
  "CommentaireExterneId": 0,
  "ProgrammeId": null,
  "SequenceId": null,
  "CoursId": 2058904,
  "EvaluationId": 2590674,
  "PlanificationId": 2188243
}
```

:::

## Supprimer un examen

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Examen/2737025 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
