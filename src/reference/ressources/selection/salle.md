# Salle

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

## Récupérer une salle avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/Salle/1234567 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/selection/$metadata#Salle/$entity",
  "Code": "",
  "Nom": "",
  "Etage": "",
  "NbPLace": 0,
  "IdSysteme": 0,
  "EcoleId": 0,
  "Id": 1234567
}
```

:::

## Créer une salle

### Champs particuliers

#### `IdSysteme`

Identifiant du compte utilisateur de la salle. Posé par le serveur : s'il est absent, un compte utilisateur est créé (ou retrouvé) pour la salle à l'enregistrement.

### Données obligatoires

- `Code`, code de la ressource
- `Nom`, nom ou libellé de la ressource

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/Salle \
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
  "@odata.context": "https://myapi.aimaira.net/GraphV1/selection/$metadata#Salle/$entity",
  "Code": "CODE",
  "Nom": "Nom",
  "Etage": "",
  "NbPLace": 0,
  "IdSysteme": 0,
  "EcoleId": 0,
  "Id": 1234567
}
```

:::

## Modifier une salle

Comme pour toute autre mise à jour de données, [cette mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees) s’applique.

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/Salle/1234567 \
  --request PUT \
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
  "@odata.context": "https://myapi.aimaira.net/GraphV1/selection/$metadata#Salle/$entity",
  "Code": "CODE",
  "Nom": "Nom",
  "Etage": "",
  "NbPLace": 0,
  "IdSysteme": 0,
  "EcoleId": 0,
  "Id": 1234567
}
```

:::

## Supprimer une salle

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/Salle/1234567 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
