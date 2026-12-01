# Canal d’acquisition du candidat

## Lister les canaux d’acquisition

::: code-group

``` bash [cURL]
curl https://myapi.aimaira.net/GraphV1/CanalAcquisition \
    -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#CanalAcquisition",
  "value": [
    {
      "Id": 2216608,
      "Nom": "Site web",
      "Code": "WEB",
      "LibelleExterne": "Site web",
      "ReferenceExterne": ""
    }
  ]
}
```

:::

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

## Lister les canaux d’acquisition

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/CanalAcquisition \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#CanalAcquisition",
  "value": [
    {
      "Id": 2811055,
      "Nom": "",
      "Code": "",
      "LibelleExterne": "",
      "ReferenceExterne": ""
    }
  ]
}
```

:::

## Récupérer un canal d’acquisition avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/CanalAcquisition/2811055 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#CanalAcquisition/$entity",
  "Id": 2811055,
  "Nom": "",
  "Code": "",
  "LibelleExterne": "",
  "ReferenceExterne": ""
}
```

:::

## Créer un canal d’acquisition

### Champs particuliers

#### `ReferenceExterne`

Référence du canal d'acquisition dans un système externe. Une valeur vide n'efface pas la référence déjà enregistrée.

### Données obligatoires

- `Nom`, nom ou libellé de la ressource

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/CanalAcquisition \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "Nom"
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#CanalAcquisition/$entity",
  "Id": 2811055,
  "Nom": "Nom",
  "Code": "",
  "LibelleExterne": "",
  "ReferenceExterne": ""
}
```

:::

## Modifier un canal d’acquisition

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/CanalAcquisition/2811055 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "Nom",
  "Code": "",
  "LibelleExterne": "",
  "ReferenceExterne": ""
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#CanalAcquisition/$entity",
  "Id": 2811055,
  "Nom": "Nom",
  "Code": "",
  "LibelleExterne": "",
  "ReferenceExterne": ""
}
```

:::

## Supprimer un canal d’acquisition

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/CanalAcquisition/2811055 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
