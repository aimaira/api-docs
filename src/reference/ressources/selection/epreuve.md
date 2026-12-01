# Épreuve

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

::: info À savoir

La liste n'est renvoyée que filtrée sur une école (`$filter=EcoleId eq 1234567`) ; sans ce filtre, elle est vide.

:::

## Lister les épreuves

::: code-group

```bash [cURL]
curl 'https://myapi.aimaira.net/GraphV1/selection/Epreuve?$filter=EcoleId%20eq%202481160' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/selection/$metadata#Epreuve",
  "value": [
    {
      "Id": 2666068,
      "Nom": "",
      "Code": "",
      "LibelleExterne": "",
      "TypeId": 0,
      "LangueId": 0,
      "Duree": 0,
      "IdLink": 0,
      "IdInscritLink": 0,
      "DureePreparation": 0,
      "DureeDeliberation": 0,
      "NbCandidat": 1,
      "DebutMatin": null,
      "FinMatin": null,
      "DebutAmidi": null,
      "FinAmidi": null,
      "SurveyId": 0,
      "CodeCentreBudgetaire": "",
      "CodeNaturePrestation": "",
      "InformationComplementaire": "",
      "Affectation": 0,
      "EcoleId": 0
    }
  ]
}
```

:::

## Récupérer une épreuve avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/Epreuve/2666068 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/selection/$metadata#Epreuve/$entity",
  "Id": 2666068,
  "Nom": "",
  "Code": "",
  "LibelleExterne": "",
  "TypeId": 0,
  "LangueId": 0,
  "Duree": 0,
  "IdLink": 0,
  "IdInscritLink": 0,
  "DureePreparation": 0,
  "DureeDeliberation": 0,
  "NbCandidat": 1,
  "DebutMatin": null,
  "FinMatin": null,
  "DebutAmidi": null,
  "FinAmidi": null,
  "SurveyId": 0,
  "CodeCentreBudgetaire": "",
  "CodeNaturePrestation": "",
  "InformationComplementaire": "",
  "Affectation": 0,
  "EcoleId": 0
}
```

:::

## Créer une épreuve

### Champs particuliers

#### `DebutMatin`

Heure de début des passages du matin. Heure au format durée ISO 8601, par exemple `PT8H30M`.

#### `FinMatin`

Heure de fin des passages du matin. Heure au format durée ISO 8601, par exemple `PT8H30M`.

#### `DebutAmidi`

Heure de début des passages de l'après-midi. Heure au format durée ISO 8601, par exemple `PT8H30M`.

#### `FinAmidi`

Heure de fin des passages de l'après-midi. Heure au format durée ISO 8601, par exemple `PT8H30M`.

#### `Affectation`

Classement auquel l'épreuve compte. Valeurs possibles : 0 (aucun), 1 (admission), 2 (admissibilité). Omis dans une modification, remis à 0.

#### `EcoleId`

Identifiant de l'école. Lecture seule. Voir [École](/reference/ressources/selection/ecole).

### Données obligatoires

- `Code`, code de la ressource
- `Nom`, nom ou libellé de la ressource

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/Epreuve \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "Code": "CODE",
  "Nom": "Nom"
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/selection/$metadata#Epreuve/$entity",
  "Id": 2666068,
  "Nom": "Nom",
  "Code": "CODE",
  "LibelleExterne": "",
  "TypeId": 0,
  "LangueId": 0,
  "Duree": 0,
  "IdLink": 0,
  "IdInscritLink": 0,
  "DureePreparation": 0,
  "DureeDeliberation": 0,
  "NbCandidat": 1,
  "DebutMatin": null,
  "FinMatin": null,
  "DebutAmidi": null,
  "FinAmidi": null,
  "SurveyId": 0,
  "CodeCentreBudgetaire": "",
  "CodeNaturePrestation": "",
  "InformationComplementaire": "",
  "Affectation": 0,
  "EcoleId": 0
}
```

:::

## Modifier une épreuve

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/Epreuve/2666068 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "Nom",
  "Code": "CODE",
  "LibelleExterne": "",
  "TypeId": 0,
  "LangueId": 0,
  "Duree": 0,
  "IdLink": 0,
  "IdInscritLink": 0,
  "DureePreparation": 0,
  "DureeDeliberation": 0,
  "NbCandidat": 1,
  "DebutMatin": null,
  "FinMatin": null,
  "DebutAmidi": null,
  "FinAmidi": null,
  "SurveyId": 0,
  "CodeCentreBudgetaire": "",
  "CodeNaturePrestation": "",
  "InformationComplementaire": "",
  "Affectation": 0
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/selection/$metadata#Epreuve/$entity",
  "Id": 2666068,
  "Nom": "Nom",
  "Code": "CODE",
  "LibelleExterne": "",
  "TypeId": 0,
  "LangueId": 0,
  "Duree": 0,
  "IdLink": 0,
  "IdInscritLink": 0,
  "DureePreparation": 0,
  "DureeDeliberation": 0,
  "NbCandidat": 1,
  "DebutMatin": null,
  "FinMatin": null,
  "DebutAmidi": null,
  "FinAmidi": null,
  "SurveyId": 0,
  "CodeCentreBudgetaire": "",
  "CodeNaturePrestation": "",
  "InformationComplementaire": "",
  "Affectation": 0,
  "EcoleId": 0
}
```

:::

## Supprimer une épreuve

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/Epreuve/2666068 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
