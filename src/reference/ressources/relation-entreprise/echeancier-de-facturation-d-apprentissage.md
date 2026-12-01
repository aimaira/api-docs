# Échéancier de facturation d’apprentissage

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

::: info À savoir

La liste n'est renvoyée que filtrée sur un programme (`$filter=ProgrammeId eq 1234567`) ; sans ce filtre, elle est vide. Les échéances d'un échéancier se listent sur [Échéance de facturation d’apprentissage](/reference/ressources/relation-entreprise/echeance-de-facturation-d-apprentissage) avec `$filter=EcheancierId eq 1234567`.

:::

## Lister les échéanciers de facturation d’apprentissage

::: code-group

```bash [cURL]
curl 'https://myapi.aimaira.net/GraphV1/EcheancierFacturationApprentissage?$filter=ProgrammeId%20eq%202619888' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#EcheancierFacturationApprentissage",
  "value": [
    {
      "Id": 2665764,
      "Nom": "",
      "Code": "",
      "ProgrammeId": 0,
      "EntiteFacturationId": 0,
      "MontantTotal": 0,
      "MontantFraisPedagogique": 0,
      "MontantPoe": 0,
      "MontantFraisAnnexe": 0
    }
  ]
}
```

:::

## Récupérer un échéancier de facturation d’apprentissage avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/EcheancierFacturationApprentissage/2665764 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#EcheancierFacturationApprentissage/$entity",
  "Id": 2665764,
  "Nom": "",
  "Code": "",
  "ProgrammeId": 0,
  "EntiteFacturationId": 0,
  "MontantTotal": 0,
  "MontantFraisPedagogique": 0,
  "MontantPoe": 0,
  "MontantFraisAnnexe": 0
}
```

:::

## Créer un échéancier de facturation d’apprentissage

### Champs particuliers

#### `MontantTotal`

Montant total de l'échéancier, en euros. Calculé par le serveur : somme de `MontantFraisPedagogique`, `MontantPoe` et `MontantFraisAnnexe`. Lecture seule.

### Données obligatoires

- `Nom`, nom ou libellé de la ressource
- `ProgrammeId`, identifiant du programme auquel s'applique l'échéancier *(voir [Programme](/reference/ressources/core/programme))*

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/EcheancierFacturationApprentissage \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "Nom",
  "ProgrammeId": 2619888
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#EcheancierFacturationApprentissage/$entity",
  "Id": 2665764,
  "Nom": "Nom",
  "Code": "",
  "ProgrammeId": 2619888,
  "EntiteFacturationId": 0,
  "MontantTotal": 0,
  "MontantFraisPedagogique": 0,
  "MontantPoe": 0,
  "MontantFraisAnnexe": 0
}
```

:::

## Modifier un échéancier de facturation d’apprentissage

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/EcheancierFacturationApprentissage/2665764 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "Nom",
  "Code": "",
  "ProgrammeId": 2619888,
  "EntiteFacturationId": 0,
  "MontantFraisPedagogique": 0,
  "MontantPoe": 0,
  "MontantFraisAnnexe": 0
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#EcheancierFacturationApprentissage/$entity",
  "Id": 2665764,
  "Nom": "Nom",
  "Code": "",
  "ProgrammeId": 2619888,
  "EntiteFacturationId": 0,
  "MontantTotal": 0,
  "MontantFraisPedagogique": 0,
  "MontantPoe": 0,
  "MontantFraisAnnexe": 0
}
```

:::

## Supprimer un échéancier de facturation d’apprentissage

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/EcheancierFacturationApprentissage/2665764 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
