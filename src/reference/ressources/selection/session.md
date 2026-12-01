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
      "Code": "",
      "Nom": "",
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
      "CollecteVoeuxOuverteJureTypeUn": false,
      "CollecteVoeuxOuverteJureTypeDeux": false,
      "CollecteVoeuxOuverteJureTypeTrois": false,
      "Id": 1234567
    }
  ]
}
```

:::

## Récupérer une session avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/Session/1234567 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/selection/$metadata#Session/$entity",
  "Code": "",
  "Nom": "",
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
  "CollecteVoeuxOuverteJureTypeUn": false,
  "CollecteVoeuxOuverteJureTypeDeux": false,
  "CollecteVoeuxOuverteJureTypeTrois": false,
  "Id": 1234567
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
  "ConcoursId": 1234567
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/selection/$metadata#Session/$entity",
  "Code": "CODE",
  "Nom": "Nom",
  "LibelleExterne": "",
  "ConcoursId": 1234567,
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
  "CollecteVoeuxOuverteJureTypeUn": false,
  "CollecteVoeuxOuverteJureTypeDeux": false,
  "CollecteVoeuxOuverteJureTypeTrois": false,
  "Id": 1234567
}
```

:::

## Modifier une session

Comme pour toute autre mise à jour de données, [cette mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees) s’applique.

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/Session/1234567 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Code": "CODE",
  "Nom": "Nom",
  "ConcoursId": 1234567
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/selection/$metadata#Session/$entity",
  "Code": "CODE",
  "Nom": "Nom",
  "LibelleExterne": "",
  "ConcoursId": 1234567,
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
  "CollecteVoeuxOuverteJureTypeUn": false,
  "CollecteVoeuxOuverteJureTypeDeux": false,
  "CollecteVoeuxOuverteJureTypeTrois": false,
  "Id": 1234567
}
```

:::

## Supprimer une session

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/selection/Session/1234567 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
