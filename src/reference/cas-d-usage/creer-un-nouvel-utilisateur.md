# Créer un nouvel utilisateur

Un [utilisateur][utilisateur] est un compte de connexion à AIMAIRA. Il peut ensuite être rattaché à un apprenant.

## Enchaînement

| Étape | Requête                                          | Objectif                                                           |
|-------|--------------------------------------------------|--------------------------------------------------------------------|
| 1     | `GET /User?$filter=Login eq '…'`                 | Vérifier que l’identifiant de connexion est libre                  |
| 2     | chiffrement du mot de passe, de votre côté       | Préparer le mot de passe (authentification `Standalone` seulement) |
| 3     | `POST /User`                                     | Créer l’utilisateur                                                |
| 4     | `GET /Apprenant/{id}` puis `PUT /Apprenant/{id}` | Rattacher l’utilisateur à un apprenant (facultatif)                |

## Prérequis

Avant toute tentative de création d’utilisateur, assurez-vous de disposer de la clé de chiffrement permettant de créer
les mots de passe. Elle est différente de la clé d’identification à l’API, et vous a été fournie au même moment lors de
la création de vos accès à l’API.

Il s’agit d’une clé publique RSA qui se présente sous la forme suivante :

::: code-group

```PKCS#8 [Clé publique]
-----BEGIN PUBLIC KEY-----
MIGfMA0GCSqGSIb3DQEBAQUAA4GNADCBiQKBgQC+ExxkBvtmbqww5IeGbr0TSrTh
wLyOb2zh4i1K3qSCIUNsl01rYqB35biQIE5VnFTGGPckZ2YegNsTAGHOteo9FegM
K3SoISoU05eSQGO6M4Z/mMAzn9azIfurVtyoPnNVaHIfHh85HEB9pFymiXEiQUS8
9StIFi9+l66IdHTRRwIDAQAB
-----END PUBLIC KEY-----

```

:::

La clé de chiffrement est liée à un compte et une instance spécifique de l’API, il faudra donc utiliser la clé appropriée
à l’environnement utilisé.

## 1. Choisir l’identifiant de connexion

Généralement, l’identifiant de connexion (`Login`) correspond à une stratégie globale fixée par la DSI de votre école
(notamment dans le cadre de la mise en place de l’authentification unique, aussi appelée SSO). Il peut s’agir d’une suite
de caractères arbitraires, d’un e-mail ou de toute autre chaîne de caractères en fonction de vos règles métier.

Cet identifiant doit être unique : la recherche par `Login` ne renvoie qu’un seul utilisateur, et un doublon rendrait
imprévisible celui qui est renvoyé. Vérifiez qu’il est libre avant de créer l’utilisateur :

::: code-group

```bash [cURL]
curl "https://myapi.aimaira.net/GraphV1/User?\$filter=Login eq 'michel.dupont@monecole.fr'" \
  -u 'nomdutilisateur:motdepasse'
```

:::

Le choix du mode d’authentification (`TypeAuthentification`) est décrit sur la page [utilisateur][type-authentification].

## 2. Chiffrer le mot de passe

Le mot de passe n’est utilisé qu’avec l’authentification `Standalone` : il est ignoré avec les autres modes.

Chiffrez le mot de passe avec la clé publique, en RSA avec le padding OAEP (SHA-1), puis encodez le résultat en base 64.

::: danger Un mot de passe mal chiffré n’est pas refusé

Si le serveur ne parvient pas à déchiffrer le mot de passe (mauvaise clé, mauvais padding, résultat encodé en
hexadécimal plutôt qu’en base 64…), il ne renvoie pas d’erreur : l’utilisateur est enregistré avec un mot de passe vide.
Testez la connexion du nouvel utilisateur avant de généraliser votre intégration.

Le mot de passe déchiffré est lu en ASCII : un caractère accentué ou hors ASCII ne sera pas enregistré tel quel. Limitez
les mots de passe aux caractères ASCII.

:::

Voici comment le faire dans différents langages :

::: code-group

```C#
using System;
using System.Security.Cryptography;
using System.Text;

class Program
{
    static void Main()
    {
        string data = "My_p@ssw0rd";
        string publicKeyPem = System.IO.File.ReadAllText("public.pem");

        using (RSA rsa = RSA.Create())
        {
            rsa.ImportFromPem(publicKeyPem);
            byte[] encryptedData = rsa.Encrypt(Encoding.UTF8.GetBytes(data), RSAEncryptionPadding.OaepSHA1);

            Console.WriteLine(Convert.ToBase64String(encryptedData));
        }
    }
}
```

```Go
package main

import (
	"crypto/rand"
	"crypto/rsa"
	"crypto/sha1"
	"crypto/x509"
	"encoding/base64"
	"encoding/pem"
	"fmt"
	"os"
)

func main() {
	data := []byte("My_p@ssw0rd")

	// Read the public key
	publicKeyBytes, err := os.ReadFile("public.pem")
	if err != nil {
		fmt.Println("Error reading public key:", err)
		return
	}

	// Parse the PEM key
	block, _ := pem.Decode(publicKeyBytes)
	if block == nil || block.Type != "PUBLIC KEY" {
		fmt.Println("Failed to decode PEM block containing public key")
		return
	}

	publicKey, err := x509.ParsePKIXPublicKey(block.Bytes)
	if err != nil {
		fmt.Println("Error parsing public key:", err)
		return
	}

	// Encrypt with OAEP
	encryptedData, err := rsa.EncryptOAEP(sha1.New(), rand.Reader, publicKey.(*rsa.PublicKey), data, nil)
	if err != nil {
		fmt.Println("Encryption failed:", err)
		return
	}

	fmt.Println(base64.StdEncoding.EncodeToString(encryptedData))
}
```

```JavaScript
const crypto = require('crypto');
const fs = require('fs');

const data = "My_p@ssw0rd";
const publicKey = fs.readFileSync('public.pem', 'utf8');

// Encrypt with OAEP
const encryptedData = crypto.publicEncrypt(
    {
        key: publicKey,
        padding: crypto.constants.RSA_PKCS1_OAEP_PADDING,
        oaepHash: "sha1",
    },
    Buffer.from(data)
);

console.log(encryptedData.toString('base64'));
```

```PHP
<?php
$data = "My_p@ssw0rd";
$publicKey = file_get_contents("public.pem");

// Encrypt with OAEP
openssl_public_encrypt($data, $encryptedData, $publicKey, OPENSSL_PKCS1_OAEP_PADDING);

echo base64_encode($encryptedData);
```

```Python
import base64

from cryptography.hazmat.primitives.asymmetric import padding
from cryptography.hazmat.primitives.hashes import SHA1
from cryptography.hazmat.primitives.serialization import load_pem_public_key

# Load public key
with open("public.pem", "rb") as key_file:
    public_key = load_pem_public_key(key_file.read())

# Encrypt with OAEP
data = b"My_p@ssw0rd"
encrypted_data = public_key.encrypt(
    data,
    padding.OAEP(
        mgf=padding.MGF1(algorithm=SHA1()),
        algorithm=SHA1(),
        label=None
    )
)

print(base64.b64encode(encrypted_data).decode())
```

:::

## 3. Créer l’utilisateur

[Créez l’utilisateur][creer-un-utilisateur] avec le mot de passe chiffré dans `Password`. `ProfilUser` n’accepte que
`2` (utilisateur) ou `4` (désactivé) : toute autre valeur est remplacée par `2`.

La réponse contient seulement l’identifiant de l’utilisateur créé, pas l’entité complète. Elle vaut `-1` si
`TypeAuthentification` est `Standalone` et que `Password` manque.

Les droits de l’utilisateur se donnent ensuite avec les [autorisations][ajouter-des-autorisations] ou en
[appliquant un modèle][appliquer-un-modele].

::: warning Modifier un utilisateur

Une [modification][modifier-un-utilisateur] réenregistre toujours le mot de passe, qui n’est jamais renvoyé en lecture :
avec l’authentification `Standalone`, chaque `PUT` doit contenir de nouveau le mot de passe chiffré, sans quoi il
répond `-1`.

:::

## 4. Rattacher l’utilisateur à un apprenant

Un apprenant est rattaché à son utilisateur par le champ `RefSysteme`, qui contient l’identifiant de l’utilisateur.
Lisez l’apprenant, renseignez `RefSysteme` avec l’identifiant obtenu à l’étape 3, puis renvoyez l’apprenant complet
(voir [ajouter un utilisateur à un apprenant existant][ajouter-un-utilisateur-a-un-apprenant]). Un `PUT` enregistre
l’entité telle qu’elle est envoyée : un champ omis peut être remis à zéro (voir [mise à jour des données][mise-a-jour]).

Pour vérifier le rattachement, lisez l’utilisateur de l’apprenant :

::: code-group

```bash [cURL]
curl https://myapi.aimaira.net/GraphV1/Apprenant/2253466/User \
  -u 'nomdutilisateur:motdepasse'
```

:::

[utilisateur]: /reference/ressources/core/utilisateur
[type-authentification]: /reference/ressources/core/utilisateur#typeauthentification
[creer-un-utilisateur]: /reference/ressources/core/utilisateur#creer-un-utilisateur
[modifier-un-utilisateur]: /reference/ressources/core/utilisateur#modifier-un-utilisateur
[ajouter-des-autorisations]: /reference/ressources/core/utilisateur#ajouter-des-autorisations-a-un-utilisateur
[appliquer-un-modele]: /reference/ressources/core/utilisateur#appliquer-un-modele-a-un-utilisateur
[ajouter-un-utilisateur-a-un-apprenant]: /reference/ressources/inscription/apprenant#ajouter-un-utilisateur-a-un-apprenant-existant
[mise-a-jour]: /creer-votre-integration/prise-en-main-de-l-api#mise-a-jour-des-donnees
