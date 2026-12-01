# Type de salle

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

## Lister les types de salle

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/TypeSalle \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#TypeSalle",
  "value": [
    {
      "Id": 2685196,
      "Nom": "",
      "Code": "",
      "NomExterne": null,
      "RefExterne": null
    }
  ]
}
```

:::

## Récupérer un type de salle avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/TypeSalle/2685196 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#TypeSalle/$entity",
  "Id": 2685196,
  "Nom": "",
  "Code": "",
  "NomExterne": null,
  "RefExterne": null
}
```

:::

## Créer un type de salle

### Données obligatoires

- `Nom`, nom ou libellé de la ressource
- `Code`, code de la ressource

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/TypeSalle \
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
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#TypeSalle/$entity",
  "Id": 2685196,
  "Nom": "Nom",
  "Code": "CODE",
  "NomExterne": null,
  "RefExterne": null
}
```

:::

## Modifier un type de salle

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/TypeSalle/2685196 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "Nom",
  "Code": "CODE",
  "NomExterne": null,
  "RefExterne": null
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#TypeSalle/$entity",
  "Id": 2685196,
  "Nom": "Nom",
  "Code": "CODE",
  "NomExterne": null,
  "RefExterne": null
}
```

:::

## Supprimer un type de salle

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/TypeSalle/2685196 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
