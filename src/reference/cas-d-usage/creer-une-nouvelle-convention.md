# Créer une nouvelle convention

Si vous souhaitez créer de façon automatisée les conventions des apprenants depuis un outil externe à AIMAIRA, vous
pouvez utiliser l’API publique. Une [convention][convention] est une convention de stage, un contrat d’apprentissage ou
un contrat de professionnalisation.

## Enchaînement

| Étape | Requête                                                       | Objectif                                                  |
|-------|---------------------------------------------------------------|-----------------------------------------------------------|
| 1     | `GET /Apprenant?$filter=Code eq '…'`                          | Trouver l’apprenant                                       |
| 2     | `GET /InscriptionSequence?$filter=ApprenantId eq {id}`        | Choisir la séquence de la convention                      |
| 3     | `GET /TypeConvention`                                         | Choisir le type de convention                             |
| 4     | `POST /Convention`                                            | Créer la convention                                       |
| 5     | `POST /PeriodeConvention`                                     | Donner ses dates à la convention                          |
| 6     | `POST /Entreprise`, `POST /Professionnel`                     | Créer l’entreprise et les contacts                        |
| 7     | `GET /Convention/{id}` puis `PUT /Convention/{id}`            | Renseigner l’entreprise et les contacts sur la convention |
| 8     | `POST /ConventionOrganismeFinanceur` (contrats en alternance) | Associer l’organisme financeur                            |
| 9     | `POST /Convention/{id}/SynchronisationAffaire`                | Créer les données de facturation                          |

Après chaque écriture, contrôlez `Id` dans la réponse : une écriture refusée répond `200` avec `Id` à `-1` (voir
[contrôle du résultat d’une écriture][controle-ecriture]).

## 1. Retrouver l’apprenant

La convention se crée pour un apprenant qui a déjà un dossier d’inscription : voir
[créer un nouveau dossier d’inscription][creer-un-dossier-d-inscription] ou
[retrouver un apprenant existant][retrouver-un-apprenant-existant].

Le filtre sur `Code` n’est traité par la base que si votre compte d’API est rattaché à un campus. Sinon, le serveur lit
tous les apprenants puis filtre en mémoire, ce qui est lent : gardez l’identifiant de l’apprenant dès que vous l’avez.

## 2. Choisir la séquence

La convention porte sur une [séquence][sequence] à laquelle l’apprenant est inscrit. Listez ses
[inscriptions aux séquences][inscription-a-une-sequence] :

::: code-group

```bash [cURL]
curl 'https://myapi.aimaira.net/GraphV1/InscriptionSequence?$filter=ApprenantId%20eq%202253466' \
  -u 'nomdutilisateur:motdepasse'
```

:::

Chaque élément donne un `SequenceId`. Pour connaître le type et les dates d’une séquence,
[lisez-la avec son identifiant][recuperer-une-sequence] plutôt que d’ajouter `$expand=Sequence` à la liste : sur une
liste, `$expand` charge chaque séquence par une requête à part.

À la création, le serveur reprend de la séquence le nombre d’heures de formation, les dates de formation
(`DebutFormation`, `FinFormation`) et le référent école s’ils ne sont pas fournis. Une séquence peut aussi porter un
échéancier de facturation (voir [appliquer un échéancier à une convention][appliquer-un-echeancier-a-une-convention]).

## 3. Choisir le type de convention

[Listez les types de convention][lister-les-types-de-convention] : le `Code` du type distingue la convention de stage
(`STG`), le contrat d’apprentissage (`APP`) et le contrat de professionnalisation (`PRO`), entre autres.

## 4. Créer la convention

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Convention \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "ApprenantId": 2253466,
  "SequenceId": 2251455,
  "TypeConventionId": 3342240
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

`ApprenantId`, `SequenceId` et `TypeConventionId` sont obligatoires. La réponse donne l’`Id` de la convention et son
`Code`, généré par le serveur. Le serveur renseigne aussi :

- `EtatConventionId`, s’il n’est pas fourni : le premier [état de convention][lister-les-etats-de-convention] actif,
  dans l’ordre ;
- `NbHeureFormation` : la durée de formation de la séquence, qui remplace la valeur envoyée ;
- `ModeContractuelId`, pour un contrat d’apprentissage enregistré sans [mode contractuel][mode-contractuel] : le mode
  par défaut.

::: warning État « SAISIE » et documents

Tant que la convention est dans un état de code `SAISIE`, chaque enregistrement de la convention met à la corbeille les
fichiers de son dossier (`Convention\{Code de la convention}`) dont le nom contient « convention » ou « usign ». Ne
déposez la convention signée qu’une fois la convention sortie de cet état (voir
[téléverser un document][televerser-un-document]).

:::

## 5. Ajouter les périodes

Les dates de la convention (`DateDebut`, `DateFin`) sont calculées par le serveur à partir de ses
[périodes de convention][periode-de-convention] : elles ne s’écrivent pas sur la convention. Créez au moins une
période avec `ConventionId`, `DateDebut` et `DateFin`.

## 6. Créer l’entreprise et les contacts

### Entreprise

Il n’existe pas de référentiel d’entreprises dans AIMAIRA : [créez l’entreprise][creer-une-entreprise] avant de la
renseigner sur la convention.

::: warning Attention

Chaque convention dispose d’une entité entreprise qui lui est propre, même si deux conventions différentes ciblent la
même entreprise physique. Cela veut dire que deux conventions ne peuvent pas avoir la même valeur renseignée dans le
champ `EntrepriseId`.

:::

### Tuteur, signataire et autres contacts

Un tuteur, un maître d’apprentissage, un signataire ou un autre contact est un [professionnel][creer-un-professionnel],
à créer avant de le renseigner sur la convention. Le tuteur, le signataire et l’autre contact doivent être trois
professionnels différents avec trois identifiants différents. Dans le cas où il s’agit de la même personne physique, il
faudra créer plusieurs professionnels avec les mêmes informations.

| Champ         | Convention de stage | Contrat d’apprentissage    | Contrat de professionnalisation        |
|---------------|---------------------|----------------------------|----------------------------------------|
| `MaitreId`    | tuteur              | maître d’apprentissage 1   | tuteur (employeur)                     |
| `MaitreBisId` |                     | maître d’apprentissage 2   | tuteur (entreprise utilisatrice)       |
| `SignataireId`| signataire          | signataire                 | signataire                             |
| `ReferentId`  | autre contact       | autre contact              | autre contact                          |

Pour une convention de stage, l’enseignant qui suit la convention se renseigne dans `EnseignantId` : retrouvez son
identifiant en [listant les enseignants][lister-les-enseignants].

## 7. Compléter la convention

L’API ne permet pas de modifier un champ seul : un `PUT` enregistre la convention telle qu’elle est envoyée (voir
[mise à jour des données][mise-a-jour]). Une fois l’entreprise et les professionnels créés, lisez la convention, puis
renvoyez-la complète avec leurs identifiants, en une seule modification :

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Convention/2410937 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "ApprenantId": 2253466,
  "SequenceId": 2251455,
  "TypeConventionId": 3342240,
  "EtatConventionId": 1502314,
  "EntrepriseId": 2410944,
  "MaitreId": 2410951,
  "SignataireId": 2410952,
  "ReferentId": 2410953,
  ...
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

Points d’attention :

- Pour un contrat d’apprentissage, renseigner l’entreprise peut déclencher l’import de l’échéancier de la séquence
  (voir [ce que le serveur fait déjà][echeancier-serveur]).
- Changer `TypeConventionId` supprime toutes les échéances d’apprentissage de la convention.
- Les informations de rémunération sont en partie portées par la convention (voir la section
  [rémunération de l’apprenant][convention-remuneration]), les autres par les
  [informations de rémunération][creer-remuneration]. Les frais de formation se renseignent avec les
  [frais de formation][creer-frais-formation].

Pour retrouver une convention plus tard, filtrez sur son code (`Convention?$filter=Code eq 'CS00056998'`) ou listez
les conventions de l’apprenant (`Apprenant/{id}/Conventions`) : sans filtre sur `Code`, la liste des conventions est
vide.

## 8. Ajouter l’organisme financeur

Pour un contrat d’apprentissage ou de professionnalisation, [listez les organismes financeurs][lister-les-organismes-financeurs],
puis [ajoutez l’organisme financeur à la convention][ajouter-un-organisme-financeur-a-une-convention] avec
`ConventionId` et `OrganismeFinanceurId`. Cette création n’importe pas d’échéancier.

## 9. Renseigner la facturation

Les échéances ne sont pas créées avec la convention : voir
[appliquer un échéancier à une convention][appliquer-un-echeancier-a-une-convention]. Une fois la convention et ses
échéances complètes, appelez la [synchronisation de l’affaire][creer-les-donnees-de-facturation]
(`POST /Convention/{id}/SynchronisationAffaire`), qui crée la structure de données de la facturation. Les clients créés
pour la convention se retrouvent ensuite comme indiqué dans
[récupérer les informations de facturation][recuperer-les-informations-de-facturation].

[controle-ecriture]: /creer-votre-integration/prise-en-main-de-l-api#controle-du-resultat-d-une-ecriture
[mise-a-jour]: /creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees
[creer-un-dossier-d-inscription]: /reference/cas-d-usage/creer-un-nouveau-dossier-d-inscription
[retrouver-un-apprenant-existant]: /reference/ressources/inscription/apprenant#retrouver-un-apprenant
[sequence]: /reference/ressources/pedagogie/sequence
[recuperer-une-sequence]: /reference/ressources/pedagogie/sequence#recuperer-une-sequence-avec-son-identifiant
[inscription-a-une-sequence]: /reference/ressources/pedagogie/inscription-a-une-sequence
[lister-les-types-de-convention]: /reference/ressources/relation-entreprise/type-de-convention#lister-les-types-de-convention
[convention]: /reference/ressources/relation-entreprise/convention
[convention-remuneration]: /reference/ressources/relation-entreprise/convention#remuneration-de-l-apprenant
[creer-les-donnees-de-facturation]: /reference/ressources/relation-entreprise/convention#creer-les-donnees-de-facturation
[recuperer-les-informations-de-facturation]: /reference/ressources/relation-entreprise/convention#recuperer-les-informations-de-facturation
[ajouter-un-organisme-financeur-a-une-convention]: /reference/ressources/relation-entreprise/convention#ajouter-un-organisme-financeur-a-la-convention
[lister-les-etats-de-convention]: /reference/ressources/relation-entreprise/etat-de-convention#lister-les-etats-de-convention
[mode-contractuel]: /reference/ressources/relation-entreprise/mode-contractuel
[periode-de-convention]: /reference/ressources/relation-entreprise/periode-de-convention#creer-une-periode-de-convention
[creer-une-entreprise]: /reference/ressources/relation-entreprise/entreprise#creer-une-entreprise
[creer-un-professionnel]: /reference/ressources/relation-entreprise/professionnel#creer-un-professionnel
[lister-les-enseignants]: /reference/ressources/academie/enseignant#lister-les-enseignants
[lister-les-organismes-financeurs]: /reference/ressources/relation-entreprise/organisme-financeur#lister-les-organismes-financeurs
[creer-remuneration]: /reference/ressources/relation-entreprise/remuneration#creer-les-informations-de-remuneration-d-une-convention
[creer-frais-formation]: /reference/ressources/relation-entreprise/frais-de-formation#creer-les-frais-de-formation-d-une-convention
[appliquer-un-echeancier-a-une-convention]: /reference/cas-d-usage/appliquer-un-echeancier-a-une-convention
[echeancier-serveur]: /reference/cas-d-usage/appliquer-un-echeancier-a-une-convention#ce-que-le-serveur-fait-deja
[televerser-un-document]: /reference/cas-d-usage/televerser-un-document
