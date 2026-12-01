# Démarche

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

## Récupérer une démarche avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Demarche/1234567 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Demarche/$entity",
  "Id": 1234567,
  "Nom": "",
  "Code": "",
  "ApprenantId": 0,
  "TypeDemarcheId": 0,
  "EtatDemarcheId": 0,
  "Date": null,
  "DateValidation": null,
  "Debut": null,
  "Fin": null,
  "Fichier": "00000000-0000-0000-0000-000000000000",
  "TypeFichier": "",
  "RefId": 0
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
  "ApprenantId": 1234567,
  "TypeDemarcheId": 1234567
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Demarche/$entity",
  "Id": 1234567,
  "Nom": "",
  "Code": "",
  "ApprenantId": 1234567,
  "TypeDemarcheId": 1234567,
  "EtatDemarcheId": 0,
  "Date": null,
  "DateValidation": null,
  "Debut": null,
  "Fin": null,
  "Fichier": "00000000-0000-0000-0000-000000000000",
  "TypeFichier": "",
  "RefId": 0
}
```

:::

## Modifier une démarche

Comme pour toute autre mise à jour de données, [cette mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees) s’applique.

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Demarche/1234567 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "ApprenantId": 1234567,
  "TypeDemarcheId": 1234567
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Demarche/$entity",
  "Id": 1234567,
  "Nom": "",
  "Code": "",
  "ApprenantId": 1234567,
  "TypeDemarcheId": 1234567,
  "EtatDemarcheId": 0,
  "Date": null,
  "DateValidation": null,
  "Debut": null,
  "Fin": null,
  "Fichier": "00000000-0000-0000-0000-000000000000",
  "TypeFichier": "",
  "RefId": 0
}
```

:::

## Supprimer une démarche

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Demarche/1234567 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
