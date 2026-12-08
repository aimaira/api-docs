# Modèle de message

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

## Récupérer un modèle de message avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/TemplateMessage/2400050 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#TemplateMessage/$entity",
  "Id": 2400050,
  "Nom": "",
  "Code": "",
  "EntiteJuridiqueId": 0,
  "Text": "",
  "Univers": "",
  "TypeParametre": 0,
  "Type": 0,
  "Object": "",
  "Sender": "",
  "Field": "",
  "IsHtml": false
}
```

:::

## Créer un modèle de message

### Champs particuliers

#### `TypeParametre`

Type d'objet passé en paramètre du modèle. Valeurs : 0 aucun, 1 inconnu, 2 inscription, 3 inscription à une période, 4 enseignant, 5 contrat, 6 convention, 7 individu, 8 clé de validation, 9 balance, 10 inscription à une séquence, 11 candidature, 12 titre de séjour, 13 SEPA, 15 tuteur, 16 candidature CFA, 17 planification de ressource, 18 facture, 19 planification d'un enseignant.

#### `Type`

Type de modèle. Valeurs : 0 aucun, 1 e-mail, 2 SMS.

#### `IsHtml`

Indique si le corps du message est au format HTML. Toujours écrit : s'il est omis, il vaut `false` et remplace la valeur existante.

### Données obligatoires

- `Nom`, nom ou libellé de la ressource

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/TemplateMessage \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "Nom"
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#TemplateMessage/$entity",
  "Id": 2400050,
  "Nom": "Nom",
  "Code": "",
  "EntiteJuridiqueId": 0,
  "Text": "",
  "Univers": "",
  "TypeParametre": 0,
  "Type": 0,
  "Object": "",
  "Sender": "",
  "Field": "",
  "IsHtml": false
}
```

:::

## Modifier un modèle de message

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/TemplateMessage/2400050 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "Nom",
  "Code": "",
  "EntiteJuridiqueId": 0,
  "Text": "",
  "Univers": "",
  "TypeParametre": 0,
  "Type": 0,
  "Object": "",
  "Sender": "",
  "Field": "",
  "IsHtml": false
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#TemplateMessage/$entity",
  "Id": 2400050,
  "Nom": "Nom",
  "Code": "",
  "EntiteJuridiqueId": 0,
  "Text": "",
  "Univers": "",
  "TypeParametre": 0,
  "Type": 0,
  "Object": "",
  "Sender": "",
  "Field": "",
  "IsHtml": false
}
```

:::

## Supprimer un modèle de message

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/TemplateMessage/2400050 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
