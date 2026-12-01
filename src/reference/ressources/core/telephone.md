# Téléphone

## Créer un téléphone

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Telephone \
  --request POST \
  --data '{  
  "Numero": "0601020304",
  "IsMobile": true
}'
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Telephone/$entity",
  "Id": 2410943,
  "Nom": "",
  "Code": "",
  "Numero": "0601020304",
  "IsMobile": true
}
```

:::

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

::: info À savoir

Un refus (données incomplètes ou droits insuffisants) renvoie un `Id` négatif, code d'erreur différent de -1 ; un échec de l'enregistrement renvoie l'`Id` d'origine : 0 en création, l'identifiant inchangé en modification.

:::

## Récupérer un téléphone avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Telephone/2758679 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Telephone/$entity",
  "Id": 2758679,
  "Nom": "",
  "Code": "",
  "Numero": "",
  "IsMobile": false
}
```

:::

## Modifier un téléphone

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Telephone/2758679 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "",
  "Code": "",
  "Numero": "texte",
  "IsMobile": false
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Telephone/$entity",
  "Id": 2758679,
  "Nom": "",
  "Code": "",
  "Numero": "texte",
  "IsMobile": false
}
```

:::

## Supprimer un téléphone

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Telephone/2758679 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
