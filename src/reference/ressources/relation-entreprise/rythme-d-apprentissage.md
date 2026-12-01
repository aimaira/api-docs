# Rythme d’apprentissage

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

## Lister les rythmes d’apprentissage

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/RythmeApprentissage \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#RythmeApprentissage",
  "value": [
    {
      "Id": 2401806,
      "Nom": "",
      "Code": "",
      "LibelleExterne": ""
    }
  ]
}
```

:::

## Récupérer un rythme d’apprentissage avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/RythmeApprentissage/2401806 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#RythmeApprentissage/$entity",
  "Id": 2401806,
  "Nom": "",
  "Code": "",
  "LibelleExterne": ""
}
```

:::

## Créer un rythme d’apprentissage

### Données obligatoires

- `Nom`, nom ou libellé de la ressource
- `Code`, code de la ressource

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/RythmeApprentissage \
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
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#RythmeApprentissage/$entity",
  "Id": 2401806,
  "Nom": "Nom",
  "Code": "CODE",
  "LibelleExterne": ""
}
```

:::

## Modifier un rythme d’apprentissage

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/RythmeApprentissage/2401806 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "Nom",
  "Code": "CODE",
  "LibelleExterne": ""
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#RythmeApprentissage/$entity",
  "Id": 2401806,
  "Nom": "Nom",
  "Code": "CODE",
  "LibelleExterne": ""
}
```

:::

## Supprimer un rythme d’apprentissage

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/RythmeApprentissage/2401806 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
