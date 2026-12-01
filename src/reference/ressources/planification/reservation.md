# Réservation

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

::: info À savoir

La liste ne renvoie des réservations que si la requête filtre sur un intervalle de `Debut`, sous la forme exacte de deux conditions jointes par `and`, la borne de début en premier : `$filter=Debut ge 2025-09-01T00:00:00Z and Debut le 2025-09-30T23:59:59Z`. Sans ce filtre, la liste est vide.

:::

## Lister les réservations

::: code-group

```bash [cURL]
curl 'https://myapi.aimaira.net/GraphV1/Reservation?$filter=Debut%20ge%202026-09-01T00:00:00Z%20and%20Debut%20le%202026-09-30T23:59:59Z' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Reservation",
  "value": [
    {
      "Id": 2307897,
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
      "Referent": null,
      "PlanificationId": 0,
      "AdresseReferentId": null,
      "Confirme": false
    }
  ]
}
```

:::

## Récupérer une réservation avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Reservation/2307897 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Reservation/$entity",
  "Id": 2307897,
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
  "Referent": null,
  "PlanificationId": 0,
  "AdresseReferentId": null,
  "Confirme": false
}
```

:::

## Créer une réservation

### Champs particuliers

#### `Debut`

Date et heure de début de l'événement. Facultatif pour une réservation : aucun contrôle ne l'exige à la création.

#### `Fin`

Date et heure de fin de l'événement. Facultatif pour une réservation : aucun contrôle ne l'exige à la création.

#### `TypePlanificationId`

Identifiant du type d'événement du calendrier (séance, examen, événement commun, réservation…). Facultatif pour une réservation : si absent à la création, le serveur pose le type « Réservation ». Voir [Type d’événement du calendrier](/reference/ressources/planification/type-d-evenement).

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

#### `PlanificationId`

Identifiant de l'événement du calendrier porté par la réservation. Si absent à la création, le serveur crée l'événement ; s'il est fourni, l'événement existant est mis à jour.

### Données obligatoires

- `EntiteJuridiqueId`, identifiant du campus de l'événement *(voir [Campus](/reference/ressources/core/campus))*
- `Referent`, nom du référent de la réservation

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Reservation \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "EntiteJuridiqueId": 2064583,
  "Debut": "2026-09-01T08:00:00+02:00",
  "Fin": "2026-09-01T10:00:00+02:00",
  "Referent": "texte"
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Reservation/$entity",
  "Id": 2307897,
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
  "Referent": "texte",
  "PlanificationId": 2188243,
  "AdresseReferentId": null,
  "Confirme": false
}
```

:::

## Modifier une réservation

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Reservation/2307897 \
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
  "Referent": "texte",
  "PlanificationId": 2188243,
  "AdresseReferentId": null,
  "Confirme": false
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Reservation/$entity",
  "Id": 2307897,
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
  "Referent": "texte",
  "PlanificationId": 2188243,
  "AdresseReferentId": null,
  "Confirme": false
}
```

:::

## Supprimer une réservation

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Reservation/2307897 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
