# Prestation rattachée à une entité

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

::: info À savoir

La liste ne renvoie des rattachements que si la requête filtre sur l'entité rattachée : `$filter=ReferenceId eq 1234567`. Sans ce filtre, la liste est vide.

:::

## Lister les prestations rattachées aux entités

::: code-group

```bash [cURL]
curl 'https://myapi.aimaira.net/GraphV1/PrestationReference?$filter=ReferenceId%20eq%202735415' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#PrestationReference",
  "value": [
    {
      "Id": 2049439,
      "Nom": "",
      "Code": "",
      "ReferenceId": 0,
      "PrestationId": 0,
      "Automatique": false,
      "Optionnelle": false,
      "OptionnelleCochee": false,
      "DateDeReference": null,
      "LibelleReference": "",
      "DisplayLibelleReference": "",
      "DisplayLibelleReferenceSpecifique": "",
      "Compatible": true
    }
  ]
}
```

:::

## Récupérer une prestation rattachée à une entité avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/PrestationReference/2049439 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#PrestationReference/$entity",
  "Id": 2049439,
  "Nom": "",
  "Code": "",
  "ReferenceId": 0,
  "PrestationId": 0,
  "Automatique": false,
  "Optionnelle": false,
  "OptionnelleCochee": false,
  "DateDeReference": null,
  "LibelleReference": "",
  "DisplayLibelleReference": "",
  "DisplayLibelleReferenceSpecifique": "",
  "Compatible": true
}
```

:::

## Créer une prestation rattachée à une entité

### Champs particuliers

#### `ReferenceId`

Identifiant de l'entité à laquelle la prestation est rattachée. À la création, `ReferenceId` ou `LibelleReference` doit être renseigné.

#### `DateDeReference`

Date de référence du rattachement. Lecture seule.

#### `LibelleReference`

Libellé de référence du rattachement. À la création, `ReferenceId` ou `LibelleReference` doit être renseigné.

#### `DisplayLibelleReference`

Libellé d'affichage de l'entité rattachée. Lecture seule.

#### `DisplayLibelleReferenceSpecifique`

Libellé d'affichage spécifique de l'entité rattachée. Lecture seule.

#### `Compatible`

Indique si le rattachement est compatible. Lecture seule.

### Données obligatoires

- `PrestationId`, identifiant de la prestation rattachée *(voir [Prestation](/reference/ressources/finance/prestation))*

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/PrestationReference \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "PrestationId": 2524007
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#PrestationReference/$entity",
  "Id": 2049439,
  "Nom": "",
  "Code": "",
  "ReferenceId": 0,
  "PrestationId": 2524007,
  "Automatique": false,
  "Optionnelle": false,
  "OptionnelleCochee": false,
  "DateDeReference": null,
  "LibelleReference": "",
  "DisplayLibelleReference": "",
  "DisplayLibelleReferenceSpecifique": "",
  "Compatible": true
}
```

:::

## Modifier une prestation rattachée à une entité

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/PrestationReference/2049439 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "",
  "Code": "",
  "ReferenceId": 0,
  "PrestationId": 2524007,
  "Automatique": false,
  "Optionnelle": false,
  "OptionnelleCochee": false,
  "LibelleReference": ""
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#PrestationReference/$entity",
  "Id": 2049439,
  "Nom": "",
  "Code": "",
  "ReferenceId": 0,
  "PrestationId": 2524007,
  "Automatique": false,
  "Optionnelle": false,
  "OptionnelleCochee": false,
  "DateDeReference": null,
  "LibelleReference": "",
  "DisplayLibelleReference": "",
  "DisplayLibelleReferenceSpecifique": "",
  "Compatible": true
}
```

:::

## Supprimer une prestation rattachée à une entité

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/PrestationReference/2049439 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
