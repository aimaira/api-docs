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
      "Id": 2396281,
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
curl https://myapi.aimaira.net/GraphV1/Etablissement/2396281 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Etablissement/$entity",
  "Id": 2396281,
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

Identifiant de l'entité juridique de l'établissement. Lecture seule. Voir [Campus](/reference/ressources/core/campus).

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
  "Id": 2396281,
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

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Etablissement/2396281 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "Nom",
  "Code": "",
  "AdresseId": 0,
  "MailId": 0,
  "TelephoneId": 0
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Etablissement/$entity",
  "Id": 2396281,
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
curl https://myapi.aimaira.net/GraphV1/Etablissement/2396281 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
