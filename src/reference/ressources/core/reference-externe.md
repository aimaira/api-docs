# Référence externe

Certaines entités peuvent porter des références externes, afin de les lier à des référentiels externes.

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

::: info À savoir

Un objet porte au plus une référence externe par type : une création pour un couple `Type` / `IdObjet` déjà référencé met à jour la référence existante.

:::

## Lister les références externes

Filtrer sur `IdObjet` pour la référence externe d'un objet (`$filter=IdObjet eq 4524020`), sur `Type` pour toutes celles d'un type d'objet (`$filter=Type eq 'pedagogie.T_SEQUENCE'`), ou sur `Reference`, seul ou avec `Type`. Sans filtre, toutes les références externes sont renvoyées.

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/ReferenceExterne \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#ReferenceExterne",
  "value": [
    {
      "Id": 2720027,
      "Nom": "",
      "Code": "",
      "DateMAJ": null,
      "Reference": "",
      "Type": "",
      "IdObjet": 0,
      "CRC": ""
    }
  ]
}
```

:::

## Récupérer une référence externe avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/ReferenceExterne/2720027 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#ReferenceExterne/$entity",
  "Id": 2720027,
  "Nom": "",
  "Code": "",
  "DateMAJ": null,
  "Reference": "",
  "Type": "",
  "IdObjet": 0,
  "CRC": ""
}
```

:::

## Créer une référence externe

### Champs particuliers

#### `DateMAJ`

Date de dernière mise à jour de la référence. Posée par le serveur à chaque enregistrement. Lecture seule.

#### `Reference`

Valeur de la référence dans le système externe. En modification, une valeur vide supprime la référence.

#### `Type`

Type de l'objet référencé. Au format du [tableau de correspondance des entités et des noms hérités](/reference/correspondance-entites-noms-herites), par exemple `pedagogie.T_SEQUENCE`. 100 caractères au plus.

#### `CRC`

Empreinte de contrôle associée à la référence. 32 caractères au plus.

### Données obligatoires

- `Reference`, valeur de la référence dans le système externe
- `Type`, type de l'objet référencé
- `IdObjet`, identifiant, dans AIMAIRA, de l'objet dont le type est donné par `Type`

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/ReferenceExterne \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "Reference": "texte",
  "Type": "texte",
  "IdObjet": 2181852
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#ReferenceExterne/$entity",
  "Id": 2720027,
  "Nom": "",
  "Code": "",
  "DateMAJ": null,
  "Reference": "texte",
  "Type": "texte",
  "IdObjet": 2181852,
  "CRC": ""
}
```

:::

## Modifier une référence externe

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/ReferenceExterne/2720027 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "",
  "Code": "",
  "Reference": "texte",
  "Type": "texte",
  "IdObjet": 2181852,
  "CRC": ""
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#ReferenceExterne/$entity",
  "Id": 2720027,
  "Nom": "",
  "Code": "",
  "DateMAJ": null,
  "Reference": "texte",
  "Type": "texte",
  "IdObjet": 2181852,
  "CRC": ""
}
```

:::

## Supprimer une référence externe

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/ReferenceExterne/2720027 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
