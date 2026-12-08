# Niveau d’études

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

::: info À savoir

L'API permet de lire et de supprimer les niveaux d'études, pas d'en créer ni d'en modifier.

:::

## Lister les niveaux d’études

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/NiveauEtude \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#NiveauEtude",
  "value": [
    {
      "Id": 2390690,
      "Code": "",
      "Libelle": "",
      "LibelleExterne": "",
      "ReferenceExterne": ""
    }
  ]
}
```

:::

## Récupérer un niveau d’études avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/NiveauEtude/2390690 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#NiveauEtude/$entity",
  "Id": 2390690,
  "Code": "",
  "Libelle": "",
  "LibelleExterne": "",
  "ReferenceExterne": ""
}
```

:::

## Supprimer un niveau d’études

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/NiveauEtude/2390690 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
