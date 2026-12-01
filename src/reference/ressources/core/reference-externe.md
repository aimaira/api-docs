# Référence externe

Certaines entités peuvent porter des références externes, afin de les lier à des référentiels externes.

## Lister la référence externe par identifiant d’entité

Afin de trouver la référence externe utilisée sur une entité, il suffit de passer l’identifiant de celle-ci.

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/ReferenceExterne?$filter=IdObjet eq 4524020 \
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
      "Id": 4524021,
      "Nom": "",
      "Code": "",
      "DateMAJ": "2025-05-18T00:46:56.53+02:00",
      "Reference": "REF_EXTERNE_12345",
      "Type": "pedagogie.T_SEQUENCE",
      "IdObjet": 4524020,
      "CRC": ""
    }
  ]
}
```

:::

## Lister toutes les références externes par type d’entité

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/ReferenceExterne?$filter=Type eq 'pedagogie.T_SEQUENCE' \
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
      "Id": 9394394,
      "Nom": "",
      "Code": "",
      "DateMAJ": null,
      "Reference": "REFERENCE_SEQUENCE_1",
      "Type": "pedagogie.T_SEQUENCE",
      "IdObjet": 2215821,
      "CRC": ""
    },
    {
      "Id": 4223517,
      "Nom": "",
      "Code": "",
      "DateMAJ": null,
      "Reference": "REFERENCE_SEQUENCE_2",
      "Type": "pedagogie.T_SEQUENCE",
      "IdObjet": 4223516,
      "CRC": ""
    },
    {
      "Id": 4223519,
      "Nom": "",
      "Code": "",
      "DateMAJ": null,
      "Reference": "REFERENCE_SEQUENCE_3",
      "Type": "pedagogie.T_SEQUENCE",
      "IdObjet": 4223518,
      "CRC": ""
    }
  ]
}
```

:::

## Ajouter une référence externe à une entité

Afin de lier une valeur externe à une entité, il est possible d’ajouter une référence externe pour celle-ci.
Une entité ne peut porter qu’une seule référence externe. Pour certaines entités, les références externes ne sont pas 
affichées dans l’interface d’administration et sont accessibles uniquement depuis l’API.

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/ReferenceExterne \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "Reference": "09bb611f-b088-f011-b4cc-6045bddd270d",
  "Type": "recrutement.T_AGENT",
  "IdObjet": 2214939
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#ReferenceExterne/$entity",
  "Id": 20790960,
  "Nom": "",
  "Code": "",
  "DateMAJ": null,
  "Reference": "09bb611f-b088-f011-b4cc-6045bddd270d",
  "Type": "recrutement.T_AGENT",
  "IdObjet": 2214939,
  "CRC": ""
}
```

:::

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

::: info À savoir

Un objet porte au plus une référence externe par type : une création pour un couple `Type` / `IdObjet` déjà référencé met à jour la référence existante.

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
