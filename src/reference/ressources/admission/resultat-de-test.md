# Résultat de test

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

## Récupérer un résultat de test avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/NiveauTest/2880183 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#NiveauTest/$entity",
  "Id": 2880183,
  "Nom": "",
  "Code": "",
  "DossierId": 0,
  "TestId": 0,
  "Resultat": "",
  "DatePassage": null,
  "GrilleEvaluation": null
}
```

:::

## Créer un résultat de test

### Données obligatoires

- `DossierId`, identifiant du dossier de candidature *(voir [Dossier de candidature](/reference/ressources/admission/dossier))*
- `TestId`, identifiant du test passé *(voir [Test](/reference/ressources/admission/test))*

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/NiveauTest \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "DossierId": 2460967,
  "TestId": 2265920
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#NiveauTest/$entity",
  "Id": 2880183,
  "Nom": "",
  "Code": "",
  "DossierId": 2460967,
  "TestId": 2265920,
  "Resultat": "",
  "DatePassage": null,
  "GrilleEvaluation": null
}
```

:::

## Modifier un résultat de test

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/NiveauTest/2880183 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "",
  "Code": "",
  "DossierId": 2460967,
  "TestId": 2265920,
  "Resultat": "",
  "DatePassage": null,
  "GrilleEvaluation": null
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#NiveauTest/$entity",
  "Id": 2880183,
  "Nom": "",
  "Code": "",
  "DossierId": 2460967,
  "TestId": 2265920,
  "Resultat": "",
  "DatePassage": null,
  "GrilleEvaluation": null
}
```

:::

## Supprimer un résultat de test

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/NiveauTest/2880183 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
