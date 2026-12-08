# Issue / État d’inscription

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

## Lister les issues - états d’inscription

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/EtatInscription \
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
  ]
}
```

:::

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
