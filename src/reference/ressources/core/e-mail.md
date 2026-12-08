# E-mail

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

::: info À savoir

Un refus (adresse invalide ou droits insuffisants) renvoie un `Id` négatif, code d'erreur différent de -1 ; un échec de l'enregistrement renvoie l'`Id` d'origine : 0 en création, l'identifiant inchangé en modification.

:::

## Lister les e-mails

Recherche les e-mails d'une adresse : `$filter=Adresse eq 'mon.adresse@email.fr'`. Sans ce filtre, la liste renvoyée est vide.

::: code-group

```bash [cURL]
curl 'https://myapi.aimaira.net/GraphV1/Mail?$filter=Adresse%20eq%20%27contact@exemple.fr%27' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Mail",
  "value": [
    {
      "Id": 2380782,
      "Nom": "",
      "Code": "",
      "Adresse": "",
      "IsDuplicate": false
    }
  ]
}
```

:::

## Récupérer un e-mail avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Mail/2380782 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Mail/$entity",
  "Id": 2380782,
  "Nom": "",
  "Code": "",
  "Adresse": "",
  "IsDuplicate": false
}
```

:::

## Créer un e-mail

### Champs particuliers

#### `Adresse`

Adresse e-mail. Doit être une adresse e-mail valide, sinon rien n'est enregistré.

#### `IsDuplicate`

Indique si l'adresse e-mail est déjà utilisée ailleurs. Non enregistré : la valeur envoyée est ignorée.

### Données obligatoires

- `Adresse`, adresse e-mail

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Mail \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "Adresse": "texte"
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Mail/$entity",
  "Id": 2380782,
  "Nom": "",
  "Code": "",
  "Adresse": "texte",
  "IsDuplicate": false
}
```

:::

## Modifier un e-mail

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Mail/2380782 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "",
  "Code": "",
  "Adresse": "texte",
  "IsDuplicate": false
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Mail/$entity",
  "Id": 2380782,
  "Nom": "",
  "Code": "",
  "Adresse": "texte",
  "IsDuplicate": false
}
```

:::

## Supprimer un e-mail

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Mail/2380782 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
