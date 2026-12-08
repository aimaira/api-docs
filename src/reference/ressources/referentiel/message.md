# Message

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

::: info À savoir

La création d'un message notifie le service d'envoi.

:::

## Récupérer un message avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/messages/Message/2310253 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/messages/$metadata#Message/$entity",
  "Id": 2310253,
  "Nom": "",
  "Code": "",
  "Statut": "EnCoursCreation",
  "MessageTypeId": 0,
  "Retry": 0,
  "Provenance": "",
  "Destination": "",
  "FromAddress": "",
  "FromName": "",
  "ReplyToAddress": "",
  "Titre": "",
  "IsHtml": false,
  "Contenu": "",
  "DateCreation": null,
  "DateEnvoi": null,
  "ParentId": 0,
  "ExternalMessageId": "",
  "Source": ""
}
```

:::

## Créer un message

### Champs particuliers

#### `Source`

Non enregistré à l'écriture. Lecture seule.

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/messages/Message \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "Statut": "EnCoursCreation",
  "MessageTypeId": 2310081,
  "Retry": 1,
  "Provenance": "texte",
  "Destination": "texte",
  "FromAddress": "texte",
  "FromName": "texte",
  "ReplyToAddress": "texte",
  "Titre": "texte",
  "IsHtml": false,
  "Contenu": "texte",
  "DateCreation": "2026-09-01T08:00:00+02:00",
  "DateEnvoi": "2026-09-01T08:00:00+02:00",
  "ParentId": 2482344,
  "ExternalMessageId": "texte",
  "Source": "texte",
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
  "@odata.context": "https://myapi.aimaira.net/GraphV1/messages/$metadata#Message/$entity",
  "Id": 2310253,
  "Nom": "Nom",
  "Code": "CODE",
  "Statut": "EnCoursCreation",
  "MessageTypeId": 2310081,
  "Retry": 1,
  "Provenance": "texte",
  "Destination": "texte",
  "FromAddress": "texte",
  "FromName": "texte",
  "ReplyToAddress": "texte",
  "Titre": "texte",
  "IsHtml": false,
  "Contenu": "texte",
  "DateCreation": "2026-09-01T08:00:00+02:00",
  "DateEnvoi": "2026-09-01T08:00:00+02:00",
  "ParentId": 2482344,
  "ExternalMessageId": "texte",
  "Source": "texte"
}
```

:::

## Modifier un message

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/messages/Message/2310253 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "Nom",
  "Code": "CODE",
  "Statut": "EnCoursCreation",
  "MessageTypeId": 2310081,
  "Retry": 1,
  "Provenance": "texte",
  "Destination": "texte",
  "FromAddress": "texte",
  "FromName": "texte",
  "ReplyToAddress": "texte",
  "Titre": "texte",
  "IsHtml": false,
  "Contenu": "texte",
  "DateCreation": "2026-09-01T08:00:00+02:00",
  "DateEnvoi": "2026-09-01T08:00:00+02:00",
  "ParentId": 2482344,
  "ExternalMessageId": "texte"
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/messages/$metadata#Message/$entity",
  "Id": 2310253,
  "Nom": "Nom",
  "Code": "CODE",
  "Statut": "EnCoursCreation",
  "MessageTypeId": 2310081,
  "Retry": 1,
  "Provenance": "texte",
  "Destination": "texte",
  "FromAddress": "texte",
  "FromName": "texte",
  "ReplyToAddress": "texte",
  "Titre": "texte",
  "IsHtml": false,
  "Contenu": "texte",
  "DateCreation": "2026-09-01T08:00:00+02:00",
  "DateEnvoi": "2026-09-01T08:00:00+02:00",
  "ParentId": 2482344,
  "ExternalMessageId": "texte",
  "Source": "texte"
}
```

:::

## Supprimer un message

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/messages/Message/2310253 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
