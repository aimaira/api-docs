# Niveau de langue initial

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

## Récupérer un niveau de langue initial avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/NiveauLangueInitial/2825451 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#NiveauLangueInitial/$entity",
  "Id": 2825451,
  "Nom": "",
  "Code": "",
  "InscriptionId": 0,
  "LangueEnseignementId": 0,
  "NiveauEcrit": "",
  "NiveauOral": ""
}
```

:::

## Créer un niveau de langue initial

### Données obligatoires

- `InscriptionId`, identifiant de l'inscription concernée *(voir [Inscription](/reference/ressources/inscription/inscription))*
- `LangueEnseignementId`, identifiant de la langue évaluée *(voir [Langue d’enseignement](/reference/ressources/referentiel/langue-d-enseignement))*

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/NiveauLangueInitial \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "InscriptionId": 2783568,
  "LangueEnseignementId": 2667600
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#NiveauLangueInitial/$entity",
  "Id": 2825451,
  "Nom": "",
  "Code": "",
  "InscriptionId": 2783568,
  "LangueEnseignementId": 2667600,
  "NiveauEcrit": "",
  "NiveauOral": ""
}
```

:::

## Modifier un niveau de langue initial

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/NiveauLangueInitial/2825451 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "",
  "Code": "",
  "InscriptionId": 2783568,
  "LangueEnseignementId": 2667600,
  "NiveauEcrit": "",
  "NiveauOral": ""
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#NiveauLangueInitial/$entity",
  "Id": 2825451,
  "Nom": "",
  "Code": "",
  "InscriptionId": 2783568,
  "LangueEnseignementId": 2667600,
  "NiveauEcrit": "",
  "NiveauOral": ""
}
```

:::

## Supprimer un niveau de langue initial

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/NiveauLangueInitial/2825451 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
