# Convocation

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

## Lister les convocations

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/Convocation \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/selection/$metadata#Convocation",
  "value": [
    {
      "CandidatId": 0,
      "SessionId": 0,
      "ConcoursId": 0,
      "Date": null,
      "DateOral": null,
      "DateEnvoi": null,
      "Creneau": "",
      "CreneauOral": "",
      "Moyenne": 0,
      "ComplementOrganisation": "",
      "Id": 1234567,
      "Nom": "",
      "Code": ""
    }
  ]
}
```

:::

## Récupérer une convocation avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/Convocation/1234567 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/selection/$metadata#Convocation/$entity",
  "CandidatId": 0,
  "SessionId": 0,
  "ConcoursId": 0,
  "Date": null,
  "DateOral": null,
  "DateEnvoi": null,
  "Creneau": "",
  "CreneauOral": "",
  "Moyenne": 0,
  "ComplementOrganisation": "",
  "Id": 1234567,
  "Nom": "",
  "Code": ""
}
```

:::

## Créer une convocation

### Champs particuliers

#### `ConcoursId`

Identifiant du concours. Déduit de la session par le serveur s'il est absent. Voir [Concours](/reference/ressources/selection/concours).

#### `Date`

Date de convocation aux épreuves écrites. À l'enregistrement, le serveur crée ou met à jour les résultats d'épreuve du candidat pour les épreuves écrites de cette date et de ce créneau, et pour les épreuves orales de `DateOral` et `CreneauOral`.

#### `Moyenne`

Moyenne du candidat. Omis dans une modification, remis à 0.

### Données obligatoires

- `CandidatId`, identifiant du candidat convoqué *(voir [Candidat](/reference/ressources/selection/candidat))*
- `SessionId`, identifiant de la session *(voir [Session](/reference/ressources/selection/session))*

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/Convocation \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "CandidatId": 1234567,
  "SessionId": 1234567
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/selection/$metadata#Convocation/$entity",
  "CandidatId": 1234567,
  "SessionId": 1234567,
  "ConcoursId": 0,
  "Date": null,
  "DateOral": null,
  "DateEnvoi": null,
  "Creneau": "",
  "CreneauOral": "",
  "Moyenne": 0,
  "ComplementOrganisation": "",
  "Id": 1234567,
  "Nom": "",
  "Code": ""
}
```

:::

## Modifier une convocation

Comme pour toute autre mise à jour de données, [cette mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees) s’applique.

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/Convocation/1234567 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "CandidatId": 1234567,
  "SessionId": 1234567
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/selection/$metadata#Convocation/$entity",
  "CandidatId": 1234567,
  "SessionId": 1234567,
  "ConcoursId": 0,
  "Date": null,
  "DateOral": null,
  "DateEnvoi": null,
  "Creneau": "",
  "CreneauOral": "",
  "Moyenne": 0,
  "ComplementOrganisation": "",
  "Id": 1234567,
  "Nom": "",
  "Code": ""
}
```

:::

## Supprimer une convocation

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/Convocation/1234567 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
