# Enseignant d’un cours

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

::: info À savoir

À l'enregistrement, l'enseignant est aussi ajouté aux carnets de bord du cours. La liste `GET EnseignantCours` attend le cours dans le corps de la requête GET : `{"Id": 1234567}`, où `Id` est l'identifiant du cours. Sans ce corps, le serveur répond 400 ; `$filter` ne remplace pas le corps. Sans corps, utiliser `GET Cours/1234567/EnseignantsCours` (enseignants d'un cours) ou `GET Enseignant/1234567/EnseignantsCours` (cours d'un enseignant).

:::

## Lister les enseignants des cours

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/EnseignantCours \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#EnseignantCours",
  "value": [
    {
      "Id": 2477861,
      "Nom": "",
      "Code": "",
      "EnseignantId": 0,
      "CoursId": 0,
      "Responsable": false,
      "NbGroupe": 0,
      "Intervenant": true,
      "CodesGroupes": ""
    }
  ]
}
```

:::

## Récupérer un enseignant d’un cours avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/EnseignantCours/2477861 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#EnseignantCours/$entity",
  "Id": 2477861,
  "Nom": "",
  "Code": "",
  "EnseignantId": 0,
  "CoursId": 0,
  "Responsable": false,
  "NbGroupe": 0,
  "Intervenant": true,
  "CodesGroupes": ""
}
```

:::

## Créer un enseignant d’un cours

### Données obligatoires

- `EnseignantId`, identifiant de l'enseignant *(voir [Enseignant](/reference/ressources/academie/enseignant))*
- `CoursId`, identifiant du cours *(voir [Cours](/reference/ressources/pedagogie/cours))*

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/EnseignantCours \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "EnseignantId": 2071848,
  "CoursId": 2058904
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#EnseignantCours/$entity",
  "Id": 2477861,
  "Nom": "",
  "Code": "",
  "EnseignantId": 2071848,
  "CoursId": 2058904,
  "Responsable": false,
  "NbGroupe": 0,
  "Intervenant": true,
  "CodesGroupes": ""
}
```

:::

## Modifier un enseignant d’un cours

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/EnseignantCours/2477861 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "",
  "Code": "",
  "EnseignantId": 2071848,
  "CoursId": 2058904,
  "Responsable": false,
  "NbGroupe": 0,
  "Intervenant": true,
  "CodesGroupes": ""
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#EnseignantCours/$entity",
  "Id": 2477861,
  "Nom": "",
  "Code": "",
  "EnseignantId": 2071848,
  "CoursId": 2058904,
  "Responsable": false,
  "NbGroupe": 0,
  "Intervenant": true,
  "CodesGroupes": ""
}
```

:::

## Supprimer un enseignant d’un cours

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/EnseignantCours/2477861 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
