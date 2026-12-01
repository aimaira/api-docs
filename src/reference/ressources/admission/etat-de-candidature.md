# État de candidature

## Lister les états de candidature

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/EtatCandidature \
	-u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#EtatCandidature",
  "value": [
    {
      "Id": 119058,
      "Nom": "Créé",
      "Code": "CRE",
      "LibelleExterne": "Créé",
      "ReferenceExterne": ""
    },
    {
      "Id": 119059,
      "Nom": "Finalisé",
      "Code": "FIN",
      "LibelleExterne": "Finalisé",
      "ReferenceExterne": ""
    },
    {
      "Id": 2214748,
      "Nom": "Débuté",
      "Code": "DEB",
      "LibelleExterne": "Débuté",
      "ReferenceExterne": ""
    }
  ]
}
```

:::

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

## Récupérer un état de candidature avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/EtatCandidature/2221203 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#EtatCandidature/$entity",
  "Id": 2221203,
  "Nom": "",
  "Code": "",
  "LibelleExterne": "",
  "ReferenceExterne": null
}
```

:::

## Créer un état de candidature

### Données obligatoires

- `Nom`, nom ou libellé de la ressource
- `Code`, code de la ressource

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/EtatCandidature \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "Nom",
  "Code": "CODE"
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#EtatCandidature/$entity",
  "Id": 2221203,
  "Nom": "Nom",
  "Code": "CODE",
  "LibelleExterne": "",
  "ReferenceExterne": null
}
```

:::

## Modifier un état de candidature

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/EtatCandidature/2221203 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "Nom",
  "Code": "CODE",
  "LibelleExterne": "",
  "ReferenceExterne": null
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#EtatCandidature/$entity",
  "Id": 2221203,
  "Nom": "Nom",
  "Code": "CODE",
  "LibelleExterne": "",
  "ReferenceExterne": null
}
```

:::

## Supprimer un état de candidature

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/EtatCandidature/2221203 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
