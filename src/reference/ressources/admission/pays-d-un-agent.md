# Pays d’un agent

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

## Récupérer un pays d’un agent avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/AgentPays/2734377 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#AgentPays/$entity",
  "Id": 2734377,
  "Nom": "",
  "Code": "",
  "AgentId": 0,
  "PaysId": 0
}
```

:::

## Créer un pays d’un agent

### Données obligatoires

- `AgentId`, identifiant de l'agent *(voir [Agent](/reference/ressources/admission/agent))*
- `PaysId`, identifiant du pays rattaché à l'agent *(voir [Pays](/reference/ressources/core/pays))*

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/AgentPays \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "AgentId": 2393467,
  "PaysId": 2513811
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#AgentPays/$entity",
  "Id": 2734377,
  "Nom": "",
  "Code": "",
  "AgentId": 2393467,
  "PaysId": 2513811
}
```

:::

## Modifier un pays d’un agent

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/AgentPays/2734377 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "",
  "Code": "",
  "AgentId": 2393467,
  "PaysId": 2513811
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#AgentPays/$entity",
  "Id": 2734377,
  "Nom": "",
  "Code": "",
  "AgentId": 2393467,
  "PaysId": 2513811
}
```

:::

## Supprimer un pays d’un agent

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/AgentPays/2734377 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
