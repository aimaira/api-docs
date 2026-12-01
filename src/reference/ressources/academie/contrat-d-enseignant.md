# Contrat d’enseignant

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

::: info À savoir

Si le code n'est pas fourni à la création, le serveur le génère avec l'algorithme de code des dossiers RH.

:::

## Récupérer un contrat d’enseignant avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Contrat/2605072 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Contrat/$entity",
  "Id": 2605072,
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

Identifiant de l'état du contrat. Si absent, le serveur pose l'état « Créé » (code `CREE`), à la création comme en modification : un PUT qui ne le renvoie pas remet le contrat à l'état « Créé ».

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
  "EnseignantId": 2071848
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Contrat/$entity",
  "Id": 2605072,
  "Nom": "",
  "Code": "",
  "EnseignantId": 2071848,
  "TypeContratId": 0,
  "EtatContratId": 2572385,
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

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Contrat/2605072 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "",
  "Code": "",
  "EnseignantId": 2071848,
  "TypeContratId": 0,
  "EtatContratId": 2572385,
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
  "CodesPieces": "",
  "IdContratOrigine": 0,
  "DateDebutInitial": null,
  "DateFinInitial": null
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Contrat/$entity",
  "Id": 2605072,
  "Nom": "",
  "Code": "",
  "EnseignantId": 2071848,
  "TypeContratId": 0,
  "EtatContratId": 2572385,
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
curl https://myapi.aimaira.net/GraphV1/Contrat/2605072 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
