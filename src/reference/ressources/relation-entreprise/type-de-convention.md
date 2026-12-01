# Type de convention

## Lister les types de convention

::: code-group


```bash [cURL]
curl https://myapi.aimaira.net.GraphV1/TypeConvention \
  -u 'nomdutilisateur:motdepasse'
````

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#TypeConvention",
  "value": [
    {
      "Id": 334222,
      "Nom": "Convention de stage",
      "Code": "STG",
      "AvecSignatureEnLigne": true,
      "RegimeId": 544
    },
    {
      "Id": 334223,
      "Nom": "Contrat de professionnalisation",
      "Code": "PRO",
      "AvecSignatureEnLigne": true,
      "RegimeId": 56648
    },
    {
      "Id": 334224,
      "Nom": "Contrat d'apprentissage",
      "Code": "APP",
      "AvecSignatureEnLigne": true,
      "RegimeId": 345751
    },
    {
      "Id": 2123155,
      "Nom": "Convention de stage alterné",
      "Code": "STA",
      "AvecSignatureEnLigne": true,
      "RegimeId": 544
    }
  ]
}
```

:::

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

## Récupérer un type de convention avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/TypeConvention/2161658 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#TypeConvention/$entity",
  "Id": 2161658,
  "Nom": "",
  "Code": "",
  "AvecSignatureEnLigne": false,
  "RegimeId": 0
}
```

:::

## Créer un type de convention

### Données obligatoires

- `Nom`, nom ou libellé de la ressource
- `Code`, code de la ressource

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/TypeConvention \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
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
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#TypeConvention/$entity",
  "Id": 2161658,
  "Nom": "Nom",
  "Code": "CODE",
  "AvecSignatureEnLigne": false,
  "RegimeId": 0
}
```

:::

## Modifier un type de convention

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/TypeConvention/2161658 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "Nom",
  "Code": "CODE",
  "AvecSignatureEnLigne": false,
  "RegimeId": 0
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#TypeConvention/$entity",
  "Id": 2161658,
  "Nom": "Nom",
  "Code": "CODE",
  "AvecSignatureEnLigne": false,
  "RegimeId": 0
}
```

:::

## Supprimer un type de convention

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/TypeConvention/2161658 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
