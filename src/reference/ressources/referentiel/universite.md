# Université

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

## Récupérer une université avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Universite/2833917 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Universite/$entity",
  "Id": 2833917,
  "Nom": "",
  "Code": "",
  "AdresseId": 0,
  "NomUniversite": null,
  "Rank": 0,
  "Partenaire": false,
  "CibleMarche": false
}
```

:::

## Créer une université

### Données obligatoires

- `Nom`, nom ou libellé de la ressource

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Universite \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "Nom"
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Universite/$entity",
  "Id": 2833917,
  "Nom": "Nom",
  "Code": "",
  "AdresseId": 0,
  "NomUniversite": null,
  "Rank": 0,
  "Partenaire": false,
  "CibleMarche": false
}
```

:::

## Modifier une université

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Universite/2833917 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "Nom",
  "Code": "",
  "AdresseId": 0,
  "NomUniversite": null,
  "Rank": 0,
  "Partenaire": false,
  "CibleMarche": false
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Universite/$entity",
  "Id": 2833917,
  "Nom": "Nom",
  "Code": "",
  "AdresseId": 0,
  "NomUniversite": null,
  "Rank": 0,
  "Partenaire": false,
  "CibleMarche": false
}
```

:::

## Supprimer une université

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Universite/2833917 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
