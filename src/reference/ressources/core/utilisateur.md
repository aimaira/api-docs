# Utilisateur

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

::: info À savoir

La création et la modification ne renvoient pas l'utilisateur mais seulement son identifiant (nombre entier), ou -1 si le mot de passe manque ou ne peut pas être déchiffré avec l'authentification `Standalone`.

:::

## Lister les utilisateurs

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/User \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#User",
  "value": [
    {
      "Id": 2691250,
      "Nom": null,
      "Code": null,
      "Login": null,
      "Password": null,
      "Prenom": null,
      "Mail": null,
      "DateCreation": null,
      "DateModification": null,
      "DateSuppression": null,
      "ProfilUser": -1,
      "Actif": false,
      "TypeAuthentification": "Standalone",
      "Authorizations": []
    }
  ]
}
```

:::

## Récupérer un utilisateur avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/User/2691250 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#User/$entity",
  "Id": 2691250,
  "Nom": null,
  "Code": null,
  "Login": null,
  "Password": null,
  "Prenom": null,
  "Mail": null,
  "DateCreation": null,
  "DateModification": null,
  "DateSuppression": null,
  "ProfilUser": -1,
  "Actif": false,
  "TypeAuthentification": "Standalone",
  "Authorizations": []
}
```

:::

## Créer un utilisateur

### Champs particuliers

#### `Password`

Mot de passe de l'utilisateur. Chiffré avec la clé publique de l'API, puis encodé en base 64 (voir [Créer un nouvel utilisateur](/reference/cas-d-usage/creer-un-nouvel-utilisateur)). Obligatoire avec l'authentification `Standalone` : un mot de passe absent ou qui ne peut pas être déchiffré est refusé (réponse -1). Ignoré avec les autres authentifications. Jamais renvoyé en lecture.

#### `ProfilUser`

Profil d'accès de l'utilisateur. Valeurs : -1 non renseigné, 0 supprimé, 1 administrateur, 2 utilisateur, 3 invité, 4 désactivé. En écriture, seul 4 (désactivé) est conservé : toute autre valeur est remplacée par 2 (utilisateur).

#### `Actif`

Indique si l'utilisateur est actif. Calculé à partir de `ProfilUser`. Lecture seule.

#### `Authorizations`

Identifiants des entités auxquelles l'utilisateur a accès (campus, départements, marques, programmes, sociétés de facturation). Toujours vide en lecture et ignoré en écriture : les autorisations se lisent et s'ajoutent avec les fonctions dédiées de l'utilisateur.

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/User \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "Nom",
  "Code": "CODE",
  "Login": "texte",
  "Password": "texte",
  "Prenom": "texte",
  "Mail": "texte",
  "DateCreation": "2026-09-01T08:00:00+02:00",
  "DateModification": "2026-09-01T08:00:00+02:00",
  "DateSuppression": "2026-09-01T08:00:00+02:00",
  "ProfilUser": 1,
  "Actif": false,
  "TypeAuthentification": "None",
  "Authorizations": []
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#User/$entity",
  "Id": 2691250,
  "Nom": "Nom",
  "Code": "CODE",
  "Login": "texte",
  "Password": "texte",
  "Prenom": "texte",
  "Mail": "texte",
  "DateCreation": "2026-09-01T08:00:00+02:00",
  "DateModification": "2026-09-01T08:00:00+02:00",
  "DateSuppression": "2026-09-01T08:00:00+02:00",
  "ProfilUser": 1,
  "Actif": true,
  "TypeAuthentification": "None",
  "Authorizations": []
}
```

:::

## Modifier un utilisateur

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/User/2691250 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "Nom",
  "Code": "CODE",
  "Login": "texte",
  "Password": "texte",
  "Prenom": "texte",
  "Mail": "texte",
  "DateCreation": "2026-09-01T08:00:00+02:00",
  "DateModification": "2026-09-01T08:00:00+02:00",
  "DateSuppression": "2026-09-01T08:00:00+02:00",
  "ProfilUser": 1,
  "TypeAuthentification": "None",
  "Authorizations": []
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#User/$entity",
  "Id": 2691250,
  "Nom": "Nom",
  "Code": "CODE",
  "Login": "texte",
  "Password": "texte",
  "Prenom": "texte",
  "Mail": "texte",
  "DateCreation": "2026-09-01T08:00:00+02:00",
  "DateModification": "2026-09-01T08:00:00+02:00",
  "DateSuppression": "2026-09-01T08:00:00+02:00",
  "ProfilUser": 1,
  "Actif": true,
  "TypeAuthentification": "None",
  "Authorizations": []
}
```

:::

## Ajouter des autorisations à un utilisateur

Le paramètre `ids` liste les identifiants des entités à autoriser : [Campus](/reference/ressources/core/campus), [Département](/reference/ressources/pedagogie/departement), [Marque](/reference/ressources/core/marque), [Programme](/reference/ressources/core/programme) ou [Société de facturation](/reference/ressources/finance/societe-de-facturation). La requête est refusée (400) si la liste est vide, si un identifiant ne désigne aucune de ces entités ou si toutes les autorisations envoyées existent déjà.

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/User/2691250/AddAuthorizations \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "ids": []
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

Les identifiants de toutes les entités auxquelles l'utilisateur a désormais accès.

## Appliquer un modèle à un utilisateur

Le paramètre `templateId` est l'identifiant d'un [Modèle d’utilisateur](/reference/ressources/referentiel/modele-utilisateur). Les autorisations, permissions, profils et menus de l'utilisateur sont d'abord tous retirés, puis remplacés par ceux du modèle. Un modèle ou un utilisateur introuvable renvoie une erreur 400.

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/User/2691250/ApplyTemplate \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "templateId": 2792326
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

Les identifiants des entités auxquelles l'utilisateur a accès après application du modèle.

## Lister les autorisations d'un utilisateur

Renvoie les identifiants des entités auxquelles l'utilisateur a accès : [Campus](/reference/ressources/core/campus), [Département](/reference/ressources/pedagogie/departement), [Marque](/reference/ressources/core/marque), [Programme](/reference/ressources/core/programme) ou [Société de facturation](/reference/ressources/finance/societe-de-facturation).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/User/2691250/Authorizations \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#User(2691250)/Authorizations",
  "value": []
}
```

:::

## Lister les profils d'un utilisateur

Chaque profil est un individu rattaché à l'utilisateur (apprenant, candidat, enseignant…) ; `Type` en donne le type.

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/User/2691250/Profils \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Profil",
  "value": [
    {
      "Id": 2219967,
      "Nom": "",
      "Code": "",
      "Type": ""
    }
  ]
}
```

:::

<!-- reference:end -->
