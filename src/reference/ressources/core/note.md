# Note

L’entité `Note` contient du texte qui peut être lié à une autre entité.

## Créer une note

### Données obligatoires

- `NoteText`, le contenu textuel de la note

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Note \
    --request POST \
    --header 'Content-Type: application/json' \
    --data '{
    "NoteText": "Mon texte"
}' \
    -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Note/$entity",
  "Id": "16751724",
  "Nom": "",
  "Code": "",
  "NoteText": "Mon texte"
}
```

:::

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

::: info À savoir

Un refus (données incomplètes ou droits insuffisants) renvoie un `Id` négatif, code d'erreur différent de -1 ; un échec de l'enregistrement renvoie l'`Id` d'origine : 0 en création, l'identifiant inchangé en modification.

:::

## Récupérer une note avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Note/2488125 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Note/$entity",
  "Id": 2488125,
  "Nom": "",
  "Code": "",
  "NoteText": ""
}
```

:::

## Modifier une note

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Note/2488125 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "",
  "Code": "",
  "NoteText": "texte"
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Note/$entity",
  "Id": 2488125,
  "Nom": "",
  "Code": "",
  "NoteText": "texte"
}
```

:::

## Supprimer une note

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Note/2488125 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
