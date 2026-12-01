# Ligne de contrat

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

## Récupérer une ligne de contrat avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/LigneContrat/2006253 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#LigneContrat/$entity",
  "Id": 2006253,
  "Nom": "",
  "Code": "",
  "ContratId": 0,
  "CoursId": 0,
  "Quantite": 0,
  "TauxUnitaire": 0,
  "EquivalentHoraire": 0
}
```

:::

## Créer une ligne de contrat

### Données obligatoires

- `ContratId`, identifiant du contrat de la ligne *(voir [Contrat d’enseignant](/reference/ressources/academie/contrat-d-enseignant))*

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/LigneContrat \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "ContratId": 2660173
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#LigneContrat/$entity",
  "Id": 2006253,
  "Nom": "",
  "Code": "",
  "ContratId": 2660173,
  "CoursId": 0,
  "Quantite": 0,
  "TauxUnitaire": 0,
  "EquivalentHoraire": 0
}
```

:::

## Modifier une ligne de contrat

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/LigneContrat/2006253 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "",
  "Code": "",
  "ContratId": 2660173,
  "CoursId": 0,
  "Quantite": 0,
  "TauxUnitaire": 0,
  "EquivalentHoraire": 0
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#LigneContrat/$entity",
  "Id": 2006253,
  "Nom": "",
  "Code": "",
  "ContratId": 2660173,
  "CoursId": 0,
  "Quantite": 0,
  "TauxUnitaire": 0,
  "EquivalentHoraire": 0
}
```

:::

## Supprimer une ligne de contrat

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/LigneContrat/2006253 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
