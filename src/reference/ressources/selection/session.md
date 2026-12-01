# Session

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

## Lister les sessions

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/Session \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/selection/$metadata#Session",
  "value": [
    {
      "Id": 2013442,
      "Nom": "",
      "Code": "",
      "LibelleExterne": "",
      "ConcoursId": 0,
      "DateDebut": null,
      "DateFin": null,
      "IdLink": 0,
      "DateJury": null,
      "DateLimDosLP": null,
      "DateLimDosLA": null,
      "DateAdmLA": null,
      "DateLimNotesBac": null,
      "DebutChoix": null,
      "FinChoix": null,
      "DelaiChangementChoix": 0,
      "CollecteVoeuxOuverteJureTypeUn": true,
      "CollecteVoeuxOuverteJureTypeDeux": true,
      "CollecteVoeuxOuverteJureTypeTrois": true
    }
  ]
}
```

:::

## Récupérer une session avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/Session/2013442 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/selection/$metadata#Session/$entity",
  "Id": 2013442,
  "Nom": "",
  "Code": "",
  "LibelleExterne": "",
  "ConcoursId": 0,
  "DateDebut": null,
  "DateFin": null,
  "IdLink": 0,
  "DateJury": null,
  "DateLimDosLP": null,
  "DateLimDosLA": null,
  "DateAdmLA": null,
  "DateLimNotesBac": null,
  "DebutChoix": null,
  "FinChoix": null,
  "DelaiChangementChoix": 0,
  "CollecteVoeuxOuverteJureTypeUn": true,
  "CollecteVoeuxOuverteJureTypeDeux": true,
  "CollecteVoeuxOuverteJureTypeTrois": true
}
```

:::

## Créer une session

### Données obligatoires

- `Code`, code de la ressource
- `Nom`, nom ou libellé de la ressource
- `ConcoursId`, identifiant du concours *(voir [Concours](/reference/ressources/selection/concours))*

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/Session \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "Code": "CODE",
  "Nom": "Nom",
  "ConcoursId": 2079762
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/selection/$metadata#Session/$entity",
  "Id": 2013442,
  "Nom": "Nom",
  "Code": "CODE",
  "LibelleExterne": "",
  "ConcoursId": 2079762,
  "DateDebut": null,
  "DateFin": null,
  "IdLink": 0,
  "DateJury": null,
  "DateLimDosLP": null,
  "DateLimDosLA": null,
  "DateAdmLA": null,
  "DateLimNotesBac": null,
  "DebutChoix": null,
  "FinChoix": null,
  "DelaiChangementChoix": 0,
  "CollecteVoeuxOuverteJureTypeUn": true,
  "CollecteVoeuxOuverteJureTypeDeux": true,
  "CollecteVoeuxOuverteJureTypeTrois": true
}
```

:::

## Modifier une session

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/Session/2013442 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "Nom",
  "Code": "CODE",
  "LibelleExterne": "",
  "ConcoursId": 2079762,
  "DateDebut": null,
  "DateFin": null,
  "IdLink": 0,
  "DateJury": null,
  "DateLimDosLP": null,
  "DateLimDosLA": null,
  "DateAdmLA": null,
  "DateLimNotesBac": null,
  "DebutChoix": null,
  "FinChoix": null,
  "DelaiChangementChoix": 0,
  "CollecteVoeuxOuverteJureTypeUn": true,
  "CollecteVoeuxOuverteJureTypeDeux": true,
  "CollecteVoeuxOuverteJureTypeTrois": true
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/selection/$metadata#Session/$entity",
  "Id": 2013442,
  "Nom": "Nom",
  "Code": "CODE",
  "LibelleExterne": "",
  "ConcoursId": 2079762,
  "DateDebut": null,
  "DateFin": null,
  "IdLink": 0,
  "DateJury": null,
  "DateLimDosLP": null,
  "DateLimDosLA": null,
  "DateAdmLA": null,
  "DateLimNotesBac": null,
  "DebutChoix": null,
  "FinChoix": null,
  "DelaiChangementChoix": 0,
  "CollecteVoeuxOuverteJureTypeUn": true,
  "CollecteVoeuxOuverteJureTypeDeux": true,
  "CollecteVoeuxOuverteJureTypeTrois": true
}
```

:::

## Supprimer une session

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/Session/2013442 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
