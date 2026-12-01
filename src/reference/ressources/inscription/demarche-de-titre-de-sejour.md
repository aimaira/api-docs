# Démarche de titre de séjour

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

## Récupérer une démarche de titre de séjour avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/DemarcheTitreSejour/1234567 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#DemarcheTitreSejour/$entity",
  "Id": 1234567,
  "Nom": "",
  "Code": "",
  "TypeDemarcheInitialeId": 0,
  "DetailDemarcheInitialeId": 0,
  "EtatDemarcheId": 0,
  "ApprenantId": 0,
  "NumeroEtranger": "",
  "DateDemarche": null,
  "DateValidation": null,
  "DocumentInitial": "00000000-0000-0000-0000-000000000000",
  "DocumentInitialDebut": null,
  "DocumentInitialFin": null,
  "DocumentInitialValide": false,
  "DocumentCPAM": "00000000-0000-0000-0000-000000000000",
  "DocumentCPAM2": "00000000-0000-0000-0000-000000000000",
  "DocumentCPAM2Valide": false,
  "DocumentCPAMValide": false,
  "DetailDocumentCPAMId": 0,
  "DetailDocumentCPAM2Id": 0,
  "DocumentAttestationVisa": "00000000-0000-0000-0000-000000000000",
  "DocumentAttestationVisaValide": false,
  "DetailAttestationVisaId": 0,
  "DepotPrefecture": null,
  "RendezVousPrefecture": null,
  "RendezVousConfirme": false,
  "DetailDossierPrefectureId": 0,
  "Recepisse": "00000000-0000-0000-0000-000000000000",
  "RecepisseDebut": null,
  "RecepisseFin": null,
  "DetailRecepisseId": 0,
  "RecepisseValide": false,
  "DecisionFavorable": "00000000-0000-0000-0000-000000000000",
  "DecisionFavorableDebut": null,
  "DecisionFavorableFin": null,
  "DetailDecisionFavorableId": 0,
  "DecisionFavorableValide": false,
  "MiseADispoCarte": null,
  "PrixCarte": 0,
  "CarteSejour": "00000000-0000-0000-0000-000000000000",
  "CarteSejourDebut": null,
  "CarteSejourFin": null,
  "DetailCarteSejourId": 0,
  "CarteSejourValide": false,
  "PaysNationaliteId": 0,
  "UploadCPAMOuvert": false,
  "UploadCPAM2Ouvert": false,
  "UploadAttestationVisaOuvert": false,
  "UploadRecepisseOuvert": false,
  "UploadDecisionFavorableOuvert": false,
  "UploadCarteSejourOuvert": false,
  "TypeDossierPrefectureId": 0,
  "PrefectureId": 0,
  "ConfirmationDepot": "00000000-0000-0000-0000-000000000000",
  "ConfirmationDepotValide": false,
  "UploadConfirmationDepotOuvert": false
}
```

:::

## Créer une démarche de titre de séjour

### Données obligatoires

- `ApprenantId`, identifiant de l'apprenant concerné *(voir [Apprenant](/reference/ressources/inscription/apprenant))*

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/DemarcheTitreSejour \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "ApprenantId": 1234567
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#DemarcheTitreSejour/$entity",
  "Id": 1234567,
  "Nom": "",
  "Code": "",
  "TypeDemarcheInitialeId": 0,
  "DetailDemarcheInitialeId": 0,
  "EtatDemarcheId": 0,
  "ApprenantId": 1234567,
  "NumeroEtranger": "",
  "DateDemarche": null,
  "DateValidation": null,
  "DocumentInitial": "00000000-0000-0000-0000-000000000000",
  "DocumentInitialDebut": null,
  "DocumentInitialFin": null,
  "DocumentInitialValide": false,
  "DocumentCPAM": "00000000-0000-0000-0000-000000000000",
  "DocumentCPAM2": "00000000-0000-0000-0000-000000000000",
  "DocumentCPAM2Valide": false,
  "DocumentCPAMValide": false,
  "DetailDocumentCPAMId": 0,
  "DetailDocumentCPAM2Id": 0,
  "DocumentAttestationVisa": "00000000-0000-0000-0000-000000000000",
  "DocumentAttestationVisaValide": false,
  "DetailAttestationVisaId": 0,
  "DepotPrefecture": null,
  "RendezVousPrefecture": null,
  "RendezVousConfirme": false,
  "DetailDossierPrefectureId": 0,
  "Recepisse": "00000000-0000-0000-0000-000000000000",
  "RecepisseDebut": null,
  "RecepisseFin": null,
  "DetailRecepisseId": 0,
  "RecepisseValide": false,
  "DecisionFavorable": "00000000-0000-0000-0000-000000000000",
  "DecisionFavorableDebut": null,
  "DecisionFavorableFin": null,
  "DetailDecisionFavorableId": 0,
  "DecisionFavorableValide": false,
  "MiseADispoCarte": null,
  "PrixCarte": 0,
  "CarteSejour": "00000000-0000-0000-0000-000000000000",
  "CarteSejourDebut": null,
  "CarteSejourFin": null,
  "DetailCarteSejourId": 0,
  "CarteSejourValide": false,
  "PaysNationaliteId": 0,
  "UploadCPAMOuvert": false,
  "UploadCPAM2Ouvert": false,
  "UploadAttestationVisaOuvert": false,
  "UploadRecepisseOuvert": false,
  "UploadDecisionFavorableOuvert": false,
  "UploadCarteSejourOuvert": false,
  "TypeDossierPrefectureId": 0,
  "PrefectureId": 0,
  "ConfirmationDepot": "00000000-0000-0000-0000-000000000000",
  "ConfirmationDepotValide": false,
  "UploadConfirmationDepotOuvert": false
}
```

:::

## Modifier une démarche de titre de séjour

Comme pour toute autre mise à jour de données, [cette mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees) s’applique.

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/DemarcheTitreSejour/1234567 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "ApprenantId": 1234567
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#DemarcheTitreSejour/$entity",
  "Id": 1234567,
  "Nom": "",
  "Code": "",
  "TypeDemarcheInitialeId": 0,
  "DetailDemarcheInitialeId": 0,
  "EtatDemarcheId": 0,
  "ApprenantId": 1234567,
  "NumeroEtranger": "",
  "DateDemarche": null,
  "DateValidation": null,
  "DocumentInitial": "00000000-0000-0000-0000-000000000000",
  "DocumentInitialDebut": null,
  "DocumentInitialFin": null,
  "DocumentInitialValide": false,
  "DocumentCPAM": "00000000-0000-0000-0000-000000000000",
  "DocumentCPAM2": "00000000-0000-0000-0000-000000000000",
  "DocumentCPAM2Valide": false,
  "DocumentCPAMValide": false,
  "DetailDocumentCPAMId": 0,
  "DetailDocumentCPAM2Id": 0,
  "DocumentAttestationVisa": "00000000-0000-0000-0000-000000000000",
  "DocumentAttestationVisaValide": false,
  "DetailAttestationVisaId": 0,
  "DepotPrefecture": null,
  "RendezVousPrefecture": null,
  "RendezVousConfirme": false,
  "DetailDossierPrefectureId": 0,
  "Recepisse": "00000000-0000-0000-0000-000000000000",
  "RecepisseDebut": null,
  "RecepisseFin": null,
  "DetailRecepisseId": 0,
  "RecepisseValide": false,
  "DecisionFavorable": "00000000-0000-0000-0000-000000000000",
  "DecisionFavorableDebut": null,
  "DecisionFavorableFin": null,
  "DetailDecisionFavorableId": 0,
  "DecisionFavorableValide": false,
  "MiseADispoCarte": null,
  "PrixCarte": 0,
  "CarteSejour": "00000000-0000-0000-0000-000000000000",
  "CarteSejourDebut": null,
  "CarteSejourFin": null,
  "DetailCarteSejourId": 0,
  "CarteSejourValide": false,
  "PaysNationaliteId": 0,
  "UploadCPAMOuvert": false,
  "UploadCPAM2Ouvert": false,
  "UploadAttestationVisaOuvert": false,
  "UploadRecepisseOuvert": false,
  "UploadDecisionFavorableOuvert": false,
  "UploadCarteSejourOuvert": false,
  "TypeDossierPrefectureId": 0,
  "PrefectureId": 0,
  "ConfirmationDepot": "00000000-0000-0000-0000-000000000000",
  "ConfirmationDepotValide": false,
  "UploadConfirmationDepotOuvert": false
}
```

:::

## Supprimer une démarche de titre de séjour

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/DemarcheTitreSejour/1234567 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
