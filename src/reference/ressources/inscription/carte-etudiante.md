# Carte étudiante

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

## Lister les cartes étudiantes

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Carte \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Carte",
  "value": [
    {
      "Id": 2179934,
      "Nom": "",
      "Code": "",
      "EntiteJuridiqueId": 0,
      "IndividuId": 0,
      "DateCommande": null,
      "DateRetour": null,
      "DateRemise": null,
      "CSN": "",
      "NumeroISIC": "",
      "ReferenceCommande": "",
      "TemplateNom": "",
      "ReferencePorteur": 0,
      "Active": false,
      "Reference": "00000000-0000-0000-0000-000000000000",
      "Validite": []
    }
  ]
}
```

:::

## Récupérer une carte étudiante avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Carte/2179934 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Carte/$entity",
  "Id": 2179934,
  "Nom": "",
  "Code": "",
  "EntiteJuridiqueId": 0,
  "IndividuId": 0,
  "DateCommande": null,
  "DateRetour": null,
  "DateRemise": null,
  "CSN": "",
  "NumeroISIC": "",
  "ReferenceCommande": "",
  "TemplateNom": "",
  "ReferencePorteur": 0,
  "Active": false,
  "Reference": "00000000-0000-0000-0000-000000000000",
  "Validite": []
}
```

:::

## Créer une carte étudiante

### Champs particuliers

#### `ReferenceCommande`

Identifiant de la commande de cartes dont fait partie la carte. En création, doit contenir l'identifiant numérique d'une commande dès que `Validite` est renseigné.

#### `Reference`

Référence unique (GUID) de la carte. Générée par le serveur à la création. Lecture seule.

### Données obligatoires

- `EntiteJuridiqueId`, identifiant de l'entité juridique qui émet la carte *(voir [Campus](/reference/ressources/core/campus))*
- `IndividuId`, identifiant de l'individu titulaire de la carte

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Carte \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "EntiteJuridiqueId": 2064583,
  "IndividuId": 2209238
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Carte/$entity",
  "Id": 2179934,
  "Nom": "",
  "Code": "",
  "EntiteJuridiqueId": 2064583,
  "IndividuId": 2209238,
  "DateCommande": null,
  "DateRetour": null,
  "DateRemise": null,
  "CSN": "",
  "NumeroISIC": "",
  "ReferenceCommande": "",
  "TemplateNom": "",
  "ReferencePorteur": 0,
  "Active": false,
  "Reference": "00000000-0000-0000-0000-000000000000",
  "Validite": []
}
```

:::

## Modifier une carte étudiante

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Carte/2179934 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "",
  "Code": "",
  "EntiteJuridiqueId": 2064583,
  "IndividuId": 2209238,
  "DateCommande": null,
  "DateRetour": null,
  "DateRemise": null,
  "CSN": "",
  "NumeroISIC": "",
  "ReferenceCommande": "",
  "TemplateNom": "",
  "ReferencePorteur": 0,
  "Active": false
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Carte/$entity",
  "Id": 2179934,
  "Nom": "",
  "Code": "",
  "EntiteJuridiqueId": 2064583,
  "IndividuId": 2209238,
  "DateCommande": null,
  "DateRetour": null,
  "DateRemise": null,
  "CSN": "",
  "NumeroISIC": "",
  "ReferenceCommande": "",
  "TemplateNom": "",
  "ReferencePorteur": 0,
  "Active": false,
  "Reference": "00000000-0000-0000-0000-000000000000",
  "Validite": []
}
```

:::

## Supprimer une carte étudiante

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Carte/2179934 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
