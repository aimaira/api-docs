# Qualification

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

## Récupérer une qualification avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Qualification/2114298 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Qualification/$entity",
  "Id": 2114298,
  "value": []
}
```

:::

## Créer une qualification

### Données obligatoires

- `CandidatId`, identifiant du candidat *(voir [Candidat](/reference/ressources/admission/candidat))*
- `TypeQualificationId`, identifiant du type de qualification *(voir [Type de qualification](/reference/ressources/admission/type-de-qualification))*

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Qualification \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "CandidatId": 2159126,
  "TypeQualificationId": 2592319
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Qualification/$entity",
  "Id": 2114298,
  "value": [],
  "CandidatId": 2159126,
  "TypeQualificationId": 2592319
}
```

:::

## Modifier une qualification

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Qualification/2114298 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "CandidatId": 2159126,
  "TypeQualificationId": 2592319
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Qualification/$entity",
  "Id": 2114298,
  "value": [],
  "CandidatId": 2159126,
  "TypeQualificationId": 2592319
}
```

:::

## Supprimer une qualification

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Qualification/2114298 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
