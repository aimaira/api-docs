# Échéance d’apprentissage d’une convention

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

::: info À savoir

La liste exige un filtre sur la convention (`$filter=ConventionId eq 1234567`) ; sans ce filtre, la requête est refusée (HTTP 400).

:::

## Lister les échéances d’apprentissage des conventions

::: code-group

```bash [cURL]
curl 'https://myapi.aimaira.net/GraphV1/EcheanceApprentissageConvention?$filter=ConventionId%20eq%202143455' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#EcheanceApprentissageConvention",
  "value": [
    {
      "Id": 2048668,
      "Nom": "",
      "Code": "",
      "ConventionId": 0,
      "EntrepriseId": 0,
      "OPCAId": 0,
      "Montant": 0,
      "Pourcentage": 0,
      "Libelle": "",
      "NumeroFacture": "",
      "Lettrage": "",
      "Date": null,
      "NoteId": 0,
      "RefPrestationId": 0,
      "RefPaiementId": 0,
      "Compte": "",
      "CodeAnalytique": "",
      "LibelleExterne": "",
      "CategoriePrestationId": 0,
      "PeriodeNom": "",
      "Source": "Aimaira",
      "Codification": "",
      "Numero": 0,
      "Nature": "None",
      "RefEcheanceLiee": 0
    }
  ]
}
```

:::

## Récupérer une échéance d’apprentissage d’une convention avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/EcheanceApprentissageConvention/2048668 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#EcheanceApprentissageConvention/$entity",
  "Id": 2048668,
  "Nom": "",
  "Code": "",
  "ConventionId": 0,
  "EntrepriseId": 0,
  "OPCAId": 0,
  "Montant": 0,
  "Pourcentage": 0,
  "Libelle": "",
  "NumeroFacture": "",
  "Lettrage": "",
  "Date": null,
  "NoteId": 0,
  "RefPrestationId": 0,
  "RefPaiementId": 0,
  "Compte": "",
  "CodeAnalytique": "",
  "LibelleExterne": "",
  "CategoriePrestationId": 0,
  "PeriodeNom": "",
  "Source": "Aimaira",
  "Codification": "",
  "Numero": 0,
  "Nature": "None",
  "RefEcheanceLiee": 0
}
```

:::

## Créer une échéance d’apprentissage d’une convention

### Champs particuliers

#### `OPCAId`

Identifiant de l'organisme financeur facturé, pour une échéance due par l'organisme financeur. Si l'organisme indiqué est une antenne, le serveur le remplace par l'organisme de facturation dont elle dépend. Voir [Organisme financeur](/reference/ressources/relation-entreprise/organisme-financeur).

#### `Date`

Date de l'échéance. À la création, la période de l'échéance (`PeriodeNom`) est déduite de cette date si elle ne correspond pas à une période d'inscription de l'apprenant.

#### `RefPrestationId`

Identifiant de la prestation de facturation générée pour l'échéance. Non renseigné par l'API et ignoré en écriture.

#### `RefPaiementId`

Identifiant du paiement rattaché à l'échéance. Non renseigné par l'API et ignoré en écriture.

#### `PeriodeNom`

Nom de la période (année scolaire) de l'échéance, par exemple `2023/2024`. À la création, s'il ne correspond pas à une période d'inscription de l'apprenant, le serveur le remplace par la période qui contient la date de l'échéance et l'indique dans un commentaire de la convention.

#### `RefEcheanceLiee`

Identifiant de l'échéance liée. Non renseigné par l'API et ignoré en écriture.

### Données obligatoires

- `ConventionId`, identifiant de la convention *(voir [Convention](/reference/ressources/relation-entreprise/convention))*
- `Date`, date de l'échéance
- `Compte`, compte comptable de l'échéance

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/EcheanceApprentissageConvention \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "ConventionId": 2143455,
  "Date": "2026-09-01T08:00:00+02:00",
  "Compte": "texte"
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#EcheanceApprentissageConvention/$entity",
  "Id": 2048668,
  "Nom": "",
  "Code": "",
  "ConventionId": 2143455,
  "EntrepriseId": 0,
  "OPCAId": 2106275,
  "Montant": 0,
  "Pourcentage": 0,
  "Libelle": "",
  "NumeroFacture": "",
  "Lettrage": "",
  "Date": "2026-09-01T08:00:00+02:00",
  "NoteId": 0,
  "RefPrestationId": 0,
  "RefPaiementId": 0,
  "Compte": "texte",
  "CodeAnalytique": "",
  "LibelleExterne": "",
  "CategoriePrestationId": 0,
  "PeriodeNom": "",
  "Source": "Aimaira",
  "Codification": "",
  "Numero": 0,
  "Nature": "None",
  "RefEcheanceLiee": 0
}
```

:::

## Modifier une échéance d’apprentissage d’une convention

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/EcheanceApprentissageConvention/2048668 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "",
  "Code": "",
  "ConventionId": 2143455,
  "EntrepriseId": 0,
  "OPCAId": 2106275,
  "Montant": 0,
  "Pourcentage": 0,
  "Libelle": "",
  "NumeroFacture": "",
  "Lettrage": "",
  "Date": "2026-09-01T08:00:00+02:00",
  "NoteId": 0,
  "RefPrestationId": 0,
  "RefPaiementId": 0,
  "Compte": "texte",
  "CodeAnalytique": "",
  "LibelleExterne": "",
  "CategoriePrestationId": 0,
  "PeriodeNom": "",
  "Source": "Aimaira",
  "Codification": "",
  "Numero": 0,
  "Nature": "None",
  "RefEcheanceLiee": 0
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#EcheanceApprentissageConvention/$entity",
  "Id": 2048668,
  "Nom": "",
  "Code": "",
  "ConventionId": 2143455,
  "EntrepriseId": 0,
  "OPCAId": 2106275,
  "Montant": 0,
  "Pourcentage": 0,
  "Libelle": "",
  "NumeroFacture": "",
  "Lettrage": "",
  "Date": "2026-09-01T08:00:00+02:00",
  "NoteId": 0,
  "RefPrestationId": 0,
  "RefPaiementId": 0,
  "Compte": "texte",
  "CodeAnalytique": "",
  "LibelleExterne": "",
  "CategoriePrestationId": 0,
  "PeriodeNom": "",
  "Source": "Aimaira",
  "Codification": "",
  "Numero": 0,
  "Nature": "None",
  "RefEcheanceLiee": 0
}
```

:::

## Supprimer une échéance d’apprentissage d’une convention

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/EcheanceApprentissageConvention/2048668 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
