# État de titre de séjour

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

## Récupérer un état de titre de séjour avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/EtatTitreSejour/2098307 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#EtatTitreSejour/$entity",
  "Id": 2098307,
  "Nom": "",
  "Code": ""
}
```

:::

## Créer un état de titre de séjour

### Données obligatoires

- `Code`, code de la ressource

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/EtatTitreSejour \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "Code": "CODE"
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#EtatTitreSejour/$entity",
  "Id": 2098307,
  "Nom": "",
  "Code": "CODE"
}
```

:::

## Modifier un état de titre de séjour

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/EtatTitreSejour/2098307 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "",
  "Code": "CODE"
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#EtatTitreSejour/$entity",
  "Id": 2098307,
  "Nom": "",
  "Code": "CODE"
}
```

:::

## Supprimer un état de titre de séjour

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/EtatTitreSejour/2098307 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
