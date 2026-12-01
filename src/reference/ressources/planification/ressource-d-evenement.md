# Ressource d’événement du calendrier

Une ressource d’événement représente une [ressource](/reference/ressources/planification/ressource) (Apprenant, Enseignant, Salle, Matériel, ...) affectée à un
[événement du calendrier](/reference/ressources/planification/evenement-du-calendrier).

Au même titre qu’un événement du calendrier, une ressource d’événement dispose d’une date de début et d’une date de fin.

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

## Récupérer une ressource d’événement avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/PlanificationRessource/2826677 \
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
```

:::

## Créer une ressource d’événement

### Champs particuliers

#### `TypeRessourceId`

Identifiant du type de ressource (salle, matériel, apprenant, enseignant, groupe). Les types se lisent avec [Type de ressource](/reference/ressources/planification/type-de-ressource). Voir [Type de ressource](/reference/ressources/planification/type-de-ressource).

#### `PlanificationDebut`

Date et heure de début de l'événement du calendrier. Reprise de l'événement, ignorée à l'écriture. Lecture seule.

#### `PlanificationFin`

Date et heure de fin de l'événement du calendrier. Reprise de l'événement, ignorée à l'écriture. Lecture seule.

#### `Presence`

Vaut `true` si absent à la création ; absent en modification, la valeur enregistrée est conservée.

#### `IdProgramme`

Identifiant du programme lié à la ressource. Non enregistré à l'écriture. Lecture seule.

#### `IdSequence`

Identifiant de la séquence liée à la ressource. Non enregistré à l'écriture. Lecture seule.

#### `LibelleEtatInscription`

Libellé de l'état d'inscription de l'apprenant affecté. Calculé par le serveur. Lecture seule.

#### `RessourceCampusId`

Ignoré en lecture comme en écriture : vaut toujours 0. Lecture seule.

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

## Modifier une ressource d’événement

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/PlanificationRessource/2826677 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "",
  "Code": "",
  "PlanificationId": 2188243,
  "TypeRessourceId": 2399169,
  "Debut": "2026-09-01T08:00:00+02:00",
  "Fin": "2026-09-01T10:00:00+02:00",
  "Presence": false,
  "Exclusion": false,
  "Depart": false,
  "Retard": false,
  "Reference": 2515546,
  "Detail": "",
  "ControlePresence": null,
  "MotifId": 0,
  "ReferenceTraitement": "",
  "ProvenancePresence": "None",
  "CommentaireId": 0,
  "GroupeId": 0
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

## Récupérer le répertoire des signatures de présence

Répertoire commun à toutes les ressources d'événement, créé s'il n'existe pas encore.

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/PlanificationRessource/2826677/Directory \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#File/$entity",
  "Streamid": "00000000-0000-0000-0000-000000000000",
  "Name": "",
  "Creation_time": null,
  "Update_time": null,
  "Delete_time": null,
  "Last_access_time": null,
  "Isdirectory": false,
  "File_extension": "",
  "Size": 0,
  "stream": null,
  "Id": 2307075
}
```

:::

## Récupérer la signature de présence d'une ressource d'événement

Fichier vide si aucune signature n'a été enregistrée.

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/PlanificationRessource/2826677/Signature \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#File/$entity",
  "Streamid": "00000000-0000-0000-0000-000000000000",
  "Name": "",
  "Creation_time": null,
  "Update_time": null,
  "Delete_time": null,
  "Last_access_time": null,
  "Isdirectory": false,
  "File_extension": "",
  "Size": 0,
  "stream": null,
  "Id": 2307075
}
```

:::

<!-- reference:end -->
