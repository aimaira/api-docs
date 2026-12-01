# Période d’un parcours

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

## Récupérer une période d’un parcours avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/ParcoursPeriode/1234567 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#ParcoursPeriode/$entity",
  "Id": 1234567,
  "Nom": "",
  "Code": "",
  "ParcoursId": 0,
  "PeriodeId": 0,
  "AnneeScolaire": 0,
  "LibellePeriode": "",
  "Debut": null,
  "Fin": null,
  "LibellePeriodeSpecifique": "",
  "SpecialiteId": 0
}
```

:::

## Créer une période d’un parcours

### Champs particuliers

#### `LibellePeriodeSpecifique`

Dates propres au parcours, au format `dd/MM/yyyy - dd/MM/yyyy`, quand elles diffèrent de celles de la période. Calculé par le serveur ; vide si les dates sont celles de la période. Lecture seule.

### Données obligatoires

- `ParcoursId`, identifiant du parcours auquel la période appartient *(voir [Parcours](/reference/ressources/inscription/parcours))*
- `Debut`, date de début de la période dans le parcours
- `Fin`, date de fin de la période dans le parcours

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/ParcoursPeriode \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "ParcoursId": 1234567,
  "Debut": "2026-09-01T00:00:00+02:00",
  "Fin": "2026-09-01T00:00:00+02:00"
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#ParcoursPeriode/$entity",
  "Id": 1234567,
  "Nom": "",
  "Code": "",
  "ParcoursId": 1234567,
  "PeriodeId": 0,
  "AnneeScolaire": 0,
  "LibellePeriode": "",
  "Debut": "2026-09-01T00:00:00+02:00",
  "Fin": "2026-09-01T00:00:00+02:00",
  "LibellePeriodeSpecifique": "",
  "SpecialiteId": 0
}
```

:::

## Modifier une période d’un parcours

Comme pour toute autre mise à jour de données, [cette mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees) s’applique.

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/ParcoursPeriode/1234567 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "ParcoursId": 1234567,
  "Debut": "2026-09-01T00:00:00+02:00",
  "Fin": "2026-09-01T00:00:00+02:00"
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#ParcoursPeriode/$entity",
  "Id": 1234567,
  "Nom": "",
  "Code": "",
  "ParcoursId": 1234567,
  "PeriodeId": 0,
  "AnneeScolaire": 0,
  "LibellePeriode": "",
  "Debut": "2026-09-01T00:00:00+02:00",
  "Fin": "2026-09-01T00:00:00+02:00",
  "LibellePeriodeSpecifique": "",
  "SpecialiteId": 0
}
```

:::

## Supprimer une période d’un parcours

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/ParcoursPeriode/1234567 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
