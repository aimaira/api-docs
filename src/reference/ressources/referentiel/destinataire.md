# Destinataire

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

## Récupérer un destinataire avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/messages/Recipient/2755309 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/messages/$metadata#Recipient/$entity",
  "Id": 2755309,
  "Nom": "",
  "Code": "",
  "MessageId": 0,
  "Type": "None",
  "IndividuId": 0,
  "Adresse": "",
  "Numero": "",
  "DateDelivrance": null,
  "DateOuverture": null,
  "ExternalMessageId": ""
}
```

:::

## Créer un destinataire

### Champs particuliers

#### `Numero`

Numéro de téléphone du destinataire, pour un SMS. Non enregistré à l'écriture. Lecture seule.

### Données obligatoires

- `MessageId`, identifiant du message *(voir [Message](/reference/ressources/referentiel/message))*

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/messages/Recipient \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "MessageId": 2181193
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/messages/$metadata#Recipient/$entity",
  "Id": 2755309,
  "Nom": "",
  "Code": "",
  "MessageId": 2181193,
  "Type": "None",
  "IndividuId": 0,
  "Adresse": "",
  "Numero": "",
  "DateDelivrance": null,
  "DateOuverture": null,
  "ExternalMessageId": ""
}
```

:::

## Modifier un destinataire

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/messages/Recipient/2755309 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "",
  "Code": "",
  "MessageId": 2181193,
  "Type": "None",
  "IndividuId": 0,
  "Adresse": "",
  "DateDelivrance": null,
  "DateOuverture": null,
  "ExternalMessageId": ""
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/messages/$metadata#Recipient/$entity",
  "Id": 2755309,
  "Nom": "",
  "Code": "",
  "MessageId": 2181193,
  "Type": "None",
  "IndividuId": 0,
  "Adresse": "",
  "Numero": "",
  "DateDelivrance": null,
  "DateOuverture": null,
  "ExternalMessageId": ""
}
```

:::

## Supprimer un destinataire

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/messages/Recipient/2755309 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
