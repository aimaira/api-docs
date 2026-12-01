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
      "Id": 1234567,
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
curl https://myapi.aimaira.net/GraphV1/Repetition/1234567 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Repetition/$entity",
  "Id": 1234567,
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
- `EntiteJuridiqueId`, identifiant du campus de la répétition *(voir [Entité juridique](/reference/ressources/herite/entite-juridique))*

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Repetition \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "Nom",
  "EntiteJuridiqueId": 1234567
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Repetition/$entity",
  "Id": 1234567,
  "Nom": "Nom",
  "Code": "",
  "EntiteJuridiqueId": 1234567,
  "NumerosSemaines": ""
}
```

:::

## Modifier une répétition

Comme pour toute autre mise à jour de données, [cette mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees) s’applique.

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Repetition/1234567 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "Nom",
  "EntiteJuridiqueId": 1234567
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Repetition/$entity",
  "Id": 1234567,
  "Nom": "Nom",
  "Code": "",
  "EntiteJuridiqueId": 1234567,
  "NumerosSemaines": ""
}
```

:::

## Supprimer une répétition

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Repetition/1234567 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
