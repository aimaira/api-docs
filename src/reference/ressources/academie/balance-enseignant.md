# Balance enseignant

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

## Récupérer une balance enseignant avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/BalanceEnseignant/2146975 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#BalanceEnseignant/$entity",
  "Id": 2146975,
  "Nom": "",
  "Code": "",
  "Quantite": 0,
  "MontantUnitaire": 0,
  "MontantUnitaireHT": 0,
  "TauxTVA": 0,
  "Montant": 0,
  "MontantCredit": 0,
  "MontantDebit": 0,
  "MontantTVA": 0,
  "Date": null,
  "CreditON": false,
  "PaiementON": false,
  "RejetON": false,
  "OperationId": null,
  "libelleOperation": "Null",
  "EchuON": false,
  "Compte": "",
  "CompteC": "",
  "CompteD": "",
  "CodeAnalytique": "",
  "Detail": "",
  "EnseignantId": 0,
  "SessionExportVirementId": 0,
  "SessionExportComptaId": 0,
  "Facture": "",
  "MailId": 0,
  "MandatSEPAId": 0,
  "TypePaiementId": 0,
  "TypePrestationRHId": 0,
  "EstGele": false,
  "RefBalanceLiee": 0,
  "PeriodeId": 0
}
```

:::

## Créer une balance enseignant

### Champs particuliers

#### `Quantite`

Quantité de l'écriture. Doit être différente de 0.

#### `MontantUnitaire`

Montant unitaire TTC. Renseigner `MontantUnitaire` ou `MontantUnitaireHT` : l'autre est calculé avec `TauxTVA`. Le montant unitaire HT obtenu doit être différent de 0.

#### `MontantUnitaireHT`

Montant unitaire HT. Renseigner `MontantUnitaire` ou `MontantUnitaireHT` : l'autre est calculé avec `TauxTVA`. Le montant unitaire HT obtenu doit être différent de 0.

#### `TauxTVA`

Taux de TVA appliqué. Exprimé en fraction (`0.2` pour 20 %) ; doit être positif ou nul.

#### `Montant`

Montant TTC de l'écriture : positif au crédit, négatif au débit. Calculé par le serveur. Lecture seule.

#### `MontantCredit`

Montant TTC au crédit (0 pour une écriture au débit). Calculé par le serveur. Lecture seule.

#### `MontantDebit`

Montant TTC au débit (0 pour une écriture au crédit). Calculé par le serveur. Lecture seule.

#### `MontantTVA`

Montant unitaire de TVA. Calculé par le serveur. Lecture seule.

#### `CreditON`

Indique si l'écriture est au crédit de l'enseignant (paiement ou avoir). Avec `PaiementON`, détermine l'opération : facture (non, non), avoir (oui, non), paiement (oui, oui), remboursement (non, oui).

#### `PaiementON`

Indique si l'écriture est un mouvement de paiement (paiement, remboursement ou rejet). Avec `CreditON`, détermine l'opération : facture (non, non), avoir (oui, non), paiement (oui, oui), remboursement (non, oui).

#### `OperationId`

Identifiant de l'opération de l'écriture. Jamais renseigné par l'API. Lecture seule.

#### `libelleOperation`

Libellé de l'opération : `Facture`, `Paiement`, `Avoir`, `Remboursement` ou `Rejet`. Déduit de `CreditON` et `PaiementON`. Lecture seule.

#### `CompteC`

Compte crédité : code de l'enseignant pour un paiement, sinon `Compte`. Calculé par le serveur. Lecture seule.

#### `CompteD`

Compte débité : `Compte` pour un paiement, sinon code de l'enseignant. Calculé par le serveur. Lecture seule.

#### `SessionExportVirementId`

Identifiant de l'export de virements qui a inclus l'écriture. Une écriture rattachée à un export (virements ou comptable) est gelée. Voir [Export de virements](/reference/ressources/academie/export-de-virements).

#### `SessionExportComptaId`

Identifiant de l'export comptable qui a inclus l'écriture. Une écriture rattachée à un export (virements ou comptable) est gelée. Voir [Export comptable](/reference/ressources/finance/export-comptable).

#### `TypePaiementId`

Identifiant du type de paiement, pour un mouvement de paiement. `TypePaiementId` ou `TypePrestationRHId` doit être renseigné à la création. Voir [Type de paiement](/reference/ressources/finance/type-de-paiement).

#### `TypePrestationRHId`

Identifiant du type de prestation RH, pour une prestation à payer. `TypePaiementId` ou `TypePrestationRHId` doit être renseigné à la création. Voir [Type de prestation RH](/reference/ressources/academie/type-de-prestation-rh).

#### `EstGele`

Indique si l'écriture est gelée parce qu'elle figure dans un export de virements ou un export comptable. Calculé par le serveur. Lecture seule.

### Données obligatoires

- `Quantite`, quantité de l'écriture
- `Date`, date de l'écriture

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/BalanceEnseignant \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "Quantite": 10,
  "Date": "2026-09-01T08:00:00+02:00"
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#BalanceEnseignant/$entity",
  "Id": 2146975,
  "Nom": "",
  "Code": "",
  "Quantite": 10,
  "MontantUnitaire": 0,
  "MontantUnitaireHT": 0,
  "TauxTVA": 0,
  "Montant": 0,
  "MontantCredit": 0,
  "MontantDebit": 0,
  "MontantTVA": 0,
  "Date": "2026-09-01T08:00:00+02:00",
  "CreditON": false,
  "PaiementON": false,
  "RejetON": false,
  "OperationId": null,
  "libelleOperation": "Null",
  "EchuON": false,
  "Compte": "",
  "CompteC": "",
  "CompteD": "",
  "CodeAnalytique": "",
  "Detail": "",
  "EnseignantId": 0,
  "SessionExportVirementId": 0,
  "SessionExportComptaId": 0,
  "Facture": "",
  "MailId": 0,
  "MandatSEPAId": 0,
  "TypePaiementId": 0,
  "TypePrestationRHId": 0,
  "EstGele": false,
  "RefBalanceLiee": 0,
  "PeriodeId": 0
}
```

:::

## Modifier une balance enseignant

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/BalanceEnseignant/2146975 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "",
  "Code": "",
  "Quantite": 10,
  "MontantUnitaire": 0,
  "MontantUnitaireHT": 0,
  "TauxTVA": 0,
  "Date": "2026-09-01T08:00:00+02:00",
  "CreditON": false,
  "PaiementON": false,
  "RejetON": false,
  "EchuON": false,
  "Compte": "",
  "CodeAnalytique": "",
  "Detail": "",
  "EnseignantId": 0,
  "SessionExportVirementId": 0,
  "SessionExportComptaId": 0,
  "Facture": "",
  "MailId": 0,
  "MandatSEPAId": 0,
  "TypePaiementId": 0,
  "TypePrestationRHId": 0,
  "RefBalanceLiee": 0,
  "PeriodeId": 0
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#BalanceEnseignant/$entity",
  "Id": 2146975,
  "Nom": "",
  "Code": "",
  "Quantite": 10,
  "MontantUnitaire": 0,
  "MontantUnitaireHT": 0,
  "TauxTVA": 0,
  "Montant": 0,
  "MontantCredit": 0,
  "MontantDebit": 0,
  "MontantTVA": 0,
  "Date": "2026-09-01T08:00:00+02:00",
  "CreditON": false,
  "PaiementON": false,
  "RejetON": false,
  "OperationId": null,
  "libelleOperation": "Null",
  "EchuON": false,
  "Compte": "",
  "CompteC": "",
  "CompteD": "",
  "CodeAnalytique": "",
  "Detail": "",
  "EnseignantId": 0,
  "SessionExportVirementId": 0,
  "SessionExportComptaId": 0,
  "Facture": "",
  "MailId": 0,
  "MandatSEPAId": 0,
  "TypePaiementId": 0,
  "TypePrestationRHId": 0,
  "EstGele": false,
  "RefBalanceLiee": 0,
  "PeriodeId": 0
}
```

:::

## Supprimer une balance enseignant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/BalanceEnseignant/2146975 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
