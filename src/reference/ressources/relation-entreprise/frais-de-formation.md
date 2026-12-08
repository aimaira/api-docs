# Frais de formation

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

::: info À savoir

La liste n'est renvoyée que filtrée sur une convention (`$filter=ConventionId eq 1234567`) ; sans ce filtre, elle est vide. `Nom` et `Code` ne sont pas enregistrés.

:::

## Lister les frais de formation

::: code-group

```bash [cURL]
curl 'https://myapi.aimaira.net/GraphV1/DispositionFinanciere?$filter=ConventionId%20eq%202143455' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#DispositionFinanciere",
  "value": [
    {
      "Id": 2373860,
      "Nom": "",
      "Code": "",
      "Annee": "None",
      "ConventionId": 0,
      "CoutAnnuelFormation": null,
      "CoutContratOpco": null,
      "ResteChargeEntreprise": null,
      "TypeFrais": "None",
      "MajorationRQTH": null,
      "ParticipationObligatoireEntreprise": null
    }
  ]
}
```

:::

## Récupérer des frais de formation avec leur identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/DispositionFinanciere/2373860 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#DispositionFinanciere/$entity",
  "Id": 2373860,
  "Nom": "",
  "Code": "",
  "Annee": "None",
  "ConventionId": 0,
  "CoutAnnuelFormation": null,
  "CoutContratOpco": null,
  "ResteChargeEntreprise": null,
  "TypeFrais": "None",
  "MajorationRQTH": null,
  "ParticipationObligatoireEntreprise": null
}
```

:::

## Créer des frais de formation

### Champs particuliers

#### `Annee`

Année de formation concernée. Désuet : utiliser `TypeFrais`.

#### `TypeFrais`

Type de frais : `Premiere`, `Deuxieme`, `Troisieme`, `Quatrieme` (année de formation), `MobiliteInternationale` ou `PremierEquipement`. Une convention n'a qu'une entrée utile par type : une seconde entrée du même type est enregistrée mais jamais utilisée par l'interface d'administration.

### Données obligatoires

- `ConventionId`

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/DispositionFinanciere \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "ConventionId": 2143455
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#DispositionFinanciere/$entity",
  "Id": 2373860,
  "Nom": "",
  "Code": "",
  "Annee": "None",
  "ConventionId": 2143455,
  "CoutAnnuelFormation": null,
  "CoutContratOpco": null,
  "ResteChargeEntreprise": null,
  "TypeFrais": "None",
  "MajorationRQTH": null,
  "ParticipationObligatoireEntreprise": null
}
```

:::

## Modifier des frais de formation

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/DispositionFinanciere/2373860 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "",
  "Code": "",
  "Annee": "None",
  "ConventionId": 2143455,
  "CoutAnnuelFormation": null,
  "CoutContratOpco": null,
  "ResteChargeEntreprise": null,
  "TypeFrais": "None",
  "MajorationRQTH": null,
  "ParticipationObligatoireEntreprise": null
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#DispositionFinanciere/$entity",
  "Id": 2373860,
  "Nom": "",
  "Code": "",
  "Annee": "None",
  "ConventionId": 2143455,
  "CoutAnnuelFormation": null,
  "CoutContratOpco": null,
  "ResteChargeEntreprise": null,
  "TypeFrais": "None",
  "MajorationRQTH": null,
  "ParticipationObligatoireEntreprise": null
}
```

:::

## Supprimer des frais de formation

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/DispositionFinanciere/2373860 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
