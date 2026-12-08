# Facture

<!-- reference:start — section générée depuis le modèle de l'API publique (npm run reference), ne pas modifier à la main -->

::: info À savoir

Lecture seule : la création et la modification ne sont pas disponibles.

:::

## Récupérer une facture avec son identifiant

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Facture/2338899 \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

::: code-group

```json [JSON]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Facture/$entity",
  "Id": 2338899,
  "Nom": "",
  "Code": "",
  "Date": null,
  "DateTermine": null,
  "Montant": 0,
  "ExportComptaON": false,
  "Numero": "",
  "NomClient": "",
  "ClientId": 0,
  "AffaireId": 0,
  "Commentaire": "",
  "ModalitePaiementId": 0,
  "TypePaiementId": 0,
  "OperationId": null,
  "LibelleOperation": "Null"
}
```

:::

## Supprimer une facture

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Facture/2338899 \
  --request DELETE \
  -u 'nomdutilisateur:motdepasse'
```

:::

### Réponse

La réponse est vide (code HTTP 204).

<!-- reference:end -->
