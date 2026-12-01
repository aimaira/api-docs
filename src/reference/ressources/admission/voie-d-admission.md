# Voie d’admission

Une voie d’admission est considérée comme complète quand elle dispose d’un [Programme][programme], d’une 
[Période][periode], d’un `Nom`, d’une date de début et d’une date de fin.
[programme]: /reference/ressources/core/programme
[periode]: /reference/ressources/core/periode

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

::: info À savoir

Elle est complète quand elle a un programme, une période, un nom, une date de début et une date de fin.

:::

## Lister les voies d’admission

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/SessionRecrutement \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#SessionRecrutement",
  "value": [
    {
      "Id": 2227689,
      "Nom": "",
      "Code": "",
      "ProgrammeId": 0,
      "EtablissementId": 0,
      "Debut": null,
      "Fin": null,
      "Payant": false,
      "Frais": 0,
      "CodesPieces": "",
      "CodesPiecesOptionnelles": "",
      "LibelleExterne": "",
      "LibelleExterneEn": "",
      "ReferenceCRM": "",
      "ReferenceConcours": null,
      "CodesTests": "",
      "LibellePeriodeRentree": null,
      "DebutPeriodeRentree": null,
      "FinPeriodeRentree": null,
      "CibleId": 0,
      "PeriodeRentreeId": 0,
      "SurveyCandidatId": 0,
      "SurveyReferentId": 0,
      "SurveyEvaluateurId": 0,
      "SessionId": 0,
      "AutreInformation": "",
      "Parametres": []
    }
  ]
}
```

:::

## Récupérer une voie d’admission avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/SessionRecrutement/2227689 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#SessionRecrutement/$entity",
  "Id": 2227689,
  "Nom": "",
  "Code": "",
  "ProgrammeId": 0,
  "EtablissementId": 0,
  "Debut": null,
  "Fin": null,
  "Payant": false,
  "Frais": 0,
  "CodesPieces": "",
  "CodesPiecesOptionnelles": "",
  "LibelleExterne": "",
  "LibelleExterneEn": "",
  "ReferenceCRM": "",
  "ReferenceConcours": null,
  "CodesTests": "",
  "LibellePeriodeRentree": null,
  "DebutPeriodeRentree": null,
  "FinPeriodeRentree": null,
  "CibleId": 0,
  "PeriodeRentreeId": 0,
  "SurveyCandidatId": 0,
  "SurveyReferentId": 0,
  "SurveyEvaluateurId": 0,
  "SessionId": 0,
  "AutreInformation": "",
  "Parametres": []
}
```

:::

## Créer une voie d’admission

Renseigner aussi `Code`, `LibelleExterne` et `PeriodeRentreeId` : ils ne sont pas obligatoires, mais sans période la voie d'admission n'est pas complète.

### Champs particuliers

#### `CodesPieces`

Codes des pièces justificatives obligatoires demandées au candidat. Codes des types de pièce (pas leurs identifiants), séparés par `/`, par exemple `NOTES/CV/`. Un code inconnu est ignoré sans erreur : la pièce n'est alors pas demandée.

#### `CodesPiecesOptionnelles`

Codes des pièces justificatives facultatives demandées au candidat. Même format que `CodesPieces`.

#### `LibelleExterneEn`

Libellé externe de la voie d'admission en anglais. Lecture seule.

#### `ReferenceCRM`

Référence de la voie d'admission dans le CRM. Lecture seule.

#### `ReferenceConcours`

Référence du concours associé. Lecture seule.

### Données obligatoires

- `Nom`, nom ou libellé de la ressource
- `ProgrammeId`, identifiant du programme de la voie d'admission *(voir [Programme](/reference/ressources/core/programme))*
- `Debut`, date de début de la voie d'admission
- `Fin`, date de fin de la voie d'admission

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/SessionRecrutement \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "Nom",
  "ProgrammeId": 2619888,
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
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#SessionRecrutement/$entity",
  "Id": 2227689,
  "Nom": "Nom",
  "Code": "",
  "ProgrammeId": 2619888,
  "EtablissementId": 0,
  "Debut": "2026-09-01T08:00:00+02:00",
  "Fin": "2026-09-01T10:00:00+02:00",
  "Payant": false,
  "Frais": 0,
  "CodesPieces": "",
  "CodesPiecesOptionnelles": "",
  "LibelleExterne": "",
  "LibelleExterneEn": "",
  "ReferenceCRM": "",
  "ReferenceConcours": null,
  "CodesTests": "",
  "LibellePeriodeRentree": null,
  "DebutPeriodeRentree": null,
  "FinPeriodeRentree": null,
  "CibleId": 0,
  "PeriodeRentreeId": 0,
  "SurveyCandidatId": 0,
  "SurveyReferentId": 0,
  "SurveyEvaluateurId": 0,
  "SessionId": 0,
  "AutreInformation": "",
  "Parametres": []
}
```

:::

## Modifier une voie d’admission

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/SessionRecrutement/2227689 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "Nom",
  "Code": "",
  "ProgrammeId": 2619888,
  "EtablissementId": 0,
  "Debut": "2026-09-01T08:00:00+02:00",
  "Fin": "2026-09-01T10:00:00+02:00",
  "Payant": false,
  "Frais": 0,
  "CodesPieces": "",
  "CodesPiecesOptionnelles": "",
  "LibelleExterne": "",
  "CodesTests": "",
  "LibellePeriodeRentree": null,
  "DebutPeriodeRentree": null,
  "FinPeriodeRentree": null,
  "CibleId": 0,
  "PeriodeRentreeId": 0,
  "SurveyCandidatId": 0,
  "SurveyReferentId": 0,
  "SurveyEvaluateurId": 0,
  "SessionId": 0,
  "AutreInformation": ""
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#SessionRecrutement/$entity",
  "Id": 2227689,
  "Nom": "Nom",
  "Code": "",
  "ProgrammeId": 2619888,
  "EtablissementId": 0,
  "Debut": "2026-09-01T08:00:00+02:00",
  "Fin": "2026-09-01T10:00:00+02:00",
  "Payant": false,
  "Frais": 0,
  "CodesPieces": "",
  "CodesPiecesOptionnelles": "",
  "LibelleExterne": "",
  "LibelleExterneEn": "",
  "ReferenceCRM": "",
  "ReferenceConcours": null,
  "CodesTests": "",
  "LibellePeriodeRentree": null,
  "DebutPeriodeRentree": null,
  "FinPeriodeRentree": null,
  "CibleId": 0,
  "PeriodeRentreeId": 0,
  "SurveyCandidatId": 0,
  "SurveyReferentId": 0,
  "SurveyEvaluateurId": 0,
  "SessionId": 0,
  "AutreInformation": "",
  "Parametres": []
}
```

:::

## Supprimer une voie d’admission

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/SessionRecrutement/2227689 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

## Lister les créneaux d'une voie d'admission

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/SessionRecrutement/2227689/Creneaux \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Creneau",
  "value": [
    {
      "Id": 2236212,
      "Nom": "",
      "Code": "",
      "Debut": null,
      "Ouvert": true,
      "EntiteJuridiqueId": 0,
      "PeriodeId": 0
    }
  ]
}
```

:::

<!-- reference:end -->
