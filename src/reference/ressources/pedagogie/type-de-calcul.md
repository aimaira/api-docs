# Type de calcul

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

::: info À savoir

Le libellé est porté par `Libelle`. La liste `GET TypeCalcul` ne renvoie que les types de calcul de l'entité juridique configurée pour le compte API ; elle est vide si aucune entité juridique n'est configurée.

:::

## Lister les types de calcul

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/TypeCalcul \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#TypeCalcul",
  "value": [
    {
      "Id": 2645397,
      "Nom": "",
      "Code": "",
      "EntiteJuridiqueId": 0,
      "Libelle": "",
      "LibelleExterne": "",
      "DebutExclusion": 0,
      "FinExclusion": 0,
      "PasArrondi": 0,
      "SeuilValidation": 0,
      "ExcuseParExamen": false,
      "ValidationManuelle": false,
      "SurRattrapage": false,
      "NoteMaxRattrapage": false,
      "EFExcusableSansPlafondRattrapage": false,
      "ValidationSurDispense": false,
      "RattrapageSurExamenFinal": false,
      "NoteRattrapageRetenu": 0,
      "PeutEtreDispenseSurEvaluation": false,
      "PeutEtreExcuseSurEvaluation": false,
      "PeutEtreExcuseSurExamenFinal": false,
      "PlafonnementMoyenneCours": false,
      "NePasPlafonnerSiAbsExc": false,
      "PlafonnementNoteEvaluation": false,
      "NotePlafondNoteEvaluation": 0,
      "NoteAPrendreEnCompteSiRattrapageEvaluation": 0,
      "NeutraliserCoursAbsenceExcuseeSurEF": false
    }
  ]
}
```

:::

## Récupérer un type de calcul avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/TypeCalcul/2645397 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#TypeCalcul/$entity",
  "Id": 2645397,
  "Nom": "",
  "Code": "",
  "EntiteJuridiqueId": 0,
  "Libelle": "",
  "LibelleExterne": "",
  "DebutExclusion": 0,
  "FinExclusion": 0,
  "PasArrondi": 0,
  "SeuilValidation": 0,
  "ExcuseParExamen": false,
  "ValidationManuelle": false,
  "SurRattrapage": false,
  "NoteMaxRattrapage": false,
  "EFExcusableSansPlafondRattrapage": false,
  "ValidationSurDispense": false,
  "RattrapageSurExamenFinal": false,
  "NoteRattrapageRetenu": 0,
  "PeutEtreDispenseSurEvaluation": false,
  "PeutEtreExcuseSurEvaluation": false,
  "PeutEtreExcuseSurExamenFinal": false,
  "PlafonnementMoyenneCours": false,
  "NePasPlafonnerSiAbsExc": false,
  "PlafonnementNoteEvaluation": false,
  "NotePlafondNoteEvaluation": 0,
  "NoteAPrendreEnCompteSiRattrapageEvaluation": 0,
  "NeutraliserCoursAbsenceExcuseeSurEF": false
}
```

:::

## Créer un type de calcul

### Champs particuliers

#### `PasArrondi`

Pas d'arrondi de la moyenne. Par défaut 0.

#### `SeuilValidation`

Moyenne minimale pour valider le cours. Par défaut 10.

#### `NoteRattrapageRetenu`

Note de rattrapage retenue pour le cours. Valeurs : 0 (aucune règle), 1 (meilleure de toutes les notes), 2 (meilleure des notes de rattrapage), 3 (dernière note de rattrapage).

#### `PeutEtreDispenseSurEvaluation`

Indique si une évaluation peut faire l'objet d'une dispense. Par défaut `true`.

#### `PeutEtreExcuseSurEvaluation`

Indique si une absence à une évaluation autre que l'examen final peut être excusée. Par défaut `true`.

#### `PeutEtreExcuseSurExamenFinal`

Indique si une absence à l'examen final peut être excusée. Par défaut `true`.

#### `NoteAPrendreEnCompteSiRattrapageEvaluation`

Note retenue quand une évaluation est rattrapée. Valeurs : 0 (aucune règle), 1 (meilleure de toutes les notes), 2 (meilleure des notes de rattrapage), 3 (dernière note de rattrapage).

### Données obligatoires

- `EntiteJuridiqueId`, identifiant de l'entité juridique du type de calcul *(voir [Campus](/reference/ressources/core/campus))*
- `Libelle`, libellé du type de calcul

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/TypeCalcul \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "EntiteJuridiqueId": 2064583,
  "Libelle": "texte"
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#TypeCalcul/$entity",
  "Id": 2645397,
  "Nom": "",
  "Code": "",
  "EntiteJuridiqueId": 2064583,
  "Libelle": "texte",
  "LibelleExterne": "",
  "DebutExclusion": 0,
  "FinExclusion": 0,
  "PasArrondi": 0,
  "SeuilValidation": 0,
  "ExcuseParExamen": false,
  "ValidationManuelle": false,
  "SurRattrapage": false,
  "NoteMaxRattrapage": false,
  "EFExcusableSansPlafondRattrapage": false,
  "ValidationSurDispense": false,
  "RattrapageSurExamenFinal": false,
  "NoteRattrapageRetenu": 0,
  "PeutEtreDispenseSurEvaluation": false,
  "PeutEtreExcuseSurEvaluation": false,
  "PeutEtreExcuseSurExamenFinal": false,
  "PlafonnementMoyenneCours": false,
  "NePasPlafonnerSiAbsExc": false,
  "PlafonnementNoteEvaluation": false,
  "NotePlafondNoteEvaluation": 0,
  "NoteAPrendreEnCompteSiRattrapageEvaluation": 0,
  "NeutraliserCoursAbsenceExcuseeSurEF": false
}
```

:::

## Modifier un type de calcul

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/TypeCalcul/2645397 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "",
  "Code": "",
  "EntiteJuridiqueId": 2064583,
  "Libelle": "texte",
  "LibelleExterne": "",
  "DebutExclusion": 0,
  "FinExclusion": 0,
  "PasArrondi": 0,
  "SeuilValidation": 0,
  "ExcuseParExamen": false,
  "ValidationManuelle": false,
  "SurRattrapage": false,
  "NoteMaxRattrapage": false,
  "EFExcusableSansPlafondRattrapage": false,
  "ValidationSurDispense": false,
  "RattrapageSurExamenFinal": false,
  "NoteRattrapageRetenu": 0,
  "PeutEtreDispenseSurEvaluation": false,
  "PeutEtreExcuseSurEvaluation": false,
  "PeutEtreExcuseSurExamenFinal": false,
  "PlafonnementMoyenneCours": false,
  "NePasPlafonnerSiAbsExc": false,
  "PlafonnementNoteEvaluation": false,
  "NotePlafondNoteEvaluation": 0,
  "NoteAPrendreEnCompteSiRattrapageEvaluation": 0,
  "NeutraliserCoursAbsenceExcuseeSurEF": false
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#TypeCalcul/$entity",
  "Id": 2645397,
  "Nom": "",
  "Code": "",
  "EntiteJuridiqueId": 2064583,
  "Libelle": "texte",
  "LibelleExterne": "",
  "DebutExclusion": 0,
  "FinExclusion": 0,
  "PasArrondi": 0,
  "SeuilValidation": 0,
  "ExcuseParExamen": false,
  "ValidationManuelle": false,
  "SurRattrapage": false,
  "NoteMaxRattrapage": false,
  "EFExcusableSansPlafondRattrapage": false,
  "ValidationSurDispense": false,
  "RattrapageSurExamenFinal": false,
  "NoteRattrapageRetenu": 0,
  "PeutEtreDispenseSurEvaluation": false,
  "PeutEtreExcuseSurEvaluation": false,
  "PeutEtreExcuseSurExamenFinal": false,
  "PlafonnementMoyenneCours": false,
  "NePasPlafonnerSiAbsExc": false,
  "PlafonnementNoteEvaluation": false,
  "NotePlafondNoteEvaluation": 0,
  "NoteAPrendreEnCompteSiRattrapageEvaluation": 0,
  "NeutraliserCoursAbsenceExcuseeSurEF": false
}
```

:::

## Supprimer un type de calcul

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/TypeCalcul/2645397 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
