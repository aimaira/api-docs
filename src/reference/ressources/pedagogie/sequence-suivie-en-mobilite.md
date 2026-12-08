# Séquence suivie en mobilité

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

## Récupérer une séquence suivie en mobilité avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/SequenceOutgoing/2153286 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#SequenceOutgoing/$entity",
  "Id": 2153286,
  "Nom": "",
  "Code": "",
  "InscriptionSequenceId": 0,
  "PartenaireId": 0,
  "LearningAgreement": false,
  "Valide": false,
  "ResultatObtenu": false
}
```

:::

## Créer une séquence suivie en mobilité

### Données obligatoires

- `InscriptionSequenceId`, identifiant de l'inscription de l'apprenant à la séquence *(voir [Inscription à une séquence](/reference/ressources/pedagogie/inscription-a-une-sequence))*
- `PartenaireId`, identifiant du partenaire d'accueil *(voir [Partenaire](/reference/ressources/pedagogie/partenaire))*

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/SequenceOutgoing \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "InscriptionSequenceId": 2126789,
  "PartenaireId": 2183417
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#SequenceOutgoing/$entity",
  "Id": 2153286,
  "Nom": "",
  "Code": "",
  "InscriptionSequenceId": 2126789,
  "PartenaireId": 2183417,
  "LearningAgreement": false,
  "Valide": false,
  "ResultatObtenu": false
}
```

:::

## Modifier une séquence suivie en mobilité

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/SequenceOutgoing/2153286 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "",
  "Code": "",
  "InscriptionSequenceId": 2126789,
  "PartenaireId": 2183417,
  "LearningAgreement": false,
  "Valide": false,
  "ResultatObtenu": false
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#SequenceOutgoing/$entity",
  "Id": 2153286,
  "Nom": "",
  "Code": "",
  "InscriptionSequenceId": 2126789,
  "PartenaireId": 2183417,
  "LearningAgreement": false,
  "Valide": false,
  "ResultatObtenu": false
}
```

:::

## Supprimer une séquence suivie en mobilité

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/SequenceOutgoing/2153286 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
