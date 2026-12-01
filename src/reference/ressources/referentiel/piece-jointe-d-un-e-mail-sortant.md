# Pièce jointe d’un e-mail sortant

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

::: info À savoir

Se lit seulement par e-mail : `Message/1234567/Attachements` (ou `Attachement/1234567`, où l'identifiant est le `NumMail` de l'e-mail) renvoie la liste des pièces jointes de cet e-mail, pas une pièce jointe. Les pièces jointes se créent avec l'e-mail, dans `MessageAttachements`.

:::

## Récupérer une pièce jointe d’un e-mail sortant avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Attachement/2306007 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Attachement/$entity",
  "Id": 2306007,
  "value": []
}
```

:::

<!-- reference:end -->
