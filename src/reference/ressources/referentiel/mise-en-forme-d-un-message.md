# Mise en forme d’un message

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

::: info À savoir

La création (POST) ne renvoie pas l'entité mais seulement le texte obtenu, sous forme de chaîne ; rien n'est enregistré.

:::

## Créer une mise en forme d’un message

### Champs particuliers

#### `Body`

Modèle de texte à mettre en forme. Les paramètres s'écrivent `${Clef}` ; un paramètre sans valeur fournie est laissé tel quel.

### Données obligatoires

- `Body`, modèle de texte à mettre en forme
- `Parameters`, valeurs des paramètres à substituer

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/MessageTransform \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "Body": "texte",
  "Parameters": []
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#MessageTransform/$entity",
  "Id": 2813936,
  "Body": "texte",
  "Parameters": []
}
```

:::

<!-- reference:end -->
