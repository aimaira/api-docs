# Département

## Lister les départements

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Departement \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Departement",
  "value": [
    {
      "Id": 3206864,
      "Nom": "fr",
      "Code": "PAR",
      "EntiteJuridiqueId": 2215651,
      "CodeDroit": "PAR",
      "NomLg": "fr",
      "Campus": null
    },
    {
      "Id": 3280313,
      "Nom": "fr",
      "Code": "MAR",
      "EntiteJuridiqueId": 2215683,
      "CodeDroit": "MAR",
      "NomLg": "fr",
      "Campus": null
    }
  ]
}
```

:::

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

## Récupérer un département avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Departement/1234567 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Departement/$entity",
  "Id": 1234567,
  "Nom": "",
  "Code": "",
  "EntiteJuridiqueId": 0,
  "CodeDroit": "",
  "NomLg": "",
  "Campus": ""
}
```

:::

## Créer un département

### Champs particuliers

#### `Campus`

Campus du département. Lecture seule.

### Données obligatoires

- `Nom`, nom ou libellé de la ressource
- `Code`, code de la ressource
- `EntiteJuridiqueId`, identifiant de l'entité juridique du département *(voir [Entité juridique](/reference/ressources/herite/entite-juridique))*
- `CodeDroit`, code de droits d'accès du département (10 caractères au plus)

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Departement \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "Nom",
  "Code": "CODE",
  "EntiteJuridiqueId": 1234567,
  "CodeDroit": "texte"
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Departement/$entity",
  "Id": 1234567,
  "Nom": "Nom",
  "Code": "CODE",
  "EntiteJuridiqueId": 1234567,
  "CodeDroit": "texte",
  "NomLg": "",
  "Campus": ""
}
```

:::

## Modifier un département

Comme pour toute autre mise à jour de données, [cette mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees) s’applique.

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Departement/1234567 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "Nom",
  "Code": "CODE",
  "EntiteJuridiqueId": 1234567,
  "CodeDroit": "texte"
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Departement/$entity",
  "Id": 1234567,
  "Nom": "Nom",
  "Code": "CODE",
  "EntiteJuridiqueId": 1234567,
  "CodeDroit": "texte",
  "NomLg": "",
  "Campus": ""
}
```

:::

## Supprimer un département

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Departement/1234567 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
