# Échéance de convention

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

## Lister les échéances de convention

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/EcheanceConvention \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#EcheanceConvention",
  "value": [
    {
      "Id": 1234567,
      "Nom": "",
      "Code": "",
      "ConventionId": 0,
      "EntrepriseId": 0,
      "OPCAId": 0,
      "NbHeureTheorique": 0,
      "NbHeureReelle": 0,
      "Taux": 0,
      "Date": null,
      "NoteId": 0,
      "RefPrestationId": 0,
      "RefPaiementId": 0,
      "Compte": "",
      "CodeAnalytique": "",
      "DureeAbsence": 0,
      "TauxAbsence": 0,
      "FactureAbsence": "",
      "RefPrestationAbsenceId": 0,
      "RefPaiementAbsenceId": 0,
      "CompteAbsence": "",
      "CodeAnalytiqueAbsence": "",
      "NoteAbsenceId": 0,
      "Libelle": "",
      "LibelleExterne": "",
      "CategoriePrestationId": 0,
      "PeriodeNom": "",
      "RefEcheanceLiee": 0
    }
  ]
}
```

:::

## Récupérer une échéance de convention avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/EcheanceConvention/1234567 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#EcheanceConvention/$entity",
  "Id": 1234567,
  "Nom": "",
  "Code": "",
  "ConventionId": 0,
  "EntrepriseId": 0,
  "OPCAId": 0,
  "NbHeureTheorique": 0,
  "NbHeureReelle": 0,
  "Taux": 0,
  "Date": null,
  "NoteId": 0,
  "RefPrestationId": 0,
  "RefPaiementId": 0,
  "Compte": "",
  "CodeAnalytique": "",
  "DureeAbsence": 0,
  "TauxAbsence": 0,
  "FactureAbsence": "",
  "RefPrestationAbsenceId": 0,
  "RefPaiementAbsenceId": 0,
  "CompteAbsence": "",
  "CodeAnalytiqueAbsence": "",
  "NoteAbsenceId": 0,
  "Libelle": "",
  "LibelleExterne": "",
  "CategoriePrestationId": 0,
  "PeriodeNom": "",
  "RefEcheanceLiee": 0
}
```

:::

## Créer une échéance de convention

### Champs particuliers

#### `OPCAId`

Identifiant de l'organisme financeur facturé, pour une échéance due par l'organisme financeur. Si l'organisme indiqué est une antenne, le serveur le remplace par l'organisme de facturation dont elle dépend. Voir [Organisme financeur](/reference/ressources/relation-entreprise/organisme-financeur).

#### `Taux`

Taux horaire facturé, en euros. Le montant de l'échéance vaut `NbHeureReelle` × `Taux`.

#### `RefPrestationId`

Identifiant de la prestation de facturation générée pour l'échéance. Non renseigné par l'API et ignoré en écriture.

#### `RefPaiementId`

Identifiant du paiement rattaché à l'échéance. Non renseigné par l'API et ignoré en écriture.

#### `PeriodeNom`

Nom de la période (année scolaire) de l'échéance, par exemple `2023/2024`. À la création, s'il ne correspond pas à une période d'inscription de l'apprenant, le serveur le remplace par la période qui contient la date de l'échéance.

#### `RefEcheanceLiee`

Identifiant de l'échéance liée. Non renseigné par l'API et ignoré en écriture.

### Données obligatoires

- `ConventionId`, identifiant de la convention *(voir [Convention](/reference/ressources/relation-entreprise/convention))*
- `Date`, date de l'échéance
- `Compte`, compte comptable de l'échéance

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/EcheanceConvention \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "ConventionId": 1234567,
  "Date": "2026-09-01T00:00:00+02:00",
  "Compte": "texte"
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#EcheanceConvention/$entity",
  "Id": 1234567,
  "Nom": "",
  "Code": "",
  "ConventionId": 1234567,
  "EntrepriseId": 0,
  "OPCAId": 0,
  "NbHeureTheorique": 0,
  "NbHeureReelle": 0,
  "Taux": 0,
  "Date": "2026-09-01T00:00:00+02:00",
  "NoteId": 0,
  "RefPrestationId": 0,
  "RefPaiementId": 0,
  "Compte": "texte",
  "CodeAnalytique": "",
  "DureeAbsence": 0,
  "TauxAbsence": 0,
  "FactureAbsence": "",
  "RefPrestationAbsenceId": 0,
  "RefPaiementAbsenceId": 0,
  "CompteAbsence": "",
  "CodeAnalytiqueAbsence": "",
  "NoteAbsenceId": 0,
  "Libelle": "",
  "LibelleExterne": "",
  "CategoriePrestationId": 0,
  "PeriodeNom": "",
  "RefEcheanceLiee": 0
}
```

:::

## Modifier une échéance de convention

Comme pour toute autre mise à jour de données, [cette mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees) s’applique.

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/EcheanceConvention/1234567 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "ConventionId": 1234567,
  "Date": "2026-09-01T00:00:00+02:00",
  "Compte": "texte"
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#EcheanceConvention/$entity",
  "Id": 1234567,
  "Nom": "",
  "Code": "",
  "ConventionId": 1234567,
  "EntrepriseId": 0,
  "OPCAId": 0,
  "NbHeureTheorique": 0,
  "NbHeureReelle": 0,
  "Taux": 0,
  "Date": "2026-09-01T00:00:00+02:00",
  "NoteId": 0,
  "RefPrestationId": 0,
  "RefPaiementId": 0,
  "Compte": "texte",
  "CodeAnalytique": "",
  "DureeAbsence": 0,
  "TauxAbsence": 0,
  "FactureAbsence": "",
  "RefPrestationAbsenceId": 0,
  "RefPaiementAbsenceId": 0,
  "CompteAbsence": "",
  "CodeAnalytiqueAbsence": "",
  "NoteAbsenceId": 0,
  "Libelle": "",
  "LibelleExterne": "",
  "CategoriePrestationId": 0,
  "PeriodeNom": "",
  "RefEcheanceLiee": 0
}
```

:::

## Supprimer une échéance de convention

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/EcheanceConvention/1234567 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
