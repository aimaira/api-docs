# Baccalauréat

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

## Lister les baccalauréats

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Baccalaureat \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Baccalaureat",
  "value": [
    {
      "Id": 1234567,
      "Nom": "",
      "Code": "",
      "DateFin": null,
      "PaysId": 0
    }
  ]
}
```

:::

## Récupérer un baccalauréat avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Baccalaureat/1234567 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Baccalaureat/$entity",
  "Id": 1234567,
  "Nom": "",
  "Code": "",
  "DateFin": null,
  "PaysId": 0
}
```

:::

## Créer un baccalauréat

### Champs particuliers

#### `PaysId`

Identifiant du pays de la série de baccalauréat. Ni enregistré ni relu par le serveur : le champ reste vide. Voir [Pays](/reference/ressources/core/pays).

### Données obligatoires

- `Nom`, nom ou libellé de la ressource
- `Code`, code de la ressource

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Baccalaureat \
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
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Baccalaureat/$entity",
  "Id": 1234567,
  "Nom": "Nom",
  "Code": "CODE",
  "DateFin": null,
  "PaysId": 0
}
```

:::

## Modifier un baccalauréat

Comme pour toute autre mise à jour de données, [cette mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees) s’applique.

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Baccalaureat/1234567 \
  --request PUT \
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
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Baccalaureat/$entity",
  "Id": 1234567,
  "Nom": "Nom",
  "Code": "CODE",
  "DateFin": null,
  "PaysId": 0
}
```

:::

## Supprimer un baccalauréat

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Baccalaureat/1234567 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
