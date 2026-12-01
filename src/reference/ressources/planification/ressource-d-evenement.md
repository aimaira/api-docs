# Ressource d’événement du calendrier

Une ressource d’événement représente une [ressource](/reference/ressources/planification/ressource) (Apprenant, Enseignant, Salle, Matériel, ...) affectée à un
[événement du calendrier](/reference/ressources/planification/evenement-du-calendrier).

Au même titre qu’un événement du calendrier, une ressource d’événement dispose d’une date de début et d’une date de fin.

## Afficher les données d’une ressource d’événement

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/PlanificationRessource/2218769 \
  --request GET \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
    "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#PlanificationRessource/$entity",
    "Id": 2218769,
    "Nom": "Salle_01",
    "Code": "Salle_01",
    "PlanificationId": 2218767,
    "TypeRessourceId": 334210,
    "Debut": null,
    "Fin": null,
    "PlanificationDebut": null,
    "PlanificationFin": null,
    "Presence": true,
    "Exclusion": false,
    "Depart": false,
    "Retard": false,
    "Reference": 2215222,
    "IdProgramme": 0,
    "IdSequence": 0,
    "Detail": "",
    "ControlePresence": null,
    "MotifId": 0,
    "ReferenceTraitement": "",
    "ProvenancePresence": "None",
    "CommentaireId": 0,
    "LibelleEtatInscription": null,
    "RessourceCampusId": 0
}
```

:::

## Modifier une ressource d’événement

Avant de modifier une ressource, il est nécessaire de récupérer les données existantes.

Une fois les données à disposition, il suffit de modifier les champs nécessaires et de publier le nouvel objet
obtenu comme suit :

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/PlanificationRessource/2218769 \
    --request PUT \
    --header 'Content-Type: application/json' \
    --data '{
    "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#PlanificationRessource/$entity",
    "Id": 2218769,
    "Nom": "Salle_01",
    "Code": "Salle_01",
    "PlanificationId": 2218767,
    "TypeRessourceId": 334210,
    "Debut": "2023-01-01T10:00:00+02:00",
    "Fin": "2023-01-01T12:00:00+02:00",
    "PlanificationDebut": null,
    "PlanificationFin": null,
    "Presence": true,
    "Exclusion": false,
    "Depart": false,
    "Retard": false,
    "Reference": 2215222,
    "IdProgramme": 0,
    "IdSequence": 0,
    "Detail": "",
    "ControlePresence": null,
    "MotifId": 0,
    "ReferenceTraitement": "",
    "ProvenancePresence": "None",
    "CommentaireId": 0,
    "LibelleEtatInscription": null,
    "RessourceCampusId": 0
}' \
  -u 'nomdutilisateur:motdepasse'
  
```

:::

### Réponse

::: code-group

```json [JSON]
{
    "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#PlanificationRessource/$entity",
    "Id": 2218769,
    "Nom": "Salle_01",
    "Code": "Salle_01",
    "PlanificationId": 2218767,
    "TypeRessourceId": 334210,
    "Debut": "2023-01-01T10:00:00+02:00",
    "Fin": "2023-01-01T12:00:00+02:00",
    "PlanificationDebut": null,
    "PlanificationFin": null,
    "Presence": true,
    "Exclusion": false,
    "Depart": false,
    "Retard": false,
    "Reference": 2215222,
    "IdProgramme": 0,
    "IdSequence": 0,
    "Detail": "",
    "ControlePresence": null,
    "MotifId": 0,
    "ReferenceTraitement": "",
    "ProvenancePresence": "None",
    "CommentaireId": 0,
    "LibelleEtatInscription": null,
    "RessourceCampusId": 0
}
```

:::

## Lister les types de ressources

::: code-group

```bash [cURL]
curl  https://myapi.aimaira.net/GraphV1/TypeRessource \
    -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
    "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#TypeRessource",
    "value": [
        {
            "Id": 334210,
            "Nom": "Salle",
            "Code": "SALLE"
        },
        {
            "Id": 334211,
            "Nom": "Matériel",
            "Code": "MATERIEL"
        },
        {
            "Id": 334212,
            "Nom": "Apprenant",
            "Code": "APPRENANT"
        },
        {
            "Id": 334213,
            "Nom": "Enseignant",
            "Code": "PROF"
        },
        {
            "Id": 2527950,
            "Nom": "Groupe",
            "Code": "GROUPE"
        }
    ]
}
```

:::

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

## Créer une ressource d’événement

### Champs particuliers

#### `PlanificationDebut`

Date et heure de début de l'événement du calendrier. Reprise de l'événement, ignorée à l'écriture. Lecture seule.

#### `PlanificationFin`

Date et heure de fin de l'événement du calendrier. Reprise de l'événement, ignorée à l'écriture. Lecture seule.

#### `Presence`

Indique si la ressource est présente. Vaut `true` si absent à la création ; absent en modification, la valeur enregistrée est conservée.

#### `IdProgramme`

Identifiant du programme lié à la ressource. Non enregistré à l'écriture. Lecture seule.

#### `IdSequence`

Identifiant de la séquence liée à la ressource. Non enregistré à l'écriture. Lecture seule.

#### `LibelleEtatInscription`

Libellé de l'état d'inscription de l'apprenant affecté. Calculé par le serveur. Lecture seule.

#### `RessourceCampusId`

Identifiant de la ressource du campus. Ignoré en lecture comme en écriture : vaut toujours 0. Lecture seule.

### Données obligatoires

- `PlanificationId`, identifiant de l'événement du calendrier
- `TypeRessourceId`, identifiant du type de ressource (salle, matériel, apprenant, enseignant, groupe) *(voir [Type de ressource](/reference/ressources/planification/type-de-ressource))*
- `Reference`, identifiant de la ressource affectée : apprenant, enseignant, salle, matériel ou groupe selon `TypeRessourceId`

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/PlanificationRessource \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "PlanificationId": 2188243,
  "TypeRessourceId": 2399169,
  "Debut": "2026-09-01T08:00:00+02:00",
  "Fin": "2026-09-01T10:00:00+02:00",
  "Reference": 2515546
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#PlanificationRessource/$entity",
  "Id": 2826677,
  "Nom": "",
  "Code": "",
  "PlanificationId": 2188243,
  "TypeRessourceId": 2399169,
  "Debut": "2026-09-01T08:00:00+02:00",
  "Fin": "2026-09-01T10:00:00+02:00",
  "PlanificationDebut": null,
  "PlanificationFin": null,
  "Presence": false,
  "Exclusion": false,
  "Depart": false,
  "Retard": false,
  "Reference": 2515546,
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
```

:::

## Supprimer une ressource d’événement

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/PlanificationRessource/2826677 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
