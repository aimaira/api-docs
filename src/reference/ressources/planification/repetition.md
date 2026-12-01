# Répétition

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

## Lister les répétitions

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Repetition \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Repetition",
  "value": [
    {
      "Id": 2226146,
      "Nom": "",
      "Code": "",
      "EntiteJuridiqueId": 0,
      "NumerosSemaines": ""
    }
  ]
}
```

:::

## Récupérer une répétition avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Repetition/2226146 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Repetition/$entity",
  "Id": 2226146,
  "Nom": "",
  "Code": "",
  "EntiteJuridiqueId": 0,
  "NumerosSemaines": ""
}
```

:::

## Créer une répétition

### Champs particuliers

#### `NumerosSemaines`

Numéros des semaines de la répétition. Numéros séparés par des points-virgules (ex. `36;37;40`).

### Données obligatoires

- `Nom`, nom ou libellé de la ressource
- `EntiteJuridiqueId`, identifiant du campus de la répétition *(voir [Campus](/reference/ressources/core/campus))*

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Repetition \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "Nom",
  "EntiteJuridiqueId": 2064583
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Repetition/$entity",
  "Id": 2226146,
  "Nom": "Nom",
  "Code": "",
  "EntiteJuridiqueId": 2064583,
  "NumerosSemaines": ""
}
```

:::

## Modifier une répétition

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Repetition/2226146 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "Nom",
  "Code": "",
  "EntiteJuridiqueId": 2064583,
  "NumerosSemaines": ""
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Repetition/$entity",
  "Id": 2226146,
  "Nom": "Nom",
  "Code": "",
  "EntiteJuridiqueId": 2064583,
  "NumerosSemaines": ""
}
```

:::

## Supprimer une répétition

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Repetition/2226146 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
