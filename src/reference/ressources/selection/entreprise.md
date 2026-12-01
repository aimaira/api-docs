# Entreprise

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

## Récupérer une entreprise avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/Entreprise/2317627 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/selection/$metadata#Entreprise/$entity",
  "Id": 2317627,
  "Nom": "",
  "Code": "",
  "MailId": 0,
  "AdresseId": 0,
  "TelephoneId": 0,
  "SIRET": "",
  "NAF": "",
  "TVAintracommunautaire": "",
  "ConventionCollective": "",
  "IDCC": "",
  "Effectif": 0,
  "RefCompte": 0
}
```

:::

## Créer une entreprise

### Champs particuliers

#### `ConventionCollective`

Convention collective de l'entreprise. Non enregistré : toujours vide en lecture et ignoré en écriture.

#### `IDCC`

Identifiant de la convention collective (IDCC). Non enregistré : toujours vide en lecture et ignoré en écriture.

#### `RefCompte`

Référence du compte de l'entreprise. Non enregistré : toujours à 0 en lecture et ignoré en écriture.

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/Entreprise \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "MailId": 2592147,
  "AdresseId": 2084627,
  "TelephoneId": 2118074,
  "SIRET": "texte",
  "NAF": "texte",
  "TVAintracommunautaire": "texte",
  "ConventionCollective": "texte",
  "IDCC": "texte",
  "Effectif": 1,
  "RefCompte": 2872366,
  "Nom": "Nom",
  "Code": "CODE"
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/selection/$metadata#Entreprise/$entity",
  "Id": 2317627,
  "Nom": "Nom",
  "Code": "CODE",
  "MailId": 2592147,
  "AdresseId": 2084627,
  "TelephoneId": 2118074,
  "SIRET": "texte",
  "NAF": "texte",
  "TVAintracommunautaire": "texte",
  "ConventionCollective": "texte",
  "IDCC": "texte",
  "Effectif": 1,
  "RefCompte": 2872366
}
```

:::

## Modifier une entreprise

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/Entreprise/2317627 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "Nom",
  "Code": "CODE",
  "MailId": 2592147,
  "AdresseId": 2084627,
  "TelephoneId": 2118074,
  "SIRET": "texte",
  "NAF": "texte",
  "TVAintracommunautaire": "texte",
  "ConventionCollective": "texte",
  "IDCC": "texte",
  "Effectif": 1,
  "RefCompte": 2872366
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/selection/$metadata#Entreprise/$entity",
  "Id": 2317627,
  "Nom": "Nom",
  "Code": "CODE",
  "MailId": 2592147,
  "AdresseId": 2084627,
  "TelephoneId": 2118074,
  "SIRET": "texte",
  "NAF": "texte",
  "TVAintracommunautaire": "texte",
  "ConventionCollective": "texte",
  "IDCC": "texte",
  "Effectif": 1,
  "RefCompte": 2872366
}
```

:::

## Supprimer une entreprise

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/Entreprise/2317627 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
