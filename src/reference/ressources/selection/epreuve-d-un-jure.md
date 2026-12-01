# Épreuve d’un juré

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

## Récupérer une épreuve d’un juré avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/EpreuveJure/2618696 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/selection/$metadata#EpreuveJure/$entity",
  "Id": 2618696,
  "Nom": "",
  "Code": "",
  "EpreuveId": 0,
  "JureId": 0,
  "NbrMinimumVoeux": 0,
  "NbrMaximumVoeux": 0
}
```

:::

## Créer une épreuve d’un juré

### Champs particuliers

#### `NbrMinimumVoeux`

Nombre minimal de vœux du juré pour cette épreuve. Omis dans une modification, remis à 0.

#### `NbrMaximumVoeux`

Nombre maximal de vœux du juré pour cette épreuve. Omis dans une modification, remis à 0.

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/EpreuveJure \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "EpreuveId": 2338732,
  "JureId": 2827860,
  "NbrMinimumVoeux": 1,
  "NbrMaximumVoeux": 1,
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
  "@odata.context": "https://myapi.aimaira.net/GraphV1/selection/$metadata#EpreuveJure/$entity",
  "Id": 2618696,
  "Nom": "Nom",
  "Code": "CODE",
  "EpreuveId": 2338732,
  "JureId": 2827860,
  "NbrMinimumVoeux": 1,
  "NbrMaximumVoeux": 1
}
```

:::

## Modifier une épreuve d’un juré

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/EpreuveJure/2618696 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "Nom",
  "Code": "CODE",
  "EpreuveId": 2338732,
  "JureId": 2827860,
  "NbrMinimumVoeux": 1,
  "NbrMaximumVoeux": 1
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/selection/$metadata#EpreuveJure/$entity",
  "Id": 2618696,
  "Nom": "Nom",
  "Code": "CODE",
  "EpreuveId": 2338732,
  "JureId": 2827860,
  "NbrMinimumVoeux": 1,
  "NbrMaximumVoeux": 1
}
```

:::

## Supprimer une épreuve d’un juré

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/EpreuveJure/2618696 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
