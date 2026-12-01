# Module

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

::: info À savoir

La liste `GET Module` attend le programme dans le corps de la requête GET : `{"Id": 1234567}`, où `Id` est l'identifiant du programme. Sans ce corps, le serveur répond 400 ; `$filter` ne remplace pas le corps.

:::

## Lister les modules

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Module \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Module",
  "value": [
    {
      "Id": 2074173,
      "Nom": "",
      "Code": "",
      "ProgrammeId": 0
    }
  ]
}
```

:::

## Récupérer un module avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Module/2074173 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Module/$entity",
  "Id": 2074173,
  "Nom": "",
  "Code": "",
  "ProgrammeId": 0
}
```

:::

## Créer un module

### Données obligatoires

- `Nom`, nom ou libellé de la ressource
- `ProgrammeId`, identifiant du programme du module *(voir [Programme](/reference/ressources/core/programme))*

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Module \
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
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Module/$entity",
  "Id": 2074173,
  "Nom": "Nom",
  "Code": "",
  "ProgrammeId": 2619888
}
```

:::

## Modifier un module

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Module/2074173 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "Nom",
  "Code": "",
  "ProgrammeId": 2619888
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Module/$entity",
  "Id": 2074173,
  "Nom": "Nom",
  "Code": "",
  "ProgrammeId": 2619888
}
```

:::

## Supprimer un module

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Module/2074173 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
