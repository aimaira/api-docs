# Démarche de titre de séjour

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

## Récupérer une démarche de titre de séjour avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/DemarcheTitreSejour/2086404 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#DemarcheTitreSejour/$entity",
  "Id": 2086404,
  "Nom": "",
  "Code": "",
  "TypeDemarcheInitialeId": 0,
  "DetailDemarcheInitialeId": 0,
  "EtatDemarcheId": 0,
  "ApprenantId": 0,
  "NumeroEtranger": "",
  "DateDemarche": null,
  "DateValidation": null,
  "DocumentInitial": null,
  "DocumentInitialDebut": null,
  "DocumentInitialFin": null,
  "DocumentInitialValide": false,
  "DocumentCPAM": null,
  "DocumentCPAM2": null,
  "DocumentCPAM2Valide": false,
  "DocumentCPAMValide": false,
  "DetailDocumentCPAMId": 0,
  "DetailDocumentCPAM2Id": 0,
  "DocumentAttestationVisa": null,
  "DocumentAttestationVisaValide": false,
  "DetailAttestationVisaId": 0,
  "DepotPrefecture": null,
  "RendezVousPrefecture": null,
  "RendezVousConfirme": false,
  "DetailDossierPrefectureId": 0,
  "Recepisse": null,
  "RecepisseDebut": null,
  "RecepisseFin": null,
  "DetailRecepisseId": 0,
  "RecepisseValide": false,
  "DecisionFavorable": null,
  "DecisionFavorableDebut": null,
  "DecisionFavorableFin": null,
  "DetailDecisionFavorableId": 0,
  "DecisionFavorableValide": false,
  "MiseADispoCarte": null,
  "PrixCarte": null,
  "CarteSejour": null,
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
  "PrefectureId": null,
  "ConfirmationDepot": null,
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
  "ApprenantId": 2434719
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#DemarcheTitreSejour/$entity",
  "Id": 2086404,
  "Nom": "",
  "Code": "",
  "TypeDemarcheInitialeId": 0,
  "DetailDemarcheInitialeId": 0,
  "EtatDemarcheId": 0,
  "ApprenantId": 2434719,
  "NumeroEtranger": "",
  "DateDemarche": null,
  "DateValidation": null,
  "DocumentInitial": null,
  "DocumentInitialDebut": null,
  "DocumentInitialFin": null,
  "DocumentInitialValide": false,
  "DocumentCPAM": null,
  "DocumentCPAM2": null,
  "DocumentCPAM2Valide": false,
  "DocumentCPAMValide": false,
  "DetailDocumentCPAMId": 0,
  "DetailDocumentCPAM2Id": 0,
  "DocumentAttestationVisa": null,
  "DocumentAttestationVisaValide": false,
  "DetailAttestationVisaId": 0,
  "DepotPrefecture": null,
  "RendezVousPrefecture": null,
  "RendezVousConfirme": false,
  "DetailDossierPrefectureId": 0,
  "Recepisse": null,
  "RecepisseDebut": null,
  "RecepisseFin": null,
  "DetailRecepisseId": 0,
  "RecepisseValide": false,
  "DecisionFavorable": null,
  "DecisionFavorableDebut": null,
  "DecisionFavorableFin": null,
  "DetailDecisionFavorableId": 0,
  "DecisionFavorableValide": false,
  "MiseADispoCarte": null,
  "PrixCarte": null,
  "CarteSejour": null,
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
  "PrefectureId": null,
  "ConfirmationDepot": null,
  "ConfirmationDepotValide": false,
  "UploadConfirmationDepotOuvert": false
}
```

:::

## Modifier une démarche de titre de séjour

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/DemarcheTitreSejour/2086404 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "",
  "Code": "",
  "TypeDemarcheInitialeId": 0,
  "DetailDemarcheInitialeId": 0,
  "EtatDemarcheId": 0,
  "ApprenantId": 2434719,
  "NumeroEtranger": "",
  "DateDemarche": null,
  "DateValidation": null,
  "DocumentInitial": null,
  "DocumentInitialDebut": null,
  "DocumentInitialFin": null,
  "DocumentInitialValide": false,
  "DocumentCPAM": null,
  "DocumentCPAM2": null,
  "DocumentCPAM2Valide": false,
  "DocumentCPAMValide": false,
  "DetailDocumentCPAMId": 0,
  "DetailDocumentCPAM2Id": 0,
  "DocumentAttestationVisa": null,
  "DocumentAttestationVisaValide": false,
  "DetailAttestationVisaId": 0,
  "DepotPrefecture": null,
  "RendezVousPrefecture": null,
  "RendezVousConfirme": false,
  "DetailDossierPrefectureId": 0,
  "Recepisse": null,
  "RecepisseDebut": null,
  "RecepisseFin": null,
  "DetailRecepisseId": 0,
  "RecepisseValide": false,
  "DecisionFavorable": null,
  "DecisionFavorableDebut": null,
  "DecisionFavorableFin": null,
  "DetailDecisionFavorableId": 0,
  "DecisionFavorableValide": false,
  "MiseADispoCarte": null,
  "PrixCarte": null,
  "CarteSejour": null,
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
  "PrefectureId": null,
  "ConfirmationDepot": null,
  "ConfirmationDepotValide": false,
  "UploadConfirmationDepotOuvert": false
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#DemarcheTitreSejour/$entity",
  "Id": 2086404,
  "Nom": "",
  "Code": "",
  "TypeDemarcheInitialeId": 0,
  "DetailDemarcheInitialeId": 0,
  "EtatDemarcheId": 0,
  "ApprenantId": 2434719,
  "NumeroEtranger": "",
  "DateDemarche": null,
  "DateValidation": null,
  "DocumentInitial": null,
  "DocumentInitialDebut": null,
  "DocumentInitialFin": null,
  "DocumentInitialValide": false,
  "DocumentCPAM": null,
  "DocumentCPAM2": null,
  "DocumentCPAM2Valide": false,
  "DocumentCPAMValide": false,
  "DetailDocumentCPAMId": 0,
  "DetailDocumentCPAM2Id": 0,
  "DocumentAttestationVisa": null,
  "DocumentAttestationVisaValide": false,
  "DetailAttestationVisaId": 0,
  "DepotPrefecture": null,
  "RendezVousPrefecture": null,
  "RendezVousConfirme": false,
  "DetailDossierPrefectureId": 0,
  "Recepisse": null,
  "RecepisseDebut": null,
  "RecepisseFin": null,
  "DetailRecepisseId": 0,
  "RecepisseValide": false,
  "DecisionFavorable": null,
  "DecisionFavorableDebut": null,
  "DecisionFavorableFin": null,
  "DetailDecisionFavorableId": 0,
  "DecisionFavorableValide": false,
  "MiseADispoCarte": null,
  "PrixCarte": null,
  "CarteSejour": null,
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
  "PrefectureId": null,
  "ConfirmationDepot": null,
  "ConfirmationDepotValide": false,
  "UploadConfirmationDepotOuvert": false
}
```

:::

## Supprimer une démarche de titre de séjour

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/DemarcheTitreSejour/2086404 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
