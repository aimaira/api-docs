# Programme

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

## Lister les programmes

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Programme \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Programme",
  "value": [
    {
      "Id": 2045269,
      "Nom": "",
      "Code": "",
      "EntiteJuridiqueId": 0,
      "EtablissementId": 0,
      "EcoleId": 0,
      "diplomeViseEJ20Id": 0,
      "diplomeViseFA13Id": 0,
      "IntitulePrecisDiplomeCERFA": "",
      "CodeDroit": "",
      "CodeAnalytique": "",
      "Extension": "",
      "Marque": "",
      "Campus": null,
      "SC": "",
      "AgeMin": 0,
      "AgeMax": 100,
      "NbAnnee": 1,
      "LibelleExterne": "",
      "TemplateUserId": 0,
      "NiveauViseLibelleExterne": "",
      "LibelleRNCP": "",
      "EnqueteSISE": false,
      "EnqueteCTI": false,
      "EnqueteSISEDiplom": "",
      "EnqueteSISECompos": "",
      "CodeRNCP": null,
      "CodeDiplome": null,
      "DureeFormation": null,
      "NbHeureFormationDistancielle": null,
      "QualificationViseeProfessionnalisationId": null,
      "SpecialiteProfessionnalisationId": null,
      "Parametres": [
        {
          "Id": 0,
          "Code": "DIPLOM",
          "Valeur": ""
        },
        {
          "Id": 0,
          "Code": "COMPOS",
          "Valeur": ""
        }
      ]
    }
  ]
}
```

:::

## Récupérer un programme avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Programme/2045269 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Programme/$entity",
  "Id": 2045269,
  "Nom": "",
  "Code": "",
  "EntiteJuridiqueId": 0,
  "EtablissementId": 0,
  "EcoleId": 0,
  "diplomeViseEJ20Id": 0,
  "diplomeViseFA13Id": 0,
  "IntitulePrecisDiplomeCERFA": "",
  "CodeDroit": "",
  "CodeAnalytique": "",
  "Extension": "",
  "Marque": "",
  "Campus": null,
  "SC": "",
  "AgeMin": 0,
  "AgeMax": 100,
  "NbAnnee": 1,
  "LibelleExterne": "",
  "TemplateUserId": 0,
  "NiveauViseLibelleExterne": "",
  "LibelleRNCP": "",
  "EnqueteSISE": false,
  "EnqueteCTI": false,
  "EnqueteSISEDiplom": "",
  "EnqueteSISECompos": "",
  "CodeRNCP": null,
  "CodeDiplome": null,
  "DureeFormation": null,
  "NbHeureFormationDistancielle": null,
  "QualificationViseeProfessionnalisationId": null,
  "SpecialiteProfessionnalisationId": null,
  "Parametres": [
    {
      "Id": 0,
      "Code": "DIPLOM",
      "Valeur": ""
    },
    {
      "Id": 0,
      "Code": "COMPOS",
      "Valeur": ""
    }
  ]
}
```

:::

## Créer un programme

### Champs particuliers

#### `EtablissementId`

Ignoré en écriture. Voir [Établissement](/reference/ressources/referentiel/etablissement).

#### `EcoleId`

Identifiant de la marque sous laquelle le programme est proposé. Fortement recommandé à la création, sans être obligatoire. Voir [Marque](/reference/ressources/core/marque).

#### `CodeAnalytique`

Fortement recommandé à la création, sans être obligatoire.

#### `Marque`

Marque du programme, sous forme de texte. Champ historique, plus utilisé : le rattachement se fait par `EcoleId`. Vide, il renvoie le nom de la marque.

#### `Campus`

Campus du programme, sous forme de texte. Champ historique, plus utilisé : le rattachement se fait par `EntiteJuridiqueId`. Non enregistré : lecture seule.

#### `AgeMax`

Âge maximal des apprenants du programme. Vaut 100 par défaut à la création.

#### `NbAnnee`

Nombre d'années du programme. Vaut 1 par défaut à la création.

### Données obligatoires

- `Nom`, nom ou libellé de la ressource
- `Code`, code de la ressource
- `EntiteJuridiqueId`, identifiant du campus (entité juridique) qui porte le programme *(voir [Campus](/reference/ressources/core/campus))*
- `CodeDroit`

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Programme \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "Nom",
  "Code": "CODE",
  "EntiteJuridiqueId": 2064583,
  "CodeDroit": "texte"
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Programme/$entity",
  "Id": 2045269,
  "Nom": "Nom",
  "Code": "CODE",
  "EntiteJuridiqueId": 2064583,
  "EtablissementId": 0,
  "EcoleId": 0,
  "diplomeViseEJ20Id": 0,
  "diplomeViseFA13Id": 0,
  "IntitulePrecisDiplomeCERFA": "",
  "CodeDroit": "texte",
  "CodeAnalytique": "",
  "Extension": "",
  "Marque": "",
  "Campus": null,
  "SC": "",
  "AgeMin": 0,
  "AgeMax": 100,
  "NbAnnee": 1,
  "LibelleExterne": "",
  "TemplateUserId": 0,
  "NiveauViseLibelleExterne": "",
  "LibelleRNCP": "",
  "EnqueteSISE": false,
  "EnqueteCTI": false,
  "EnqueteSISEDiplom": "",
  "EnqueteSISECompos": "",
  "CodeRNCP": null,
  "CodeDiplome": null,
  "DureeFormation": null,
  "NbHeureFormationDistancielle": null,
  "QualificationViseeProfessionnalisationId": null,
  "SpecialiteProfessionnalisationId": null,
  "Parametres": [
    {
      "Id": 0,
      "Code": "DIPLOM",
      "Valeur": ""
    },
    {
      "Id": 0,
      "Code": "COMPOS",
      "Valeur": ""
    }
  ]
}
```

:::

## Modifier un programme

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Programme/2045269 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "Nom",
  "Code": "CODE",
  "EntiteJuridiqueId": 2064583,
  "EtablissementId": 0,
  "EcoleId": 0,
  "diplomeViseEJ20Id": 0,
  "diplomeViseFA13Id": 0,
  "IntitulePrecisDiplomeCERFA": "",
  "CodeDroit": "texte",
  "CodeAnalytique": "",
  "Extension": "",
  "Marque": "",
  "SC": "",
  "AgeMin": 0,
  "AgeMax": 100,
  "NbAnnee": 1,
  "LibelleExterne": "",
  "TemplateUserId": 0,
  "NiveauViseLibelleExterne": "",
  "LibelleRNCP": "",
  "EnqueteSISE": false,
  "EnqueteCTI": false,
  "EnqueteSISEDiplom": "",
  "EnqueteSISECompos": "",
  "CodeRNCP": null,
  "CodeDiplome": null,
  "DureeFormation": null,
  "NbHeureFormationDistancielle": null,
  "QualificationViseeProfessionnalisationId": null,
  "SpecialiteProfessionnalisationId": null
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Programme/$entity",
  "Id": 2045269,
  "Nom": "Nom",
  "Code": "CODE",
  "EntiteJuridiqueId": 2064583,
  "EtablissementId": 0,
  "EcoleId": 0,
  "diplomeViseEJ20Id": 0,
  "diplomeViseFA13Id": 0,
  "IntitulePrecisDiplomeCERFA": "",
  "CodeDroit": "texte",
  "CodeAnalytique": "",
  "Extension": "",
  "Marque": "",
  "Campus": null,
  "SC": "",
  "AgeMin": 0,
  "AgeMax": 100,
  "NbAnnee": 1,
  "LibelleExterne": "",
  "TemplateUserId": 0,
  "NiveauViseLibelleExterne": "",
  "LibelleRNCP": "",
  "EnqueteSISE": false,
  "EnqueteCTI": false,
  "EnqueteSISEDiplom": "",
  "EnqueteSISECompos": "",
  "CodeRNCP": null,
  "CodeDiplome": null,
  "DureeFormation": null,
  "NbHeureFormationDistancielle": null,
  "QualificationViseeProfessionnalisationId": null,
  "SpecialiteProfessionnalisationId": null,
  "Parametres": [
    {
      "Id": 0,
      "Code": "DIPLOM",
      "Valeur": ""
    },
    {
      "Id": 0,
      "Code": "COMPOS",
      "Valeur": ""
    }
  ]
}
```

:::

## Supprimer un programme

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Programme/2045269 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

## Lister les séquences d'un programme

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Programme/2045269/Sequences \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Sequence",
  "value": [
    {
      "Id": 2171560,
      "Nom": "",
      "Code": "",
      "ProgrammeId": 0,
      "TypeSequenceId": 0,
      "EtablissementId": 0,
      "CycleId": 0,
      "Debut": null,
      "Fin": null,
      "Concomitant": false,
      "CreditsAuGlobal": false,
      "BulletinSurIntranet": false,
      "ReleveSurIntranet": false,
      "LibelleExterne": "",
      "ReferentEcoleId": 0,
      "CodesPieces": "",
      "CodesPiecesOptionnelles": "",
      "OuvertCandidature": false,
      "DisplayPlanning": false,
      "SurveyId": 0,
      "SurveyCalendrierId": 0,
      "SurveyEntrepriseId": 0,
      "ScenarioLANId": 0,
      "ReferentLANEcoleIds": [],
      "LibelleDemarche": "",
      "TitreDemarche": "",
      "DescriptifDemarche": "",
      "DebutPeriodeCandidature": null,
      "FinPeriodeCandidature": null,
      "MobiliteDebut": null,
      "MobiliteFin": null,
      "ConclusionDemarche": "",
      "EcheancierFacturationApprentissageId": 0,
      "EcheancierFacturationProId": 0,
      "CompetencesAcquerirId": 0,
      "NbSequenceFille": 0,
      "NbSequencePere": 0,
      "Campus": null,
      "Marque": null,
      "LibellePeriode": "",
      "Credits": null,
      "Coefficient": 0,
      "RegleId": 0,
      "MoyenneNotes": 0,
      "NoteMin": 0,
      "NoteMax": 0,
      "DateJurySession1": null,
      "DateJurySession2": null,
      "DureeFormation": null,
      "NbHeureFormationDistancielle": null
    }
  ]
}
```

:::

## Lister les spécialités d'un programme

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Programme/2045269/Specialites \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Specialite",
  "value": [
    {
      "Id": 2356424,
      "Nom": "",
      "Code": "",
      "ProgrammeId": 0,
      "LibelleExterne": "",
      "CodeAnalytique": "",
      "ReferenceExterne": ""
    }
  ]
}
```

:::

<!-- reference:end -->
