# Récupérer les notes d’un apprenant

Les résultats d’un apprenant se lisent à trois niveaux : la moyenne de chaque [séquence][inscription-a-une-sequence],
la moyenne de chaque [cours][inscription-a-un-cours], et la note de chaque [évaluation][evaluation] d’un cours.

## Enchaînement

| Étape | Requête                                                | Objectif                                                          |
|-------|--------------------------------------------------------|-------------------------------------------------------------------|
| 1     | `GET /InscriptionSequence?$filter=ApprenantId eq {id}` | Lire la moyenne et les crédits de chaque séquence                 |
| 2     | `GET /InscriptionCours?$filter=ApprenantId eq {id}`    | Lire la moyenne de chaque cours                                   |
| 3     | `GET /InscriptionCours/{id}/ApprenantEvaluation`       | Lire les notes de l’apprenant aux évaluations du cours            |
| 4     | `GET /Evaluation/{EvaluationId}`                       | Afficher le nom, la pondération et la publication des évaluations |

L’identifiant de l’apprenant se retrouve comme indiqué dans [retrouver un apprenant][retrouver-un-apprenant].

## 1. Moyennes des séquences

[Listez les séquences de l’apprenant][sequences-apprenant] :

::: code-group

```bash [cURL]
curl 'https://myapi.aimaira.net/GraphV1/InscriptionSequence?$filter=ApprenantId%20eq%202253465' \
  -u 'nomdutilisateur:motdepasse'
```

:::

Le filtre sur `ApprenantId` est traité par la base. Pour chaque séquence, lisez :

- `NoteRetenu` : la moyenne retenue, calculée par le serveur (`NoteFinale` si renseignée, sinon `NoteSurcharge`, à
  défaut `Note` ou `NoteAvantRattrapage`, plus `PointsCorrectionNote`) ;
- `CreditRetenu` : les crédits retenus, calculés de la même façon ;
- `Valide` : si la séquence est validée.

## 2. Moyennes des cours

[Listez les cours de l’apprenant][cours-apprenant] :

::: code-group

```bash [cURL]
curl 'https://myapi.aimaira.net/GraphV1/InscriptionCours?$filter=ApprenantId%20eq%202253465' \
  -u 'nomdutilisateur:motdepasse'
```

:::

Le filtre sur `ApprenantId` est traité par la base. Pour chaque cours, `NoteRetenu` donne la moyenne retenue
(`NoteFinale` si renseignée, sinon `Note` ou `NoteAvantRattrapage`, plus `Bonus`) et `CreditRetenu` les crédits
retenus. Gardez l’`Id` de chaque inscription au cours pour l’étape suivante.

## 3. Notes des évaluations

Un cours peut porter plusieurs évaluations. [Listez les notes de l’apprenant][evaluation-apprenant] pour chaque
inscription au cours :

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/InscriptionCours/2680509/ApprenantEvaluation \
  -u 'nomdutilisateur:motdepasse'
```

:::

Chaque note donne `EvaluationId`, `Note`, et la situation de l’apprenant : `Absent`, `Excuse`, `Dispense`,
`DeuxiemeSession`.

Les devoirs (subdivisions d’une évaluation de type **détaillée**) ne sont pas exposés par l’API : une évaluation
détaillée n’a pas de note directe, elle porte la moyenne des notes de ses devoirs.

## 4. Détail des évaluations

Pour afficher le nom, la `Ponderation` ou l’état de publication (`NotesPubliees`) d’une évaluation,
[lisez-la avec son identifiant][recuperer-une-evaluation]. Plusieurs notes partagent souvent la même évaluation :
lisez chaque `EvaluationId` distinct une seule fois, plutôt que d’ajouter `$expand=Evaluation` à la liste, qui charge
l’évaluation de chaque note par une requête à part.

[retrouver-un-apprenant]: /reference/ressources/inscription/apprenant#retrouver-un-apprenant
[sequences-apprenant]: /reference/ressources/inscription/apprenant#recuperer-les-sequences-auxquelles-un-apprenant-est-inscrit
[cours-apprenant]: /reference/ressources/inscription/apprenant#recuperer-les-cours-auxquels-un-apprenant-est-inscrit
[inscription-a-une-sequence]: /reference/ressources/pedagogie/inscription-a-une-sequence
[inscription-a-un-cours]: /reference/ressources/pedagogie/inscription-a-un-cours
[evaluation]: /reference/ressources/pedagogie/evaluation
[recuperer-une-evaluation]: /reference/ressources/pedagogie/evaluation#recuperer-une-evaluation-avec-son-identifiant
[evaluation-apprenant]: /reference/ressources/pedagogie/evaluation#lister-les-evaluations-d-un-apprenant
