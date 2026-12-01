# Modèle d’utilisateur

Un modèle d’utilisateur est une configuration créée depuis l’interface d’administration que l’on peut appliquer à un
[utilisateur](/reference/ressources/core/utilisateur) pour configurer ses permissions et ses autorisations.

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

::: info À savoir

Ressource en lecture seule. Les modèles se créent dans l'interface d'administration.

:::

## Lister les modèles d’utilisateur

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/UserTemplate \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#UserTemplate",
  "value": [
    {
      "Id": 2088084,
      "Nom": "",
      "TypeAuthentification": "None",
      "Profils": [],
      "Permissions": [],
      "Menus": [],
      "Departements": [],
      "Marques": [],
      "Campus": [],
      "SocietesFacturation": [],
      "Programmes": []
    }
  ]
}
```

:::

<!-- reference:end -->
