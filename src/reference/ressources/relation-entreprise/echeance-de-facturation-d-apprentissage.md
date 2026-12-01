# Échéance de facturation d’apprentissage

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

## Lister les échéances de facturation d’apprentissage

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/EcheanceFacturationApprentissage \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#EcheanceFacturationApprentissage",
  "value": [
    {
      "Id": 1234567,
      "Nom": "",
      "Code": "",
      "EcheancierId": 0,
      "Libelle": "",
      "Pourcentage": 0,
      "Montant": 0,
      "Date": null,
      "Compte": "",
      "CodeAnalytique": "",
      "LibelleExterne": "",
      "CategoriePrestationId": 0,
      "PeriodeNom": "",
      "IsEntreprise": false
    }
  ]
}
```

:::

## Récupérer une échéance de facturation d’apprentissage avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/EcheanceFacturationApprentissage/1234567 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#EcheanceFacturationApprentissage/$entity",
  "Id": 1234567,
  "Nom": "",
  "Code": "",
  "EcheancierId": 0,
  "Libelle": "",
  "Pourcentage": 0,
  "Montant": 0,
  "Date": null,
  "Compte": "",
  "CodeAnalytique": "",
  "LibelleExterne": "",
  "CategoriePrestationId": 0,
  "PeriodeNom": "",
  "IsEntreprise": false
}
```

:::

## Créer une échéance de facturation d’apprentissage

### Données obligatoires

- `EcheancierId`, identifiant de l'échéancier de facturation d'apprentissage *(voir [Échéancier de facturation d’apprentissage](/reference/ressources/relation-entreprise/echeancier-de-facturation-d-apprentissage))*
- `Compte`, compte comptable de l'échéance

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/EcheanceFacturationApprentissage \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "EcheancierId": 1234567,
  "Compte": "texte"
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#EcheanceFacturationApprentissage/$entity",
  "Id": 1234567,
  "Nom": "",
  "Code": "",
  "EcheancierId": 1234567,
  "Libelle": "",
  "Pourcentage": 0,
  "Montant": 0,
  "Date": null,
  "Compte": "texte",
  "CodeAnalytique": "",
  "LibelleExterne": "",
  "CategoriePrestationId": 0,
  "PeriodeNom": "",
  "IsEntreprise": false
}
```

:::

## Modifier une échéance de facturation d’apprentissage

Comme pour toute autre mise à jour de données, [cette mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees) s’applique.

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/EcheanceFacturationApprentissage/1234567 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "EcheancierId": 1234567,
  "Compte": "texte"
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#EcheanceFacturationApprentissage/$entity",
  "Id": 1234567,
  "Nom": "",
  "Code": "",
  "EcheancierId": 1234567,
  "Libelle": "",
  "Pourcentage": 0,
  "Montant": 0,
  "Date": null,
  "Compte": "texte",
  "CodeAnalytique": "",
  "LibelleExterne": "",
  "CategoriePrestationId": 0,
  "PeriodeNom": "",
  "IsEntreprise": false
}
```

:::

## Supprimer une échéance de facturation d’apprentissage

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/EcheanceFacturationApprentissage/1234567 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
