# École

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

::: info À savoir

La liste ne renvoie qu'une école, recherchée par son code (`$filter=Code eq 'ECOLE'`) ; sans ce filtre, elle est vide.

:::

## Lister les écoles

::: code-group

```bash [cURL]
curl 'https://myapi.aimaira.net/GraphV1/selection/Ecole?$filter=Code%20eq%20%27ECOLE%27' \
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
      "Id": 2061168,
      "Nom": "",
      "Code": "",
      "Acronyme": "",
      "Siret": "",
      "AdresseId": 0,
      "MailId": 0,
      "TelephoneId": 0,
      "FaxId": 0,
      "IdLink": 0
    }
  ]
}
```

:::

## Récupérer une école avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/Ecole/2061168 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/selection/$metadata#Ecole/$entity",
  "Id": 2061168,
  "Nom": "",
  "Code": "",
  "Acronyme": "",
  "Siret": "",
  "AdresseId": 0,
  "MailId": 0,
  "TelephoneId": 0,
  "FaxId": 0,
  "IdLink": 0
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
  "Id": 2061168,
  "Nom": "Nom",
  "Code": "CODE",
  "Acronyme": "",
  "Siret": "",
  "AdresseId": 0,
  "MailId": 0,
  "TelephoneId": 0,
  "FaxId": 0,
  "IdLink": 0
}
```

:::

## Modifier une école

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/Ecole/2061168 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "Nom",
  "Code": "CODE",
  "Acronyme": "",
  "Siret": "",
  "AdresseId": 0,
  "MailId": 0,
  "TelephoneId": 0,
  "FaxId": 0,
  "IdLink": 0
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/selection/$metadata#Ecole/$entity",
  "Id": 2061168,
  "Nom": "Nom",
  "Code": "CODE",
  "Acronyme": "",
  "Siret": "",
  "AdresseId": 0,
  "MailId": 0,
  "TelephoneId": 0,
  "FaxId": 0,
  "IdLink": 0
}
```

:::

## Supprimer une école

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/Ecole/2061168 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
