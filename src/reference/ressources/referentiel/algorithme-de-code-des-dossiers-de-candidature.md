# Algorithme de code des dossiers de candidature

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

## Récupérer un algorithme de code des dossiers de candidature avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/AlgoCodeRecrutement/2078669 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#AlgoCodeRecrutement/$entity",
  "Id": 2078669,
  "Nom": "",
  "Code": ""
}
```

:::

## Créer un algorithme de code des dossiers de candidature

### Données obligatoires

- `Nom`, nom ou libellé de la ressource
- `Code`, code de la ressource

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/AlgoCodeRecrutement \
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
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#AlgoCodeRecrutement/$entity",
  "Id": 2078669,
  "Nom": "Nom",
  "Code": "CODE"
}
```

:::

## Modifier un algorithme de code des dossiers de candidature

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/AlgoCodeRecrutement/2078669 \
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
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#AlgoCodeRecrutement/$entity",
  "Id": 2078669,
  "Nom": "Nom",
  "Code": "CODE"
}
```

:::

## Supprimer un algorithme de code des dossiers de candidature

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/AlgoCodeRecrutement/2078669 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
