# Ligne de commande de cartes

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

## Récupérer une ligne de commande de cartes avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/CommandeCarteLigne/2880287 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#CommandeCarteLigne/$entity",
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
  "CommandeId": 2473584,
  "IndividuId": 2209238,
  "ReferencePorteur": 2159191
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#CommandeCarteLigne/$entity",
  "Id": 2880287,
  "Nom": "",
  "Code": "",
  "CommandeId": 2473584,
  "IndividuId": 2209238,
  "ReferencePorteur": 2159191,
  "CarteId": 0,
  "ValiditeCarteId": 0,
  "DateRetour": null
}
```

:::

## Modifier une ligne de commande de cartes

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/CommandeCarteLigne/2880287 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "",
  "Code": "",
  "CommandeId": 2473584,
  "IndividuId": 2209238,
  "ReferencePorteur": 2159191,
  "CarteId": 0,
  "ValiditeCarteId": 0,
  "DateRetour": null
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#CommandeCarteLigne/$entity",
  "Id": 2880287,
  "Nom": "",
  "Code": "",
  "CommandeId": 2473584,
  "IndividuId": 2209238,
  "ReferencePorteur": 2159191,
  "CarteId": 0,
  "ValiditeCarteId": 0,
  "DateRetour": null
}
```

:::

## Supprimer une ligne de commande de cartes

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/CommandeCarteLigne/2880287 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
