# Cours suivi en mobilité

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

## Récupérer un cours suivi en mobilité avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/CoursOutgoing/2489539 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#CoursOutgoing/$entity",
  "Id": 2489539,
  "Nom": "",
  "Code": "",
  "SequenceOutgoingId": 0,
  "Valide": false,
  "CreditObtenu": null,
  "Credit": null,
  "Note": ""
}
```

:::

## Créer un cours suivi en mobilité

### Données obligatoires

- `SequenceOutgoingId`, identifiant de la séquence suivie en mobilité *(voir [Séquence suivie en mobilité](/reference/ressources/pedagogie/sequence-suivie-en-mobilite))*

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/CoursOutgoing \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "SequenceOutgoingId": 2452251
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#CoursOutgoing/$entity",
  "Id": 2489539,
  "Nom": "",
  "Code": "",
  "SequenceOutgoingId": 2452251,
  "Valide": false,
  "CreditObtenu": null,
  "Credit": null,
  "Note": ""
}
```

:::

## Modifier un cours suivi en mobilité

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/CoursOutgoing/2489539 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "",
  "Code": "",
  "SequenceOutgoingId": 2452251,
  "Valide": false,
  "CreditObtenu": null,
  "Credit": null,
  "Note": ""
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#CoursOutgoing/$entity",
  "Id": 2489539,
  "Nom": "",
  "Code": "",
  "SequenceOutgoingId": 2452251,
  "Valide": false,
  "CreditObtenu": null,
  "Credit": null,
  "Note": ""
}
```

:::

## Supprimer un cours suivi en mobilité

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/CoursOutgoing/2489539 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
