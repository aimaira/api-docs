# Motif d’absence

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

## Lister les motifs d’absence

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Motif \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Motif",
  "value": [
    {
      "Id": 2243800,
      "Nom": "",
      "Code": "",
      "EntiteJuridiqueId": 0,
      "LibelleExterne": "",
      "Excuse": false,
      "Exclusion": false,
      "Depart": false,
      "Retard": false
    }
  ]
}
```

:::

## Récupérer un motif d’absence avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Motif/2243800 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Motif/$entity",
  "Id": 2243800,
  "Nom": "",
  "Code": "",
  "EntiteJuridiqueId": 0,
  "LibelleExterne": "",
  "Excuse": false,
  "Exclusion": false,
  "Depart": false,
  "Retard": false
}
```

:::

## Créer un motif d’absence

### Champs particuliers

#### `Code`

Code de la ressource. Doit être unique parmi les motifs du campus.

### Données obligatoires

- `Nom`, nom ou libellé de la ressource
- `Code`, code de la ressource
- `EntiteJuridiqueId`, identifiant du campus du motif

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Motif \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "Nom",
  "Code": "CODE",
  "EntiteJuridiqueId": 2064583
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Motif/$entity",
  "Id": 2243800,
  "Nom": "Nom",
  "Code": "CODE",
  "EntiteJuridiqueId": 2064583,
  "LibelleExterne": "",
  "Excuse": false,
  "Exclusion": false,
  "Depart": false,
  "Retard": false
}
```

:::

## Modifier un motif d’absence

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Motif/2243800 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "Nom",
  "Code": "CODE",
  "EntiteJuridiqueId": 2064583,
  "LibelleExterne": "",
  "Excuse": false,
  "Exclusion": false,
  "Depart": false,
  "Retard": false
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Motif/$entity",
  "Id": 2243800,
  "Nom": "Nom",
  "Code": "CODE",
  "EntiteJuridiqueId": 2064583,
  "LibelleExterne": "",
  "Excuse": false,
  "Exclusion": false,
  "Depart": false,
  "Retard": false
}
```

:::

## Supprimer un motif d’absence

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Motif/2243800 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
