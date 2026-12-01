# Organisme financeur d’une convention

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

::: info À savoir

La liste n'est renvoyée que filtrée sur une convention (`$filter=ConventionId eq 1234567`) ; sans ce filtre, elle est vide.

:::

## Lister les organismes financeurs des conventions

::: code-group

```bash [cURL]
curl 'https://myapi.aimaira.net/GraphV1/ConventionOrganismeFinanceur?$filter=ConventionId%20eq%202143455' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#ConventionOrganismeFinanceur",
  "value": [
    {
      "Id": 2122550,
      "Nom": "",
      "Code": "",
      "ConventionId": 0,
      "OrganismeFinanceurId": 0,
      "OrganismeFinanceurFacturationId": 0,
      "NumeroDossier": "",
      "NumeroDECA": "",
      "NumeroInterne": "",
      "StatutCFADOCK": "",
      "StatutTransmission": "",
      "DateEnvoiCFADOCK": null,
      "DateTransmissionHorsCFADOCK": null,
      "CodeAdherent": "",
      "DateReception": null,
      "DateEnvoi": null,
      "TypePriseCharge": "Entreprise",
      "TauxHoraire": 0,
      "EcheancierEntrepriseId": 0,
      "GestionnaireDossierId": 0,
      "AutreContactId": 0,
      "DernierCertificatEnvoye": false,
      "EtatEcheancierApprentissageOpcoId": 0
    }
  ]
}
```

:::

## Récupérer un organisme financeur d’une convention avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/ConventionOrganismeFinanceur/2122550 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#ConventionOrganismeFinanceur/$entity",
  "Id": 2122550,
  "Nom": "",
  "Code": "",
  "ConventionId": 0,
  "OrganismeFinanceurId": 0,
  "OrganismeFinanceurFacturationId": 0,
  "NumeroDossier": "",
  "NumeroDECA": "",
  "NumeroInterne": "",
  "StatutCFADOCK": "",
  "StatutTransmission": "",
  "DateEnvoiCFADOCK": null,
  "DateTransmissionHorsCFADOCK": null,
  "CodeAdherent": "",
  "DateReception": null,
  "DateEnvoi": null,
  "TypePriseCharge": "Entreprise",
  "TauxHoraire": 0,
  "EcheancierEntrepriseId": 0,
  "GestionnaireDossierId": 0,
  "AutreContactId": 0,
  "DernierCertificatEnvoye": false,
  "EtatEcheancierApprentissageOpcoId": 0
}
```

:::

## Créer un organisme financeur d’une convention

### Champs particuliers

#### `NumeroInterne`

Numéro interne du dossier. Lecture seule.

#### `StatutCFADOCK`

Statut du dossier dans CFADOCK. Lecture seule.

#### `StatutTransmission`

Statut de la transmission du dossier à l'organisme financeur. Lecture seule.

#### `DateEnvoiCFADOCK`

Date d'envoi du dossier à CFADOCK. Lecture seule.

#### `DateTransmissionHorsCFADOCK`

Date de transmission du dossier à l'organisme financeur en dehors de CFADOCK. Lecture seule.

### Données obligatoires

- `ConventionId`, identifiant de la convention prise en charge
- `OrganismeFinanceurId`, identifiant de l'organisme financeur (ou de son antenne) qui prend en charge la convention *(voir [Organisme financeur](/reference/ressources/relation-entreprise/organisme-financeur))*

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/ConventionOrganismeFinanceur \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "ConventionId": 2143455,
  "OrganismeFinanceurId": 2008856
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#ConventionOrganismeFinanceur/$entity",
  "Id": 2122550,
  "Nom": "",
  "Code": "",
  "ConventionId": 2143455,
  "OrganismeFinanceurId": 2008856,
  "OrganismeFinanceurFacturationId": 0,
  "NumeroDossier": "",
  "NumeroDECA": "",
  "NumeroInterne": "",
  "StatutCFADOCK": "",
  "StatutTransmission": "",
  "DateEnvoiCFADOCK": null,
  "DateTransmissionHorsCFADOCK": null,
  "CodeAdherent": "",
  "DateReception": null,
  "DateEnvoi": null,
  "TypePriseCharge": "Entreprise",
  "TauxHoraire": 0,
  "EcheancierEntrepriseId": 0,
  "GestionnaireDossierId": 0,
  "AutreContactId": 0,
  "DernierCertificatEnvoye": false,
  "EtatEcheancierApprentissageOpcoId": 0
}
```

:::

## Modifier un organisme financeur d’une convention

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/ConventionOrganismeFinanceur/2122550 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "",
  "Code": "",
  "ConventionId": 2143455,
  "OrganismeFinanceurId": 2008856,
  "OrganismeFinanceurFacturationId": 0,
  "NumeroDossier": "",
  "NumeroDECA": "",
  "CodeAdherent": "",
  "DateReception": null,
  "DateEnvoi": null,
  "TypePriseCharge": "Entreprise",
  "TauxHoraire": 0,
  "EcheancierEntrepriseId": 0,
  "GestionnaireDossierId": 0,
  "AutreContactId": 0,
  "DernierCertificatEnvoye": false,
  "EtatEcheancierApprentissageOpcoId": 0
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#ConventionOrganismeFinanceur/$entity",
  "Id": 2122550,
  "Nom": "",
  "Code": "",
  "ConventionId": 2143455,
  "OrganismeFinanceurId": 2008856,
  "OrganismeFinanceurFacturationId": 0,
  "NumeroDossier": "",
  "NumeroDECA": "",
  "NumeroInterne": "",
  "StatutCFADOCK": "",
  "StatutTransmission": "",
  "DateEnvoiCFADOCK": null,
  "DateTransmissionHorsCFADOCK": null,
  "CodeAdherent": "",
  "DateReception": null,
  "DateEnvoi": null,
  "TypePriseCharge": "Entreprise",
  "TauxHoraire": 0,
  "EcheancierEntrepriseId": 0,
  "GestionnaireDossierId": 0,
  "AutreContactId": 0,
  "DernierCertificatEnvoye": false,
  "EtatEcheancierApprentissageOpcoId": 0
}
```

:::

<!-- reference:end -->
