# Créer un nouveau dossier de candidature

Si vous souhaitez importer les candidats et leur dossier de candidature depuis un outil externe à AIMAIRA qui ne dispose
pas d’une intégration native, vous pouvez utiliser l’API mise à votre disposition pour effectuer cet import.

## Enchaînement

| Étape | Requête                                                | Objectif                                       |
|-------|--------------------------------------------------------|------------------------------------------------|
| 1     | `GET /Mail?$filter=Adresse eq '…'`, sinon `POST /Mail` | Obtenir l’adresse e-mail du candidat           |
| 2     | `POST /Candidat`                                       | Créer le candidat                              |
| 3     | `GET /SessionRecrutement?$filter=ProgrammeId eq {id}`  | Choisir la voie d’admission                    |
| 4     | `GET /EtatCandidature`                                 | Choisir l’état de candidature initial          |
| 5     | `POST /Dossier`                                        | Créer le dossier de candidature et son affaire |
| 6     | `GET /Candidat/{CandidatId}/Dossiers`                  | Vérifier les dossiers du candidat              |

Après chaque création, contrôlez `Id` dans la réponse : une écriture refusée répond `200` avec `Id` à `-1` (voir
[contrôle du résultat d’une écriture][controle-ecriture]).

## 1. Créer ou retrouver l’adresse e-mail

Dans l’interface d’administration, seuls les candidats dont l’adresse e-mail a été renseignée s’affichent dans le menu
**Admission / Candidat**. L’adresse e-mail est une ressource à part, à créer avant le candidat.

Cherchez d’abord si l’adresse existe déjà avec un [filtre sur `Adresse`][rechercher-un-e-mail], puis, si elle n’existe
pas, [créez-la][creer-un-email]. Une adresse invalide n’est pas enregistrée. Gardez l’`Id` de la réponse : c’est le
`MailId` du candidat.

## 2. Créer le candidat

Avant de créer le candidat, vérifiez qu’il n’existe pas déjà (voir
[rechercher un candidat par e-mail][rechercher-un-candidat]). Puis [créez-le][creer-un-candidat] :

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Candidat \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "MARTIN",
  "Prenoms": "Léa",
  "CiviliteId": 1541028,
  "MailId": 9871235
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

Seul `Nom` est obligatoire. Le serveur génère le `Numero` du candidat (en général de la forme `C00000`) selon
l’algorithme de codification du campus, et crée l’individu du candidat s’il n’est pas fourni.

La liste des candidats n’est filtrée par la base que sur `Numero`, et seulement si votre compte d’API est rattaché à un
campus. Tout autre filtre est appliqué en mémoire après lecture de tous les candidats : gardez l’identifiant du candidat
dès que vous l’avez.

## 3. Choisir ou créer la voie d’admission

Le dossier de candidature porte sur une [voie d’admission][voie-d-admission] (`SessionRecrutementId`).
[Listez les voies d’admission][lister-les-voies-d-admission] du programme visé, avec un filtre sur `ProgrammeId` :

::: code-group

```bash [cURL]
curl 'https://myapi.aimaira.net/GraphV1/SessionRecrutement?$filter=ProgrammeId%20eq%202045269' \
  -u 'nomdutilisateur:motdepasse'
```

:::

Si aucune voie ne convient, [créez-en une][creer-une-voie-d-admission] avec ses données obligatoires : `Nom`,
`ProgrammeId`, `Debut` et `Fin`. Une voie d’admission est complète quand elle a aussi une période de rentrée
(`PeriodeRentreeId`, voir [lister les périodes][lister-les-periodes]). Les identifiants des programmes se trouvent en
[listant les programmes][lister-les-programmes].

## 4. Choisir l’état de candidature

[Listez les états de candidature][lister-les-etats-de-candidature] et gardez l’identifiant de l’état dans lequel le
dossier doit être créé, en fonction du flux de travail configuré.

## 5. Créer le dossier de candidature

[Créez le dossier][creer-un-dossier] avec ses données obligatoires :

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Dossier \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "CandidatId": 2398451,
  "SessionRecrutementId": 2312904,
  "EtatCandidatureId": 1187342
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

Le serveur complète le dossier :

- `AffaireId` : l’affaire (le dossier financier) est créée avec le dossier si elle n’est pas fournie ;
- `Numero` : généré s’il n’est pas fourni ;
- `DateDebut` : la date et l’heure courantes si elle n’est pas fournie ;
- `SessionId` : la session de la voie d’admission si elle n’est pas fournie.

Gardez l’`Id` et l’`AffaireId` de la réponse : l’`AffaireId` sert à
[récupérer les données financières du dossier][donnees-financieres].

## 6. Vérifier les dossiers du candidat

Pour relire les dossiers d’un candidat, passez par le candidat :

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Candidat/2398451/Dossiers \
  -u 'nomdutilisateur:motdepasse'
```

:::

La [liste des dossiers][lister-les-dossiers] (`GET /Dossier`) lit tous les dossiers de l’instance avant d’appliquer un
filtre : réservez-la aux traitements de masse.

[controle-ecriture]: /creer-votre-integration/prise-en-main-de-l-api#controle-du-resultat-d-une-ecriture
[rechercher-un-e-mail]: /reference/ressources/core/e-mail#rechercher-un-e-mail-existant
[creer-un-email]: /reference/ressources/core/e-mail#creer-un-e-mail
[rechercher-un-candidat]: /reference/ressources/admission/candidat#rechercher-un-candidat-par-e-mail
[creer-un-candidat]: /reference/ressources/admission/candidat#creation-d-un-candidat
[voie-d-admission]: /reference/ressources/admission/voie-d-admission
[creer-une-voie-d-admission]: /reference/ressources/admission/voie-d-admission#creer-une-voie-d-admission
[lister-les-voies-d-admission]: /reference/ressources/admission/voie-d-admission#lister-les-voies-d-admission
[lister-les-programmes]: /reference/ressources/core/programme#lister-les-programmes
[lister-les-periodes]: /reference/ressources/core/periode#lister-les-periodes
[lister-les-etats-de-candidature]: /reference/ressources/admission/etat-de-candidature#lister-les-etats-de-candidature
[creer-un-dossier]: /reference/ressources/admission/dossier#creer-un-dossier
[lister-les-dossiers]: /reference/ressources/admission/dossier#lister-les-dossiers
[donnees-financieres]: /reference/cas-d-usage/recuperer-les-donnees-financieres-du-dossier-de-candidature
