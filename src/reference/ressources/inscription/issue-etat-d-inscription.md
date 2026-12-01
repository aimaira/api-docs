# Issue / État d’inscription

## Lister les issues - états d’inscription

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/EtatInscription
    -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#EtatInscription",
  "value": [
    {
      "Id": 1301,
      "Nom": "En cours de scolarité",
      "Code": "APP",
      "ApprenantON": true,
      "NumeroOrdre": 1,
      "EtatInduitId": 1301,
      "SuiviInscription": false,
      "SuiviReinscription": false,
      "OuvreAccesIntranet": true,
      "ReferenceExterne": "",
      "LibelleIssue": "En cours de scolarité"
    },
    {
      "Id": 57730,
      "Nom": "Démission",
      "Code": "DEM",
      "ApprenantON": false,
      "NumeroOrdre": 0,
      "EtatInduitId": 60417,
      "SuiviInscription": false,
      "SuiviReinscription": false,
      "OuvreAccesIntranet": false,
      "ReferenceExterne": "",
      "LibelleIssue": "Démission"
    },
    {
      "Id": 58448,
      "Nom": "Diplômé",
      "Code": "DIP",
      "ApprenantON": false,
      "NumeroOrdre": 0,
      "EtatInduitId": 58448,
      "SuiviInscription": false,
      "SuiviReinscription": false,
      "OuvreAccesIntranet": true,
      "ReferenceExterne": "",
      "LibelleIssue": "Diplômé"
    },
    {
      "Id": 58449,
      "Nom": "Exclusion",
      "Code": "EXC",
      "ApprenantON": false,
      "NumeroOrdre": 0,
      "EtatInduitId": 60417,
      "SuiviInscription": false,
      "SuiviReinscription": false,
      "OuvreAccesIntranet": false,
      "ReferenceExterne": "",
      "LibelleIssue": "Exclusion"
    },
    {
      "Id": 60417,
      "Nom": "Fin de scolarité",
      "Code": "FIS",
      "ApprenantON": false,
      "NumeroOrdre": 0,
      "EtatInduitId": 60417,
      "SuiviInscription": false,
      "SuiviReinscription": false,
      "OuvreAccesIntranet": false,
      "ReferenceExterne": "",
      "LibelleIssue": "Fin de scolarité"
    },
    {
      "Id": 60422,
      "Nom": "Fin d'échange",
      "Code": "FIE",
      "ApprenantON": false,
      "NumeroOrdre": 0,
      "EtatInduitId": 60417,
      "SuiviInscription": false,
      "SuiviReinscription": false,
      "OuvreAccesIntranet": false,
      "ReferenceExterne": "",
      "LibelleIssue": "Fin d'échange"
    },
    {
      "Id": 60484,
      "Nom": "Renonciation",
      "Code": "REN",
      "ApprenantON": false,
      "NumeroOrdre": 0,
      "EtatInduitId": 60484,
      "SuiviInscription": false,
      "SuiviReinscription": false,
      "OuvreAccesIntranet": false,
      "ReferenceExterne": "",
      "LibelleIssue": "Renonciation"
    },
    {
      "Id": 60561,
      "Nom": "En attente de jury",
      "Code": "ATD",
      "ApprenantON": true,
      "NumeroOrdre": 0,
      "EtatInduitId": 60561,
      "SuiviInscription": false,
      "SuiviReinscription": false,
      "OuvreAccesIntranet": false,
      "ReferenceExterne": "",
      "LibelleIssue": "En attente de jury"
    },
    {
      "Id": 78736,
      "Nom": "Admis",
      "Code": "ADM",
      "ApprenantON": false,
      "NumeroOrdre": 0,
      "EtatInduitId": 78736,
      "SuiviInscription": true,
      "SuiviReinscription": false,
      "OuvreAccesIntranet": false,
      "ReferenceExterne": "",
      "LibelleIssue": "Admis"
    },
    {
      "Id": 96756,
      "Nom": "Prérequis manquant",
      "Code": "DIM",
      "ApprenantON": false,
      "NumeroOrdre": 0,
      "EtatInduitId": 60484,
      "SuiviInscription": false,
      "SuiviReinscription": false,
      "OuvreAccesIntranet": false,
      "ReferenceExterne": "",
      "LibelleIssue": "Prérequis manquant"
    },
    {
      "Id": 118191,
      "Nom": "Décès",
      "Code": "DCD",
      "ApprenantON": false,
      "NumeroOrdre": 0,
      "EtatInduitId": 60417,
      "SuiviInscription": false,
      "SuiviReinscription": false,
      "OuvreAccesIntranet": false,
      "ReferenceExterne": "",
      "LibelleIssue": "Décès"
    },
    {
      "Id": 493208,
      "Nom": "En cours d'inscription",
      "Code": "ENC",
      "ApprenantON": false,
      "NumeroOrdre": 1,
      "EtatInduitId": 1301,
      "SuiviInscription": true,
      "SuiviReinscription": true,
      "OuvreAccesIntranet": false,
      "ReferenceExterne": "",
      "LibelleIssue": "En cours d'inscription"
    },
    {
      "Id": 1542771,
      "Nom": "Non diplômé",
      "Code": "NOD",
      "ApprenantON": false,
      "NumeroOrdre": 0,
      "EtatInduitId": 60417,
      "SuiviInscription": false,
      "SuiviReinscription": false,
      "OuvreAccesIntranet": false,
      "ReferenceExterne": "",
      "LibelleIssue": "Non diplômé"
    },
    {
      "Id": 1986822,
      "Nom": "Non réinscription",
      "Code": "NON",
      "ApprenantON": false,
      "NumeroOrdre": 0,
      "EtatInduitId": 60417,
      "SuiviInscription": false,
      "SuiviReinscription": false,
      "OuvreAccesIntranet": false,
      "ReferenceExterne": "",
      "LibelleIssue": "Non réinscription"
    }
  ]
}
```

:::

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

## Récupérer une issue - état d’inscription avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/EtatInscription/2420929 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#EtatInscription/$entity",
  "Id": 2420929,
  "Nom": "",
  "Code": "",
  "ApprenantON": false,
  "NumeroOrdre": 0,
  "EtatInduitId": null,
  "SuiviInscription": false,
  "SuiviReinscription": false,
  "OuvreAccesIntranet": false,
  "ReferenceExterne": null,
  "LibelleIssue": ""
}
```

:::

## Créer une issue - état d’inscription

### Données obligatoires

- `Nom`, nom ou libellé de la ressource
- `Code`, code de la ressource

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/EtatInscription \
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
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#EtatInscription/$entity",
  "Id": 2420929,
  "Nom": "Nom",
  "Code": "CODE",
  "ApprenantON": false,
  "NumeroOrdre": 0,
  "EtatInduitId": null,
  "SuiviInscription": false,
  "SuiviReinscription": false,
  "OuvreAccesIntranet": false,
  "ReferenceExterne": null,
  "LibelleIssue": ""
}
```

:::

## Modifier une issue - état d’inscription

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/EtatInscription/2420929 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "Nom",
  "Code": "CODE",
  "ApprenantON": false,
  "NumeroOrdre": 0,
  "EtatInduitId": null,
  "SuiviInscription": false,
  "SuiviReinscription": false,
  "OuvreAccesIntranet": false,
  "ReferenceExterne": null,
  "LibelleIssue": ""
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#EtatInscription/$entity",
  "Id": 2420929,
  "Nom": "Nom",
  "Code": "CODE",
  "ApprenantON": false,
  "NumeroOrdre": 0,
  "EtatInduitId": null,
  "SuiviInscription": false,
  "SuiviReinscription": false,
  "OuvreAccesIntranet": false,
  "ReferenceExterne": null,
  "LibelleIssue": ""
}
```

:::

## Supprimer une issue - état d’inscription

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/EtatInscription/2420929 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
