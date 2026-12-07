# Inscription à un cours

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

::: info À savoir

À la création, le serveur crée les notes de l'apprenant pour les évaluations du cours et l'ajoute aux séances planifiées des groupes du cours. La liste `GET InscriptionCours` exige un filtre sur l'apprenant ou sur le cours : `$filter=ApprenantId eq 1234567` ou `$filter=CoursId eq 1234567`. Sans l'un de ces filtres, la liste est vide. En modification, une clé absente du corps garde sa valeur enregistrée ; une clé présente à `null` n'efface que les moyennes, crédits, résultats et identifiants de lien (`ResultatSurcharge: null` retire une surcharge) ; pour les autres champs, `null` est ignoré.

:::

## Lister les inscriptions aux cours

::: code-group

```bash [cURL]
curl 'https://myapi.aimaira.net/GraphV1/InscriptionCours?$filter=ApprenantId%20eq%202434719' \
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

## Récupérer une inscription à un cours avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/InscriptionCours/2680509 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#InscriptionCours/$entity",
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
```

:::

## Créer une inscription à un cours

### Champs particuliers

#### `Ponderation`

Pondération du cours dans la séquence suivie, reprise du lien entre la séquence et le cours. Lecture seule.

#### `NoteRetenu`

Moyenne retenue pour le cours. Calculée par le serveur : `NoteFinale` si renseignée, sinon `Note` (ou `NoteAvantRattrapage`) plus `Bonus`. Lecture seule.

#### `CreditRetenu`

Calculés par le serveur : `CreditFinal`, sinon `CreditSurcharge`, sinon `NbCredits`, sinon `CreditAvantRattrapage`. Lecture seule.

### Données obligatoires

- `ApprenantId` *(voir [Apprenant](/reference/ressources/inscription/apprenant))*
- `CoursId` *(voir [Cours](/reference/ressources/pedagogie/cours))*

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/InscriptionCours \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "ApprenantId": 2434719,
  "CoursId": 2058904
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#InscriptionCours/$entity",
  "Id": 2680509,
  "Nom": "",
  "Code": "",
  "ApprenantId": 2434719,
  "CoursId": 2058904,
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
```

:::

## Modifier une inscription à un cours

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/InscriptionCours/2680509 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "",
  "Code": "",
  "ApprenantId": 2434719,
  "CoursId": 2058904,
  "AppreciationId": 0,
  "Valide": false,
  "Rattrape": false,
  "Note": null,
  "Bonus": null,
  "NoteAvantRattrapage": null,
  "NbAbsencesJustifiees": 0,
  "NbAbsencesInjustifiees": 0,
  "NoteECTS": "",
  "CreditAvantRattrapage": null,
  "NbCredits": null,
  "CreditSurcharge": null,
  "CreditFinal": null,
  "DateDesinscription": null,
  "Precision": "",
  "DetailValidation": "",
  "NoteFinale": null
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#InscriptionCours/$entity",
  "Id": 2680509,
  "Nom": "",
  "Code": "",
  "ApprenantId": 2434719,
  "CoursId": 2058904,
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
```

:::

## Supprimer une inscription à un cours

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/InscriptionCours/2680509 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

## Lister les notes d'une inscription à un cours

Une note à `-1` n'est pas renseignée.

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/InscriptionCours/2680509/ApprenantEvaluation \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#ApprenantEvaluation",
  "value": [
    {
      "Id": 2835760,
      "Nom": "",
      "Code": "",
      "IdApprenant": 0,
      "InscriptionCoursId": 0,
      "EvaluationId": 0,
      "Note": 0,
      "NoteAvantCorrection": 0,
      "Excuse": false,
      "Absent": false,
      "Dispense": false,
      "DeuxiemeSession": false,
      "MotifCorrection": "",
      "MotifExcuse": "",
      "ReferencePlanification": "",
      "CodePresence": ""
    }
  ]
}
```

:::

<!-- reference:end -->
