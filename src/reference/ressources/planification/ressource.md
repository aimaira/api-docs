# Ressource

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

::: info À savoir

La liste renvoie les ressources du campus de l'utilisateur ; elle peut être filtrée sur `TypeRessourceId`.

:::

## Lister les ressources

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Ressource \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Ressource",
  "value": [
    {
      "Id": 2386180,
      "Nom": "",
      "Code": "",
      "EntiteJuridiqueId": 0,
      "TypeRessourceId": 0,
      "Reference": "",
      "Capacite": 0,
      "Etage": 0,
      "LibelleExterne": null,
      "InformationComplementaireId": 0,
      "TypeSalleId": null,
      "BatimentId": null
    }
  ]
}
```

:::

## Récupérer une ressource avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Ressource/2386180 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Ressource/$entity",
  "Id": 2386180,
  "Nom": "",
  "Code": "",
  "EntiteJuridiqueId": 0,
  "TypeRessourceId": 0,
  "Reference": "",
  "Capacite": 0,
  "Etage": 0,
  "LibelleExterne": null,
  "InformationComplementaireId": 0,
  "TypeSalleId": null,
  "BatimentId": null
}
```

:::

## Créer une ressource

### Données obligatoires

- `Nom`, nom ou libellé de la ressource
- `EntiteJuridiqueId`, identifiant du campus de la ressource *(voir [Campus](/reference/ressources/core/campus))*
- `TypeRessourceId`, identifiant du type de ressource (salle, matériel…) *(voir [Type de ressource](/reference/ressources/planification/type-de-ressource))*

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Ressource \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "Nom",
  "EntiteJuridiqueId": 2064583,
  "TypeRessourceId": 2399169
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Ressource/$entity",
  "Id": 2386180,
  "Nom": "Nom",
  "Code": "",
  "EntiteJuridiqueId": 2064583,
  "TypeRessourceId": 2399169,
  "Reference": "",
  "Capacite": 0,
  "Etage": 0,
  "LibelleExterne": null,
  "InformationComplementaireId": 0,
  "TypeSalleId": null,
  "BatimentId": null
}
```

:::

## Modifier une ressource

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Ressource/2386180 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "Nom",
  "Code": "",
  "EntiteJuridiqueId": 2064583,
  "TypeRessourceId": 2399169,
  "Reference": "",
  "Capacite": 0,
  "Etage": 0,
  "LibelleExterne": null,
  "InformationComplementaireId": 0,
  "TypeSalleId": null,
  "BatimentId": null
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Ressource/$entity",
  "Id": 2386180,
  "Nom": "Nom",
  "Code": "",
  "EntiteJuridiqueId": 2064583,
  "TypeRessourceId": 2399169,
  "Reference": "",
  "Capacite": 0,
  "Etage": 0,
  "LibelleExterne": null,
  "InformationComplementaireId": 0,
  "TypeSalleId": null,
  "BatimentId": null
}
```

:::

## Supprimer une ressource

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Ressource/2386180 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

## Lister les affectations d'une ressource aux événements du calendrier

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Ressource/2386180/PlanificationRessources \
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

<!-- reference:end -->
