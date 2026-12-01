# Contrat d’enseignant

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

## Récupérer un contrat d’enseignant avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Contrat/1234567 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Contrat/$entity",
  "Id": 1234567,
  "Nom": "",
  "Code": "",
  "EnseignantId": 0,
  "TypeContratId": 0,
  "EtatContratId": 0,
  "DateDebut": null,
  "DateFin": null,
  "Date": null,
  "DateSignature": null,
  "DateEnvoi": null,
  "DateDPAE": null,
  "CommentaireId": 0,
  "TauxHoraire": 0,
  "Avenant": false,
  "EntiteJuridiqueId": 0,
  "EmployeurId": 0,
  "CodesPieces": "",
  "NomEntreprise": "",
  "IdContratOrigine": 0,
  "Campus": "",
  "DateDebutInitial": null,
  "DateFinInitial": null
}
```

:::

## Créer un contrat d’enseignant

### Champs particuliers

#### `EtatContratId`

Identifiant de l'état du contrat. Si absent à la création, le serveur pose l'état « Créé » (code `CREE`).

#### `EmployeurId`

Identifiant de l'employeur du contrat. Ignoré à l'écriture. Lecture seule. Voir [Employeur](/reference/ressources/academie/employeur).

#### `NomEntreprise`

Nom de l'entreprise de l'employeur. Non enregistré à l'écriture. Lecture seule.

#### `Campus`

Nom du campus du contrat. Non enregistré à l'écriture. Lecture seule.

### Données obligatoires

- `EnseignantId`, identifiant de l'enseignant du contrat *(voir [Enseignant](/reference/ressources/academie/enseignant))*

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Contrat \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "EnseignantId": 1234567
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Contrat/$entity",
  "Id": 1234567,
  "Nom": "",
  "Code": "",
  "EnseignantId": 1234567,
  "TypeContratId": 0,
  "EtatContratId": 0,
  "DateDebut": null,
  "DateFin": null,
  "Date": null,
  "DateSignature": null,
  "DateEnvoi": null,
  "DateDPAE": null,
  "CommentaireId": 0,
  "TauxHoraire": 0,
  "Avenant": false,
  "EntiteJuridiqueId": 0,
  "EmployeurId": 0,
  "CodesPieces": "",
  "NomEntreprise": "",
  "IdContratOrigine": 0,
  "Campus": "",
  "DateDebutInitial": null,
  "DateFinInitial": null
}
```

:::

## Modifier un contrat d’enseignant

Comme pour toute autre mise à jour de données, [cette mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees) s’applique.

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Contrat/1234567 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "EnseignantId": 1234567
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Contrat/$entity",
  "Id": 1234567,
  "Nom": "",
  "Code": "",
  "EnseignantId": 1234567,
  "TypeContratId": 0,
  "EtatContratId": 0,
  "DateDebut": null,
  "DateFin": null,
  "Date": null,
  "DateSignature": null,
  "DateEnvoi": null,
  "DateDPAE": null,
  "CommentaireId": 0,
  "TauxHoraire": 0,
  "Avenant": false,
  "EntiteJuridiqueId": 0,
  "EmployeurId": 0,
  "CodesPieces": "",
  "NomEntreprise": "",
  "IdContratOrigine": 0,
  "Campus": "",
  "DateDebutInitial": null,
  "DateFinInitial": null
}
```

:::

## Supprimer un contrat d’enseignant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Contrat/1234567 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
