# Ligne de commande de cartes

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

## Récupérer une ligne de commande de cartes avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/CommandeCarteLigne/1234567 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#CommandeCarteLigne/$entity",
  "Id": 1234567,
  "Nom": "",
  "Code": "",
  "CommandeId": 0,
  "IndividuId": 0,
  "ReferencePorteur": 0,
  "CarteId": 0,
  "ValiditeCarteId": 0,
  "DateRetour": null
}
```

:::

## Créer une ligne de commande de cartes

### Données obligatoires

- `CommandeId`, identifiant de la commande de cartes *(voir [Commande de cartes](/reference/ressources/inscription/commande-de-cartes))*
- `IndividuId`, identifiant de l'individu pour qui la carte est commandée
- `ReferencePorteur`, identifiant du porteur de la carte (par exemple l'apprenant)

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/CommandeCarteLigne \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "CommandeId": 1234567,
  "IndividuId": 1234567,
  "ReferencePorteur": 0
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#CommandeCarteLigne/$entity",
  "Id": 1234567,
  "Nom": "",
  "Code": "",
  "CommandeId": 1234567,
  "IndividuId": 1234567,
  "ReferencePorteur": 0,
  "CarteId": 0,
  "ValiditeCarteId": 0,
  "DateRetour": null
}
```

:::

## Modifier une ligne de commande de cartes

Comme pour toute autre mise à jour de données, [cette mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees) s’applique.

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/CommandeCarteLigne/1234567 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "CommandeId": 1234567,
  "IndividuId": 1234567,
  "ReferencePorteur": 0
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#CommandeCarteLigne/$entity",
  "Id": 1234567,
  "Nom": "",
  "Code": "",
  "CommandeId": 1234567,
  "IndividuId": 1234567,
  "ReferencePorteur": 0,
  "CarteId": 0,
  "ValiditeCarteId": 0,
  "DateRetour": null
}
```

:::

## Supprimer une ligne de commande de cartes

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/CommandeCarteLigne/1234567 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
