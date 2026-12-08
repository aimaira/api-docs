# Spécialité

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

::: info À savoir

La liste `GET Specialite` se filtre par le paramètre d'URL `programmeId`, pas par `$filter` : `GET Specialite?programmeId=1234567`. Sans ce paramètre, la liste est vide. Autre accès : `GET Programme/1234567/Specialites`.

:::

## Lister les spécialités

::: code-group

```bash [cURL]
curl 'https://myapi.aimaira.net/GraphV1/Specialite?programmeId=2619888' \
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

## Récupérer une spécialité avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Specialite/2356424 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Specialite/$entity",
  "Id": 2356424,
  "Nom": "",
  "Code": "",
  "ProgrammeId": 0,
  "LibelleExterne": "",
  "CodeAnalytique": "",
  "ReferenceExterne": ""
}
```

:::

## Créer une spécialité

### Champs particuliers

#### `ReferenceExterne`

Référence de la spécialité dans un système externe. Lecture seule.

### Données obligatoires

- `Nom`, nom ou libellé de la ressource
- `ProgrammeId`, identifiant du programme auquel la spécialité appartient *(voir [Programme](/reference/ressources/core/programme))*

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Specialite \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "Nom",
  "ProgrammeId": 2619888
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Specialite/$entity",
  "Id": 2356424,
  "Nom": "Nom",
  "Code": "",
  "ProgrammeId": 2619888,
  "LibelleExterne": "",
  "CodeAnalytique": "",
  "ReferenceExterne": ""
}
```

:::

## Modifier une spécialité

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Specialite/2356424 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "Nom",
  "Code": "",
  "ProgrammeId": 2619888,
  "LibelleExterne": "",
  "CodeAnalytique": ""
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Specialite/$entity",
  "Id": 2356424,
  "Nom": "Nom",
  "Code": "",
  "ProgrammeId": 2619888,
  "LibelleExterne": "",
  "CodeAnalytique": "",
  "ReferenceExterne": ""
}
```

:::

## Supprimer une spécialité

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Specialite/2356424 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
