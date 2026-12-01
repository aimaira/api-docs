# Voie d’entrée

Pour s’afficher dans l’API, une voie d’entrée doit disposer d’une [référence externe][reference-externe].

## Lister les voies d’entrées

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Recrutement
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
      "Id": 2215184,
      "Nom": "23-26 Voie d’entrée",
      "Code": "",
      "ProgrammeId": 2215158,
      "ParcoursId": 2215168,
      "TypeRecrutementId": 0,
      "EtablissementId": 0,
      "TemplateIsic": 0,
      "Racine": "",
      "LibelleExterne": "Inscription Rentrée 2023",
      "PayePar": "",
      "CodesPieces": "NOTES/",
      "CodesPiecesOptionnelles": "RQTH/",
      "Debut": "2023-04-01T00:00:00+02:00",
      "Fin": "2023-12-01T00:00:00+01:00",
      "Rentree": "2023-10-02T00:00:00+02:00",
      "Accompte": 0.0,
      "Payant": false,
      "Reinscription": false,
      "Passage": false,
      "Diplomant": true,
      "EntiteJuridiqueId": null,
      "DebutFormation": null,
      "FinFormation": null,
      "EnqueteSISE": false,
      "EnqueteCTI": false,
      "EnqueteSISEDiplom": "",
      "EnqueteSISECompos": "",
      "ReferenceExterneId": 2253450,
      "Parametres": [
        {
          "Code": "templatePreInscription"
        },
        {
          "Code": "templateIdentifiant"
        },
        {
          "Code": "templateComplet"
        },
        {
          "Code": "templateConfirmation"
        },
        {
          "Code": "nomContact"
        },
        {
          "Code": "telephoneContact"
        },
        {
          "Code": "mailContact"
        },
        {
          "Code": "templateAcompte"
        },
        {
          "Code": "ouvertAlternance"
        }
      ]
    }
  ]
}
```

:::

## Créer une voie d’entrée

### Champs particuliers

#### `CodesPieces` et `CodesPiecesOptionnelles`

Ces deux champs listent les pièces justificatives demandées au candidat, respectivement obligatoires et facultatives.

Les valeurs attendues sont les **codes** des types de pièce, et non leurs identifiants. Ils sont séparés par le
caractère `/`, par exemple `NOTES/CV/`. Un code inconnu est ignoré silencieusement : la pièce correspondante n’est
alors pas demandée au candidat.

#### `Parametres`

Les champs personnalisés de la voie d’entrée se lisent avec `GET /Recrutement/{id}/Parametres`. À la création comme à la
modification, chaque champ envoyé est identifié par son `Code` :

- un code existant prend la nouvelle valeur, un code inconnu est ajouté ;
- les codes absents de la requête sont conservés ;
- une liste vide (`"Parametres": []`) supprime tous les champs personnalisés ;
- sans le champ `Parametres`, les champs personnalisés ne changent pas.

```json
"Parametres": [
  { "Code": "CODE_DU_CHAMP", "Valeur": "Nouvelle valeur" }
]
```

### Données obligatoires

- `Nom`
- `ProgrammeId` *(voir [Programme][programme])*
- `Debut`
- `Fin`

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Recrutement \
    --request POST \
    --header 'Content-Type: application/json' \
    --data '{
  "Nom": "Ma nouvelle voie d’entrée",
  "ProgrammeId": 2215158,
  "Debut": "2023-04-01T00:00:00+02:00",
  "Fin": "2023-12-01T00:00:00+01:00",
  "ParcoursId": 2215168,
  "LibelleExterne": "Inscription Rentrée 2023",
  "Rentree": "2023-10-02T00:00:00+02:00",
  "Diplomant": true,
  "CodesPieces": "NOTES/",
  "CodesPiecesOptionnelles": "RQTH/"
}' \
    -u 'nomdutilisateur:motdepasse'
```

:::

[programme]: /reference/ressources/core/programme
[reference-externe]: /reference/ressources/core/reference-externe

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

::: info À savoir

Un enregistrement refusé renvoie un `Id` négatif (code d'erreur), pas -1.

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
