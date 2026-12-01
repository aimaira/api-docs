# Établissement

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

## Lister les établissements

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Etablissement \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Etablissement",
  "value": [
    {
      "Id": 1234567,
      "Nom": "",
      "Code": "",
      "EntiteJuridiqueId": 0,
      "AdresseId": 0,
      "MailId": 0,
      "TelephoneId": 0
    }
  ]
}
```

:::

## Récupérer un établissement avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Etablissement/1234567 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Etablissement/$entity",
  "Id": 1234567,
  "Nom": "",
  "Code": "",
  "EntiteJuridiqueId": 0,
  "AdresseId": 0,
  "MailId": 0,
  "TelephoneId": 0
}
```

:::

## Créer un établissement

### Champs particuliers

#### `EntiteJuridiqueId`

Identifiant de l'entité juridique de l'établissement. Lecture seule. Voir [Entité juridique](/reference/ressources/herite/entite-juridique).

### Données obligatoires

- `Nom`, nom ou libellé de la ressource

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Etablissement \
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
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Etablissement/$entity",
  "Id": 1234567,
  "Nom": "Nom",
  "Code": "",
  "EntiteJuridiqueId": 0,
  "AdresseId": 0,
  "MailId": 0,
  "TelephoneId": 0
}
```

:::

## Modifier un établissement

Comme pour toute autre mise à jour de données, [cette mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees) s’applique.

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Etablissement/1234567 \
  --request PUT \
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
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Etablissement/$entity",
  "Id": 1234567,
  "Nom": "Nom",
  "Code": "",
  "EntiteJuridiqueId": 0,
  "AdresseId": 0,
  "MailId": 0,
  "TelephoneId": 0
}
```

:::

## Supprimer un établissement

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Etablissement/1234567 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
