# Scolarité antérieure

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

## Récupérer une scolarité antérieure avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Scolarite/1234567 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Scolarite/$entity",
  "Id": 1234567,
  "Nom": "",
  "Code": "",
  "DossierId": 0,
  "Debut": null,
  "Fin": null,
  "Diplome": "",
  "Etablissement": "",
  "CibleMarche": false,
  "EtablissementPartenaire": false,
  "AdresseId": 0,
  "DiplomeON": false,
  "CodeUai": "",
  "DomaineId": 0,
  "DiplomePrepareId": 0,
  "ResultatAcademiqueId": 0,
  "ScolariteSecondaire": false,
  "DateObtentionDiplome": null,
  "CanCandidate": false,
  "Subject": "",
  "EtablissementRang": 0,
  "CGE": false,
  "ComplementaryRank": 0
}
```

:::

## Créer une scolarité antérieure

### Champs particuliers

#### `Fin`

Date de fin de la scolarité. Vide si la scolarité est en cours.

#### `ResultatAcademiqueId`

Identifiant de la note contenant les résultats académiques. Le texte de la note est au format JSON. Voir [Note](/reference/ressources/core/note).

### Données obligatoires

- `DossierId`, identifiant du dossier de candidature *(voir [Dossier de candidature](/reference/ressources/admission/dossier))*

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Scolarite \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "DossierId": 1234567
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Scolarite/$entity",
  "Id": 1234567,
  "Nom": "",
  "Code": "",
  "DossierId": 1234567,
  "Debut": null,
  "Fin": null,
  "Diplome": "",
  "Etablissement": "",
  "CibleMarche": false,
  "EtablissementPartenaire": false,
  "AdresseId": 0,
  "DiplomeON": false,
  "CodeUai": "",
  "DomaineId": 0,
  "DiplomePrepareId": 0,
  "ResultatAcademiqueId": 0,
  "ScolariteSecondaire": false,
  "DateObtentionDiplome": null,
  "CanCandidate": false,
  "Subject": "",
  "EtablissementRang": 0,
  "CGE": false,
  "ComplementaryRank": 0
}
```

:::

## Modifier une scolarité antérieure

Comme pour toute autre mise à jour de données, [cette mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees) s’applique.

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Scolarite/1234567 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "DossierId": 1234567
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Scolarite/$entity",
  "Id": 1234567,
  "Nom": "",
  "Code": "",
  "DossierId": 1234567,
  "Debut": null,
  "Fin": null,
  "Diplome": "",
  "Etablissement": "",
  "CibleMarche": false,
  "EtablissementPartenaire": false,
  "AdresseId": 0,
  "DiplomeON": false,
  "CodeUai": "",
  "DomaineId": 0,
  "DiplomePrepareId": 0,
  "ResultatAcademiqueId": 0,
  "ScolariteSecondaire": false,
  "DateObtentionDiplome": null,
  "CanCandidate": false,
  "Subject": "",
  "EtablissementRang": 0,
  "CGE": false,
  "ComplementaryRank": 0
}
```

:::

## Supprimer une scolarité antérieure

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Scolarite/1234567 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
