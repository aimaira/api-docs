# Fiche RNCP

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

::: info À savoir

Ressource en lecture seule. Recherche par code : $filter=Code eq 'RNCP35512'. Sans filtre, renvoie une liste vide. `Code` porte le code RNCP ; `Nom` n'est pas utilisé.

:::

## Lister les fiches RNCP

::: code-group

```bash [cURL]
curl 'https://myapi.aimaira.net/GraphV1/ReferentielCompetenceRncp?$filter=Code%20eq%20%27RNCP35512%27' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#ReferentielCompetenceRncp",
  "value": [
    {
      "Id": 2180266,
      "Nom": "",
      "Code": "",
      "Libelle": "",
      "LibelleEn": "",
      "PublicationJobo": null,
      "EcheanceEnregistrement": null,
      "Actif": false
    }
  ]
}
```

:::

## Récupérer une fiche RNCP avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/ReferentielCompetenceRncp/2180266 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#ReferentielCompetenceRncp/$entity",
  "Id": 2180266,
  "Nom": "",
  "Code": "",
  "Libelle": "",
  "LibelleEn": "",
  "PublicationJobo": null,
  "EcheanceEnregistrement": null,
  "Actif": false
}
```

:::

<!-- reference:end -->
