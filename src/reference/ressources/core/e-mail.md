# E-mail

## Créer un e-mail

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Mail \
    --request POST \
    --header 'Content-Type: application/json' \
    --data '{
  "Adresse": "jean.dupont@ecole.fr",
  "IsDuplicate": false
}' \
	-u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Mail/$entity",
  "Id": 2253448,
  "Nom": "",
  "Code": "",
  "Adresse": "jean.dupont@ecole.fr",
  "IsDuplicate": false
}
```

:::

## Rechercher un e-mail existant

Cet endpoint retourne la liste des e-mails correspondants à l’adresse passée en paramètre.

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Mail?$filter=Adresse eq 'mon.adresse@email.fr' \
    --header 'Content-Type: application/json' \
    -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Mail",
  "value": [
    {
      "Id": 12345678,
      "Nom": "",
      "Code": "",
      "Adresse": "mon.adresse@email.fr",
      "IsDuplicate": false
    }
  ]
}
```

:::

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

::: info À savoir

Un refus (adresse invalide ou droits insuffisants) renvoie un `Id` négatif, code d'erreur différent de -1 ; un échec de l'enregistrement renvoie l'`Id` d'origine : 0 en création, l'identifiant inchangé en modification.

:::

## Récupérer un e-mail avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Mail/2380782 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Mail/$entity",
  "Id": 2380782,
  "Nom": "",
  "Code": "",
  "Adresse": "",
  "IsDuplicate": false
}
```

:::

## Modifier un e-mail

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Mail/2380782 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "",
  "Code": "",
  "Adresse": "texte",
  "IsDuplicate": false
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Mail/$entity",
  "Id": 2380782,
  "Nom": "",
  "Code": "",
  "Adresse": "texte",
  "IsDuplicate": false
}
```

:::

## Supprimer un e-mail

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Mail/2380782 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
