# Événement du calendrier

Les événements du calendrier (historiquement appelés planifications) sont tout ce qui occupe un créneau horaire :
séances de cours, examens, événements communs, réservations.

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

::: info À savoir

Ressource commune à tous les types d'événement, donné par `TypePlanificationId` : elle lit, crée, modifie ou supprime un événement sans tenir compte de son type, mais ne liste pas. Chaque type a sa ressource, qui ajoute ses propres champs et permet de lister : [Séance](/reference/ressources/planification/seance), [Examen](/reference/ressources/planification/examen), [Événement commun](/reference/ressources/planification/evenement-commun), [Réservation](/reference/ressources/planification/reservation).

Les apprenants, enseignants, salles ou groupes d'un événement sont ses [Ressource d’événement](/reference/ressources/planification/ressource-d-evenement).

:::

## Récupérer un événement du calendrier avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Planification/2218926 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Planification/$entity",
  "Id": 2218926,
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
  "ProgrammeId": 0,
  "SequenceId": 0
}
```

:::

## Créer un événement du calendrier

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

### Données obligatoires

- `EntiteJuridiqueId`, identifiant du campus de l'événement *(voir [Campus](/reference/ressources/core/campus))*
- `Debut`, date et heure de début de l'événement
- `Fin`, date et heure de fin de l'événement
- `TypePlanificationId`, identifiant du type d'événement du calendrier (séance, examen, événement commun, réservation…) *(voir [Type d’événement du calendrier](/reference/ressources/planification/type-d-evenement))*

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Planification \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "EntiteJuridiqueId": 2064583,
  "Debut": "2026-09-01T08:00:00+02:00",
  "Fin": "2026-09-01T10:00:00+02:00",
  "TypePlanificationId": 2226315
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Planification/$entity",
  "Id": 2218926,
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
  "ProgrammeId": 0,
  "SequenceId": 0
}
```

:::

## Modifier un événement du calendrier

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Planification/2218926 \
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
  "CommentaireExterneId": 0
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Planification/$entity",
  "Id": 2218926,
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
  "ProgrammeId": 0,
  "SequenceId": 0
}
```

:::

## Supprimer un événement du calendrier

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Planification/2218926 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

## Lister les ressources d'un événement du calendrier

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Planification/2218926/PlanificationsRessource \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#PlanificationRessource",
  "value": [
    {
      "Id": 2826677,
      "Nom": "",
      "Code": "",
      "PlanificationId": 0,
      "TypeRessourceId": 0,
      "Debut": null,
      "Fin": null,
      "PlanificationDebut": null,
      "PlanificationFin": null,
      "Presence": false,
      "Exclusion": false,
      "Depart": false,
      "Retard": false,
      "Reference": 0,
      "IdProgramme": 0,
      "IdSequence": 0,
      "Detail": "",
      "ControlePresence": null,
      "MotifId": 0,
      "ReferenceTraitement": "",
      "ProvenancePresence": "None",
      "CommentaireId": 0,
      "LibelleEtatInscription": "",
      "RessourceCampusId": 0,
      "GroupeId": 0
    }
  ]
}
```

:::

## Lister les séances d'un événement du calendrier

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Planification/2218926/Seances \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Seance",
  "value": [
    {
      "Id": 2537902,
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
      "Actif": false,
      "CoursId": 0,
      "GroupeId": 0,
      "PlanificationId": 0,
      "TypeSeanceId": 0,
      "ModaliteId": 0,
      "FaceAFace": 0,
      "NomSalle": "",
      "NomTypeSeance": "",
      "NomGroupe": "",
      "ToolTip": "",
      "NbPresent": 0,
      "NbAbsent": 0,
      "NbTotal": 0
    }
  ]
}
```

:::

<!-- reference:end -->
