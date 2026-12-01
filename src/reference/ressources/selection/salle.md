# Salle

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

## Récupérer une salle avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/Salle/2246853 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/selection/$metadata#Salle/$entity",
  "Id": 2246853,
  "Nom": "",
  "Code": "",
  "Etage": "",
  "NbPLace": 0,
  "IdSysteme": 0,
  "EcoleId": 0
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
  "Id": 2246853,
  "Nom": "Nom",
  "Code": "CODE",
  "Etage": "",
  "NbPLace": 0,
  "IdSysteme": 0,
  "EcoleId": 0
}
```

:::

## Modifier une salle

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/Salle/2246853 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "Nom",
  "Code": "CODE",
  "Etage": "",
  "NbPLace": 0,
  "IdSysteme": 0,
  "EcoleId": 0
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/selection/$metadata#Salle/$entity",
  "Id": 2246853,
  "Nom": "Nom",
  "Code": "CODE",
  "Etage": "",
  "NbPLace": 0,
  "IdSysteme": 0,
  "EcoleId": 0
}
```

:::

## Supprimer une salle

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/Salle/2246853 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
