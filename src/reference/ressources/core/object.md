# Objet

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

::: info À savoir

Ressource en lecture seule.

:::

## Récupérer un objet avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Object/2214394 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Object/$entity",
  "Id": 2214394,
  "Nom": "",
  "Code": "",
  "DateCreation": "0001-01-01T00:00:00Z",
  "DateModification": null,
  "DateSuppression": null,
  "Actif": false,
  "Type": null
}
```

:::

<!-- reference:end -->
