# Description

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

## Récupérer une description avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Description/2556265 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Description/$entity",
  "Id": 2556265,
  "Streamid": "00000000-0000-0000-0000-000000000000",
  "DateCreation": "0001-01-01T00:00:00Z",
  "DateValidation": null,
  "Contexte": null,
  "Regroupement": null,
  "DossierTemp": null,
  "DossierCible": null,
  "Statut": 0,
  "Valideur": null
}
```

:::

## Créer une description

### Champs particuliers

#### `DateCreation`

Posée par le serveur ; ignorée à l'écriture. Lecture seule.

#### `Regroupement`

Code du type de pièce du fichier. Codes disponibles dans l'interface d'administration, Référentiel / Paramètres / Type de pièce.

#### `DossierTemp`

Chemin du dossier temporaire du fichier. Vaut `DossierCible` si absent à la création.

#### `Statut`

Statut de validation du document : 0 non validé, 1 validé. Vaut 0 si absent à la création. Pour valider le document, envoyer 1 avec `DateValidation` et `Valideur`.

### Données obligatoires

- `Streamid`, identifiant du fichier décrit : voir [Fichier](/reference/ressources/file/file)

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Description \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "Streamid": "00000000-0000-0000-0000-000000000000"
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Description/$entity",
  "Id": 2556265,
  "Streamid": "00000000-0000-0000-0000-000000000000",
  "DateCreation": "0001-01-01T00:00:00Z",
  "DateValidation": null,
  "Contexte": null,
  "Regroupement": null,
  "DossierTemp": null,
  "DossierCible": null,
  "Statut": 0,
  "Valideur": null
}
```

:::

<!-- reference:end -->
