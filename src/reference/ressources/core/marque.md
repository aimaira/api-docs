# Marque

::: tip Note

Pour des raisons historiques, les points d’entrée de l’entité `Marque` sont nommés `Ecole`.

:::

## Lister les marques

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Ecole \
	-u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Ecole",
  "value": [
    {
      "Id": 2215112,
      "Nom": "ALPT",
      "Code": "ALP",
      "CodeSysteme": "",
      "LibelleExterne": "ALPT",
      "CodeAnalytique": "ALP0000000000",
      "CodeDroit": "",
      "Parametres": null
    },
    {
      "Id": 2215530,
      "Nom": "URNL",
      "Code": "URN",
      "CodeSysteme": "",
      "LibelleExterne": "URNL",
      "CodeAnalytique": "URN0000000000",
      "CodeDroit": "",
      "Parametres": null
    }
  ]
}
```

:::

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

## Récupérer une marque avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Ecole/2121341 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Ecole/$entity",
  "Id": 2121341,
  "Nom": "",
  "Code": "",
  "CodeSysteme": "",
  "LibelleExterne": "",
  "CodeAnalytique": "",
  "CodeDroit": "",
  "Parametres": ""
}
```

:::

## Créer une marque

### Champs particuliers

#### `Parametres`

Champs personnalisés de la marque. Ignoré en écriture.

### Données obligatoires

- `Nom`, nom ou libellé de la ressource

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Ecole \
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
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Ecole/$entity",
  "Id": 2121341,
  "Nom": "Nom",
  "Code": "",
  "CodeSysteme": "",
  "LibelleExterne": "",
  "CodeAnalytique": "",
  "CodeDroit": "",
  "Parametres": ""
}
```

:::

## Modifier une marque

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Ecole/2121341 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "Nom",
  "Code": "",
  "CodeSysteme": "",
  "LibelleExterne": "",
  "CodeAnalytique": "",
  "CodeDroit": "",
  "Parametres": ""
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Ecole/$entity",
  "Id": 2121341,
  "Nom": "Nom",
  "Code": "",
  "CodeSysteme": "",
  "LibelleExterne": "",
  "CodeAnalytique": "",
  "CodeDroit": "",
  "Parametres": ""
}
```

:::

## Supprimer une marque

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Ecole/2121341 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
