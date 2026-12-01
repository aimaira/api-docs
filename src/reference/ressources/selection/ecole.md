# École

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

## Lister les écoles

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/Ecole \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/selection/$metadata#Ecole",
  "value": [
    {
      "Code": "",
      "Nom": "",
      "Acronyme": "",
      "Siret": "",
      "AdresseId": 0,
      "MailId": 0,
      "TelephoneId": 0,
      "FaxId": 0,
      "IdLink": 0,
      "Id": 1234567
    }
  ]
}
```

:::

## Récupérer une école avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/Ecole/1234567 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/selection/$metadata#Ecole/$entity",
  "Code": "",
  "Nom": "",
  "Acronyme": "",
  "Siret": "",
  "AdresseId": 0,
  "MailId": 0,
  "TelephoneId": 0,
  "FaxId": 0,
  "IdLink": 0,
  "Id": 1234567
}
```

:::

## Créer une école

### Données obligatoires

- `Code`, code de la ressource
- `Nom`, nom ou libellé de la ressource

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/Ecole \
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
  "@odata.context": "https://myapi.aimaira.net/GraphV1/selection/$metadata#Ecole/$entity",
  "Code": "CODE",
  "Nom": "Nom",
  "Acronyme": "",
  "Siret": "",
  "AdresseId": 0,
  "MailId": 0,
  "TelephoneId": 0,
  "FaxId": 0,
  "IdLink": 0,
  "Id": 1234567
}
```

:::

## Modifier une école

Comme pour toute autre mise à jour de données, [cette mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees) s’applique.

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/Ecole/1234567 \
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
  "@odata.context": "https://myapi.aimaira.net/GraphV1/selection/$metadata#Ecole/$entity",
  "Code": "CODE",
  "Nom": "Nom",
  "Acronyme": "",
  "Siret": "",
  "AdresseId": 0,
  "MailId": 0,
  "TelephoneId": 0,
  "FaxId": 0,
  "IdLink": 0,
  "Id": 1234567
}
```

:::

## Supprimer une école

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/Ecole/1234567 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
