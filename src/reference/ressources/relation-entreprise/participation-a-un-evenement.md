# Participation à un événement

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

## Récupérer une participation à un événement avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/ParticipationEvenement/2745917 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#ParticipationEvenement/$entity",
  "Id": 2745917,
  "Nom": "",
  "Code": "",
  "EvenementCRMId": 0,
  "CompteId": 0,
  "Confirme": false
}
```

:::

## Créer une participation à un événement

### Données obligatoires

- `EvenementCRMId`, identifiant de l'événement CRM *(voir [Événement CRM](/reference/ressources/relation-entreprise/evenement-crm))*
- `CompteId`, identifiant du compte CRM participant *(voir [Compte](/reference/ressources/relation-entreprise/compte))*

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/ParticipationEvenement \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "EvenementCRMId": 2146713,
  "CompteId": 2854840
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#ParticipationEvenement/$entity",
  "Id": 2745917,
  "Nom": "",
  "Code": "",
  "EvenementCRMId": 2146713,
  "CompteId": 2854840,
  "Confirme": false
}
```

:::

## Modifier une participation à un événement

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/ParticipationEvenement/2745917 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "",
  "Code": "",
  "EvenementCRMId": 2146713,
  "CompteId": 2854840,
  "Confirme": false
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#ParticipationEvenement/$entity",
  "Id": 2745917,
  "Nom": "",
  "Code": "",
  "EvenementCRMId": 2146713,
  "CompteId": 2854840,
  "Confirme": false
}
```

:::

## Supprimer une participation à un événement

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/ParticipationEvenement/2745917 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
