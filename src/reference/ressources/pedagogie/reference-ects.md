# Référence ECTS

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

::: info À savoir

Sans `Code` à la création, le serveur le génère selon l'algorithme de code des cours de l'entité juridique. La liste `GET ReferenceECTS` ne renvoie que les références des départements de l'entité juridique configurée pour le compte API ; elle est vide si aucune entité juridique n'est configurée. Un enregistrement refusé (sans `Nom` ou sans `DepartementId`) n'est pas signalé par `Id` à -1 : une création refusée renvoie `Id` à 0, une modification refusée renvoie la référence sans l'avoir enregistrée.

:::

## Lister les références ECTS

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/ReferenceECTS \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#ReferenceECTS",
  "value": [
    {
      "Id": 2033899,
      "Nom": "",
      "Code": "",
      "DepartementId": 0,
      "AACSBDisciplineId": 0,
      "AACSBType1Id": 0,
      "AACSBType2Id": 0,
      "NiveauEnseignementId": 0,
      "NiveauPublicId": 0,
      "LangueEnseignementId": 0,
      "NbCredits": 0,
      "ProgrammeId": 0,
      "HorsAbsence": false,
      "LibelleExterne": null,
      "ReferenceExterne": null
    }
  ]
}
```

:::

## Récupérer une référence ECTS avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/ReferenceECTS/2033899 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#ReferenceECTS/$entity",
  "Id": 2033899,
  "Nom": "",
  "Code": "",
  "DepartementId": 0,
  "AACSBDisciplineId": 0,
  "AACSBType1Id": 0,
  "AACSBType2Id": 0,
  "NiveauEnseignementId": 0,
  "NiveauPublicId": 0,
  "LangueEnseignementId": 0,
  "NbCredits": 0,
  "ProgrammeId": 0,
  "HorsAbsence": false,
  "LibelleExterne": null,
  "ReferenceExterne": null
}
```

:::

## Créer une référence ECTS

### Champs particuliers

#### `ReferenceExterne`

Référence de la référence ECTS dans un système externe. Une valeur vide n'efface pas la référence existante.

### Données obligatoires

- `Nom`, nom ou libellé de la ressource
- `DepartementId`, identifiant du département de la référence ECTS *(voir [Département](/reference/ressources/pedagogie/departement))*

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/ReferenceECTS \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "Nom",
  "DepartementId": 2064719
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#ReferenceECTS/$entity",
  "Id": 2033899,
  "Nom": "Nom",
  "Code": "",
  "DepartementId": 2064719,
  "AACSBDisciplineId": 0,
  "AACSBType1Id": 0,
  "AACSBType2Id": 0,
  "NiveauEnseignementId": 0,
  "NiveauPublicId": 0,
  "LangueEnseignementId": 0,
  "NbCredits": 0,
  "ProgrammeId": 0,
  "HorsAbsence": false,
  "LibelleExterne": null,
  "ReferenceExterne": null
}
```

:::

## Modifier une référence ECTS

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/ReferenceECTS/2033899 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "Nom",
  "Code": "",
  "DepartementId": 2064719,
  "AACSBDisciplineId": 0,
  "AACSBType1Id": 0,
  "AACSBType2Id": 0,
  "NiveauEnseignementId": 0,
  "NiveauPublicId": 0,
  "LangueEnseignementId": 0,
  "NbCredits": 0,
  "ProgrammeId": 0,
  "HorsAbsence": false,
  "LibelleExterne": null,
  "ReferenceExterne": null
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#ReferenceECTS/$entity",
  "Id": 2033899,
  "Nom": "Nom",
  "Code": "",
  "DepartementId": 2064719,
  "AACSBDisciplineId": 0,
  "AACSBType1Id": 0,
  "AACSBType2Id": 0,
  "NiveauEnseignementId": 0,
  "NiveauPublicId": 0,
  "LangueEnseignementId": 0,
  "NbCredits": 0,
  "ProgrammeId": 0,
  "HorsAbsence": false,
  "LibelleExterne": null,
  "ReferenceExterne": null
}
```

:::

## Supprimer une référence ECTS

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/ReferenceECTS/2033899 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
