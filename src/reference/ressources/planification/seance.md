# Séance

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

## Lister les séances

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Seance \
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
curl https://myapi.aimaira.net/GraphV1/Seance/1234567 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Seance/$entity",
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

#### `Actif`

Indique si la séance est active (non supprimée). Non enregistré à l'écriture. Lecture seule.

#### `PlanificationId`

Identifiant de l'événement du calendrier porté par la séance. Si absent à la création, le serveur crée l'événement et renvoie son identifiant ; s'il est fourni, l'événement existant est mis à jour avec les données de la séance. Voir [Événement du calendrier](/reference/ressources/planification/evenement-du-calendrier).

#### `NomSalle`

Noms des salles affectées à la séance. Renseigné seulement à la lecture d'une séance par son identifiant. Lecture seule.

#### `NomTypeSeance`

Nom du type de séance. Renseigné seulement à la lecture d'une séance par son identifiant. Lecture seule.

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

- `EntiteJuridiqueId`, identifiant du campus de l'événement *(voir [Entité juridique](/reference/ressources/herite/entite-juridique))*
- `Debut`, date et heure de début de l'événement
- `Fin`, date et heure de fin de l'événement
- `CoursId`, identifiant du cours de la séance *(voir [Cours](/reference/ressources/pedagogie/cours))*

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Seance \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "EntiteJuridiqueId": 1234567,
  "Debut": "2026-09-01T00:00:00+02:00",
  "Fin": "2026-09-01T00:00:00+02:00",
  "CoursId": 1234567
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Seance/$entity",
  "Id": 1234567,
  "Nom": "",
  "Code": "",
  "EntiteJuridiqueId": 1234567,
  "Debut": "2026-09-01T00:00:00+02:00",
  "Fin": "2026-09-01T00:00:00+02:00",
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
  "CoursId": 1234567,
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

## Modifier une séance

Comme pour toute autre mise à jour de données, [cette mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees) s’applique.

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Seance/1234567 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "EntiteJuridiqueId": 1234567,
  "Debut": "2026-09-01T00:00:00+02:00",
  "Fin": "2026-09-01T00:00:00+02:00",
  "CoursId": 1234567
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Seance/$entity",
  "Id": 1234567,
  "Nom": "",
  "Code": "",
  "EntiteJuridiqueId": 1234567,
  "Debut": "2026-09-01T00:00:00+02:00",
  "Fin": "2026-09-01T00:00:00+02:00",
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
  "CoursId": 1234567,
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

## Supprimer une séance

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Seance/1234567 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
