# Appliquer un échéancier de facturation à une convention

Un échéancier de facturation est un modèle d’échéances défini sur un programme et rattaché à une
[séquence][sequence]. Appliquer un échéancier à une [convention][convention], c’est recréer chacune de ses échéances
comme échéance de la convention.

Les ressources à utiliser dépendent du type de la convention, donné par le code de son
[type de convention][type-de-convention] :

| Type de convention                     | Contrat d’apprentissage (code `APP`)                                    | Contrat de professionnalisation (code `PRO`)          |
|----------------------------------------|-------------------------------------------------------------------------|-------------------------------------------------------|
| Champ de la séquence                   | `EcheancierFacturationApprentissageId`                                  | `EcheancierFacturationProId`                          |
| Échéancier modèle                      | [Échéancier de facturation d’apprentissage][echeancier-app]             | [Échéancier de facturation][echeancier-pro]           |
| Échéances du modèle                    | [Échéance de facturation d’apprentissage][echeance-modele-app]          | [Échéance de facturation][echeance-modele-pro]        |
| Échéances de la convention             | [Échéance d’apprentissage d’une convention][echeance-convention-app]    | [Échéance de convention][echeance-convention-pro]     |

## Ce que le serveur fait déjà

Pour un contrat d’apprentissage, le serveur importe lui-même l’échéancier de la séquence quand une
[modification de la convention][modifier-une-convention] change son entreprise (`EntrepriseId`). Il le fait seulement
si :

- la séquence porte un échéancier d’apprentissage ;
- la convention a une date de début et une date de fin, c’est-à-dire au moins une
  [période de convention][periode-de-convention] ;
- la convention n’a encore aucune échéance de la même part : les échéances à facturer à l’entreprise
  (`IsEntreprise` à `true` dans le modèle) sont importées si une entreprise est renseignée, les autres si un
  [organisme financeur][organisme-financeur-convention] est associé.

Listez donc toujours les échéances de la convention avant d’en créer, pour ne pas les doubler.

Le serveur n’importe rien pour un contrat de professionnalisation, ni à la création de la convention (elle n’a pas encore
de période). L’ajout d’un organisme financeur avec la ressource [organisme financeur d’une
convention][organisme-financeur-convention] n’importe rien non plus.

::: danger Changement de type de convention

Quand une modification change `TypeConventionId`, le serveur supprime toutes les échéances d’apprentissage de la
convention.

:::

## Enchaînement

| Étape | Requête                                                                 | Objectif                                                                   |
|-------|-------------------------------------------------------------------------|----------------------------------------------------------------------------|
| 1     | `GET /Convention/{id}`                                                  | Connaître le type, la séquence et l’entreprise de la convention            |
| 2     | `GET /TypeConvention/{TypeConventionId}`                                | Savoir s’il s’agit d’un contrat d’apprentissage ou de professionnalisation |
| 3     | `GET /Sequence/{SequenceId}`                                            | Trouver l’échéancier modèle de la séquence                                 |
| 4     | `GET /EcheanceFacturationApprentissage?$filter=EcheancierId eq {id}`    | Lire les échéances du modèle à recopier                                    |
| 5     | `GET /EcheanceApprentissageConvention?$filter=ConventionId eq {id}`     | Repérer les échéances déjà présentes, pour ne pas les doubler              |
| 6     | `GET /ConventionOrganismeFinanceur?$filter=ConventionId eq {id}`        | Trouver l’organisme financeur à facturer                                   |
| 7     | `POST /EcheanceApprentissageConvention`, pour chaque échéance du modèle | Créer les échéances de la convention                                       |
| 8     | `POST /Convention/{id}/SynchronisationAffaire`                          | Mettre à jour les données de facturation                                   |

Pour un contrat de professionnalisation, les étapes 4, 5 et 7 utilisent `EcheanceFacturation` et `EcheanceConvention`.

### 1 à 3. Retrouver l’échéancier de la convention

Lisez la [convention][recuperer-une-convention], puis son [type de convention][recuperer-un-type-de-convention] pour
connaître son code, puis sa [séquence][recuperer-une-sequence]. Selon le type, l’échéancier modèle est dans
`EcheancierFacturationApprentissageId` ou dans `EcheancierFacturationProId` ; `0` signifie que la séquence n’en porte
pas.

Pour choisir un autre échéancier d’apprentissage du programme, [listez-les][lister-echeanciers-app] avec un filtre sur
`ProgrammeId` : sans ce filtre, la liste est vide. Les échéanciers de professionnalisation ne se listent pas : ils se
lisent seulement avec leur identifiant.

### 4. Lister les échéances du modèle

::: code-group

```bash [cURL]
curl 'https://myapi.aimaira.net/GraphV1/EcheanceFacturationApprentissage?$filter=EcheancierId%20eq%202317425' \
  -u 'nomdutilisateur:motdepasse'
```

:::

Le filtre sur `EcheancierId` est obligatoire : sans lui, la requête répond `400`. Il en va de même pour
`EcheanceFacturation`.

### 5. Lister les échéances de la convention

::: code-group

```bash [cURL]
curl 'https://myapi.aimaira.net/GraphV1/EcheanceApprentissageConvention?$filter=ConventionId%20eq%202410937' \
  -u 'nomdutilisateur:motdepasse'
```

:::

Le filtre sur `ConventionId` est obligatoire : sans lui, la requête répond `400`. Il en va de même pour
`EcheanceConvention`. Une échéance avec `EntrepriseId` renseigné appartient à la part de l’entreprise, une échéance avec
`OPCAId` renseigné à celle de l’organisme financeur.

### 6. Retrouver l’organisme financeur

Les échéances de l’organisme financeur se facturent à l’organisme financeur de la convention. Lisez-le avec la
ressource [organisme financeur d’une convention][lister-organisme-financeur-convention], filtrée sur `ConventionId`.
Vous pouvez passer son `OrganismeFinanceurId` dans `OPCAId` : si c’est une antenne, le serveur le remplace par
l’organisme de facturation dont elle dépend.

### 7. Créer les échéances de la convention

Pour chaque échéance du modèle, créez une [échéance d’apprentissage de la convention][creer-echeance-app]. Quand le
serveur fait l’import lui-même, il recopie ces champs :

| Échéance du modèle      | Échéance de la convention                                                                |
|-------------------------|------------------------------------------------------------------------------------------|
| `Libelle`               | `Libelle`                                                                                |
| `Montant`               | `Montant`                                                                                |
| `Pourcentage`           | `Pourcentage`                                                                            |
| `Date`                  | `Date`                                                                                   |
| `Compte`                | `Compte`                                                                                 |
| `CodeAnalytique`        | `CodeAnalytique`                                                                         |
| `LibelleExterne`        | `LibelleExterne`                                                                         |
| `CategoriePrestationId` | `CategoriePrestationId`                                                                  |
| `PeriodeNom`            | `PeriodeNom`                                                                             |
| `IsEntreprise`          | `EntrepriseId` de la convention si `true`, sinon `OPCAId` (organisme financeur)          |
|                         | `ConventionId` : identifiant de la convention                                            |

Pour la part de l’organisme financeur, le serveur décale aussi toutes les dates : de l’écart entre la date de début de
la convention et la date de la première échéance du modèle. Les dates de la part de l’entreprise sont reprises telles
quelles.

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/EcheanceApprentissageConvention \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "ConventionId": 2410937,
  "OPCAId": 2217200,
  "Libelle": "Échéance 1",
  "Montant": 2400.0,
  "Pourcentage": 40.0,
  "Date": "2026-10-01T00:00:00+02:00",
  "Compte": "706100",
  "CodeAnalytique": "APP",
  "LibelleExterne": "Première échéance",
  "CategoriePrestationId": 2219874,
  "PeriodeNom": "2026/2027"
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

Contrôlez `Id` dans chaque réponse : une échéance refusée (sans `ConventionId`, `Compte` ou `Date`, par exemple) répond
`200` avec `Id` à `-1`. Si `PeriodeNom` ne correspond à aucune période d’inscription de l’apprenant, le serveur le
remplace par la période qui contient la date de l’échéance.

Pour un contrat de professionnalisation, créez une [échéance de convention][creer-echeance-pro] avec `ConventionId`,
`Date`, `Compte`, `CodeAnalytique`, `Libelle`, `LibelleExterne`, `CategoriePrestationId`, `PeriodeNom`,
`NbHeureTheorique` et `NbHeureReelle` repris du modèle. Le montant d’une échéance de convention vaut
`NbHeureReelle` × `Taux` : renseignez `Taux` avec le taux horaire à facturer (la convention porte `TauxOPCA` et
`TauxEntreprise`), et `EntrepriseId` ou `OPCAId` selon le payeur, le modèle ne l’indiquant pas.

### 8. Mettre à jour les données de facturation

Une échéance créée par l’API ne met pas à jour la facturation de la convention. Une fois toutes les échéances créées,
appelez la [synchronisation de l’affaire][creer-les-donnees-de-facturation] :

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Convention/2410937/SynchronisationAffaire \
  --request POST \
  -u 'nomdutilisateur:motdepasse'
```

:::

[sequence]: /reference/ressources/pedagogie/sequence
[recuperer-une-sequence]: /reference/ressources/pedagogie/sequence#recuperer-une-sequence-avec-son-identifiant
[convention]: /reference/ressources/relation-entreprise/convention
[recuperer-une-convention]: /reference/ressources/relation-entreprise/convention#recuperer-une-convention-avec-son-identifiant
[modifier-une-convention]: /reference/ressources/relation-entreprise/convention#modifier-une-convention
[creer-les-donnees-de-facturation]: /reference/ressources/relation-entreprise/convention#creer-les-donnees-de-facturation
[type-de-convention]: /reference/ressources/relation-entreprise/type-de-convention
[recuperer-un-type-de-convention]: /reference/ressources/relation-entreprise/type-de-convention#recuperer-un-type-de-convention-avec-son-identifiant
[periode-de-convention]: /reference/ressources/relation-entreprise/periode-de-convention
[organisme-financeur-convention]: /reference/ressources/relation-entreprise/organisme-financeur-d-une-convention
[lister-organisme-financeur-convention]: /reference/ressources/relation-entreprise/organisme-financeur-d-une-convention#lister-les-organismes-financeurs-des-conventions
[echeancier-app]: /reference/ressources/relation-entreprise/echeancier-de-facturation-d-apprentissage
[lister-echeanciers-app]: /reference/ressources/relation-entreprise/echeancier-de-facturation-d-apprentissage#lister-les-echeanciers-de-facturation-d-apprentissage
[echeancier-pro]: /reference/ressources/relation-entreprise/echeancier-de-facturation
[echeance-modele-app]: /reference/ressources/relation-entreprise/echeance-de-facturation-d-apprentissage
[echeance-modele-pro]: /reference/ressources/relation-entreprise/echeance-de-facturation
[echeance-convention-app]: /reference/ressources/relation-entreprise/echeance-d-apprentissage-d-une-convention
[creer-echeance-app]: /reference/ressources/relation-entreprise/echeance-d-apprentissage-d-une-convention#creer-une-echeance-d-apprentissage-d-une-convention
[echeance-convention-pro]: /reference/ressources/relation-entreprise/echeance-de-convention
[creer-echeance-pro]: /reference/ressources/relation-entreprise/echeance-de-convention#creer-une-echeance-de-convention
