# Questionnaire

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

## Lister les questionnaires

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Survey \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Survey",
  "value": [
    {
      "Id": 2121767,
      "Nom": "",
      "Code": "",
      "Json": "",
      "Libelle": null,
      "DebutOuverture": null,
      "FinOuverture": null,
      "CategorieSurveyId": 0,
      "RefId": null,
      "NombreReponse": 0
    }
  ]
}
```

:::

## Récupérer un questionnaire avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Survey/2121767 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Survey/$entity",
  "Id": 2121767,
  "Nom": "",
  "Code": "",
  "Json": "",
  "Libelle": null,
  "DebutOuverture": null,
  "FinOuverture": null,
  "CategorieSurveyId": 0,
  "RefId": null,
  "NombreReponse": 0
}
```

:::

## Créer un questionnaire

### Champs particuliers

#### `Json`

Définition du questionnaire (questions et mise en page), au format JSON. Dans une liste, il vaut null sauf s'il est demandé avec $select.

#### `CategorieSurveyId`

Catégorie du questionnaire. Valeurs : 0 par défaut, 1 convention, 2 pédagogie, 3 candidature (candidat), 4 séquence, 5 candidature (référent), 6 candidature (évaluateur), 7 carnet de bord, 8 journal de notes, 9 inscription, 10 candidature à une séquence, 11 calendrier de l'apprentissage, 12 modulation des frais de scolarité.

#### `NombreReponse`

Nombre de réponses reçues. Dans une liste, il vaut null sauf s'il est demandé avec $select.

### Données obligatoires

- `Json`, définition du questionnaire (questions et mise en page), au format JSON

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Survey \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "Json": "texte"
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Survey/$entity",
  "Id": 2121767,
  "Nom": "",
  "Code": "",
  "Json": "texte",
  "Libelle": null,
  "DebutOuverture": null,
  "FinOuverture": null,
  "CategorieSurveyId": 0,
  "RefId": null,
  "NombreReponse": 0
}
```

:::

## Modifier un questionnaire

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Survey/2121767 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "",
  "Code": "",
  "Json": "texte",
  "Libelle": null,
  "DebutOuverture": null,
  "FinOuverture": null,
  "CategorieSurveyId": 0,
  "RefId": null,
  "NombreReponse": 0
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Survey/$entity",
  "Id": 2121767,
  "Nom": "",
  "Code": "",
  "Json": "texte",
  "Libelle": null,
  "DebutOuverture": null,
  "FinOuverture": null,
  "CategorieSurveyId": 0,
  "RefId": null,
  "NombreReponse": 0
}
```

:::

## Supprimer un questionnaire

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Survey/2121767 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
