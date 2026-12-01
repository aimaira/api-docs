# Campus

Historiquement, AIMAIRA disposait d’une notion d’[entité juridique][entite-juridique] qui pouvait représenter tantôt 
un campus tantôt une [société de facturation][societe-de-facturation]. Ces notions ont été séparées en deux entités 
distinctes qui doivent maintenant être utilisées indépendamment.

::: warning Note

Cette séparation des entités n’est implémentée que partiellement sur la version actuelle de l’API d’AIMAIRA.

:::
[entite-juridique]: /reference/ressources/herite/entite-juridique
[societe-de-facturation]: /reference/ressources/finance/societe-de-facturation

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

::: info À savoir

Ressource en lecture seule.

:::

## Lister les campus

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Campus \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Campus",
  "value": [
    {
      "Id": 2125248,
      "Nom": "",
      "Code": "",
      "Adresse": null
    }
  ]
}
```

:::

## Récupérer un campus avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Campus/2125248 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Campus/$entity",
  "Id": 2125248,
  "Nom": "",
  "Code": "",
  "Adresse": null
}
```

:::

<!-- reference:end -->
