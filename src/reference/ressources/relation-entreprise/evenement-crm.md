# Événement CRM

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

## Récupérer un événement CRM avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/EvenementCRM/2706964 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#EvenementCRM/$entity",
  "Id": 2706964,
  "Nom": "",
  "Code": "",
  "EntiteJuridiqueId": 0,
  "TypeEvenementCRMId": 0,
  "Debut": "2026-12-07T19:53:10.3417699+01:00",
  "Fin": null
}
```

:::

## Créer un événement CRM

### Données obligatoires

- `Nom`, nom ou libellé de la ressource

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/EvenementCRM \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "Nom",
  "Debut": "2026-09-01T08:00:00+02:00",
  "Fin": "2026-09-01T10:00:00+02:00"
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#EvenementCRM/$entity",
  "Id": 2706964,
  "Nom": "Nom",
  "Code": "",
  "EntiteJuridiqueId": 0,
  "TypeEvenementCRMId": 0,
  "Debut": "2026-09-01T08:00:00+02:00",
  "Fin": "2026-09-01T10:00:00+02:00"
}
```

:::

## Modifier un événement CRM

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/EvenementCRM/2706964 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "Nom",
  "Code": "",
  "EntiteJuridiqueId": 0,
  "TypeEvenementCRMId": 0,
  "Debut": "2026-09-01T08:00:00+02:00",
  "Fin": "2026-09-01T10:00:00+02:00"
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#EvenementCRM/$entity",
  "Id": 2706964,
  "Nom": "Nom",
  "Code": "",
  "EntiteJuridiqueId": 0,
  "TypeEvenementCRMId": 0,
  "Debut": "2026-09-01T08:00:00+02:00",
  "Fin": "2026-09-01T10:00:00+02:00"
}
```

:::

## Supprimer un événement CRM

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/EvenementCRM/2706964 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
