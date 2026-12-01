# Autre lieu de formation

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

::: info À savoir

Le `Code` doit être unique. Une création ou une modification refusée (code manquant ou déjà utilisé, pays ou libellé manquant) renvoie un `Id` à -1.

:::

## Lister les autres lieux de formation

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/AutreLieuFormation \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#AutreLieuFormation",
  "value": [
    {
      "Id": 2242944,
      "Nom": "",
      "Code": "",
      "AdresseId": 0,
      "PaysId": 0,
      "Libelle": null,
      "LibelleExterne": null,
      "Siret": null,
      "Uai": null,
      "Mail": null,
      "Telephone": null
    }
  ]
}
```

:::

## Récupérer un autre lieu de formation avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/AutreLieuFormation/2242944 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#AutreLieuFormation/$entity",
  "Id": 2242944,
  "Nom": "",
  "Code": "",
  "AdresseId": 0,
  "PaysId": 0,
  "Libelle": null,
  "LibelleExterne": null,
  "Siret": null,
  "Uai": null,
  "Mail": null,
  "Telephone": null
}
```

:::

## Créer un autre lieu de formation

### Champs particuliers

#### `AdresseId`

Ignoré à la création : le serveur crée une nouvelle adresse vide. En modification, absent, l'adresse actuelle est conservée ; ses lignes 1 et 3, son code postal et sa ville sont gardés, mais les lignes 2 et 4 sont effacées.

#### `PaysId`

Absent en modification, le pays actuel est conservé.

#### `LibelleExterne`

Ignoré en écriture.

#### `Uai`

Numéro UAI (Unité Administrative Immatriculée) de l'autre lieu de formation. Composé de 7 chiffres et 1 lettre.

### Données obligatoires

- `Code`, code de la ressource
- `PaysId`
- `Libelle`

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/AutreLieuFormation \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "Code": "CODE",
  "PaysId": 2513811,
  "Libelle": "texte"
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#AutreLieuFormation/$entity",
  "Id": 2242944,
  "Nom": "",
  "Code": "CODE",
  "AdresseId": 2084627,
  "PaysId": 2513811,
  "Libelle": "texte",
  "LibelleExterne": null,
  "Siret": null,
  "Uai": null,
  "Mail": null,
  "Telephone": null
}
```

:::

## Modifier un autre lieu de formation

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/AutreLieuFormation/2242944 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "",
  "Code": "CODE",
  "AdresseId": 2084627,
  "PaysId": 2513811,
  "Libelle": "texte",
  "LibelleExterne": null,
  "Siret": null,
  "Uai": null,
  "Mail": null,
  "Telephone": null
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#AutreLieuFormation/$entity",
  "Id": 2242944,
  "Nom": "",
  "Code": "CODE",
  "AdresseId": 2084627,
  "PaysId": 2513811,
  "Libelle": "texte",
  "LibelleExterne": null,
  "Siret": null,
  "Uai": null,
  "Mail": null,
  "Telephone": null
}
```

:::

## Supprimer un autre lieu de formation

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/AutreLieuFormation/2242944 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
