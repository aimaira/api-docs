# Type de référence bibliographique

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

::: info À savoir

Le `Code` fait 10 caractères au plus.

:::

## Récupérer un type de référence bibliographique avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/TypeReferenceBibliographique/2025591 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#TypeReferenceBibliographique/$entity",
  "Id": 2025591,
  "Nom": "",
  "Code": ""
}
```

:::

## Créer un type de référence bibliographique

### Données obligatoires

- `Nom`, nom ou libellé de la ressource
- `Code`, code de la ressource

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/TypeReferenceBibliographique \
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
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#TypeReferenceBibliographique/$entity",
  "Id": 2025591,
  "Nom": "Nom",
  "Code": "CODE"
}
```

:::

## Modifier un type de référence bibliographique

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/TypeReferenceBibliographique/2025591 \
  --request PUT \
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
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#TypeReferenceBibliographique/$entity",
  "Id": 2025591,
  "Nom": "Nom",
  "Code": "CODE"
}
```

:::

## Supprimer un type de référence bibliographique

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/TypeReferenceBibliographique/2025591 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
