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
      "Id": 2758079,
      "Nom": "",
      "Code": "",
      "CandidatId": 0,
      "SessionId": 0,
      "ConcoursId": 0,
      "Date": null,
      "DateOral": null,
      "DateEnvoi": null,
      "Creneau": null,
      "CreneauOral": null,
      "Moyenne": 0,
      "ComplementOrganisation": null
    }
  ]
}
```

:::

## Récupérer une convocation avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/Convocation/2758079 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/selection/$metadata#Convocation/$entity",
  "Id": 2758079,
  "Nom": "",
  "Code": "",
  "CandidatId": 0,
  "SessionId": 0,
  "ConcoursId": 0,
  "Date": null,
  "DateOral": null,
  "DateEnvoi": null,
  "Creneau": null,
  "CreneauOral": null,
  "Moyenne": 0,
  "ComplementOrganisation": null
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
  "CandidatId": 2159126,
  "SessionId": 2300634
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/selection/$metadata#Convocation/$entity",
  "Id": 2758079,
  "Nom": "",
  "Code": "",
  "CandidatId": 2159126,
  "SessionId": 2300634,
  "ConcoursId": 2079762,
  "Date": null,
  "DateOral": null,
  "DateEnvoi": null,
  "Creneau": null,
  "CreneauOral": null,
  "Moyenne": 0,
  "ComplementOrganisation": null
}
```

:::

## Modifier une convocation

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/Convocation/2758079 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "",
  "Code": "",
  "CandidatId": 2159126,
  "SessionId": 2300634,
  "ConcoursId": 2079762,
  "Date": null,
  "DateOral": null,
  "DateEnvoi": null,
  "Creneau": null,
  "CreneauOral": null,
  "Moyenne": 0,
  "ComplementOrganisation": null
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/selection/$metadata#Convocation/$entity",
  "Id": 2758079,
  "Nom": "",
  "Code": "",
  "CandidatId": 2159126,
  "SessionId": 2300634,
  "ConcoursId": 2079762,
  "Date": null,
  "DateOral": null,
  "DateEnvoi": null,
  "Creneau": null,
  "CreneauOral": null,
  "Moyenne": 0,
  "ComplementOrganisation": null
}
```

:::

## Supprimer une convocation

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/Convocation/2758079 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
