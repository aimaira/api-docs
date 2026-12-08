# Ouverture

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

## Récupérer une ouverture avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Ouverture/2868876 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Ouverture/$entity",
  "Id": 2868876,
  "Nom": "",
  "Code": "",
  "DossierId": 0,
  "Debut": null,
  "Fin": null,
  "Objet": "",
  "MissionsId": 0
}
```

:::

## Créer une ouverture

### Données obligatoires

- `DossierId`, identifiant du dossier de candidature *(voir [Dossier de candidature](/reference/ressources/admission/dossier))*

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Ouverture \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "DossierId": 2460967,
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
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Ouverture/$entity",
  "Id": 2868876,
  "Nom": "",
  "Code": "",
  "DossierId": 2460967,
  "Debut": "2026-09-01T08:00:00+02:00",
  "Fin": "2026-09-01T10:00:00+02:00",
  "Objet": "",
  "MissionsId": 0
}
```

:::

## Modifier une ouverture

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Ouverture/2868876 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "",
  "Code": "",
  "DossierId": 2460967,
  "Debut": "2026-09-01T08:00:00+02:00",
  "Fin": "2026-09-01T10:00:00+02:00",
  "Objet": "",
  "MissionsId": 0
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Ouverture/$entity",
  "Id": 2868876,
  "Nom": "",
  "Code": "",
  "DossierId": 2460967,
  "Debut": "2026-09-01T08:00:00+02:00",
  "Fin": "2026-09-01T10:00:00+02:00",
  "Objet": "",
  "MissionsId": 0
}
```

:::

## Supprimer une ouverture

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Ouverture/2868876 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
