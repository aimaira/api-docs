# Période de convention

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

::: info À savoir

La liste n'est renvoyée que filtrée sur une convention (`$filter=ConventionId eq 1234567`) ; sans ce filtre, elle est vide.

:::

## Lister les périodes de convention

::: code-group

```bash [cURL]
curl 'https://myapi.aimaira.net/GraphV1/PeriodeConvention?$filter=ConventionId%20eq%202143455' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#PeriodeConvention",
  "value": [
    {
      "Id": 2559052,
      "Nom": "",
      "Code": "",
      "ConventionId": 0,
      "AdresseId": 0,
      "TempsTravailHebdomadaire": 0,
      "DateDebut": null,
      "DateFin": null,
      "NoteId": 0,
      "NomEtablissement": null,
      "SiretEtablissement": null
    }
  ]
}
```

:::

## Récupérer une période de convention avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/PeriodeConvention/2559052 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#PeriodeConvention/$entity",
  "Id": 2559052,
  "Nom": "",
  "Code": "",
  "ConventionId": 0,
  "AdresseId": 0,
  "TempsTravailHebdomadaire": 0,
  "DateDebut": null,
  "DateFin": null,
  "NoteId": 0,
  "NomEtablissement": null,
  "SiretEtablissement": null
}
```

:::

## Créer une période de convention

### Données obligatoires

- `ConventionId`, identifiant de la convention
- `DateDebut`, date de début de la période
- `DateFin`, date de fin de la période

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/PeriodeConvention \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "ConventionId": 2143455,
  "DateDebut": "2026-09-01T08:00:00+02:00",
  "DateFin": "2026-09-01T10:00:00+02:00"
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#PeriodeConvention/$entity",
  "Id": 2559052,
  "Nom": "",
  "Code": "",
  "ConventionId": 2143455,
  "AdresseId": 0,
  "TempsTravailHebdomadaire": 0,
  "DateDebut": "2026-09-01T08:00:00+02:00",
  "DateFin": "2026-09-01T10:00:00+02:00",
  "NoteId": 0,
  "NomEtablissement": null,
  "SiretEtablissement": null
}
```

:::

## Modifier une période de convention

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/PeriodeConvention/2559052 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "",
  "Code": "",
  "ConventionId": 2143455,
  "AdresseId": 0,
  "TempsTravailHebdomadaire": 0,
  "DateDebut": "2026-09-01T08:00:00+02:00",
  "DateFin": "2026-09-01T10:00:00+02:00",
  "NoteId": 0,
  "NomEtablissement": null,
  "SiretEtablissement": null
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#PeriodeConvention/$entity",
  "Id": 2559052,
  "Nom": "",
  "Code": "",
  "ConventionId": 2143455,
  "AdresseId": 0,
  "TempsTravailHebdomadaire": 0,
  "DateDebut": "2026-09-01T08:00:00+02:00",
  "DateFin": "2026-09-01T10:00:00+02:00",
  "NoteId": 0,
  "NomEtablissement": null,
  "SiretEtablissement": null
}
```

:::

## Supprimer une période de convention

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/PeriodeConvention/2559052 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
