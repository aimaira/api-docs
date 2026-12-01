# Rattrapage

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

::: info À savoir

À l'enregistrement, le serveur recalcule la moyenne de l'apprenant au cours.

:::

## Récupérer un rattrapage avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Rattrapage/2171642 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Rattrapage/$entity",
  "Id": 2171642,
  "Nom": "",
  "Code": "",
  "InscriptionCoursId": 0,
  "SessionRattrapageId": 0,
  "Note": 0,
  "Date": null
}
```

:::

## Créer un rattrapage

### Champs particuliers

#### `Note`

Note obtenue au rattrapage. Doit être positive ou nulle, sinon l'enregistrement est refusé.

### Données obligatoires

- `InscriptionCoursId`, identifiant de l'inscription au cours rattrapée *(voir [Inscription à un cours](/reference/ressources/pedagogie/inscription-a-un-cours))*
- `Note`, note obtenue au rattrapage

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Rattrapage \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "InscriptionCoursId": 2209384,
  "Note": 10
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Rattrapage/$entity",
  "Id": 2171642,
  "Nom": "",
  "Code": "",
  "InscriptionCoursId": 2209384,
  "SessionRattrapageId": 0,
  "Note": 10,
  "Date": null
}
```

:::

## Modifier un rattrapage

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Rattrapage/2171642 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "",
  "Code": "",
  "InscriptionCoursId": 2209384,
  "SessionRattrapageId": 0,
  "Note": 10,
  "Date": null
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Rattrapage/$entity",
  "Id": 2171642,
  "Nom": "",
  "Code": "",
  "InscriptionCoursId": 2209384,
  "SessionRattrapageId": 0,
  "Note": 10,
  "Date": null
}
```

:::

## Supprimer un rattrapage

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Rattrapage/2171642 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
