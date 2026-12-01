# Mode contractuel

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

## Lister les modes contractuels

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/ModeContractuel \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#ModeContractuel",
  "value": [
    {
      "Id": 2509206,
      "Nom": "",
      "Code": "",
      "LibelleExterne": "",
      "EstValeurParDefaut": false
    }
  ]
}
```

:::

## Récupérer un mode contractuel avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/ModeContractuel/2509206 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#ModeContractuel/$entity",
  "Id": 2509206,
  "Nom": "",
  "Code": "",
  "LibelleExterne": "",
  "EstValeurParDefaut": false
}
```

:::

## Créer un mode contractuel

### Champs particuliers

#### `EstValeurParDefaut`

Indique si ce mode contractuel est la valeur par défaut. Le mode par défaut est appliqué aux contrats d'apprentissage enregistrés sans mode contractuel.

### Données obligatoires

- `Nom`, nom ou libellé de la ressource
- `Code`, code de la ressource

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/ModeContractuel \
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
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#ModeContractuel/$entity",
  "Id": 2509206,
  "Nom": "Nom",
  "Code": "CODE",
  "LibelleExterne": "",
  "EstValeurParDefaut": false
}
```

:::

## Modifier un mode contractuel

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/ModeContractuel/2509206 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "Nom",
  "Code": "CODE",
  "LibelleExterne": "",
  "EstValeurParDefaut": false
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#ModeContractuel/$entity",
  "Id": 2509206,
  "Nom": "Nom",
  "Code": "CODE",
  "LibelleExterne": "",
  "EstValeurParDefaut": false
}
```

:::

## Supprimer un mode contractuel

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/ModeContractuel/2509206 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
