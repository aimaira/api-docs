# Spécialité du baccalauréat

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

::: info À savoir

La création et la modification ne renvoient rien (réponse 204 sans corps), même quand l'enregistrement est refusé : relire la liste pour connaître l'identifiant attribué ou vérifier la modification.

:::

## Lister les spécialités du baccalauréat

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/SpecialiteBaccalaureat \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#SpecialiteBaccalaureat",
  "value": [
    {
      "Id": 2673348,
      "Nom": "",
      "Code": "",
      "NomLong": null
    }
  ]
}
```

:::

## Récupérer une spécialité du baccalauréat avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/SpecialiteBaccalaureat/2673348 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#SpecialiteBaccalaureat/$entity",
  "Id": 2673348,
  "Nom": "",
  "Code": "",
  "NomLong": null
}
```

:::

## Créer une spécialité du baccalauréat

### Données obligatoires

- `Nom`, nom ou libellé de la ressource
- `Code`, code de la ressource
- `NomLong`, libellé long de la spécialité

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/SpecialiteBaccalaureat \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "Nom",
  "Code": "CODE",
  "NomLong": "texte"
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#SpecialiteBaccalaureat/$entity",
  "Id": 2673348,
  "Nom": "Nom",
  "Code": "CODE",
  "NomLong": "texte"
}
```

:::

## Modifier une spécialité du baccalauréat

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/SpecialiteBaccalaureat/2673348 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "Nom",
  "Code": "CODE",
  "NomLong": "texte"
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#SpecialiteBaccalaureat/$entity",
  "Id": 2673348,
  "Nom": "Nom",
  "Code": "CODE",
  "NomLong": "texte"
}
```

:::

## Supprimer une spécialité du baccalauréat

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/SpecialiteBaccalaureat/2673348 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
