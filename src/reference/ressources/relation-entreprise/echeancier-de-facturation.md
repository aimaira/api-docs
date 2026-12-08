# Échéancier de facturation

Un échéancier peut être de deux natures différentes en fonction du type de contrat auquel on souhaite le rattacher.

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

::: info À savoir

Les échéances d'un échéancier se listent sur [Échéance de facturation](/reference/ressources/relation-entreprise/echeance-de-facturation) avec `$filter=EcheancierId eq 1234567`. Pour un contrat d'apprentissage, voir [Échéancier de facturation d’apprentissage](/reference/ressources/relation-entreprise/echeancier-de-facturation-d-apprentissage).

:::

## Récupérer un échéancier de facturation avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/EcheancierFacturation/2034332 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#EcheancierFacturation/$entity",
  "Id": 2034332,
  "Nom": "",
  "Code": "",
  "ProgrammeId": 0,
  "EntiteFacturationId": 0
}
```

:::

## Créer un échéancier de facturation

### Données obligatoires

- `Nom`, nom ou libellé de la ressource
- `ProgrammeId`, identifiant du programme auquel s'applique l'échéancier *(voir [Programme](/reference/ressources/core/programme))*

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/EcheancierFacturation \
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
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#EcheancierFacturation/$entity",
  "Id": 2034332,
  "Nom": "Nom",
  "Code": "",
  "ProgrammeId": 2619888,
  "EntiteFacturationId": 0
}
```

:::

## Modifier un échéancier de facturation

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/EcheancierFacturation/2034332 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "Nom",
  "Code": "",
  "ProgrammeId": 2619888,
  "EntiteFacturationId": 0
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#EcheancierFacturation/$entity",
  "Id": 2034332,
  "Nom": "Nom",
  "Code": "",
  "ProgrammeId": 2619888,
  "EntiteFacturationId": 0
}
```

:::

## Supprimer un échéancier de facturation

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/EcheancierFacturation/2034332 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
