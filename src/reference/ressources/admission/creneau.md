# Créneau

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

## Lister les créneaux

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Creneau \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Creneau",
  "value": [
    {
      "Id": 2236212,
      "Nom": "",
      "Code": "",
      "Debut": null,
      "Ouvert": true,
      "EntiteJuridiqueId": 0,
      "PeriodeId": 0
    }
  ]
}
```

:::

## Récupérer un créneau avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Creneau/2236212 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Creneau/$entity",
  "Id": 2236212,
  "Nom": "",
  "Code": "",
  "Debut": null,
  "Ouvert": true,
  "EntiteJuridiqueId": 0,
  "PeriodeId": 0
}
```

:::

## Créer un créneau

### Champs particuliers

#### `Ouvert`

Indique si le créneau est ouvert. Vaut `true` par défaut : omis dans une modification, le créneau est rouvert.

### Données obligatoires

- `Nom`, nom ou libellé de la ressource
- `Debut`, date et heure de début du créneau
- `EntiteJuridiqueId`, identifiant du campus du créneau

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Creneau \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "Nom",
  "Debut": "2026-09-01T08:00:00+02:00",
  "EntiteJuridiqueId": 2064583
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Creneau/$entity",
  "Id": 2236212,
  "Nom": "Nom",
  "Code": "",
  "Debut": "2026-09-01T08:00:00+02:00",
  "Ouvert": true,
  "EntiteJuridiqueId": 2064583,
  "PeriodeId": 0
}
```

:::

## Modifier un créneau

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Creneau/2236212 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "Nom",
  "Code": "",
  "Debut": "2026-09-01T08:00:00+02:00",
  "Ouvert": true,
  "EntiteJuridiqueId": 2064583,
  "PeriodeId": 0
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Creneau/$entity",
  "Id": 2236212,
  "Nom": "Nom",
  "Code": "",
  "Debut": "2026-09-01T08:00:00+02:00",
  "Ouvert": true,
  "EntiteJuridiqueId": 2064583,
  "PeriodeId": 0
}
```

:::

## Supprimer un créneau

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Creneau/2236212 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
