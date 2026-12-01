# Compte

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

## Récupérer un compte avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Compte/1234567 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Compte/$entity",
  "Id": 1234567,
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
- `EntiteJuridiqueId`, identifiant de l'entité juridique du compte *(voir [Entité juridique](/reference/ressources/herite/entite-juridique))*

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Compte \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "EntrepriseId": 1234567,
  "EntiteJuridiqueId": 1234567
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Compte/$entity",
  "Id": 1234567,
  "Nom": "",
  "Code": "",
  "EntrepriseId": 1234567,
  "EntiteJuridiqueId": 1234567
}
```

:::

## Modifier un compte

Comme pour toute autre mise à jour de données, [cette mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees) s’applique.

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Compte/1234567 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "EntrepriseId": 1234567,
  "EntiteJuridiqueId": 1234567
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Compte/$entity",
  "Id": 1234567,
  "Nom": "",
  "Code": "",
  "EntrepriseId": 1234567,
  "EntiteJuridiqueId": 1234567
}
```

:::

## Supprimer un compte

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Compte/1234567 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
