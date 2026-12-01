# Événement du calendrier

Les événements du calendrier (historiquement appelés planifications) sont tout ce qui occupe un créneau horaire :
séances de cours, examens, événements communs, réservations.

## Quelle ressource utiliser

`Planification` est la ressource commune à tous ces événements : elle lit, crée, modifie ou supprime un événement
quel que soit son type, donné par `TypePlanificationId`. Chaque type a aussi sa ressource, qui ajoute ses propres
champs et permet de lister les événements d’une période :

- [Séance][seance] : une séance de cours, rattachée à un cours ;
- [Examen][examen] : un examen, rattaché à un cours ;
- [Événement commun][evenement-commun] : une réunion, une conférence… rattachée à un programme ;
- [Réservation][reservation] : un créneau réservé (salle, matériel…) au nom d’un référent.

Utilisez la ressource du type quand vous le connaissez, et `Planification` pour traiter un événement sans tenir compte
de son type. Les apprenants, enseignants, salles ou groupes d’un événement sont ses
[ressources d’événement][ressource-d-evenement].

## Référence multiple

La référence multiple est un identifiant unique qui permet d’identifier si des événements sont liés entre eux. Les
événements disposants de la même valeur de référence multiple s’afficheront comme liés entre eux dans la planification.

## Format des données de dates

Toutes les dates transmises à l’API doivent respecter le format [ISO 8601][iso-8601].

## Création d’un événement du calendrier

### Données obligatoires

- `EntiteJuridiqueId` *(voir [Campus][campus])*
- `TypePlanificationId` *(voir [Type d’événement du calendrier][type-d-evenement-du-calendrier])*
- `Debut`
- `Fin`

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Planification \
    --request POST \
    --header 'Content-Type: application/json' \
    --data '{
  "EntiteJuridiqueId": 2215111,
  "Debut": "2022-01-01T08:00:00+02:00",
  "Fin": "2022-01-01T09:00:00+02:00",
  "TypePlanificationId": 1540986
}' \
    -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Planification/$entity",
  "Id": 2253477,
  "Nom": "",
  "Code": "",
  "EntiteJuridiqueId": 2215111,
  "Debut": "2022-01-01T07:00:00+01:00",
  "Fin": "2022-01-01T08:00:00+01:00",
  "TypePlanificationId": 1540986,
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

[campus]: /reference/ressources/core/campus
[type-d-evenement-du-calendrier]: /reference/ressources/planification/type-d-evenement
[iso-8601]: https://fr.wikipedia.org/wiki/ISO_8601
[seance]: /reference/ressources/planification/seance
[evenement-commun]: /reference/ressources/planification/evenement-commun
[reservation]: /reference/ressources/planification/reservation
[examen]: /reference/ressources/planification/examen
[ressource-d-evenement]: /reference/ressources/planification/ressource-d-evenement

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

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

<!-- reference:end -->
