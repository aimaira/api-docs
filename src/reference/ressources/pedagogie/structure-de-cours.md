# Structure de cours

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

## Récupérer une structure de cours avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/StructureCours/2830668 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#StructureCours/$entity",
  "Id": 2830668,
  "Nom": "",
  "Code": "",
  "CoursId": 0,
  "Numero": "",
  "Duree": 0,
  "Commentaire": "",
  "TypeSeanceId": 0,
  "ModaliteSeanceId": 0
}
```

:::

## Créer une structure de cours

### Données obligatoires

- `CoursId`, identifiant du cours découpé *(voir [Cours](/reference/ressources/pedagogie/cours))*
- `Numero`, numéro de l'élément dans le découpage du cours (15 caractères au plus)

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/StructureCours \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "CoursId": 2058904,
  "Numero": "texte"
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#StructureCours/$entity",
  "Id": 2830668,
  "Nom": "",
  "Code": "",
  "CoursId": 2058904,
  "Numero": "texte",
  "Duree": 0,
  "Commentaire": "",
  "TypeSeanceId": 0,
  "ModaliteSeanceId": 0
}
```

:::

## Modifier une structure de cours

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/StructureCours/2830668 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "",
  "Code": "",
  "CoursId": 2058904,
  "Numero": "texte",
  "Duree": 0,
  "Commentaire": "",
  "TypeSeanceId": 0,
  "ModaliteSeanceId": 0
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#StructureCours/$entity",
  "Id": 2830668,
  "Nom": "",
  "Code": "",
  "CoursId": 2058904,
  "Numero": "texte",
  "Duree": 0,
  "Commentaire": "",
  "TypeSeanceId": 0,
  "ModaliteSeanceId": 0
}
```

:::

## Supprimer une structure de cours

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/StructureCours/2830668 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
