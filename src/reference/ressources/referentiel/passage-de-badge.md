# Passage de badge

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

## Lister les passages de badge

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Evenement \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Evenement",
  "value": [
    {
      "Id": 2334816,
      "Nom": "",
      "Code": "",
      "CodeTerminal": "",
      "CodeCarte": null,
      "Date": "0001-01-01T00:00:00Z",
      "DateReception": "0001-01-01T00:00:00Z",
      "Traite": false,
      "Ignore": false,
      "DateTraitement": null,
      "Resultat": 0
    }
  ]
}
```

:::

## Récupérer un passage de badge avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Evenement/2334816 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Evenement/$entity",
  "Id": 2334816,
  "Nom": "",
  "Code": "",
  "CodeTerminal": "",
  "CodeCarte": null,
  "Date": "0001-01-01T00:00:00Z",
  "DateReception": "0001-01-01T00:00:00Z",
  "Traite": false,
  "Ignore": false,
  "DateTraitement": null,
  "Resultat": 0
}
```

:::

## Créer un passage de badge

### Champs particuliers

#### `DateReception`

Date et heure de réception du passage. Lecture seule.

#### `DateTraitement`

Date et heure du traitement du passage. Facultatif : absente à la création, la date reste vide ; absente en modification, la valeur enregistrée est conservée.

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Evenement \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "Nom",
  "Code": "CODE",
  "CodeTerminal": "texte",
  "CodeCarte": "texte",
  "Date": "2026-09-01T08:00:00+02:00",
  "DateReception": "2026-09-01T08:00:00+02:00",
  "Traite": false,
  "Ignore": false,
  "DateTraitement": "2026-09-01T08:00:00+02:00",
  "Resultat": 1
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Evenement/$entity",
  "Id": 2334816,
  "Nom": "Nom",
  "Code": "CODE",
  "CodeTerminal": "texte",
  "CodeCarte": "texte",
  "Date": "2026-09-01T08:00:00+02:00",
  "DateReception": "2026-09-01T08:00:00+02:00",
  "Traite": false,
  "Ignore": false,
  "DateTraitement": "2026-09-01T08:00:00+02:00",
  "Resultat": 1
}
```

:::

## Modifier un passage de badge

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Evenement/2334816 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "Nom",
  "Code": "CODE",
  "CodeTerminal": "texte",
  "CodeCarte": "texte",
  "Date": "2026-09-01T08:00:00+02:00",
  "Traite": false,
  "Ignore": false,
  "DateTraitement": "2026-09-01T08:00:00+02:00",
  "Resultat": 1
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Evenement/$entity",
  "Id": 2334816,
  "Nom": "Nom",
  "Code": "CODE",
  "CodeTerminal": "texte",
  "CodeCarte": "texte",
  "Date": "2026-09-01T08:00:00+02:00",
  "DateReception": "2026-09-01T08:00:00+02:00",
  "Traite": false,
  "Ignore": false,
  "DateTraitement": "2026-09-01T08:00:00+02:00",
  "Resultat": 1
}
```

:::

## Supprimer un passage de badge

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Evenement/2334816 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
