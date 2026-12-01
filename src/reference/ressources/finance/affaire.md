# Affaire

Une affaire représente le dossier financier lié à une autre entité. À ce jour, une `Affaire` peut être liée soit à un 
[`Dossier`][dossier], soit à une [`Inscription`][inscription].

## Récupérer une affaire avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Affaire/2239761
    -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Affaire/$entity",
  "Id": 2239761,
  "Nom": "ARTHURO",
  "Code": "C00001",
  "EntiteJuridiqueId": 2215505,
  "Date": null,
  "CommentaireId": 0,
  "Contentieux": false
}
```

:::

[dossier]: /reference/ressources/admission/dossier
[inscription]: /reference/ressources/inscription/inscription

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

## Créer une affaire

### Champs particuliers

#### `Contentieux`

Indique si l'affaire est en contentieux. Toujours `false` : le champ n'est ni lu ni enregistré par le serveur.

### Données obligatoires

- `Nom`, nom ou libellé de la ressource

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Affaire \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "Nom"
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Affaire/$entity",
  "Id": 1234567,
  "Nom": "Nom",
  "Code": "",
  "EntiteJuridiqueId": 0,
  "Date": null,
  "CommentaireId": 0,
  "Contentieux": false
}
```

:::

## Modifier une affaire

Comme pour toute autre mise à jour de données, [cette mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees) s’applique.

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Affaire/1234567 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "Nom"
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Affaire/$entity",
  "Id": 1234567,
  "Nom": "Nom",
  "Code": "",
  "EntiteJuridiqueId": 0,
  "Date": null,
  "CommentaireId": 0,
  "Contentieux": false
}
```

:::

## Supprimer une affaire

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Affaire/1234567 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
