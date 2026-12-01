# E-mail sortant

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

::: info À savoir

La création ne renvoie pas l'e-mail mais seulement son identifiant (`NumMail`, nombre entier), ou 0 en cas d'échec. Il n'y a ni liste, ni modification, ni suppression : un e-mail se lit par son identifiant, et ses pièces jointes et destinataires par `Message/1234567/Attachements` et `Message/1234567/Recipients`, qui renvoient chacun une liste.

:::

## Récupérer un e-mail sortant avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Message/2608772 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Message/$entity",
  "Id": 2608772,
  "NumMail": 0,
  "From": "",
  "FromName": "",
  "To": "",
  "CC": "",
  "Body": "",
  "Statut": 0,
  "Retry": 0,
  "Reponse": "",
  "Subject": "",
  "DateEnvoi": null,
  "DateCreation": null,
  "DateReponse": null,
  "DateDelivrance": null,
  "DateOuverture": null,
  "Provenance": "",
  "Utilisateur": "",
  "TypeContent": 0,
  "NumCampaign": 0,
  "MessageID": ""
}
```

:::

## Créer un e-mail sortant

### Champs particuliers

#### `NumMail`

Identifiant de l'e-mail sortant. Posé par le serveur à la création : ne pas le renseigner. Une valeur positive désigne un e-mail existant, qui est alors écrasé par le contenu envoyé et remis en file d'envoi.

#### `Body`

Corps de l'e-mail. Texte brut ou HTML selon `TypeContent`.

#### `Statut`

Statut d'envoi de l'e-mail (0 : à envoyer). Posé à 0 par le serveur à la création, puis mis à jour par le service d'envoi.

#### `Retry`

Nombre de tentatives d'envoi déjà effectuées. Le service d'envoi abandonne après 10 tentatives.

#### `DateCreation`

Date et heure de création. Posée par le serveur à la création.

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Message \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "NumMail": 1,
  "From": "texte",
  "FromName": "texte",
  "To": "texte",
  "CC": "texte",
  "Body": "texte",
  "Statut": 1,
  "Retry": 1,
  "Reponse": "texte",
  "Subject": "texte",
  "DateEnvoi": "2026-09-01T08:00:00+02:00",
  "DateCreation": "2026-09-01T08:00:00+02:00",
  "DateReponse": "2026-09-01T08:00:00+02:00",
  "DateDelivrance": "2026-09-01T08:00:00+02:00",
  "DateOuverture": "2026-09-01T08:00:00+02:00",
  "Provenance": "texte",
  "Utilisateur": "texte",
  "TypeContent": 1,
  "NumCampaign": 1,
  "MessageID": "texte"
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Message/$entity",
  "Id": 2608772,
  "NumMail": 1,
  "From": "texte",
  "FromName": "texte",
  "To": "texte",
  "CC": "texte",
  "Body": "texte",
  "Statut": 1,
  "Retry": 1,
  "Reponse": "texte",
  "Subject": "texte",
  "DateEnvoi": "2026-09-01T08:00:00+02:00",
  "DateCreation": "2026-09-01T08:00:00+02:00",
  "DateReponse": "2026-09-01T08:00:00+02:00",
  "DateDelivrance": "2026-09-01T08:00:00+02:00",
  "DateOuverture": "2026-09-01T08:00:00+02:00",
  "Provenance": "texte",
  "Utilisateur": "texte",
  "TypeContent": 1,
  "NumCampaign": 1,
  "MessageID": "texte"
}
```

:::

## Lister les pièces jointes d'un e-mail sortant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Message/2608772/Attachements \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Attachement",
  "value": [
    {
      "value": []
    }
  ]
}
```

:::

## Lister les destinataires d'un e-mail sortant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Message/2608772/Recipients \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Recipient",
  "value": [
    {
      "value": []
    }
  ]
}
```

:::

<!-- reference:end -->
