# Inscription à un groupe

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

::: info À savoir

La création exige `ApprenantId` ou `GroupeFilsId`. À l'enregistrement, le serveur met à jour les apprenants des séances planifiées du groupe.

:::

## Récupérer une inscription à un groupe avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/InscriptionGroupe/2062939 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#InscriptionGroupe/$entity",
  "Id": 2062939,
  "Nom": "",
  "Code": "",
  "ApprenantId": 0,
  "GroupeId": 0,
  "Herite": false,
  "GroupeFilsId": null
}
```

:::

## Créer une inscription à un groupe

### Champs particuliers

#### `Herite`

Indique si l'inscription est héritée d'un autre groupe. Lecture seule.

### Données obligatoires

- `GroupeId`, identifiant du groupe *(voir [Groupe](/reference/ressources/pedagogie/groupe))*

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/InscriptionGroupe \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "GroupeId": 2676646
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#InscriptionGroupe/$entity",
  "Id": 2062939,
  "Nom": "",
  "Code": "",
  "ApprenantId": 0,
  "GroupeId": 2676646,
  "Herite": false,
  "GroupeFilsId": null
}
```

:::

## Modifier une inscription à un groupe

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/InscriptionGroupe/2062939 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "",
  "Code": "",
  "ApprenantId": 0,
  "GroupeId": 2676646,
  "GroupeFilsId": null
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#InscriptionGroupe/$entity",
  "Id": 2062939,
  "Nom": "",
  "Code": "",
  "ApprenantId": 0,
  "GroupeId": 2676646,
  "Herite": false,
  "GroupeFilsId": null
}
```

:::

## Supprimer une inscription à un groupe

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/InscriptionGroupe/2062939 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
