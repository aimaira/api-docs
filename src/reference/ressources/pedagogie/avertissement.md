# Avertissement

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

## Récupérer un avertissement avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Avertissement/2690267 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Avertissement/$entity",
  "Id": 2690267,
  "Nom": "",
  "Code": "",
  "ApprenantId": 0,
  "Resultat": "",
  "Date": null,
  "Valide": false,
  "TypeAvertissementId": 0
}
```

:::

## Créer un avertissement

### Champs particuliers

#### `Resultat`

Résultat de l'avertissement. Ni enregistré ni renseigné par le serveur : la valeur reste vide. Lecture seule.

#### `Valide`

Indique si l'avertissement est validé. Ni enregistré ni renseigné par le serveur : la valeur reste à `false`. Lecture seule.

### Données obligatoires

- `ApprenantId`, identifiant de l'apprenant averti *(voir [Apprenant](/reference/ressources/inscription/apprenant))*
- `TypeAvertissementId`, identifiant du type d'avertissement *(voir [Type d’avertissement](/reference/ressources/inscription/type-d-avertissement))*

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Avertissement \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "ApprenantId": 2434719,
  "TypeAvertissementId": 2228334
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Avertissement/$entity",
  "Id": 2690267,
  "Nom": "",
  "Code": "",
  "ApprenantId": 2434719,
  "Resultat": "",
  "Date": null,
  "Valide": false,
  "TypeAvertissementId": 2228334
}
```

:::

## Modifier un avertissement

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Avertissement/2690267 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "",
  "Code": "",
  "ApprenantId": 2434719,
  "Date": null,
  "TypeAvertissementId": 2228334
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Avertissement/$entity",
  "Id": 2690267,
  "Nom": "",
  "Code": "",
  "ApprenantId": 2434719,
  "Resultat": "",
  "Date": null,
  "Valide": false,
  "TypeAvertissementId": 2228334
}
```

:::

## Supprimer un avertissement

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Avertissement/2690267 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
