# Localisation d’une badgeuse

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

## Récupérer une localisation d’une badgeuse avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Localisation/2678829 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Localisation/$entity",
  "Id": 2678829,
  "Nom": "",
  "Code": "",
  "TerminalId": 0,
  "EntiteJuridiqueId": 0,
  "CodeSalle": null,
  "DateDebut": "0001-01-01T00:00:00Z",
  "DateFin": null
}
```

:::

## Créer une localisation d’une badgeuse

### Données obligatoires

- `TerminalId`, identifiant de la badgeuse *(voir [Badgeuse](/reference/ressources/referentiel/badgeuse))*
- `EntiteJuridiqueId`, identifiant de l'entité juridique de la localisation *(voir [Campus](/reference/ressources/core/campus))*
- `DateDebut`, date de début de la localisation

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Localisation \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "TerminalId": 2868516,
  "EntiteJuridiqueId": 2064583,
  "DateDebut": "2026-09-01T08:00:00+02:00"
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Localisation/$entity",
  "Id": 2678829,
  "Nom": "",
  "Code": "",
  "TerminalId": 2868516,
  "EntiteJuridiqueId": 2064583,
  "CodeSalle": null,
  "DateDebut": "2026-09-01T08:00:00+02:00",
  "DateFin": null
}
```

:::

## Modifier une localisation d’une badgeuse

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Localisation/2678829 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "",
  "Code": "",
  "TerminalId": 2868516,
  "EntiteJuridiqueId": 2064583,
  "CodeSalle": null,
  "DateDebut": "2026-09-01T08:00:00+02:00",
  "DateFin": null
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Localisation/$entity",
  "Id": 2678829,
  "Nom": "",
  "Code": "",
  "TerminalId": 2868516,
  "EntiteJuridiqueId": 2064583,
  "CodeSalle": null,
  "DateDebut": "2026-09-01T08:00:00+02:00",
  "DateFin": null
}
```

:::

## Supprimer une localisation d’une badgeuse

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Localisation/2678829 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
