# Séance

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

::: info À savoir

La liste ne renvoie des séances que si la requête filtre sur un intervalle de `Debut`, sous la forme exacte de deux conditions jointes par `and`, la borne de début en premier : `$filter=Debut ge 2025-09-01T00:00:00Z and Debut le 2025-09-30T23:59:59Z`. Sans ce filtre, la liste est vide.

:::

## Lister les séances

Avec le filtre sur `Debut`, `$select` renvoie une erreur 400 : demandez les champs complets.

::: code-group

```bash [cURL]
curl 'https://myapi.aimaira.net/GraphV1/Seance?$filter=Debut%20ge%202026-09-01T00:00:00Z%20and%20Debut%20le%202026-09-30T23:59:59Z' \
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

## Récupérer une séance avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Seance/2537902 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Seance/$entity",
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
```

:::

## Créer une séance

### Champs particuliers

#### `Debut`

Date et heure de début de l'événement. Format ISO 8601.

#### `Fin`

Date et heure de fin de l'événement. Format ISO 8601.

#### `TypePlanificationId`

Identifiant du type d'événement du calendrier (séance, examen, événement commun, réservation…). Facultatif pour une séance : si absent à la création, le serveur pose le type « Séance de cours » (code `SEANCE`). Voir [Type d’événement du calendrier](/reference/ressources/planification/type-d-evenement).

#### `Enseignants`

Noms des enseignants affectés à la séance. Renseigné seulement à la lecture d'une séance par son identifiant. Lecture seule.

#### `ReferenceExterne`

Référence de l'événement dans un système externe. Si un autre événement porte déjà la même référence externe avec les mêmes dates de début et de fin, l'enregistrement est refusé.

#### `ReferenceMultiple`

Identifiant commun aux événements liés entre eux. Les événements qui partagent la même valeur s'affichent comme liés dans la planification.

#### `ProgrammeId`

Identifiant du programme associé à l'événement. Non enregistré à l'écriture. Lecture seule. Voir [Programme](/reference/ressources/core/programme).

#### `SequenceId`

Identifiant de la séquence associée à l'événement. Non enregistré à l'écriture. Lecture seule. Voir [Séquence](/reference/ressources/pedagogie/sequence).

#### `Actif`

Indique si la séance est active (non supprimée). Non enregistré à l'écriture. Lecture seule.

#### `PlanificationId`

Identifiant de l'événement du calendrier porté par la séance. Si absent à la création, le serveur crée l'événement et renvoie son identifiant ; s'il est fourni, l'événement existant est mis à jour avec les données de la séance. Voir [Événement du calendrier](/reference/ressources/planification/evenement-du-calendrier).

#### `NomSalle`

Noms des salles affectées à la séance. Renseigné seulement à la lecture d'une séance par son identifiant. Lecture seule.

#### `NomTypeSeance`

Renseigné seulement à la lecture d'une séance par son identifiant. Lecture seule.

#### `NomGroupe`

Noms des groupes de la séance. Renseigné seulement à la lecture d'une séance par son identifiant. Lecture seule.

#### `ToolTip`

Texte d'info-bulle de la séance. Jamais renseigné par l'API. Lecture seule.

#### `NbPresent`

Nombre d'apprenants présents à la séance. Renseigné seulement à la lecture d'une séance par son identifiant. Lecture seule.

#### `NbAbsent`

Nombre d'apprenants absents à la séance. Renseigné seulement à la lecture d'une séance par son identifiant. Lecture seule.

#### `NbTotal`

Nombre total d'apprenants attendus à la séance. Renseigné seulement à la lecture d'une séance par son identifiant. Lecture seule.

### Données obligatoires

- `EntiteJuridiqueId`, identifiant du campus de l'événement *(voir [Campus](/reference/ressources/core/campus))*
- `Debut`, date et heure de début de l'événement
- `Fin`, date et heure de fin de l'événement
- `CoursId` *(voir [Cours](/reference/ressources/pedagogie/cours))*

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Seance \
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
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Seance/$entity",
  "Id": 2537902,
  "Nom": "",
  "Code": "",
  "EntiteJuridiqueId": 2064583,
  "Debut": "2026-09-01T08:00:00+02:00",
  "Fin": "2026-09-01T10:00:00+02:00",
  "TypePlanificationId": 2226315,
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
  "Actif": true,
  "CoursId": 2058904,
  "GroupeId": 0,
  "PlanificationId": 2188243,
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
```

:::

## Modifier une séance

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Seance/2537902 \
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
  "ReferenceMultiple": "00000000-0000-0000-0000-000000000000",
  "Annule": false,
  "Realise": false,
  "CommentaireInterneId": 0,
  "CommentaireExterneId": 0,
  "CoursId": 2058904,
  "GroupeId": 0,
  "PlanificationId": 2188243,
  "TypeSeanceId": 0,
  "ModaliteId": 0,
  "FaceAFace": 0
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Seance/$entity",
  "Id": 2537902,
  "Nom": "",
  "Code": "",
  "EntiteJuridiqueId": 2064583,
  "Debut": "2026-09-01T08:00:00+02:00",
  "Fin": "2026-09-01T10:00:00+02:00",
  "TypePlanificationId": 2226315,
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
  "Actif": true,
  "CoursId": 2058904,
  "GroupeId": 0,
  "PlanificationId": 2188243,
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
```

:::

## Supprimer une séance

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Seance/2537902 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

## Lister les groupes d'une séance

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Seance/2537902/Groupes \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Groupe",
  "value": [
    {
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
  ]
}
```

:::

## Lister les séances d'un cours

L'identifiant attendu est celui du cours, pas d'une séance.

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Seance/2537902/Seances \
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
