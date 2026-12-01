# Autre lieu de formation

## Lister les autres lieux de formation

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/AutreLieuFormation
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
      "Id": 15647949,
      "Nom": "",
      "Code": "CFQISX",
      "AdresseId": 15647950,
      "PaysId": 1155,
      "Libelle": "CFQ Issy Les Moulineaux",
      "Siret": "401 325 832 00079",
      "Uai": "0922139A"
    },
    {
      "Id": 15647951,
      "Nom": "",
      "Code": "CFQBOT",
      "AdresseId": 15647952,
      "PaysId": 1155,
      "Libelle": "CFQ Boulogne Billancourt",
      "Siret": "401 325 832 00103",
      "Uai": "0923022K"
    },
    ...
  ]
}
```

:::

## Créer un autre lieu de formation

Avant de pouvoir créer un autre lieu de formation, il vous faudra d’abord [créer l’adresse][creer-adresse] et 
[récupérer l’identifiant du pays souhaité][recuperer-pays].

### Données obligatoires

- `Code`, un code unique identifiant l’autre lieu de formation
- `PaysId`
- `Libelle`

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/AutreLieuFormation \
    --request POST \
    --header "Content-Type: application/json" \
    --data '{
  "Code": "CODE_LF_1",
  "AdresseId": 123456,
  "PaysId": 1155,
  "Libelle": "CFQ Boulogne Billancourt",
  "Siret": "401 325 832 00103",
  "Uai": "0923022K"
}' \
    -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
```

:::

[creer-adresse]: /reference/ressources/core/adresse
[recuperer-pays]: /reference/ressources/core/pays

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

::: info À savoir

Le `Code` doit être unique. Une création ou une modification refusée (code manquant ou déjà utilisé, pays ou libellé manquant) renvoie un `Id` à -1.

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
