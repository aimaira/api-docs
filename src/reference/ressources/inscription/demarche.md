# Démarche

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

## Récupérer une démarche avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Demarche/2122172 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Demarche/$entity",
  "Id": 2122172,
  "Nom": "",
  "Code": "",
  "ApprenantId": null,
  "TypeDemarcheId": null,
  "EtatDemarcheId": null,
  "Date": null,
  "DateValidation": null,
  "Debut": null,
  "Fin": null,
  "Fichier": null,
  "TypeFichier": null,
  "RefId": null
}
```

:::

## Créer une démarche

### Champs particuliers

#### `TypeFichier`

Nature de la pièce justificative. Valeurs utilisées : `Visa`, `CarteSejour`, `Nationalite`, `Recepisse`.

### Données obligatoires

- `ApprenantId`, identifiant de l'apprenant concerné *(voir [Apprenant](/reference/ressources/inscription/apprenant))*
- `TypeDemarcheId`, identifiant du type de démarche *(voir [Type de démarche](/reference/ressources/inscription/type-de-demarche))*

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Demarche \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "ApprenantId": 2434719,
  "TypeDemarcheId": 2278921,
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
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Demarche/$entity",
  "Id": 2122172,
  "Nom": "",
  "Code": "",
  "ApprenantId": 2434719,
  "TypeDemarcheId": 2278921,
  "EtatDemarcheId": null,
  "Date": null,
  "DateValidation": null,
  "Debut": "2026-09-01T08:00:00+02:00",
  "Fin": "2026-09-01T10:00:00+02:00",
  "Fichier": null,
  "TypeFichier": null,
  "RefId": null
}
```

:::

## Modifier une démarche

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Demarche/2122172 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "",
  "Code": "",
  "ApprenantId": 2434719,
  "TypeDemarcheId": 2278921,
  "EtatDemarcheId": null,
  "Date": null,
  "DateValidation": null,
  "Debut": "2026-09-01T08:00:00+02:00",
  "Fin": "2026-09-01T10:00:00+02:00",
  "Fichier": null,
  "TypeFichier": null,
  "RefId": null
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Demarche/$entity",
  "Id": 2122172,
  "Nom": "",
  "Code": "",
  "ApprenantId": 2434719,
  "TypeDemarcheId": 2278921,
  "EtatDemarcheId": null,
  "Date": null,
  "DateValidation": null,
  "Debut": "2026-09-01T08:00:00+02:00",
  "Fin": "2026-09-01T10:00:00+02:00",
  "Fichier": null,
  "TypeFichier": null,
  "RefId": null
}
```

:::

## Supprimer une démarche

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Demarche/2122172 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
