# État de convention

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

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
  ]
}
```

:::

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
