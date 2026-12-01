# Origine

L’origine (historiquement appellée « origine du recrutement ») est une entité contenant la provenance d’une [inscription](/reference/ressources/inscription/inscription).

## Lister les origines

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Origine
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Origine",
  "value": [
    {
      "Id": 1234567,
      "Nom": "Origine 1",
      "Code": "",
      "ConcoursON": true,
      "PartenaireON": false,
      "EntiteJuridiqueId": 7654321
    },
    {
      "Id": 1234568,
      "Nom": "Origine 2",
      "Code": "",
      "ConcoursON": false,
      "PartenaireON": false,
      "EntiteJuridiqueId": 87654321
    }
  ]
}
```

:::

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

## Récupérer une origine avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Origine/2719710 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Origine/$entity",
  "Id": 2719710,
  "Nom": "",
  "Code": "",
  "ConcoursON": false,
  "PartenaireON": false,
  "EntiteJuridiqueId": 0
}
```

:::

## Créer une origine

### Données obligatoires

- `Nom`, nom ou libellé de la ressource
- `EntiteJuridiqueId`, identifiant de l'entité juridique à laquelle l'origine est rattachée *(voir [Campus](/reference/ressources/core/campus))*

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Origine \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "Nom",
  "EntiteJuridiqueId": 2064583
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Origine/$entity",
  "Id": 2719710,
  "Nom": "Nom",
  "Code": "",
  "ConcoursON": false,
  "PartenaireON": false,
  "EntiteJuridiqueId": 2064583
}
```

:::

## Modifier une origine

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Origine/2719710 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "Nom",
  "Code": "",
  "ConcoursON": false,
  "PartenaireON": false,
  "EntiteJuridiqueId": 2064583
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Origine/$entity",
  "Id": 2719710,
  "Nom": "Nom",
  "Code": "",
  "ConcoursON": false,
  "PartenaireON": false,
  "EntiteJuridiqueId": 2064583
}
```

:::

## Supprimer une origine

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Origine/2719710 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
