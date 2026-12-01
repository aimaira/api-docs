# SMS

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

::: info À savoir

Seuls `From`, `To`, `Message`, `Provenance` et `NumProvider` sont pris en compte à la création, qui ne renvoie pas le SMS mais seulement son identifiant (`NumSMS`, nombre entier). Il n'y a ni lecture, ni liste, ni modification, ni suppression.

:::

## Créer un SMS

### Champs particuliers

#### `NumSMS`

Identifiant du SMS. Posé par le serveur et renvoyé en réponse à la création.

#### `Statut`

Statut d'envoi du SMS (0 : à envoyer). Ignoré à la création : l'API n'expose pas la lecture des SMS.

#### `Retry`

Nombre de tentatives d'envoi déjà effectuées. Ignoré à la création : l'API n'expose pas la lecture des SMS.

#### `Reponse`

Réponse renvoyée par le fournisseur d'envoi. Ignoré à la création : l'API n'expose pas la lecture des SMS.

#### `DateEnvoi`

Date et heure d'envoi. Ignoré à la création : l'API n'expose pas la lecture des SMS.

#### `DateCreation`

Date et heure de création. Ignoré à la création : l'API n'expose pas la lecture des SMS.

#### `DateReponse`

Date et heure de la réponse du fournisseur. Ignoré à la création : l'API n'expose pas la lecture des SMS.

#### `Utilisateur`

Utilisateur à l'origine du SMS. Posé par le serveur avec l'utilisateur de l'API ; la valeur envoyée est ignorée.

#### `MessageId`

Identifiant du message attribué par le fournisseur. Ignoré à la création : l'API n'expose pas la lecture des SMS.

#### `DLR`

Code de l'accusé de réception (DLR) renvoyé par le fournisseur. Ignoré à la création : l'API n'expose pas la lecture des SMS.

#### `Cost`

Coût de l'envoi facturé par le fournisseur. Ignoré à la création : l'API n'expose pas la lecture des SMS.

#### `Tag`

Étiquette libre du SMS (50 caractères au plus). Ignoré à la création : l'API n'expose pas la lecture des SMS.

### Données obligatoires

- `NumProvider`, identifiant du fournisseur d'envoi de SMS à utiliser

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Sms \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "NumProvider": 1
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Sms/$entity",
  "Id": 2439050,
  "NumSMS": 0,
  "From": "",
  "To": "",
  "Message": "",
  "Statut": 0,
  "Retry": 0,
  "Reponse": "",
  "DateEnvoi": null,
  "DateCreation": null,
  "DateReponse": null,
  "Provenance": "",
  "Utilisateur": "",
  "NumProvider": 1,
  "MessageId": "",
  "DLR": 0,
  "Cost": 0,
  "Tag": ""
}
```

:::

<!-- reference:end -->
