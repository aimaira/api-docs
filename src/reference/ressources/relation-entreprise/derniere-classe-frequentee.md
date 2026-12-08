# Dernière classe fréquentée

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

## Lister les dernières classes fréquentées

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/DerniereClasse \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#DerniereClasse",
  "value": [
    {
      "Id": 2315342,
      "Nom": "",
      "Code": "",
      "LibelleExterne": ""
    }
  ]
}
```

:::

## Récupérer une dernière classe fréquentée avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/DerniereClasse/2315342 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#DerniereClasse/$entity",
  "Id": 2315342,
  "Nom": "",
  "Code": "",
  "LibelleExterne": ""
}
```

:::

## Créer une dernière classe fréquentée

### Données obligatoires

- `Nom`, nom ou libellé de la ressource
- `Code`, code de la ressource

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/DerniereClasse \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "Nom",
  "Code": "CODE"
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#DerniereClasse/$entity",
  "Id": 2315342,
  "Nom": "Nom",
  "Code": "CODE",
  "LibelleExterne": ""
}
```

:::

## Modifier une dernière classe fréquentée

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/DerniereClasse/2315342 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "Nom",
  "Code": "CODE",
  "LibelleExterne": ""
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#DerniereClasse/$entity",
  "Id": 2315342,
  "Nom": "Nom",
  "Code": "CODE",
  "LibelleExterne": ""
}
```

:::

## Supprimer une dernière classe fréquentée

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/DerniereClasse/2315342 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
