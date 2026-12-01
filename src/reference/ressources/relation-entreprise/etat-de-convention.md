# État de convention

## Lister les états de convention

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/EtatConvention \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#EtatConvention",
  "value": [
    {
      "Id": 334217,
      "Nom": "En cours de saisie",
      "Code": "SAISIE",
      "Ordre": 10,
      "MailUserId": 0,
      "MailInformationId": 0,
      "AfficheSuiviTransmission": false,
      "EnvoiCfadock": false,
      "ProgrammeTypeConventionId": 0
    },
    {
      "Id": 334218,
      "Nom": "Validé apprenant",
      "Code": "APPRENANT",
      "Ordre": 20,
      "MailUserId": 0,
      "MailInformationId": 0,
      "AfficheSuiviTransmission": false,
      "EnvoiCfadock": false,
      "ProgrammeTypeConventionId": 0
    },
    {
      "Id": 334219,
      "Nom": "Validé école",
      "Code": "DOCUSIGN",
      "Ordre": 30,
      "MailUserId": 0,
      "MailInformationId": 0,
      "AfficheSuiviTransmission": false,
      "EnvoiCfadock": false,
      "ProgrammeTypeConventionId": 0
    },
    {
      "Id": 334220,
      "Nom": "Validé entreprise",
      "Code": "ENTR",
      "Ordre": 40,
      "MailUserId": 0,
      "MailInformationId": 0,
      "AfficheSuiviTransmission": false,
      "EnvoiCfadock": false,
      "ProgrammeTypeConventionId": 0
    },
    {
      "Id": 334221,
      "Nom": "Rupture",
      "Code": "RUPTURE",
      "Ordre": 60,
      "MailUserId": 0,
      "MailInformationId": 0,
      "AfficheSuiviTransmission": false,
      "EnvoiCfadock": false,
      "ProgrammeTypeConventionId": 0
    },
    {
      "Id": 2215087,
      "Nom": "Complet",
      "Code": "COMPLET",
      "Ordre": 50,
      "MailUserId": 0,
      "MailInformationId": 0,
      "AfficheSuiviTransmission": false,
      "EnvoiCfadock": false,
      "ProgrammeTypeConventionId": 0
    },
    {
      "Id": 2222187,
      "Nom": "Signé",
      "Code": "SIGNEDOCUSIGN",
      "Ordre": 70,
      "MailUserId": 0,
      "MailInformationId": 0,
      "AfficheSuiviTransmission": false,
      "EnvoiCfadock": false,
      "ProgrammeTypeConventionId": 0
    },
    {
      "Id": 2222196,
      "Nom": "En cours de saisie",
      "Code": "SAISIE",
      "Ordre": 10,
      "MailUserId": 0,
      "MailInformationId": 0,
      "AfficheSuiviTransmission": false,
      "EnvoiCfadock": false,
      "ProgrammeTypeConventionId": 0
    },
    {
      "Id": 2222197,
      "Nom": "Validé apprenant",
      "Code": "APPRENANT",
      "Ordre": 20,
      "MailUserId": 0,
      "MailInformationId": 0,
      "AfficheSuiviTransmission": false,
      "EnvoiCfadock": false,
      "ProgrammeTypeConventionId": 0
    },
    {
      "Id": 2222198,
      "Nom": "Validé école",
      "Code": "DOCUSIGN",
      "Ordre": 30,
      "MailUserId": 0,
      "MailInformationId": 0,
      "AfficheSuiviTransmission": false,
      "EnvoiCfadock": false,
      "ProgrammeTypeConventionId": 0
    },
    {
      "Id": 2222199,
      "Nom": "Validé entreprise",
      "Code": "ENTR",
      "Ordre": 40,
      "MailUserId": 0,
      "MailInformationId": 0,
      "AfficheSuiviTransmission": false,
      "EnvoiCfadock": false,
      "ProgrammeTypeConventionId": 0
    },
    {
      "Id": 2222200,
      "Nom": "Rupture",
      "Code": "RUPTURE",
      "Ordre": 60,
      "MailUserId": 0,
      "MailInformationId": 0,
      "AfficheSuiviTransmission": false,
      "EnvoiCfadock": false,
      "ProgrammeTypeConventionId": 0
    },
    {
      "Id": 2222201,
      "Nom": "Complet",
      "Code": "COMPLET",
      "Ordre": 50,
      "MailUserId": 0,
      "MailInformationId": 0,
      "AfficheSuiviTransmission": false,
      "EnvoiCfadock": false,
      "ProgrammeTypeConventionId": 0
    },
    {
      "Id": 2222202,
      "Nom": "Signé",
      "Code": "SIGNEDOCUSIGN",
      "Ordre": 70,
      "MailUserId": 0,
      "MailInformationId": 0,
      "AfficheSuiviTransmission": false,
      "EnvoiCfadock": false,
      "ProgrammeTypeConventionId": 0
    }
  ]
}
```

:::

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

## Récupérer un état de convention avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/EtatConvention/2545622 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#EtatConvention/$entity",
  "Id": 2545622,
  "Nom": "",
  "Code": "",
  "Ordre": 0,
  "MailUserId": null,
  "MailInformationId": null,
  "AfficheSuiviTransmission": false,
  "EnvoiCfadock": false,
  "ProgrammeTypeConventionId": null,
  "EtatEcheancierApprentissageInitialId": null
}
```

:::

## Créer un état de convention

### Champs particuliers

#### `Ordre`

Position de l'état dans le circuit de la convention. `-1` marque un état inactif (inutilisé). À la création d'une convention sans état, le serveur lui donne l'état actif de plus petit ordre.

### Données obligatoires

- `Nom`, nom ou libellé de la ressource
- `Code`, code de la ressource

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/EtatConvention \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "Nom",
  "Code": "CODE"
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#EtatConvention/$entity",
  "Id": 2545622,
  "Nom": "Nom",
  "Code": "CODE",
  "Ordre": 0,
  "MailUserId": null,
  "MailInformationId": null,
  "AfficheSuiviTransmission": false,
  "EnvoiCfadock": false,
  "ProgrammeTypeConventionId": null,
  "EtatEcheancierApprentissageInitialId": null
}
```

:::

## Modifier un état de convention

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/EtatConvention/2545622 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "Nom",
  "Code": "CODE",
  "Ordre": 0,
  "MailUserId": null,
  "MailInformationId": null,
  "AfficheSuiviTransmission": false,
  "EnvoiCfadock": false,
  "ProgrammeTypeConventionId": null,
  "EtatEcheancierApprentissageInitialId": null
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#EtatConvention/$entity",
  "Id": 2545622,
  "Nom": "Nom",
  "Code": "CODE",
  "Ordre": 0,
  "MailUserId": null,
  "MailInformationId": null,
  "AfficheSuiviTransmission": false,
  "EnvoiCfadock": false,
  "ProgrammeTypeConventionId": null,
  "EtatEcheancierApprentissageInitialId": null
}
```

:::

## Supprimer un état de convention

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/EtatConvention/2545622 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
