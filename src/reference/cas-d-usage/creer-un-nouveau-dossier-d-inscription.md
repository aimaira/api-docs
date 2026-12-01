# Créer un nouveau dossier d’inscription

Si vous souhaitez importer les apprenants et leur dossier d’inscription depuis un outil externe à AIMAIRA qui ne
dispose pas d’une intégration native, vous pouvez utiliser l’API mise à votre disposition pour effectuer cet import.

## Enchaînement

| Étape | Requête                                                            | Objectif                                                    |
|-------|--------------------------------------------------------------------|-------------------------------------------------------------|
| 1     | `GET /Mail?$filter=Adresse eq '…'`, sinon `POST /Mail`             | Obtenir l’adresse e-mail de l’apprenant                     |
| 2     | `GET /Civilite`                                                    | Choisir la civilité de l’apprenant                          |
| 3     | `POST /Apprenant`                                                  | Créer l’apprenant                                           |
| 4     | `GET /Programme`, `GET /RegimeInscription`, `GET /EtatInscription` | Choisir le programme, le régime et l’issue de l’inscription |
| 5     | `GET /Recrutement?$filter=ProgrammeId eq {id}`                     | Choisir la voie d’entrée et connaître son parcours          |
| 6     | `POST /Inscription`                                                | Créer le dossier d’inscription et son affaire               |
| 7     | `GET /Parcours/{ParcoursId}?$expand=ParcoursPeriodes`              | Connaître les périodes du parcours                          |
| 8     | `POST /InscriptionPeriode`, pour chaque période                    | Inscrire l’apprenant à chaque période                       |
| 9     | `POST /Client` puis `POST /ClientPourAffaire`                      | Créer le compte client et le lier à l’affaire               |

Les listes de l’étape 2 et de l’étape 4 changent rarement : lisez-les une fois et gardez leurs identifiants plutôt que
de les relire pour chaque apprenant.

Après chaque création, contrôlez `Id` dans la réponse : une écriture refusée répond `200` avec `Id` à `-1` (voir
[contrôle du résultat d’une écriture][controle-ecriture]).

## 1. Créer ou retrouver l’adresse e-mail

Dans l’interface d’administration, seuls les apprenants dont l’adresse e-mail a été renseignée s’affichent dans le menu
**Inscription / Suivi des inscriptions**. L’adresse e-mail est une ressource à part, à créer avant l’apprenant.

Cherchez d’abord si l’adresse existe déjà avec un [filtre sur `Adresse`][rechercher-un-e-mail], puis, si elle n’existe
pas, [créez-la][creer-un-email] :

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Mail \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "Adresse": "emmanuel.fernandez@outlook.com"
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

Une adresse invalide n’est pas enregistrée. Gardez l’`Id` de la réponse : c’est le `MailId` de l’apprenant.

## 2. Choisir la civilité

[Listez les civilités][lister-les-civilites] configurées dans l’interface d’administration et gardez l’identifiant de
celle de l’apprenant : c’est son `CiviliteId`.

## 3. Créer l’apprenant

Avant de créer l’apprenant, vérifiez qu’il n’existe pas déjà (voir [retrouver un apprenant][retrouver-un-apprenant]).
Puis [créez-le][creer-un-apprenant] avec ses données obligatoires : `Nom`, `Prenoms`, `CiviliteId` et `MailId`.

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Apprenant \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "FERNANDEZ",
  "Prenoms": "Emmanuel",
  "CiviliteId": 1541027,
  "MailId": 9871234
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

## 4. Récupérer le programme, le régime et l’issue

- [Listez les programmes][lister-les-programmes] : `ProgrammeId`.
- [Listez les régimes de l’apprenant][lister-les-regimes-de-l-apprenant] : `RegimeInscriptionId`.
- [Listez les issues et états d’inscription][lister-les-etats-d-inscription] : `EtatInscriptionId`.

## 5. Choisir la voie d’entrée

[Listez les voies d’entrée][lister-les-voies-d-entrees] du programme avec un filtre sur `ProgrammeId`, que le serveur
transmet à la base :

::: code-group

```bash [cURL]
curl 'https://myapi.aimaira.net/GraphV1/Recrutement?$filter=ProgrammeId%20eq%202045269' \
  -u 'nomdutilisateur:motdepasse'
```

:::

::: warning Voie d’entrée absente

L’API n’expose que les voies d’entrée qui ont une référence externe. Une voie d’entrée visible dans l’interface
d’administration peut donc manquer dans la réponse.

:::

Gardez l’`Id` de la voie d’entrée (`RecrutementId` de l’inscription) et son `ParcoursId`.

## 6. Créer le dossier d’inscription

[Créez l’inscription][creer-un-dossier-d-inscription] avec ses données obligatoires :

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Inscription \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "ApprenantId": 2253466,
  "ProgrammeId": 2045269,
  "RecrutementId": 2178667,
  "RegimeInscriptionId": 2779460,
  "EtatInscriptionId": 2420929,
  "DateInscription": "2026-09-01T00:00:00+02:00"
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

Le serveur crée l’affaire (le dossier financier) de l’inscription : gardez l’`Id` et l’`AffaireId` de la réponse. Si
`EntiteJuridiqueId` n’est pas fourni, il pose la société de facturation définie pour ce régime sur le programme, à défaut
l’entité juridique du programme.

Pour retrouver plus tard les inscriptions d’un apprenant, préférez l’identifiant gardé ici au filtre
`Inscription?$filter=ApprenantId eq …` : ce filtre est appliqué en mémoire après lecture de toutes les inscriptions.

## 7. Récupérer les périodes du parcours

Lisez le parcours de la voie d’entrée avec ses périodes (voir
[lister les périodes du parcours][lister-les-periodes-d-un-parcours]) :

::: code-group

```bash [cURL]
curl 'https://myapi.aimaira.net/GraphV1/Parcours/2215168?$expand=ParcoursPeriodes' \
  -u 'nomdutilisateur:motdepasse'
```

:::

Chaque [période du parcours][periode-d-un-parcours] donne `PeriodeId`, `LibellePeriode`, `Debut` et `Fin`.

## 8. Inscrire l’apprenant aux périodes

Pour chaque période du parcours, [liez l’inscription à la période][lier-une-periode-a-une-inscription] :

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/InscriptionPeriode \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "InscriptionId": 2253468,
  "PeriodeId": 1326458,
  "LibellePeriode": "2026/2027",
  "Debut": "2026-09-01T00:00:00+02:00",
  "Fin": "2027-08-31T00:00:00+02:00",
  "RegimeInscriptionId": 2779460,
  "EtatInscriptionId": 2420929,
  "RecrutementId": 2178667
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

`InscriptionId`, `Debut` et `Fin` sont obligatoires, ainsi que `PeriodeId` ou `LibellePeriode`. Sur la période en cours,
l’issue (`EtatInscriptionId`) est répercutée sur l’inscription.

## 9. Créer le compte client lié à l’inscription

1. [Créez un client][creer-un-client] avec `EntiteJuridiqueId`, `NatureClientId`, `Nom` et `Prenoms`. Les coordonnées
   de l’apprenant ne sont pas copiées : créez une adresse e-mail propre au client plutôt que de réutiliser le `MailId`
   de l’apprenant.
2. [Liez le client à l’affaire][lier-un-client-a-une-affaire] de l’inscription : `POST /ClientPourAffaire` avec
   `AffaireId` (étape 6) et `ClientId`. Un `TauxTVA` à `0` est remplacé par le taux par défaut de la société de
   facturation de l’affaire.

[controle-ecriture]: /creer-votre-integration/prise-en-main-de-l-api#controle-du-resultat-d-une-ecriture
[rechercher-un-e-mail]: /reference/ressources/core/e-mail#rechercher-un-e-mail-existant
[creer-un-email]: /reference/ressources/core/e-mail#creer-un-e-mail
[lister-les-civilites]: /reference/ressources/core/civilite#lister-les-civilites
[retrouver-un-apprenant]: /reference/ressources/inscription/apprenant#retrouver-un-apprenant
[creer-un-apprenant]: /reference/ressources/inscription/apprenant#creation-d-un-apprenant
[lister-les-programmes]: /reference/ressources/core/programme#lister-les-programmes
[lister-les-regimes-de-l-apprenant]: /reference/ressources/inscription/regime-de-l-apprenant#lister-les-regimes
[lister-les-voies-d-entrees]: /reference/ressources/inscription/voie-d-entree#lister-les-voies-d-entrees
[lister-les-etats-d-inscription]: /reference/ressources/inscription/issue-etat-d-inscription#lister-les-issues-etats-d-inscription
[creer-un-dossier-d-inscription]: /reference/ressources/inscription/inscription#creer-une-inscription
[lister-les-periodes-d-un-parcours]: /reference/ressources/inscription/parcours#lister-les-periodes-du-parcours
[periode-d-un-parcours]: /reference/ressources/inscription/periode-d-un-parcours
[lier-une-periode-a-une-inscription]: /reference/ressources/inscription/inscription#lier-l-inscription-a-une-periode
[creer-un-client]: /reference/ressources/finance/client#creer-un-client
[lier-un-client-a-une-affaire]: /reference/ressources/finance/client-pour-affaire
