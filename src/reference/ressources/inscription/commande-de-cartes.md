# Commande de cartes

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

## Lister les commandes de cartes

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/CommandeCarte \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#CommandeCarte",
  "value": [
    {
      "Id": 2025262,
      "Nom": "",
      "Code": "",
      "EntiteJuridiqueId": 0,
      "DateCommande": null,
      "DateRetourIsic": null,
      "DateEnvoiIsic": null,
      "Status": 2,
      "Validite": "",
      "ReferenceCommande": "",
      "TemplateNom": "",
      "EmailDemandeur": "",
      "TypeCommandeId": 0,
      "Retry": 0,
      "IsicStatus": 0
    }
  ]
}
```

:::

## Récupérer une commande de cartes avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/CommandeCarte/2025262 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#CommandeCarte/$entity",
  "Id": 2025262,
  "Nom": "",
  "Code": "",
  "EntiteJuridiqueId": 0,
  "DateCommande": null,
  "DateRetourIsic": null,
  "DateEnvoiIsic": null,
  "Status": 2,
  "Validite": "",
  "ReferenceCommande": "",
  "TemplateNom": "",
  "EmailDemandeur": "",
  "TypeCommandeId": 0,
  "Retry": 0,
  "IsicStatus": 0
}
```

:::

## Créer une commande de cartes

### Champs particuliers

#### `Status`

État de traitement de la commande : 0 créée, 1 envoyée, 2 reçue, 3 en cours de traitement, 9 en erreur. Vaut 2 par défaut à la création.

#### `TypeCommandeId`

Valeurs : 0 commande initiale, 1 revalidation, 2 renouvellement, 3 commande initiale virtuelle. Lecture seule.

#### `Retry`

Nombre de tentatives d'envoi de la commande. Lecture seule.

#### `IsicStatus`

Statut de la commande chez ISIC. Toujours écrit : s'il est omis, il vaut 0 et remplace la valeur existante.

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/CommandeCarte \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "Nom",
  "Code": "CODE",
  "EntiteJuridiqueId": 2064583,
  "DateCommande": "2026-09-01T08:00:00+02:00",
  "DateRetourIsic": "2026-09-01T08:00:00+02:00",
  "DateEnvoiIsic": "2026-09-01T08:00:00+02:00",
  "Status": 1,
  "Validite": "texte",
  "ReferenceCommande": "texte",
  "TemplateNom": "texte",
  "EmailDemandeur": "texte",
  "TypeCommandeId": 2619752,
  "Retry": 1,
  "IsicStatus": 1
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#CommandeCarte/$entity",
  "Id": 2025262,
  "Nom": "Nom",
  "Code": "CODE",
  "EntiteJuridiqueId": 2064583,
  "DateCommande": "2026-09-01T08:00:00+02:00",
  "DateRetourIsic": "2026-09-01T08:00:00+02:00",
  "DateEnvoiIsic": "2026-09-01T08:00:00+02:00",
  "Status": 1,
  "Validite": "texte",
  "ReferenceCommande": "texte",
  "TemplateNom": "texte",
  "EmailDemandeur": "texte",
  "TypeCommandeId": 2619752,
  "Retry": 1,
  "IsicStatus": 1
}
```

:::

## Modifier une commande de cartes

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/CommandeCarte/2025262 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "Nom",
  "Code": "CODE",
  "EntiteJuridiqueId": 2064583,
  "DateCommande": "2026-09-01T08:00:00+02:00",
  "DateRetourIsic": "2026-09-01T08:00:00+02:00",
  "DateEnvoiIsic": "2026-09-01T08:00:00+02:00",
  "Status": 1,
  "Validite": "texte",
  "ReferenceCommande": "texte",
  "TemplateNom": "texte",
  "EmailDemandeur": "texte",
  "IsicStatus": 1
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#CommandeCarte/$entity",
  "Id": 2025262,
  "Nom": "Nom",
  "Code": "CODE",
  "EntiteJuridiqueId": 2064583,
  "DateCommande": "2026-09-01T08:00:00+02:00",
  "DateRetourIsic": "2026-09-01T08:00:00+02:00",
  "DateEnvoiIsic": "2026-09-01T08:00:00+02:00",
  "Status": 1,
  "Validite": "texte",
  "ReferenceCommande": "texte",
  "TemplateNom": "texte",
  "EmailDemandeur": "texte",
  "TypeCommandeId": 2619752,
  "Retry": 1,
  "IsicStatus": 1
}
```

:::

## Supprimer une commande de cartes

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/CommandeCarte/2025262 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

## Lister les lignes d'une commande de cartes

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/CommandeCarte/2025262/CommandeCarteLignes \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#CommandeCarteLigne",
  "value": [
    {
      "Id": 2880287,
      "Nom": "",
      "Code": "",
      "CommandeId": 0,
      "IndividuId": 0,
      "ReferencePorteur": 0,
      "CarteId": 0,
      "ValiditeCarteId": 0,
      "DateRetour": null
    }
  ]
}
```

:::

<!-- reference:end -->
