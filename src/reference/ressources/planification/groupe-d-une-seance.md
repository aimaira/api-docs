# Groupe d’une séance

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

## Récupérer un groupe d’une séance avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/SeanceGroupe/2502764 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#SeanceGroupe/$entity",
  "Id": 2502764,
  "Nom": "",
  "Code": "",
  "SeanceId": 0,
  "GroupeId": 0
}
```

:::

## Créer un groupe d’une séance

### Données obligatoires

- `SeanceId`, identifiant de la séance *(voir [Séance](/reference/ressources/planification/seance))*
- `GroupeId`, identifiant du groupe rattaché *(voir [Groupe](/reference/ressources/pedagogie/groupe))*

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/SeanceGroupe \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "SeanceId": 2363827,
  "GroupeId": 2676646
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#SeanceGroupe/$entity",
  "Id": 2502764,
  "Nom": "",
  "Code": "",
  "SeanceId": 2363827,
  "GroupeId": 2676646
}
```

:::

## Modifier un groupe d’une séance

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/SeanceGroupe/2502764 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "",
  "Code": "",
  "SeanceId": 2363827,
  "GroupeId": 2676646
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#SeanceGroupe/$entity",
  "Id": 2502764,
  "Nom": "",
  "Code": "",
  "SeanceId": 2363827,
  "GroupeId": 2676646
}
```

:::

## Supprimer un groupe d’une séance

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/SeanceGroupe/2502764 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
