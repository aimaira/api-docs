# Rémunération de l’apprenant

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

::: info À savoir

La liste n'est renvoyée que filtrée sur une convention (`$filter=ConventionId eq 1234567`) ; sans ce filtre, elle est vide. En modification, l'enregistrement est remplacé par le corps de la requête : un champ non transmis est vidé.

:::

## Lister les rémunérations de l’apprenant

::: code-group

```bash [cURL]
curl 'https://myapi.aimaira.net/GraphV1/Remuneration?$filter=ConventionId%20eq%202143455' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Remuneration",
  "value": [
    {
      "Id": 2178116,
      "Nom": "",
      "Code": "",
      "Debut1": null,
      "Fin1": null,
      "Pourcentage1": null,
      "SalaireMin1": null,
      "Debut2": null,
      "Fin2": null,
      "Pourcentage2": null,
      "SalaireMin2": null,
      "Annee": 0,
      "ConventionId": null
    }
  ]
}
```

:::

## Récupérer une rémunération de l’apprenant avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Remuneration/2178116 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Remuneration/$entity",
  "Id": 2178116,
  "Nom": "",
  "Code": "",
  "Debut1": null,
  "Fin1": null,
  "Pourcentage1": null,
  "SalaireMin1": null,
  "Debut2": null,
  "Fin2": null,
  "Pourcentage2": null,
  "SalaireMin2": null,
  "Annee": 0,
  "ConventionId": null
}
```

:::

## Créer une rémunération de l’apprenant

### Données obligatoires

- `ConventionId`

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Remuneration \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "ConventionId": 2143455
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Remuneration/$entity",
  "Id": 2178116,
  "Nom": "",
  "Code": "",
  "Debut1": null,
  "Fin1": null,
  "Pourcentage1": null,
  "SalaireMin1": null,
  "Debut2": null,
  "Fin2": null,
  "Pourcentage2": null,
  "SalaireMin2": null,
  "Annee": 0,
  "ConventionId": 2143455
}
```

:::

## Modifier une rémunération de l’apprenant

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Remuneration/2178116 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "",
  "Code": "",
  "Debut1": null,
  "Fin1": null,
  "Pourcentage1": null,
  "SalaireMin1": null,
  "Debut2": null,
  "Fin2": null,
  "Pourcentage2": null,
  "SalaireMin2": null,
  "Annee": 0,
  "ConventionId": 2143455
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Remuneration/$entity",
  "Id": 2178116,
  "Nom": "",
  "Code": "",
  "Debut1": null,
  "Fin1": null,
  "Pourcentage1": null,
  "SalaireMin1": null,
  "Debut2": null,
  "Fin2": null,
  "Pourcentage2": null,
  "SalaireMin2": null,
  "Annee": 0,
  "ConventionId": 2143455
}
```

:::

## Supprimer une rémunération de l’apprenant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Remuneration/2178116 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
