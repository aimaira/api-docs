# Vœu de juré

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

## Récupérer un vœu de juré avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/VoeuxJure/2856369 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/selection/$metadata#VoeuxJure/$entity",
  "Id": 2856369,
  "Nom": "",
  "Code": "",
  "JureId": 0,
  "OrganisationId": 0,
  "DateEnregistrement": null,
  "Verrouille": false
}
```

:::

## Créer un vœu de juré

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/VoeuxJure \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "JureId": 2827860,
  "OrganisationId": 2581098,
  "DateEnregistrement": "2026-09-01T08:00:00+02:00",
  "Verrouille": false,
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
  "@odata.context": "https://myapi.aimaira.net/GraphV1/selection/$metadata#VoeuxJure/$entity",
  "Id": 2856369,
  "Nom": "Nom",
  "Code": "CODE",
  "JureId": 2827860,
  "OrganisationId": 2581098,
  "DateEnregistrement": "2026-09-01T08:00:00+02:00",
  "Verrouille": false
}
```

:::

## Modifier un vœu de juré

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/VoeuxJure/2856369 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "Nom",
  "Code": "CODE",
  "JureId": 2827860,
  "OrganisationId": 2581098,
  "DateEnregistrement": "2026-09-01T08:00:00+02:00",
  "Verrouille": false
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/selection/$metadata#VoeuxJure/$entity",
  "Id": 2856369,
  "Nom": "Nom",
  "Code": "CODE",
  "JureId": 2827860,
  "OrganisationId": 2581098,
  "DateEnregistrement": "2026-09-01T08:00:00+02:00",
  "Verrouille": false
}
```

:::

## Supprimer un vœu de juré

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/VoeuxJure/2856369 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
