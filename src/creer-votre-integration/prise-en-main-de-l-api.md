<script setup>
import { withBase } from 'vitepress'
</script>

# Prise en main de l’API

Tout ce qu’il faut pour faire vos premiers appels à l’API : accès, authentification, lecture et écriture des données.

## Configuration et intégration

### Démarrer avec l’API AIMAIRA

Chaque appel à l’API doit être authentifié à l’aide d’un couple identifiant / mot de passe passé via l’en-tête 
`Authorization` au format Basic Auth (Voir [Authentification](#authentification)).

Lors de la création de votre instance d’AIMAIRA, nous créons deux instances de l’API sur deux environnements distinct : 
pré-production et production. Ils disposent chacun d’une URL différente.

Des identifiants ont été générés pour chacun de ces environnements.

Avant de commencer, assurez-vous de bien disposer d’URL et des identifiants pour chacun de ces environnements.

## Authentification

L’API AIMAIRA utilise des identifiants spécifiques afin d’authentifier les requêtes. Ces identifiants disposent de rôles
étendus, assurez-vous de les traiter comme des informations sensibles. Ne les partagez pas sur des dépôts de code,
du code côté-client ou d’autres endroits où vous ne pouvez pas garantir la sécurité des informations.

Il existe deux moyens de s’authentifier auprès de l’API :

- HTTP Basic Auth
- Utilisation d’une clé d’API

### HTTP Basic Auth

Afin de s’authentifier auprès de l’API en utilisant **HTTP Basic Auth**, les identifiants sont construits de la façon 
suivante :

- L’identifiant de l’utilisateur et le mot de passe sont combinés avec deux points `:`
  (`aladdin:sesameOuvreToi`).
- Cette chaîne de caractères est ensuite encodée en base64
  (`YWxhZGRpbjpzZXNhbWVPdXZyZVRvaQ==`).

Enfin les identifiants sont passés par le moyen de l’en-tête `Authorization` et le type d’authentification `Basic` comme
suit :

```
Authorization: Basic YWxhZGRpbjpzZXNhbWVPdXZyZVRvaQ==
```

Vos appels à l’API doivent impérativement utiliser le protocole HTTPS. Les appels effectués en utilisant le protocole 
HTTP ou sans utiliser l’authentification échoueront.

#### Exemple d’utilisation de cURL

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Candidat \
    -u nomdutilisateur:motdepasse
```

:::

### Clé d’API

Il est également possible d’utiliser une clé d’API si elle vous a été fournie.

Il n’y a pas de traitement particulier à faire au préalable. La clé d’API peut être utilisée telle quelle. Pour vous 
authentifier, il faut la passer dans l’en-tête `X-ApiKey`.

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Candidat \
    -H 'X-ApiKey: apikey'
```

:::

## Mise à jour des données

::: danger ⚠️ Attention

L’API ne permet pas de modifier un champ seul : un `PUT` enregistre l’entité envoyée. Selon la ressource et le champ,
un champ absent de la requête est conservé ou remis à zéro. C’est le cas notamment des champs qui ne peuvent pas être
`null` (nombres, booléens, qui prennent `0` ou `false`) et des identifiants d’entités liées. Un `0` envoyé n’est jamais
ignoré : il remplace la valeur existante.

Pour modifier une entité sans risque, récupérez-la avec l’API, modifiez les champs voulus, puis renvoyez l’entité
complète.

:::

## Contrôle du résultat d’une écriture

Lorsqu’une donnée obligatoire manque ou qu’un identifiant transmis n’existe pas, l’écriture n’a pas lieu mais la
réponse HTTP reste le plus souvent `200`. Selon la ressource, le refus se reconnaît :

- au champ `Id` de l’entité renvoyée, qui vaut `-1` (cas le plus courant), `0`, ou un autre nombre négatif ;
- à un code HTTP d’erreur (`400`, `404`) ;
- à une réponse `false`, pour les ressources qui ne renvoient pas l’entité.

Après chaque création ou modification, **contrôlez que la réponse porte un `Id` positif** plutôt que le seul code HTTP :
c’est le seul signe fiable de réussite. La page de chaque ressource précise, dans son encart « À savoir », un refus qui
ne prend pas la forme `Id` à `-1` et une réponse qui n’est pas l’entité.

::: code-group

```json [Écriture refusée]
{
  "@odata.context": "https://myapi.aimaira.net/GraphV1/$metadata#Programme/$entity",
  "Id": -1,
  "Nom": "Mon programme"
}
```

:::

Les données obligatoires de chaque ressource sont indiquées dans la section « Données obligatoires » de sa page de
référence, et les champs qui ont un comportement à connaître dans la section « Champs particuliers ».

## OData

L’API AIMAIRA implémente le protocole [OData][odata] (Open Data Protocol) : une norme qui défini un ensemble de bonnes 
pratiques pour concevoir et consommer des API REST.

Chaque type de ressources dispose d’adresses spécifiques à laquelle une requête peut être envoyée pour interagir avec 
les données contenues dans AIMAIRA. On appelle ces URLs « points de terminaison » ou « endpoints ».

```
https://myapi.aimaira.net/GraphV1/Candidat/1234/Dossiers?$top=10&$orderby=Code
\_______________________________/\_____________________/ \___________________/
                |                           |                      |
        URL racine de l’API       Chemin d’une ressource   Options de requête
```

Une URL Odata est composées de trois parties :

- **L’URL racine.** Quand une requête GET est envoyée à cette URL, elle retourne un document qui liste les ressources 
  disponibles via cette API.
- **Chemin d’une ressource.** D’après REST, une ressource est un objet qui est accessible via le protocole HTTP en 
  utilisant les verbes standards GET, POST, PUT et DELETE. Une ressource peut faire référence à un objet unique, 
  ou à une liste d’objets de mêmes types.
- **Options de requête.** Les options de requêtes sont des paramètres normalisés qui peuvent être passés aux points de
  terminaison de l’API afin de retourner un sous-ensemble de données.

## Options de requêtes

### Filtres

L’option `$filter` permet de filtrer une liste de ressources. L’expression spécifiée avec l’option `$filter` est 
exécutée sur chaque ressource dans la liste. Seules les ressources pour lesquelles cette expression est vraie sont 
retournées dans la réponse.

#### Exemples

- Tous les [Candidats][candidat] avec un `Nom` égal à ’Dupont’ : `https://myapi.aimaira.net/GraphV1/Candidat?$filter=Nom eq ’Dupont’`

### Réponses détaillées

L’option `$expand` spécifie quelles ressources associées doivent être intégrées avec les ressources retournées par la 
requête.

#### Exemples

- Détailler le champ `Adresse` d’un [`Candidat`][candidat] : `https://myapi.aimaira.net/GraphV1/Candidat?$expand=Adresse`

Pour découvrir d’autres options de requêtes, consultez [la documentation en ligne de Microsoft][odata-query-options] à 
ce sujet.

## Description des entités

Dans chaque réponse, le serveur OData inclut un contexte qui peut être utilisé pour décrire les champs de l’entité et
les relations avec d’autres entités.

### Exemple

::: code-group

```bash [Requête cURL]
curl 'https://myapi.aimaira.net/GraphV1/$metadata' \
  -u 'nomdutilisateur:motdepasse'
```

```xml [Réponse XML]
<?xml version="1.0" encoding="utf-8"?>
<edmx:Edmx Version="4.0" xmlns:edmx="http://docs.oasis-open.org/odata/ns/edmx">
    <edmx:DataServices>
        <Schema Namespace="GraphV1" xmlns="http://docs.oasis-open.org/odata/ns/edm">
            <EntityType Name="Civilite" BaseType="GraphV1.Base">
                <Property Name="NomLong" Type="Edm.String"/>
                <Property Name="GenreMale" Type="Edm.Boolean"/>
            </EntityType>
        </Schema>
    </edmx:DataServices>
</edmx:Edmx>
```

:::

## Utiliser l’API avec un LLM

Un assistant comme Claude peut interroger l’API à votre place (« combien d’apprenants inscrits en M1 ce semestre ? »,
« prépare la création de ce dossier de candidature »), ou vous aider à écrire votre intégration. Pour qu’il connaisse
l’API et ses pièges, donnez-lui :

- le skill AIMAIRA : <a :href="withBase('/skills/aimaira-api/SKILL.md')" target="_blank">SKILL.md</a>. Il explique à l’assistant comment
  s’authentifier, trouver une ressource, lire avec les options OData, et écrire sans risque ;
- la description OpenAPI de l’API : [openapi.json](/openapi.json), qui liste chaque ressource, ses
  champs et ses données obligatoires.

### Installer le skill

Avec [Claude Code](https://claude.com/claude-code), enregistrez le fichier dans le dossier de vos skills :

::: code-group

```bash [macOS / Linux]
mkdir -p ~/.claude/skills/aimaira-api
curl -o ~/.claude/skills/aimaira-api/SKILL.md https://aimaira.github.io/api-docs/skills/aimaira-api/SKILL.md
```

```powershell [Windows]
New-Item -ItemType Directory -Force "$HOME\.claude\skills\aimaira-api" | Out-Null
Invoke-WebRequest https://aimaira.github.io/api-docs/skills/aimaira-api/SKILL.md -OutFile "$HOME\.claude\skills\aimaira-api\SKILL.md"
```

:::

Pour un autre assistant, donnez-lui l’adresse du fichier ou son contenu en début de conversation.

### Donner les accès

L’assistant lit l’URL et les identifiants dans des variables d’environnement : ils n’apparaissent jamais dans la
conversation.

::: code-group

```bash [macOS / Linux]
export AIMAIRA_API_URL='https://monecole-pp.aimaira.net/GraphV1'
export AIMAIRA_API_USER='nomdutilisateur'
export AIMAIRA_API_PASSWORD='motdepasse'
```

```powershell [Windows]
$env:AIMAIRA_API_URL = 'https://monecole-pp.aimaira.net/GraphV1'
$env:AIMAIRA_API_USER = 'nomdutilisateur'
$env:AIMAIRA_API_PASSWORD = 'motdepasse'
```

:::

Avec une clé d’API, remplacez les deux dernières variables par `AIMAIRA_API_KEY`.

::: warning Attention

Commencez avec les accès de **pré-production**. Le skill demande à l’assistant de vous montrer chaque écriture et
d’attendre votre accord avant de l’envoyer, mais c’est votre compte qui écrit : relisez ce qu’il propose. Si vous ne
voulez que consulter des données, demandez-nous un compte en lecture seule.

:::

[odata]: https://learn.microsoft.com/fr-fr/odata/
[odata-query-options]: https://learn.microsoft.com/fr-fr/odata/concepts/queryoptions-overview
[candidat]: /reference/ressources/admission/candidat