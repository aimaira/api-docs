# Entreprise

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

## Récupérer une entreprise avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Entreprise/2368720 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Entreprise/$entity",
  "Id": 2368720,
  "Nom": "",
  "Code": "",
  "AdresseId": 0,
  "MailId": 0,
  "TelephoneId": 0,
  "CaisseRetraite": "",
  "CaissePrevoyance": "",
  "SIRET": "",
  "NAF": "",
  "TVAintracommunautaire": "",
  "ConventionCollective": "",
  "IDCC": "",
  "IsParticulierEmployeur": false,
  "NumUrssafParticulierEmployeur": "",
  "Effectif": "",
  "RefCompte": 0,
  "FormeJuridiqueId": 0,
  "TauxEntreprise": 0,
  "AutreInformation": "",
  "NumeroProjet": null,
  "CodeAdressage": null,
  "TypeEmployeurId": 0,
  "SpecifiqueEmployeurId": 0
}
```

:::

## Créer une entreprise

Aucun champ n'est obligatoire : l'entreprise peut être créée vide, puis complétée par une modification.

### Champs particuliers

#### `IsParticulierEmployeur`

Toujours écrit : s'il est omis, il vaut `false` et remplace la valeur existante.

#### `RefCompte`

Identifiant du compte associé à l'entreprise. La valeur 0 retire le compte associé ; omettre le champ pour le conserver.

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Entreprise \
  --request POST \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "Nom",
  "Code": "CODE",
  "AdresseId": 2084627,
  "MailId": 2592147,
  "TelephoneId": 2118074,
  "CaisseRetraite": "texte",
  "CaissePrevoyance": "texte",
  "SIRET": "texte",
  "NAF": "texte",
  "TVAintracommunautaire": "texte",
  "ConventionCollective": "texte",
  "IDCC": "texte",
  "IsParticulierEmployeur": false,
  "NumUrssafParticulierEmployeur": "texte",
  "Effectif": "texte",
  "RefCompte": 2872366,
  "FormeJuridiqueId": 2751911,
  "TauxEntreprise": 10,
  "AutreInformation": "texte",
  "NumeroProjet": "texte",
  "CodeAdressage": "texte",
  "TypeEmployeurId": 2688804,
  "SpecifiqueEmployeurId": 2475164
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Entreprise/$entity",
  "Id": 2368720,
  "Nom": "Nom",
  "Code": "CODE",
  "AdresseId": 2084627,
  "MailId": 2592147,
  "TelephoneId": 2118074,
  "CaisseRetraite": "texte",
  "CaissePrevoyance": "texte",
  "SIRET": "texte",
  "NAF": "texte",
  "TVAintracommunautaire": "texte",
  "ConventionCollective": "texte",
  "IDCC": "texte",
  "IsParticulierEmployeur": false,
  "NumUrssafParticulierEmployeur": "texte",
  "Effectif": "texte",
  "RefCompte": 2872366,
  "FormeJuridiqueId": 2751911,
  "TauxEntreprise": 10,
  "AutreInformation": "texte",
  "NumeroProjet": "texte",
  "CodeAdressage": "texte",
  "TypeEmployeurId": 2688804,
  "SpecifiqueEmployeurId": 2475164
}
```

:::

## Modifier une entreprise

Renvoyez l’entité complète, telle que vous l’avez récupérée puis modifiée : un champ absent peut être remis à zéro (voir [la mise en garde](/creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees)).

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Entreprise/2368720 \
  --request PUT \
  --header 'Content-Type: application/json' \
  --data '{
  "Nom": "Nom",
  "Code": "CODE",
  "AdresseId": 2084627,
  "MailId": 2592147,
  "TelephoneId": 2118074,
  "CaisseRetraite": "texte",
  "CaissePrevoyance": "texte",
  "SIRET": "texte",
  "NAF": "texte",
  "TVAintracommunautaire": "texte",
  "ConventionCollective": "texte",
  "IDCC": "texte",
  "IsParticulierEmployeur": false,
  "NumUrssafParticulierEmployeur": "texte",
  "Effectif": "texte",
  "RefCompte": 2872366,
  "FormeJuridiqueId": 2751911,
  "TauxEntreprise": 10,
  "AutreInformation": "texte",
  "NumeroProjet": "texte",
  "CodeAdressage": "texte",
  "TypeEmployeurId": 2688804,
  "SpecifiqueEmployeurId": 2475164
}' \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Entreprise/$entity",
  "Id": 2368720,
  "Nom": "Nom",
  "Code": "CODE",
  "AdresseId": 2084627,
  "MailId": 2592147,
  "TelephoneId": 2118074,
  "CaisseRetraite": "texte",
  "CaissePrevoyance": "texte",
  "SIRET": "texte",
  "NAF": "texte",
  "TVAintracommunautaire": "texte",
  "ConventionCollective": "texte",
  "IDCC": "texte",
  "IsParticulierEmployeur": false,
  "NumUrssafParticulierEmployeur": "texte",
  "Effectif": "texte",
  "RefCompte": 2872366,
  "FormeJuridiqueId": 2751911,
  "TauxEntreprise": 10,
  "AutreInformation": "texte",
  "NumeroProjet": "texte",
  "CodeAdressage": "texte",
  "TypeEmployeurId": 2688804,
  "SpecifiqueEmployeurId": 2475164
}
```

:::

<!-- reference:end -->
