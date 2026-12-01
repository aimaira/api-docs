# Instance

L’entité `Instance` regroupe les informations relatives à la configuration de l’instance d’AIMAIRA.

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

::: info À savoir

Ressource en lecture seule.

:::

## Lister les instances

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Instance \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Instance",
  "value": [
    {
      "Id": 2565970,
      "Nom": "",
      "FileSystemShareName": ""
    }
  ]
}
```

:::

<!-- reference:end -->
