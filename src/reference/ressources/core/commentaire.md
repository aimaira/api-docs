# Commentaire

L’entité `Commentaire` contient une référence à un objet, sur lequel est stocké ce commentaire

Une référence peut être l'identifiant d'un objet de type:

* [Adresse](/reference/ressources/core/adresse)
* [Affaire](/reference/ressources/finance/affaire)
* [Ligne de balance client](/reference/ressources/finance/balance-client)
* [Candidat](/reference/ressources/admission/candidat)
* Candidature
* [Convention](/reference/ressources/relation-entreprise/convention)
* [Démarche de titre de séjour](/reference/ressources/inscription/demarche-de-titre-de-sejour)
* [Entité juridique](/reference/ressources/herite/entite-juridique)
* [Entreprise](/reference/ressources/relation-entreprise/entreprise)
* [Evaluateur](/reference/ressources/admission/evaluateur)
* [Facture](/reference/ressources/finance/facture)
* Individu
* [Inscription](/reference/ressources/inscription/inscription)
* LAN
* [E-mail](/reference/ressources/core/e-mail)
* [Professionnel](/reference/ressources/relation-entreprise/professionnel)
* [Réponse à un questionnaire](/reference/ressources/referentiel/reponse-a-un-questionnaire)
* [Telephone](/reference/ressources/core/telephone)

## Récupérer les commentaires d'une référence

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Commentaire?$filter=Reference eq 52136478 \
    -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Commentaire/$entity",
  "value": [
    {
      "Id": 12564789,
      "Nom": "NOM",
      "Code": "CODE",
      "Date": "2025-01-018T08:00:00.000+01:00",
      "Auteur": "mail@adresse.fr",
      "Texte": "Corps du commentaire",
      "Reference": 52136478
    },
    {
      "Id": 146987452,
      "Nom": "NOM",
      "Code": "CODE",
      "Date": "2025-01-018T08:00:00.000+01:00",
      "Auteur": "mail@adresse.fr",
      "Texte": "Corps du commentaire",
      "Reference": 52136478
    }
  ]
}
```

:::

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

## Récupérer un commentaire avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Commentaire/1234567 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Commentaire/$entity",
  "Id": 1234567,
  "Nom": "",
  "Code": "",
  "Date": null,
  "Auteur": "",
  "Texte": "",
  "Reference": 0
}
```

:::

## Créer un commentaire

### Données obligatoires

- `Texte`, texte du commentaire
- `Reference`, identifiant de l'objet commenté

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Commentaire \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "Texte": "texte",
  "Reference": 0
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Commentaire/$entity",
  "Id": 1234567,
  "Nom": "",
  "Code": "",
  "Date": null,
  "Auteur": "",
  "Texte": "texte",
  "Reference": 0
}
```

:::

## Modifier un commentaire

Comme pour toute autre mise à jour de données, [cette mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees) s’applique.

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Commentaire/1234567 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Texte": "texte",
  "Reference": 0
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Commentaire/$entity",
  "Id": 1234567,
  "Nom": "",
  "Code": "",
  "Date": null,
  "Auteur": "",
  "Texte": "texte",
  "Reference": 0
}
```

:::

## Supprimer un commentaire

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Commentaire/1234567 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
