# Voie d’entrée

Pour s’afficher dans l’API, une voie d’entrée doit disposer d’une [référence externe][reference-externe].
[reference-externe]: /reference/ressources/core/reference-externe

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

::: info À savoir

Un enregistrement refusé renvoie un `Id` négatif (code d'erreur), pas -1.

:::

## Lister les voies d’entrée ou de réinscription

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Recrutement \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Recrutement",
  "value": [
    {
      "Id": 2178667,
      "Nom": "",
      "Code": "",
      "ProgrammeId": 0,
      "ParcoursId": 0,
      "TypeRecrutementId": 0,
      "EtablissementId": 0,
      "TemplateIsic": null,
      "Racine": "",
      "LibelleExterne": "",
      "LibelleExterneEn": "",
      "PayePar": "",
      "CodesPieces": "",
      "CodesPiecesOptionnelles": "",
      "Debut": null,
      "Fin": null,
      "Rentree": null,
      "Accompte": 0,
      "Payant": true,
      "Reinscription": false,
      "Passage": false,
      "Diplomant": false,
      "EntiteJuridiqueId": null,
      "DebutFormation": null,
      "FinFormation": null,
      "EnqueteSISE": false,
      "EnqueteCTI": false,
      "EnqueteSISEDiplom": "",
      "EnqueteSISECompos": "",
      "CodeAnalytique": null,
      "ReferenceExterneId": 0,
      "AutreInformation": "",
      "Parametres": []
    }
  ]
}
```

:::

## Récupérer une voie d’entrée ou de réinscription avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Recrutement/2178667 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Recrutement/$entity",
  "Id": 2178667,
  "Nom": "",
  "Code": "",
  "ProgrammeId": 0,
  "ParcoursId": 0,
  "TypeRecrutementId": 0,
  "EtablissementId": 0,
  "TemplateIsic": null,
  "Racine": "",
  "LibelleExterne": "",
  "LibelleExterneEn": "",
  "PayePar": "",
  "CodesPieces": "",
  "CodesPiecesOptionnelles": "",
  "Debut": null,
  "Fin": null,
  "Rentree": null,
  "Accompte": 0,
  "Payant": true,
  "Reinscription": false,
  "Passage": false,
  "Diplomant": false,
  "EntiteJuridiqueId": null,
  "DebutFormation": null,
  "FinFormation": null,
  "EnqueteSISE": false,
  "EnqueteCTI": false,
  "EnqueteSISEDiplom": "",
  "EnqueteSISECompos": "",
  "CodeAnalytique": null,
  "ReferenceExterneId": 0,
  "AutreInformation": "",
  "Parametres": []
}
```

:::

## Créer une voie d’entrée ou de réinscription

### Champs particuliers

#### `TemplateIsic`

Identifiant du modèle de carte ISIC attribué aux apprenants de la voie d'entrée. La valeur `0` en écriture retire le modèle de carte.

#### `LibelleExterne`

Libellé externe de la voie d'entrée. Vide, il renvoie le nom de la voie d'entrée.

#### `LibelleExterneEn`

Libellé externe de la voie d'entrée en anglais. Non enregistré par le serveur : lecture seule.

#### `CodesPieces`

Codes des types de pièces justificatives obligatoires demandées au candidat. Codes séparés par `/` (ex. `NOTES/CV/`), et non identifiants. Un code inconnu est ignoré.

#### `CodesPiecesOptionnelles`

Codes des types de pièces justificatives facultatives demandées au candidat. Même format que `CodesPieces`.

#### `Payant`

Indique si la voie d'entrée est payante. Vaut `true` par défaut à la création.

#### `EnqueteSISE`

Indique si la voie d'entrée entre dans l'enquête SISE. À la création, remplacé par la valeur du programme.

#### `EnqueteCTI`

Indique si la voie d'entrée entre dans l'enquête CTI. À la création, remplacé par la valeur du programme.

#### `EnqueteSISEDiplom`

Code diplôme (`DIPLOM`) déclaré dans l'enquête SISE. À la création, remplacé par la valeur du programme.

#### `EnqueteSISECompos`

Code composante (`COMPOS`) déclaré dans l'enquête SISE. À la création, remplacé par la valeur du programme.

#### `ReferenceExterneId`

Identifiant de la référence externe de la voie d'entrée. Ignoré en écriture. Voir [Référence externe](/reference/ressources/core/reference-externe).

### Données obligatoires

- `Nom`, nom ou libellé de la ressource
- `ProgrammeId`, identifiant du programme de la voie d'entrée *(voir [Programme](/reference/ressources/core/programme))*
- `Debut`, date d'ouverture de la voie d'entrée
- `Fin`, date de fermeture de la voie d'entrée

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Recrutement \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "Nom",
  "ProgrammeId": 2619888,
  "Debut": "2026-09-01T08:00:00+02:00",
  "Fin": "2026-09-01T10:00:00+02:00"
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Recrutement/$entity",
  "Id": 2178667,
  "Nom": "Nom",
  "Code": "",
  "ProgrammeId": 2619888,
  "ParcoursId": 0,
  "TypeRecrutementId": 0,
  "EtablissementId": 0,
  "TemplateIsic": null,
  "Racine": "",
  "LibelleExterne": "",
  "LibelleExterneEn": "",
  "PayePar": "",
  "CodesPieces": "",
  "CodesPiecesOptionnelles": "",
  "Debut": "2026-09-01T08:00:00+02:00",
  "Fin": "2026-09-01T10:00:00+02:00",
  "Rentree": null,
  "Accompte": 0,
  "Payant": true,
  "Reinscription": false,
  "Passage": false,
  "Diplomant": false,
  "EntiteJuridiqueId": null,
  "DebutFormation": null,
  "FinFormation": null,
  "EnqueteSISE": false,
  "EnqueteCTI": false,
  "EnqueteSISEDiplom": "",
  "EnqueteSISECompos": "",
  "CodeAnalytique": null,
  "ReferenceExterneId": 0,
  "AutreInformation": "",
  "Parametres": []
}
```

:::

## Modifier une voie d’entrée ou de réinscription

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Recrutement/2178667 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "Nom",
  "Code": "",
  "ProgrammeId": 2619888,
  "ParcoursId": 0,
  "TypeRecrutementId": 0,
  "EtablissementId": 0,
  "TemplateIsic": null,
  "Racine": "",
  "LibelleExterne": "",
  "PayePar": "",
  "CodesPieces": "",
  "CodesPiecesOptionnelles": "",
  "Debut": "2026-09-01T08:00:00+02:00",
  "Fin": "2026-09-01T10:00:00+02:00",
  "Rentree": null,
  "Accompte": 0,
  "Payant": true,
  "Reinscription": false,
  "Passage": false,
  "Diplomant": false,
  "EntiteJuridiqueId": null,
  "DebutFormation": null,
  "FinFormation": null,
  "EnqueteSISE": false,
  "EnqueteCTI": false,
  "EnqueteSISEDiplom": "",
  "EnqueteSISECompos": "",
  "CodeAnalytique": null,
  "ReferenceExterneId": 0,
  "AutreInformation": ""
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Recrutement/$entity",
  "Id": 2178667,
  "Nom": "Nom",
  "Code": "",
  "ProgrammeId": 2619888,
  "ParcoursId": 0,
  "TypeRecrutementId": 0,
  "EtablissementId": 0,
  "TemplateIsic": null,
  "Racine": "",
  "LibelleExterne": "",
  "LibelleExterneEn": "",
  "PayePar": "",
  "CodesPieces": "",
  "CodesPiecesOptionnelles": "",
  "Debut": "2026-09-01T08:00:00+02:00",
  "Fin": "2026-09-01T10:00:00+02:00",
  "Rentree": null,
  "Accompte": 0,
  "Payant": true,
  "Reinscription": false,
  "Passage": false,
  "Diplomant": false,
  "EntiteJuridiqueId": null,
  "DebutFormation": null,
  "FinFormation": null,
  "EnqueteSISE": false,
  "EnqueteCTI": false,
  "EnqueteSISEDiplom": "",
  "EnqueteSISECompos": "",
  "CodeAnalytique": null,
  "ReferenceExterneId": 0,
  "AutreInformation": "",
  "Parametres": []
}
```

:::

## Supprimer une voie d’entrée ou de réinscription

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Recrutement/2178667 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
