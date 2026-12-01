# Cours

Un cours représente une unité pédagogique à laquelle un [apprenant](/reference/ressources/inscription/apprenant) peut s’inscrire et pour lequel il peut être évalué.

## Récupérer un cours avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Cours/1234567 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Cours/$entity",
  "Id": 1234567,
  "Nom": "TPDLC_1",
  "Code": "C00001234-1",
  "Actif": true,
  "ReferenceECTSId": 1234566,
  "EtablissementId": 0,
  "ConnaissancesId": 0,
  "PrerequisId": 0,
  "MethodeId": 0,
  "PresentationId": 0,
  "DiversId": 0,
  "StructureId": 0,
  "EvaluationId": 0,
  "Debut": "2024-09-01T00:00:00+02:00",
  "Fin": "2025-01-14T00:00:00+01:00",
  "EffectifMax": 0,
  "VolumeHorairePresentiel": 0.0,
  "VolumeHorairePersonnel": 0.0,
  "VolumeHoraireDistanciel": 0.0,
  "SyllabusComplet": false,
  "SyllabusPublie": false,
  "TypeCalculId": 2240738,
  "CodeDroit": "",
  "CodeDroitProgramme": "",
  "LibelleProgramme": "",
  "Couleur": "",
  "LibelleExterne": "Transitions de phases dans les cristaux - Partie 1"
}
```

:::

## Récupérer les enseignants d’un cours

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Cours/1234567/EnseignantsCours \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Cours(1234567)/EnseignantsCours",
  "value": [
    {
      "Id": 8836006,
      "Nom": "DUPONT Louis",
      "Code": "",
      "EnseignantId": 2552118,
      "CoursId": 1234567,
      "Responsable": true,
      "NbGroupe": 1,
      "Intervenant": true,
      "CodesGroupes": "SLS41/"
    }
  ]
}
```

:::

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

::: info À savoir

Sans `Code` à la création, le serveur le génère : code de la référence ECTS suivi d'un tiret et d'un numéro d'ordre (ex. `C00001234-1`). Un enregistrement refusé (sans `Nom` ou sans `ReferenceECTSId`) n'est pas signalé par `Id` à -1 : une création refusée renvoie `Id` à 0, une modification refusée renvoie le cours sans l'avoir enregistré.

:::

## Lister les cours

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Cours \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Cours",
  "value": [
    {
      "Id": 2051597,
      "Nom": "",
      "Code": "",
      "Actif": false,
      "ReferenceECTSId": 0,
      "EtablissementId": 0,
      "ConnaissancesId": 0,
      "PrerequisId": 0,
      "MethodeId": 0,
      "PresentationId": 0,
      "DiversId": 0,
      "StructureId": 0,
      "EvaluationId": 0,
      "Debut": null,
      "Fin": null,
      "EffectifMax": 0,
      "VolumeHorairePresentiel": 0,
      "VolumeHorairePersonnel": 0,
      "VolumeHoraireDistanciel": 0,
      "SyllabusComplet": false,
      "SyllabusPublie": false,
      "TypeCalculId": 0,
      "CodeDroit": "",
      "CodeDroitProgramme": "",
      "LibelleProgramme": "",
      "Couleur": "",
      "ReferenceExterne": "",
      "LibelleExterne": "",
      "TypeProjetId": null,
      "ProjetEntreprise": null,
      "ProjetSiret": null,
      "ProjetDescriptif": null
    }
  ]
}
```

:::

## Créer un cours

### Champs particuliers

#### `Actif`

Indique si le cours est actif. Lecture seule.

#### `TypeCalculId`

Identifiant du type de calcul (règle de calcul des notes) du cours. Ignoré en écriture : à la création, le serveur affecte le type de calcul par défaut de l'entité juridique. Lecture seule. Voir [Type de calcul](/reference/ressources/pedagogie/type-de-calcul).

#### `CodeDroit`

Code de droits d'accès du département du cours. Lecture seule.

#### `CodeDroitProgramme`

Code de droits d'accès du programme du cours. Lecture seule.

#### `LibelleProgramme`

Libellé du programme du cours. Lecture seule.

#### `ReferenceExterne`

Référence du cours dans un système externe. Lecture seule.

### Données obligatoires

- `Nom`, nom ou libellé de la ressource
- `ReferenceECTSId`, identifiant de la référence ECTS dont le cours est une occurrence *(voir [Référence ECTS](/reference/ressources/pedagogie/reference-ects))*
- `Debut`, date de début du cours
- `Fin`, date de fin du cours

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Cours \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "Nom",
  "ReferenceECTSId": 2863270,
  "Debut": "2026-09-01T08:00:00+02:00",
  "Fin": "2026-09-01T10:00:00+02:00"
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Cours/$entity",
  "Id": 2051597,
  "Nom": "Nom",
  "Code": "",
  "Actif": true,
  "ReferenceECTSId": 2863270,
  "EtablissementId": 0,
  "ConnaissancesId": 0,
  "PrerequisId": 0,
  "MethodeId": 0,
  "PresentationId": 0,
  "DiversId": 0,
  "StructureId": 0,
  "EvaluationId": 0,
  "Debut": "2026-09-01T08:00:00+02:00",
  "Fin": "2026-09-01T10:00:00+02:00",
  "EffectifMax": 0,
  "VolumeHorairePresentiel": 0,
  "VolumeHorairePersonnel": 0,
  "VolumeHoraireDistanciel": 0,
  "SyllabusComplet": false,
  "SyllabusPublie": false,
  "TypeCalculId": 0,
  "CodeDroit": "",
  "CodeDroitProgramme": "",
  "LibelleProgramme": "",
  "Couleur": "",
  "ReferenceExterne": "",
  "LibelleExterne": "",
  "TypeProjetId": null,
  "ProjetEntreprise": null,
  "ProjetSiret": null,
  "ProjetDescriptif": null
}
```

:::

## Modifier un cours

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Cours/2051597 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "Nom",
  "Code": "",
  "ReferenceECTSId": 2863270,
  "EtablissementId": 0,
  "ConnaissancesId": 0,
  "PrerequisId": 0,
  "MethodeId": 0,
  "PresentationId": 0,
  "DiversId": 0,
  "StructureId": 0,
  "EvaluationId": 0,
  "Debut": "2026-09-01T08:00:00+02:00",
  "Fin": "2026-09-01T10:00:00+02:00",
  "EffectifMax": 0,
  "VolumeHorairePresentiel": 0,
  "VolumeHorairePersonnel": 0,
  "VolumeHoraireDistanciel": 0,
  "SyllabusComplet": false,
  "SyllabusPublie": false,
  "Couleur": "",
  "LibelleExterne": "",
  "TypeProjetId": null,
  "ProjetEntreprise": null,
  "ProjetSiret": null,
  "ProjetDescriptif": null
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Cours/$entity",
  "Id": 2051597,
  "Nom": "Nom",
  "Code": "",
  "Actif": true,
  "ReferenceECTSId": 2863270,
  "EtablissementId": 0,
  "ConnaissancesId": 0,
  "PrerequisId": 0,
  "MethodeId": 0,
  "PresentationId": 0,
  "DiversId": 0,
  "StructureId": 0,
  "EvaluationId": 0,
  "Debut": "2026-09-01T08:00:00+02:00",
  "Fin": "2026-09-01T10:00:00+02:00",
  "EffectifMax": 0,
  "VolumeHorairePresentiel": 0,
  "VolumeHorairePersonnel": 0,
  "VolumeHoraireDistanciel": 0,
  "SyllabusComplet": false,
  "SyllabusPublie": false,
  "TypeCalculId": 0,
  "CodeDroit": "",
  "CodeDroitProgramme": "",
  "LibelleProgramme": "",
  "Couleur": "",
  "ReferenceExterne": "",
  "LibelleExterne": "",
  "TypeProjetId": null,
  "ProjetEntreprise": null,
  "ProjetSiret": null,
  "ProjetDescriptif": null
}
```

:::

## Supprimer un cours

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Cours/2051597 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
