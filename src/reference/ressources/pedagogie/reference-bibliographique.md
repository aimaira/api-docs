# Référence bibliographique

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

## Récupérer une référence bibliographique avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Bibliographie/2459348 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Bibliographie/$entity",
  "Id": 2459348,
  "Nom": "",
  "Code": "",
  "CoursId": 0,
  "TypeReferenceBibliographiqueId": 0
}
```

:::

## Créer une référence bibliographique

### Données obligatoires

- `Nom`, nom ou libellé de la ressource
- `CoursId`, identifiant du cours auquel la référence est rattachée *(voir [Cours](/reference/ressources/pedagogie/cours))*
- `TypeReferenceBibliographiqueId`, identifiant du type de référence bibliographique *(voir [Type de référence bibliographique](/reference/ressources/referentiel/type-de-reference-bibliographique))*

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Bibliographie \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "Nom",
  "CoursId": 2058904,
  "TypeReferenceBibliographiqueId": 2157914
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Bibliographie/$entity",
  "Id": 2459348,
  "Nom": "Nom",
  "Code": "",
  "CoursId": 2058904,
  "TypeReferenceBibliographiqueId": 2157914
}
```

:::

## Modifier une référence bibliographique

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Bibliographie/2459348 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "Nom",
  "Code": "",
  "CoursId": 2058904,
  "TypeReferenceBibliographiqueId": 2157914
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Bibliographie/$entity",
  "Id": 2459348,
  "Nom": "Nom",
  "Code": "",
  "CoursId": 2058904,
  "TypeReferenceBibliographiqueId": 2157914
}
```

:::

## Supprimer une référence bibliographique

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Bibliographie/2459348 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
