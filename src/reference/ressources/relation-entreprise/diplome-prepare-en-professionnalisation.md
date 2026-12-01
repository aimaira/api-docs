# Diplôme préparé en professionnalisation

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

## Lister les diplômes préparés en professionnalisation

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/DiplomeProfessionnalisation \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#DiplomeProfessionnalisation",
  "value": [
    {
      "Id": 2278255,
      "Nom": "",
      "Code": "",
      "NomExterne": ""
    }
  ]
}
```

:::

## Récupérer un diplôme préparé en professionnalisation avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/DiplomeProfessionnalisation/2278255 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#DiplomeProfessionnalisation/$entity",
  "Id": 2278255,
  "Nom": "",
  "Code": "",
  "NomExterne": ""
}
```

:::

## Créer un diplôme préparé en professionnalisation

### Données obligatoires

- `Code`, code de la ressource

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/DiplomeProfessionnalisation \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "Code": "CODE"
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#DiplomeProfessionnalisation/$entity",
  "Id": 2278255,
  "Nom": "",
  "Code": "CODE",
  "NomExterne": ""
}
```

:::

## Modifier un diplôme préparé en professionnalisation

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/DiplomeProfessionnalisation/2278255 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "",
  "Code": "CODE",
  "NomExterne": ""
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#DiplomeProfessionnalisation/$entity",
  "Id": 2278255,
  "Nom": "",
  "Code": "CODE",
  "NomExterne": ""
}
```

:::

## Supprimer un diplôme préparé en professionnalisation

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/DiplomeProfessionnalisation/2278255 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
