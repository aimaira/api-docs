# Compte

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

::: info À savoir

Une création refusée (entreprise sans nom ou `EntiteJuridiqueId` manquant) renvoie le compte avec un `Id` à 0. Une modification refusée renvoie le compte avec son identifiant, sans rien enregistrer.

:::

## Récupérer un compte avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Compte/2225261 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Compte/$entity",
  "Id": 2225261,
  "Nom": "",
  "Code": "",
  "EntrepriseId": 0,
  "EntiteJuridiqueId": 0
}
```

:::

## Créer un compte

### Données obligatoires

- `EntrepriseId`, identifiant de l'entreprise du compte *(voir [Entreprise](/reference/ressources/relation-entreprise/entreprise))*
- `EntiteJuridiqueId`, identifiant de l'entité juridique du compte *(voir [Campus](/reference/ressources/core/campus))*

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Compte \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "EntrepriseId": 2698637,
  "EntiteJuridiqueId": 2064583
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Compte/$entity",
  "Id": 2225261,
  "Nom": "",
  "Code": "",
  "EntrepriseId": 2698637,
  "EntiteJuridiqueId": 2064583
}
```

:::

## Modifier un compte

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Compte/2225261 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "",
  "Code": "",
  "EntrepriseId": 2698637,
  "EntiteJuridiqueId": 2064583
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Compte/$entity",
  "Id": 2225261,
  "Nom": "",
  "Code": "",
  "EntrepriseId": 2698637,
  "EntiteJuridiqueId": 2064583
}
```

:::

## Supprimer un compte

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Compte/2225261 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
