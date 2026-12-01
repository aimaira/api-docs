# Récupérer les données financières du dossier de candidature

Le tableau de données _Admission ⟩ Suivi des candidatures_ de l’interface d’administration affiche, pour chaque
dossier de candidature, trois colonnes financières : **Paiement reçu**, **Type de paiement** et **Date de paiement**.
Ces données sont calculées à la volée : l’API ne les fournit pas, mais elle donne de quoi les recalculer.

## Enchaînement

| Étape | Requête                                               | Objectif                                |
|-------|-------------------------------------------------------|-----------------------------------------|
| 1     | `GET /Dossier/{id}`                                   | Trouver l’affaire du dossier            |
| 2     | `GET /BalanceClient?$filter=AffaireId eq {AffaireId}` | Lire les lignes de balance de l’affaire |
| 3     | calcul de votre côté                                  | Calculer les trois colonnes du tableau  |

## 1. Récupérer l’affaire du dossier

Chaque [dossier de candidature][dossier] porte l’identifiant de son [affaire][affaire] (le dossier financier) dans
`AffaireId`. [Lisez le dossier avec son identifiant][recuperer-un-dossier], ou listez les dossiers d’un candidat avec
`GET /Candidat/{id}/Dossiers`. Évitez la [liste de tous les dossiers][lister-les-dossiers] : elle lit tous les dossiers
de l’instance avant d’appliquer un filtre.

## 2. Lister les lignes de balance de l’affaire

[Listez les lignes de balance client][lister-les-lignes-de-balance-client] de l’affaire :

::: code-group

```bash [cURL]
curl 'https://myapi.aimaira.net/GraphV1/BalanceClient?$filter=AffaireId%20eq%202253467' \
  -u 'nomdutilisateur:motdepasse'
```

:::

Le filtre est appliqué par la base de données, et non en mémoire par le serveur de l’API. Seules les lignes actives sont
renvoyées.

## 3. Calculer les colonnes

Le tableau ne retient que les lignes au crédit du client, c’est-à-dire celles dont `CreditON` vaut `true` (paiements
et avoirs). Les factures, remboursements et rejets n’entrent pas dans le calcul.

| Colonne              | Calcul sur les lignes au crédit                                                                         |
|----------------------|---------------------------------------------------------------------------------------------------------|
| **Paiement reçu**    | Somme des `Montant`, si au moins une ligne a `EnNotrePossessionON` à `true` ; sinon `0`                   |
| **Type de paiement** | Le plus grand `Nom` (libellé de la ligne) dans l’ordre alphabétique                                     |
| **Date de paiement** | La `Date` la plus récente                                                                               |

`Montant` est toujours positif : le sens d’une ligne est donné par `CreditON`, et sa nature par `LibelleOperation`
(`Facture`, `Avoir`, `Paiement`, `Remboursement` ou `Rejet`). Pour afficher le [type de paiement][type-de-paiement]
d’une ligne plutôt que son libellé, lisez-le avec son `TypePaiementId`.

[dossier]: /reference/ressources/admission/dossier
[recuperer-un-dossier]: /reference/ressources/admission/dossier#recuperer-un-dossier-avec-son-identifiant
[lister-les-dossiers]: /reference/ressources/admission/dossier#lister-les-dossiers
[affaire]: /reference/ressources/finance/affaire
[lister-les-lignes-de-balance-client]: /reference/ressources/finance/balance-client#lister-les-balances-client-d-une-affaire
[type-de-paiement]: /reference/ressources/finance/type-de-paiement#recuperer-un-type-de-paiement-avec-son-identifiant
