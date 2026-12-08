# Période

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

## Lister les périodes

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Periode \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Periode",
  "value": [
    {
      "Id": 2529427,
      "Nom": "",
      "Code": "",
      "Debut": null,
      "Fin": null,
      "LibelleExterne": "",
      "EnCours": false
    }
  ]
}
```

:::

## Récupérer une période avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Periode/2529427 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Periode/$entity",
  "Id": 2529427,
  "Nom": "",
  "Code": "",
  "Debut": null,
  "Fin": null,
  "LibelleExterne": "",
  "EnCours": false
}
```

:::

## Créer une période

### Champs particuliers

#### `EnCours`

Calculé par le serveur : la période est en cours si elle couvre la date du jour plus trois mois. Lecture seule.

### Données obligatoires

- `Nom`, nom ou libellé de la ressource
- `Debut`, date de début de la période
- `Fin`, date de fin de la période

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Periode \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "Nom",
  "Debut": "2026-09-01T08:00:00+02:00",
  "Fin": "2026-09-01T10:00:00+02:00"
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Periode/$entity",
  "Id": 2529427,
  "Nom": "Nom",
  "Code": "",
  "Debut": "2026-09-01T08:00:00+02:00",
  "Fin": "2026-09-01T10:00:00+02:00",
  "LibelleExterne": "",
  "EnCours": false
}
```

:::

## Modifier une période

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Periode/2529427 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "Nom",
  "Code": "",
  "Debut": "2026-09-01T08:00:00+02:00",
  "Fin": "2026-09-01T10:00:00+02:00",
  "LibelleExterne": ""
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Periode/$entity",
  "Id": 2529427,
  "Nom": "Nom",
  "Code": "",
  "Debut": "2026-09-01T08:00:00+02:00",
  "Fin": "2026-09-01T10:00:00+02:00",
  "LibelleExterne": "",
  "EnCours": false
}
```

:::

## Supprimer une période

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Periode/2529427 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
