# Échéance de facturation d’apprentissage

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

::: info À savoir

La liste exige un filtre sur l'échéancier (`$filter=EcheancierId eq 1234567`) ; sans ce filtre, la requête est refusée (HTTP 400).

:::

## Lister les échéances de facturation d’apprentissage

::: code-group

```bash [cURL]
curl 'https://myapi.aimaira.net/GraphV1/EcheanceFacturationApprentissage?$filter=EcheancierId%20eq%202755287' \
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
      "Id": 2796943,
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
curl https://myapi.aimaira.net/GraphV1/EcheanceFacturationApprentissage/2796943 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#EcheanceFacturationApprentissage/$entity",
  "Id": 2796943,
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
  "EcheancierId": 2755287,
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
  "Id": 2796943,
  "Nom": "",
  "Code": "",
  "EcheancierId": 2755287,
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

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/EcheanceFacturationApprentissage/2796943 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "",
  "Code": "",
  "EcheancierId": 2755287,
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
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#EcheanceFacturationApprentissage/$entity",
  "Id": 2796943,
  "Nom": "",
  "Code": "",
  "EcheancierId": 2755287,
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
curl https://myapi.aimaira.net/GraphV1/EcheanceFacturationApprentissage/2796943 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
