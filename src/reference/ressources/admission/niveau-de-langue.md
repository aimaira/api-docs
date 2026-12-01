# Niveau de langue

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

## Récupérer un niveau de langue avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/NiveauLangue/2773133 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#NiveauLangue/$entity",
  "Id": 2773133,
  "Nom": "",
  "Code": "",
  "DossierId": 0,
  "LangueEnseignementId": 0,
  "NiveauEcrit": "",
  "NiveauOral": "",
  "Langue": ""
}
```

:::

## Créer un niveau de langue

### Données obligatoires

- `DossierId`, identifiant du dossier de candidature *(voir [Dossier de candidature](/reference/ressources/admission/dossier))*
- `LangueEnseignementId`, identifiant de la langue évaluée *(voir [Langue d’enseignement](/reference/ressources/referentiel/langue-d-enseignement))*

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/NiveauLangue \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "DossierId": 2460967,
  "LangueEnseignementId": 2667600
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#NiveauLangue/$entity",
  "Id": 2773133,
  "Nom": "",
  "Code": "",
  "DossierId": 2460967,
  "LangueEnseignementId": 2667600,
  "NiveauEcrit": "",
  "NiveauOral": "",
  "Langue": ""
}
```

:::

## Modifier un niveau de langue

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/NiveauLangue/2773133 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "",
  "Code": "",
  "DossierId": 2460967,
  "LangueEnseignementId": 2667600,
  "NiveauEcrit": "",
  "NiveauOral": "",
  "Langue": ""
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#NiveauLangue/$entity",
  "Id": 2773133,
  "Nom": "",
  "Code": "",
  "DossierId": 2460967,
  "LangueEnseignementId": 2667600,
  "NiveauEcrit": "",
  "NiveauOral": "",
  "Langue": ""
}
```

:::

## Supprimer un niveau de langue

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/NiveauLangue/2773133 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
