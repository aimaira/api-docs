# Cours d’une séquence

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

::: info À savoir

Un cours ne peut être rattaché qu'une fois à la même séquence. Si le cours est obligatoire, le serveur y inscrit tous les apprenants de la séquence. La liste `GET SequenceCours` attend le cours dans le corps de la requête GET : `{"Id": 1234567}`, où `Id` est l'identifiant du cours. Sans ce corps, le serveur répond 400 ; `$filter` ne remplace pas le corps. Sans corps, utiliser `GET Cours/1234567/SequencesCours` (séquences d'un cours) ou `GET Sequence/1234567/SequencesCours` (cours d'une séquence).

:::

## Lister les cours des séquences

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/SequenceCours \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#SequenceCours",
  "value": [
    {
      "Id": 2816298,
      "Nom": "",
      "Code": "",
      "SequenceId": 0,
      "CoursId": 0,
      "Obligatoire": false,
      "Ponderation": null,
      "Nbcredits": null,
      "ModuleId": 0,
      "RegleCalculId": 0
    }
  ]
}
```

:::

## Récupérer un cours d’une séquence avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/SequenceCours/2816298 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#SequenceCours/$entity",
  "Id": 2816298,
  "Nom": "",
  "Code": "",
  "SequenceId": 0,
  "CoursId": 0,
  "Obligatoire": false,
  "Ponderation": null,
  "Nbcredits": null,
  "ModuleId": 0,
  "RegleCalculId": 0
}
```

:::

## Créer un cours d’une séquence

### Données obligatoires

- `SequenceId`, identifiant de la séquence *(voir [Séquence](/reference/ressources/pedagogie/sequence))*
- `CoursId`, identifiant du cours

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/SequenceCours \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "SequenceId": 2608789,
  "CoursId": 2058904
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#SequenceCours/$entity",
  "Id": 2816298,
  "Nom": "",
  "Code": "",
  "SequenceId": 2608789,
  "CoursId": 2058904,
  "Obligatoire": false,
  "Ponderation": null,
  "Nbcredits": null,
  "ModuleId": 0,
  "RegleCalculId": 0
}
```

:::

## Modifier un cours d’une séquence

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/SequenceCours/2816298 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "",
  "Code": "",
  "SequenceId": 2608789,
  "CoursId": 2058904,
  "Obligatoire": false,
  "Ponderation": null,
  "Nbcredits": null,
  "ModuleId": 0,
  "RegleCalculId": 0
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#SequenceCours/$entity",
  "Id": 2816298,
  "Nom": "",
  "Code": "",
  "SequenceId": 2608789,
  "CoursId": 2058904,
  "Obligatoire": false,
  "Ponderation": null,
  "Nbcredits": null,
  "ModuleId": 0,
  "RegleCalculId": 0
}
```

:::

## Supprimer un cours d’une séquence

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/SequenceCours/2816298 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
