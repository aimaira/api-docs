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

::: info À savoir

En création, `Code` est obligatoire, sauf si l'entité juridique numérote les affaires automatiquement (algorithme de code d'affaire `INCREMENT`) : le code envoyé est alors remplacé par le code généré. Une création refusée (`Nom` ou `Code` manquant) renvoie l'affaire avec un `Id` à 0.

:::

## Créer une affaire

### Champs particuliers

#### `Contentieux`

Indique si l'affaire est en contentieux. Toujours `false` : le champ n'est ni lu ni enregistré par le serveur.

### Données obligatoires

- `Nom`, nom ou libellé de la ressource
- `EntiteJuridiqueId`, identifiant de l'entité juridique (société de facturation) de l'affaire *(voir [Campus](/reference/ressources/core/campus))*

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Affaire \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "Nom",
  "EntiteJuridiqueId": 2064583
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Affaire/$entity",
  "Id": 2740795,
  "Nom": "Nom",
  "Code": "",
  "EntiteJuridiqueId": 2064583,
  "Date": null,
  "CommentaireId": 0,
  "Contentieux": false
}
```

:::

## Modifier une affaire

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Affaire/2740795 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "Nom",
  "Code": "",
  "EntiteJuridiqueId": 2064583,
  "Date": null,
  "CommentaireId": 0,
  "Contentieux": false
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Affaire/$entity",
  "Id": 2740795,
  "Nom": "Nom",
  "Code": "",
  "EntiteJuridiqueId": 2064583,
  "Date": null,
  "CommentaireId": 0,
  "Contentieux": false
}
```

:::

## Supprimer une affaire

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Affaire/2740795 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
