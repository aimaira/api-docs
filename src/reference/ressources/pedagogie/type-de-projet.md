# Type de projet

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

::: info À savoir

Un enregistrement refusé répond 400 avec le motif, ou 404 si le type de projet n'existe pas ; il ne renvoie pas d'`Id` à -1.

:::

## Lister les types de projet

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/TypeProjet \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#TypeProjet",
  "value": [
    {
      "Id": 2750863,
      "Code": "",
      "Libelle": "",
      "LibelleEn": "",
      "LibelleExterne": "",
      "LibelleExterneEn": ""
    }
  ]
}
```

:::

## Récupérer un type de projet avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/TypeProjet/2750863 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#TypeProjet/$entity",
  "Id": 2750863,
  "Code": "",
  "Libelle": "",
  "LibelleEn": "",
  "LibelleExterne": "",
  "LibelleExterneEn": ""
}
```

:::

## Créer un type de projet

### Champs particuliers

#### `Code`

Code du type de projet. 50 caractères au plus, en majuscules, chiffres, « _ » et « - » uniquement.

#### `Libelle`

Libellé du type de projet. En lecture, dans la langue de l'utilisateur. 400 caractères au plus.

#### `LibelleExterne`

Libellé externe du type de projet. En lecture, dans la langue de l'utilisateur.

### Données obligatoires

- `Code`, code du type de projet
- `Libelle`, libellé du type de projet

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/TypeProjet \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "Code": "CODE",
  "Libelle": "texte"
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#TypeProjet/$entity",
  "Id": 2750863,
  "Code": "CODE",
  "Libelle": "texte",
  "LibelleEn": "",
  "LibelleExterne": "",
  "LibelleExterneEn": ""
}
```

:::

## Modifier un type de projet

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/TypeProjet/2750863 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Code": "CODE",
  "Libelle": "texte",
  "LibelleEn": "",
  "LibelleExterne": "",
  "LibelleExterneEn": ""
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#TypeProjet/$entity",
  "Id": 2750863,
  "Code": "CODE",
  "Libelle": "texte",
  "LibelleEn": "",
  "LibelleExterne": "",
  "LibelleExterneEn": ""
}
```

:::

## Supprimer un type de projet

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/TypeProjet/2750863 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
