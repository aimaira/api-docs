# Entité juridique

## Récupérer une entité juridique avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/EntiteJuridique/1234567 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
    "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#EntiteJuridique/$entity",
    "Id": 1234567,
    "Nom": "Mon campus",
    "Code": "MON_CAMPUS",
    "Acronyme": "MON_CAMPUS",
    "NumeroTVAIntracommunautaire": "FR48123456789",
    "SIRET": "12345678900017",
    "CodeAPE": "",
    "CodeNAF": "01.02Z",
    "CodeMedecineTravail": "",
    "CodeURSSAF": "",
    "AdresseId": 2215214,
    "TelephoneId": 0,
    "MailId": 2215215,
    "FaxId": 0,
    "NomDomaine": "",
    "MerchantID": "",
    "AlgoCodeClientId": 123360,
    "AlgoCodeFactureId": 292,
    "AlgoCodeAffaireId": 346,
    "AlgoCodeApprenantId": 56407,
    "AlgoCodeRecrutementId": 119068,
    "AlgoCodeEnseignantId": 119067,
    "AlgoCodeCompteId": 0,
    "AlgoCodeCoursId": 119454,
    "AlgoRUMId": 123358,
    "AlgoCodeDossierId": 0,
    "AlgoCodeConventionId": 334216,
    "ISICAPIKey": "",
    "NumeroActivite": "12345678901",
    "NumeroUai": "0123456Y",
    "Parametres": null,
    "FileSystemRoot": "moncampus",
    "FileSystemSharename": "moncampus",
    "NomSysteme": "MON CAMPUS",
    "Comptable": true,
    "Pedagogique": false,
    "MailDefaut": "",
    "SIREN": "123456789",
    "Capital": 0.0,
    "FormeJuridique": "",
    "IdSocieteFacturationParDefaut": 0,
    "CodeAnalytique": ""
}
```

:::

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

## Créer une entité juridique

### Champs particuliers

#### `Acronyme`

Acronyme de l'entité juridique. Lecture seule.

#### `NumeroTVAIntracommunautaire`

Numéro de TVA intracommunautaire de l'entité juridique. Lecture seule.

#### `SIRET`

Numéro SIRET de l'entité juridique. Lecture seule.

#### `CodeAPE`

Code APE de l'entité juridique. Lecture seule.

#### `CodeNAF`

Code NAF de l'entité juridique. Lecture seule.

#### `CodeMedecineTravail`

Code de la médecine du travail. Lecture seule.

#### `CodeURSSAF`

Code URSSAF de l'entité juridique. Lecture seule.

#### `AdresseId`

Identifiant de l'adresse de l'entité juridique. Lecture seule. Voir [Adresse](/reference/ressources/core/adresse).

#### `TelephoneId`

Identifiant du numéro de téléphone de l'entité juridique. Lecture seule. Voir [Téléphone](/reference/ressources/core/telephone).

#### `MailId`

Identifiant de l'adresse e-mail de l'entité juridique. Lecture seule. Voir [E-mail](/reference/ressources/core/e-mail).

#### `FaxId`

Identifiant du numéro de fax de l'entité juridique. Lecture seule.

#### `NomDomaine`

Nom de domaine de l'entité juridique. Lecture seule.

#### `MerchantID`

Identifiant de commerçant de l'entité juridique auprès du prestataire de paiement en ligne. Lecture seule.

#### `AlgoCodeClientId`

Identifiant de l'algorithme de numérotation des clients. Lecture seule. Voir [Algorithme de code des clients](/reference/ressources/referentiel/algorithme-de-code-des-clients).

#### `AlgoCodeFactureId`

Identifiant de l'algorithme de numérotation des factures. Lecture seule. Voir [Algorithme de code des factures](/reference/ressources/referentiel/algorithme-de-code-des-factures).

#### `AlgoCodeAffaireId`

Identifiant de l'algorithme de numérotation des affaires. Lecture seule. Voir [Algorithme de code des affaires](/reference/ressources/referentiel/algorithme-de-code-des-affaires).

#### `AlgoCodeApprenantId`

Identifiant de l'algorithme de numérotation des apprenants. Lecture seule.

#### `AlgoCodeRecrutementId`

Identifiant de l'algorithme de numérotation des candidatures. Lecture seule.

#### `AlgoCodeEnseignantId`

Identifiant de l'algorithme de numérotation des enseignants. Lecture seule. Voir [Algorithme de code des enseignants](/reference/ressources/referentiel/algorithme-de-code-des-enseignants).

#### `AlgoCodeCompteId`

Identifiant de l'algorithme de numérotation des comptes. Lecture seule. Voir [Algorithme de code des comptes](/reference/ressources/relation-entreprise/algorithme-de-code-des-comptes).

#### `AlgoCodeCoursId`

Identifiant de l'algorithme de numérotation des cours. Lecture seule. Voir [Algorithme de code des cours](/reference/ressources/referentiel/algorithme-de-code-des-cours).

#### `AlgoRUMId`

Identifiant de l'algorithme de génération des références uniques de mandat (RUM) SEPA. Lecture seule. Voir [Algorithme de RUM](/reference/ressources/referentiel/algorithme-de-rum).

#### `AlgoCodeDossierId`

Identifiant de l'algorithme de numérotation des dossiers. Lecture seule. Voir [Algorithme de code des dossiers RH](/reference/ressources/referentiel/algorithme-de-code-des-dossiers-rh).

#### `AlgoCodeConventionId`

Identifiant de l'algorithme de numérotation des conventions. Lecture seule. Voir [Algorithme de code des conventions](/reference/ressources/referentiel/algorithme-de-code-des-conventions).

#### `ISICAPIKey`

Clé d'API ISIC de l'entité juridique. Lecture seule.

#### `NumeroActivite`

Numéro de déclaration d'activité de l'organisme de formation. Lecture seule.

#### `NumeroUai`

Numéro UAI de l'établissement. Lecture seule.

#### `FileSystemRoot`

Racine du stockage de fichiers de l'entité juridique. Lecture seule.

#### `FileSystemSharename`

Nom du partage de stockage de fichiers de l'entité juridique. Lecture seule.

#### `NomSysteme`

Nom système de l'entité juridique. Vaut le `Nom` s'il n'est pas renseigné.

#### `MailDefaut`

Adresse e-mail utilisée par défaut par l'entité juridique. Lecture seule.

#### `IdSocieteFacturationParDefaut`

Identifiant de la société de facturation utilisée par défaut. Toujours écrit : s'il est omis, il vaut 0 et remplace la valeur existante.

#### `TypeCfaId`

Identifiant du type de CFA. Toujours écrit : s'il est omis, il vaut 0 et remplace la valeur existante.

### Données obligatoires

- `Nom`, nom ou libellé de la ressource
- `Code`, code de la ressource

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/EntiteJuridique \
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
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#EntiteJuridique/$entity",
  "Id": 2627370,
  "Nom": "Nom",
  "Code": "CODE",
  "Acronyme": "",
  "NumeroTVAIntracommunautaire": "",
  "SIRET": "",
  "CodeAPE": "",
  "CodeNAF": "",
  "CodeMedecineTravail": "",
  "CodeURSSAF": "",
  "AdresseId": 0,
  "TelephoneId": 0,
  "MailId": 0,
  "FaxId": 0,
  "NomDomaine": "",
  "MerchantID": "",
  "AlgoCodeClientId": 0,
  "AlgoCodeFactureId": 0,
  "AlgoCodeAffaireId": 0,
  "AlgoCodeApprenantId": 0,
  "AlgoCodeRecrutementId": 0,
  "AlgoCodeEnseignantId": 0,
  "AlgoCodeCompteId": 0,
  "AlgoCodeCoursId": 0,
  "AlgoRUMId": 0,
  "AlgoCodeDossierId": 0,
  "AlgoCodeConventionId": 0,
  "ISICAPIKey": "",
  "NumeroActivite": "",
  "NumeroUai": "",
  "FileSystemRoot": "",
  "FileSystemSharename": "",
  "NomSysteme": "",
  "Comptable": true,
  "Pedagogique": true,
  "MailDefaut": null,
  "SIREN": null,
  "Capital": 0,
  "FormeJuridique": null,
  "IdSocieteFacturationParDefaut": 0,
  "CodeAnalytique": null,
  "CleTableauBordApprentissage": null,
  "NumeroRCS": null,
  "TypeCfaId": 0,
  "IsiPortalGroupId": null,
  "Color": null,
  "PrefetRegion": null,
  "MentionRecouvrement": null,
  "MentionPenalitesRetard": null,
  "MentionEscompte": null,
  "Parametres": []
}
```

:::

## Modifier une entité juridique

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/EntiteJuridique/2627370 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "Nom",
  "Code": "CODE",
  "NomSysteme": "",
  "Comptable": true,
  "Pedagogique": true,
  "SIREN": null,
  "Capital": 0,
  "FormeJuridique": null,
  "IdSocieteFacturationParDefaut": 0,
  "CodeAnalytique": null,
  "CleTableauBordApprentissage": null,
  "NumeroRCS": null,
  "TypeCfaId": 0,
  "IsiPortalGroupId": null,
  "Color": null,
  "PrefetRegion": null,
  "MentionRecouvrement": null,
  "MentionPenalitesRetard": null,
  "MentionEscompte": null
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#EntiteJuridique/$entity",
  "Id": 2627370,
  "Nom": "Nom",
  "Code": "CODE",
  "Acronyme": "",
  "NumeroTVAIntracommunautaire": "",
  "SIRET": "",
  "CodeAPE": "",
  "CodeNAF": "",
  "CodeMedecineTravail": "",
  "CodeURSSAF": "",
  "AdresseId": 0,
  "TelephoneId": 0,
  "MailId": 0,
  "FaxId": 0,
  "NomDomaine": "",
  "MerchantID": "",
  "AlgoCodeClientId": 0,
  "AlgoCodeFactureId": 0,
  "AlgoCodeAffaireId": 0,
  "AlgoCodeApprenantId": 0,
  "AlgoCodeRecrutementId": 0,
  "AlgoCodeEnseignantId": 0,
  "AlgoCodeCompteId": 0,
  "AlgoCodeCoursId": 0,
  "AlgoRUMId": 0,
  "AlgoCodeDossierId": 0,
  "AlgoCodeConventionId": 0,
  "ISICAPIKey": "",
  "NumeroActivite": "",
  "NumeroUai": "",
  "FileSystemRoot": "",
  "FileSystemSharename": "",
  "NomSysteme": "",
  "Comptable": true,
  "Pedagogique": true,
  "MailDefaut": null,
  "SIREN": null,
  "Capital": 0,
  "FormeJuridique": null,
  "IdSocieteFacturationParDefaut": 0,
  "CodeAnalytique": null,
  "CleTableauBordApprentissage": null,
  "NumeroRCS": null,
  "TypeCfaId": 0,
  "IsiPortalGroupId": null,
  "Color": null,
  "PrefetRegion": null,
  "MentionRecouvrement": null,
  "MentionPenalitesRetard": null,
  "MentionEscompte": null,
  "Parametres": []
}
```

:::

## Supprimer une entité juridique

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/EntiteJuridique/2627370 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
