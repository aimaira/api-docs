# Échéance de facturation

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

::: info À savoir

La liste exige un filtre sur l'échéancier (`$filter=EcheancierId eq 1234567`) ; sans ce filtre, la requête est refusée (HTTP 400).

:::

## Lister les échéances de facturation

::: code-group

```bash [cURL]
curl 'https://myapi.aimaira.net/GraphV1/EcheanceFacturation?$filter=EcheancierId%20eq%202755287' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#EcheanceFacturation",
  "value": [
    {
      "Id": 2793633,
      "Nom": "",
      "Code": "",
      "EcheancierId": 0,
      "NbHeureTheorique": 0,
      "NbHeureReelle": 0,
      "Date": null,
      "NoteId": 0,
      "Compte": "",
      "CodeAnalytique": "",
      "Libelle": "",
      "LibelleExterne": "",
      "CategoriePrestationId": 0,
      "PeriodeNom": null
    }
  ]
}
```

:::

## Récupérer une échéance de facturation avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/EcheanceFacturation/2793633 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#EcheanceFacturation/$entity",
  "Id": 2793633,
  "Nom": "",
  "Code": "",
  "EcheancierId": 0,
  "NbHeureTheorique": 0,
  "NbHeureReelle": 0,
  "Date": null,
  "NoteId": 0,
  "Compte": "",
  "CodeAnalytique": "",
  "Libelle": "",
  "LibelleExterne": "",
  "CategoriePrestationId": 0,
  "PeriodeNom": null
}
```

:::

## Créer une échéance de facturation

### Données obligatoires

- `EcheancierId`, identifiant de l'échéancier de facturation *(voir [Échéancier de facturation](/reference/ressources/relation-entreprise/echeancier-de-facturation))*
- `Date`, date de l'échéance
- `Compte`, compte comptable de l'échéance

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/EcheanceFacturation \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "EcheancierId": 2755287,
  "Date": "2026-09-01T08:00:00+02:00",
  "Compte": "texte"
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#EcheanceFacturation/$entity",
  "Id": 2793633,
  "Nom": "",
  "Code": "",
  "EcheancierId": 2755287,
  "NbHeureTheorique": 0,
  "NbHeureReelle": 0,
  "Date": "2026-09-01T08:00:00+02:00",
  "NoteId": 0,
  "Compte": "texte",
  "CodeAnalytique": "",
  "Libelle": "",
  "LibelleExterne": "",
  "CategoriePrestationId": 0,
  "PeriodeNom": null
}
```

:::

## Modifier une échéance de facturation

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/EcheanceFacturation/2793633 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "",
  "Code": "",
  "EcheancierId": 2755287,
  "NbHeureTheorique": 0,
  "NbHeureReelle": 0,
  "Date": "2026-09-01T08:00:00+02:00",
  "NoteId": 0,
  "Compte": "texte",
  "CodeAnalytique": "",
  "Libelle": "",
  "LibelleExterne": "",
  "CategoriePrestationId": 0,
  "PeriodeNom": null
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#EcheanceFacturation/$entity",
  "Id": 2793633,
  "Nom": "",
  "Code": "",
  "EcheancierId": 2755287,
  "NbHeureTheorique": 0,
  "NbHeureReelle": 0,
  "Date": "2026-09-01T08:00:00+02:00",
  "NoteId": 0,
  "Compte": "texte",
  "CodeAnalytique": "",
  "Libelle": "",
  "LibelleExterne": "",
  "CategoriePrestationId": 0,
  "PeriodeNom": null
}
```

:::

## Supprimer une échéance de facturation

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/EcheanceFacturation/2793633 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
