# Cours

Un cours représente une unité pédagogique à laquelle un [apprenant](/reference/ressources/inscription/apprenant) peut s’inscrire et pour lequel il peut être évalué.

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

## Récupérer un cours avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Cours/2051597 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Cours/$entity",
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
```

:::

## Créer un cours

### Champs particuliers

#### `Actif`

Lecture seule.

#### `TypeCalculId`

Identifiant du type de calcul (règle de calcul des notes) du cours. Ignoré en écriture : à la création, le serveur affecte le type de calcul par défaut de l'entité juridique. Lecture seule. Voir [Type de calcul](/reference/ressources/pedagogie/type-de-calcul).

#### `CodeDroit`

Code de droits d'accès du département du cours. Lecture seule.

#### `CodeDroitProgramme`

Code de droits d'accès du programme du cours. Lecture seule.

#### `LibelleProgramme`

Lecture seule.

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

## Lister les enseignants d'un cours

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Cours/2051597/EnseignantsCours \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#EnseignantCours",
  "value": [
    {
      "Id": 2477861,
      "Nom": "",
      "Code": "",
      "EnseignantId": 0,
      "CoursId": 0,
      "Responsable": false,
      "NbGroupe": 0,
      "Intervenant": true,
      "CodesGroupes": ""
    }
  ]
}
```

:::

## Lister les groupes d'un cours

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Cours/2051597/Groupes \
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

## Lister les inscriptions à un cours

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Cours/2051597/InscriptionsCours \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#InscriptionCours",
  "value": [
    {
      "Id": 2680509,
      "Nom": "",
      "Code": "",
      "ApprenantId": 0,
      "CoursId": 0,
      "AppreciationId": 0,
      "Valide": false,
      "Rattrape": false,
      "Note": null,
      "Bonus": null,
      "NoteAvantRattrapage": null,
      "NbAbsencesJustifiees": 0,
      "NbAbsencesInjustifiees": 0,
      "NoteECTS": "",
      "Ponderation": 0,
      "CreditAvantRattrapage": null,
      "NbCredits": null,
      "CreditSurcharge": null,
      "CreditFinal": null,
      "DateDesinscription": null,
      "Precision": "",
      "DetailValidation": "",
      "NoteFinale": null,
      "NoteRetenu": null,
      "CreditRetenu": null
    }
  ]
}
```

:::

## Lister les séances d'un cours

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Cours/2051597/Seances \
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

## Lister les séquences d'un cours

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Cours/2051597/SequencesCours \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#SequenceCours",
  "value": [
    {
      "Id": 2816298,
      "Nom": "",
      "Code": "",
      "SequenceId": 0,
      "CoursId": 0,
      "Obligatoire": false,
      "Ponderation": null,
      "Nbcredits": null,
      "ModuleId": 0,
      "RegleCalculId": 0
    }
  ]
}
```

:::

<!-- reference:end -->
