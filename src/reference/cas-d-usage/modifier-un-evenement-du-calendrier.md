# Modifier un événement du calendrier

![Planification](/img/scheduling.svg){.center .w-96}

Un [événement du calendrier][evenement-du-calendrier] porte ses dates dans `Debut` et `Fin`. Chacune de ses
[ressources d’événement][ressource-d-evenement] (apprenant, enseignant, salle, groupe…) porte aussi ses propres `Debut`
et `Fin`. Modifier l’événement ne modifie pas ses ressources : pour déplacer une [séance][seance] dont l’appel a déjà été
fait, il faut reporter les nouvelles dates sur chaque ressource.

## Enchaînement

| Étape | Requête                                                        | Objectif                                    |
|-------|----------------------------------------------------------------|---------------------------------------------|
| 1     | `GET /Seance?$filter=Debut ge … and Debut le …`                | Trouver l’événement de la séance à déplacer |
| 2     | `GET /Planification/{PlanificationId}`                         | Lire l’événement complet                    |
| 3     | `PUT /Planification/{PlanificationId}`                         | Déplacer l’événement                        |
| 4     | `GET /Planification/{PlanificationId}/PlanificationsRessource` | Lister les ressources de l’événement        |
| 5     | `PUT /PlanificationRessource/{Id}`, pour chaque ressource      | Déplacer chaque ressource                   |

## 1. Retrouver l’événement

Si vous connaissez déjà l’identifiant de l’événement, passez à l’étape suivante. Sinon, listez les séances du jour
concerné : chaque [séance][seance] donne l’identifiant de son événement dans `PlanificationId`.

::: code-group

```bash [cURL]
curl 'https://myapi.aimaira.net/GraphV1/Seance?$filter=Debut%20ge%202026-09-14T00:00:00Z%20and%20Debut%20le%202026-09-14T23:59:59Z' \
  -u 'nomdutilisateur:motdepasse'
```

:::

::: warning Liste vide

Les listes de séances, d’[examens][examen], d’[événements communs][evenement-commun] et de [réservations][reservation]
sont vides sans un filtre sur `Debut` à deux bornes reliées par `and` : `Debut ge {début} and Debut le {fin}`.
N’ajoutez pas d’autre condition à ce filtre (`and CoursId eq …`, par exemple) : il n’est alors plus reconnu et la liste
revient vide. Filtrez le résultat de votre côté.

:::

## 2. Lire l’événement

Récupérez l’événement complet : l’étape suivante doit le renvoyer en entier.

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Planification/3104526 \
  -u 'nomdutilisateur:motdepasse'
```

:::

## 3. Modifier l’événement

Renvoyez l’entité lue à l’étape précédente en ne changeant que `Debut` et `Fin`. Un `PUT` enregistre l’entité telle
qu’elle est envoyée : un champ omis peut être remis à zéro (voir [mise à jour des données][mise-a-jour]).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Planification/3104526 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "Introduction à la gestion des entreprises",
  "EntiteJuridiqueId": 2215111,
  "TypePlanificationId": 1540986,
  "Debut": "2026-09-15T14:00:00+02:00",
  "Fin": "2026-09-15T17:00:00+02:00",
  "ReferenceExterne": "52115",
  "ReferenceMultiple": null,
  "Annule": false,
  "Realise": false,
  "CommentaireInterneId": 0,
  "CommentaireExterneId": 0
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

Contrôlez `Id` dans la réponse : une modification refusée répond `200` avec `Id` à `-1` (voir
[contrôle du résultat d’une écriture][controle-ecriture]). C’est le cas si `EntiteJuridiqueId`, `TypePlanificationId`,
`Debut` ou `Fin` manque, et si un autre événement porte déjà la même `ReferenceExterne` avec les mêmes dates.

Pour une séance, vous pouvez aussi [modifier la séance][modifier-une-seance] : quand son `PlanificationId` est
renseigné, l’événement est mis à jour avec les données de la séance. Les ressources, elles, ne bougent pas davantage.

## 4. Lister les ressources de l’événement

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Planification/3104526/PlanificationsRessource \
  -u 'nomdutilisateur:motdepasse'
```

:::

Chaque élément donne l’`Id` de la ressource d’événement, son type (`TypeRessourceId`, voir
[types de ressources][types-de-ressources]) et la ressource affectée (`Reference` : identifiant de l’apprenant, de
l’enseignant, de la salle…).

## 5. Reporter les dates sur chaque ressource

Pour chaque ressource, renvoyez l’élément complet lu à l’étape 4 avec les nouvelles dates dans `Debut` et `Fin`.
`PlanificationDebut` et `PlanificationFin` reprennent les dates de l’événement : ils sont ignorés en écriture.

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/PlanificationRessource/3104611 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "PlanificationId": 3104526,
  "TypeRessourceId": 1120334,
  "Reference": 2253466,
  "Debut": "2026-09-15T14:00:00+02:00",
  "Fin": "2026-09-15T17:00:00+02:00",
  "Presence": true,
  "Exclusion": false,
  "Depart": false,
  "Retard": false,
  "ControlePresence": "2026-09-14T14:05:00+02:00",
  "MotifId": 0,
  "Detail": "",
  "GroupeId": 2251731
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

::: warning Données de présence

L’appel est enregistré sur les ressources : `Presence`, `ControlePresence`, `MotifId`, `Retard`, `Depart`, `Detail`.
Renvoyez-les tels que vous les avez lus, sans quoi l’appel est perdu. Quand `ControlePresence` est renseigné, le serveur
répercute aussi la présence sur la note de l’apprenant à l’évaluation liée à la séance.

:::

Comme pour l’événement, contrôlez que la réponse porte un `Id` positif.

[evenement-du-calendrier]: /reference/ressources/planification/evenement-du-calendrier
[ressource-d-evenement]: /reference/ressources/planification/ressource-d-evenement
[types-de-ressources]: /reference/ressources/planification/ressource-d-evenement#lister-les-types-de-ressources
[seance]: /reference/ressources/planification/seance
[modifier-une-seance]: /reference/ressources/planification/seance#modifier-une-seance
[examen]: /reference/ressources/planification/examen
[evenement-commun]: /reference/ressources/planification/evenement-commun
[reservation]: /reference/ressources/planification/reservation
[mise-a-jour]: /creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees
[controle-ecriture]: /creer-votre-integration/prise-en-main-de-l-api#controle-du-resultat-d-une-ecriture
