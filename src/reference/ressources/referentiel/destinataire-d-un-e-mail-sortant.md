# Destinataire d’un e-mail sortant

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

::: info À savoir

Se lit seulement par e-mail : `Message/1234567/Recipients` (ou `Recipient/1234567`, où l'identifiant est le `NumMail` de l'e-mail) renvoie la liste des destinataires de cet e-mail, pas un destinataire. Les destinataires se créent avec l'e-mail, dans `MessageRecipients`.

:::

## Récupérer un destinataire d’un e-mail sortant avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Recipient/2607192 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Recipient/$entity",
  "Id": 2607192,
  "value": []
}
```

:::

<!-- reference:end -->
