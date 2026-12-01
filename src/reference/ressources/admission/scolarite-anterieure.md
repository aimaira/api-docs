# Scolarité antérieure

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

## Récupérer une scolarité antérieure avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Scolarite/2829177 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Scolarite/$entity",
  "Id": 2829177,
  "value": []
}
```

:::

## Créer une scolarité antérieure

### Champs particuliers

#### `Fin`

Date de fin de la scolarité. Vide si la scolarité est en cours.

#### `ResultatAcademiqueId`

Identifiant de la note contenant les résultats académiques. Le texte de la note est au format JSON. Voir [Note](/reference/ressources/core/note).

### Données obligatoires

- `DossierId`, identifiant du dossier de candidature *(voir [Dossier de candidature](/reference/ressources/admission/dossier))*

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Scolarite \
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
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Scolarite/$entity",
  "Id": 2829177,
  "value": [],
  "DossierId": 2460967,
  "Debut": "2026-09-01T08:00:00+02:00",
  "Fin": "2026-09-01T10:00:00+02:00"
}
```

:::

## Modifier une scolarité antérieure

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Scolarite/2829177 \
  --request PUT \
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
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Scolarite/$entity",
  "Id": 2829177,
  "value": [],
  "DossierId": 2460967,
  "Debut": "2026-09-01T08:00:00+02:00",
  "Fin": "2026-09-01T10:00:00+02:00"
}
```

:::

## Supprimer une scolarité antérieure

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Scolarite/2829177 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
