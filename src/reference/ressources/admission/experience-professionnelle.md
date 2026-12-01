# Expérience professionnelle

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

## Récupérer une expérience professionnelle avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/ExperienceProfessionnelle/2545937 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#ExperienceProfessionnelle/$entity",
  "Id": 2545937,
  "Nom": "",
  "Code": "",
  "DossierId": 0,
  "Debut": null,
  "Fin": null,
  "Position": "",
  "Entreprise": "",
  "MissionsId": 0,
  "TypeEmploiId": 0,
  "PaysId": 0,
  "Mois": null,
  "Internationale": false
}
```

:::

## Créer une expérience professionnelle

### Champs particuliers

#### `Mois`

Durée de l'expérience, en mois. Lecture seule.

#### `Internationale`

Vrai quand le pays de l'expérience (`PaysId`) ne correspond à aucune des nationalités du candidat. Lecture seule.

### Données obligatoires

- `DossierId`, identifiant du dossier de candidature *(voir [Dossier de candidature](/reference/ressources/admission/dossier))*
- `Entreprise`, nom de l'entreprise

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/ExperienceProfessionnelle \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "DossierId": 2460967,
  "Debut": "2026-09-01T08:00:00+02:00",
  "Fin": "2026-09-01T10:00:00+02:00",
  "Entreprise": "texte"
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#ExperienceProfessionnelle/$entity",
  "Id": 2545937,
  "Nom": "",
  "Code": "",
  "DossierId": 2460967,
  "Debut": "2026-09-01T08:00:00+02:00",
  "Fin": "2026-09-01T10:00:00+02:00",
  "Position": "",
  "Entreprise": "texte",
  "MissionsId": 0,
  "TypeEmploiId": 0,
  "PaysId": 0,
  "Mois": null,
  "Internationale": false
}
```

:::

## Modifier une expérience professionnelle

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/ExperienceProfessionnelle/2545937 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "",
  "Code": "",
  "DossierId": 2460967,
  "Debut": "2026-09-01T08:00:00+02:00",
  "Fin": "2026-09-01T10:00:00+02:00",
  "Position": "",
  "Entreprise": "texte",
  "MissionsId": 0,
  "TypeEmploiId": 0,
  "PaysId": 0
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#ExperienceProfessionnelle/$entity",
  "Id": 2545937,
  "Nom": "",
  "Code": "",
  "DossierId": 2460967,
  "Debut": "2026-09-01T08:00:00+02:00",
  "Fin": "2026-09-01T10:00:00+02:00",
  "Position": "",
  "Entreprise": "texte",
  "MissionsId": 0,
  "TypeEmploiId": 0,
  "PaysId": 0,
  "Mois": null,
  "Internationale": false
}
```

:::

## Supprimer une expérience professionnelle

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/ExperienceProfessionnelle/2545937 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
