---
title: "Premier démarrage et connexion à la maison"
description: "Connecter l'application Android à sa maison comme propriétaire ou invité, accès Google, PIN, biométrie et ce qui se passe sans réseau."
sidebar_position: 2
---

# Premier démarrage et connexion à la maison

Au premier démarrage, l'application ne sait pas encore à quelle maison se connecter. Dans les versions d'essai internes, l'écran initial distingue deux actions séparées : celle du **propriétaire**, qui connecte sa propre maison, et celle de l'**invité**, qui entre avec un code d'invitation. Le parcours classique/existant décrit ci-dessous reste valable pour les connexions déjà en usage.

- **Propriétaire (versions d'essai internes) :** colle l'unique **ID d'installation portable** fourni par l'administrateur, puis se connecte avec Google. Dans ce parcours, il n'y a pas de champ URL séparé à remplir.
- **Invité (versions d'essai internes) :** colle le **code d'invitation** reçu, puis confirme avec son propre compte Google : il n'entre que dans le périmètre accordé, sans le PIN du propriétaire, là où c'est actif.

## 1. Se connecter avec l'ID

L'écran initial affiche le titre « Home Control » et le bouton **« Se connecter avec l'ID »**, qui ouvre la fenêtre de connexion. Si vous l'annulez, l'écran reste disponible pour réessayer. Les instructions suivantes décrivent le parcours classique/existant avec ID et adresse sécurisée fournis par l'installateur ou l'administrateur.

| Contrôle | Effet |
|---|---|
| Champ **ID d'installation** | Identifie la maison à connecter ; les lettres deviennent automatiquement majuscules. Copiez-le exactement comme l'administrateur vous l'a fourni. |
| Champ **URL HTTPS (obligatoire)** | Adresse sécurisée de la maison. Sans cette donnée, il n'est pas possible de continuer. |
| Bouton **« Vérifier la connexion »** | Contrôle que la maison répond et que son identité correspond à l'ID saisi. Pendant la vérification, les champs se bloquent. |
| Bouton **« Annuler »** | Ferme la fenêtre sans rien enregistrer. |

Si quelque chose ne va pas, l'application le dit clairement : maison injoignable (vérifiez le réseau), vérification de l'identité échouée (vérifiez le code et l'adresse), service de connexion indisponible (contactez l'administrateur) ou enregistrement échoué.

## 2. Confirmer l'empreinte

Si la vérification réussit, la fenêtre **« Confirmer la connexion »** apparaît avec la maison vérifiée et l'**empreinte de la clé** : une séquence de caractères qui identifie votre maison de manière unique.

:::warning
Comparez toujours l'empreinte avec celle fournie par l'administrateur avant de confirmer. C'est la protection contre les connexions à des maisons erronées ou contrefaites. Ne connectez jamais l'appareil à des adresses reçues d'inconnus.
:::

| Bouton | Effet |
|---|---|
| **« Se connecter avec l'ID »** | Confirme et enregistre la connexion. |
| **« Annuler »** | Revient en arrière sans enregistrer. |

Si vous êtes en train de **changer de maison/serveur** sur un appareil déjà connecté, un avertissement explique qu'un nouvel accès Google et le code PIN seront nécessaires, et que les autorisations matérielles et Android Auto (s'il est actif) devront être confirmées de nouveau. Les configurations locales ne se transfèrent pas automatiquement à une maison différente.

## 3. Accès Google

Après la connexion, un écran plein écran guide l'accès avec le compte Google autorisé pour la maison.

| Bouton | Effet |
|---|---|
| **« Ouvrir Google dans le navigateur »** | Ouvre le navigateur externe de l'appareil pour se connecter avec le compte Google autorisé et appuyer sur « Autoriser Home Control Android ». La demande expire après **5 minutes** : si elle expire, répétez la procédure. |
| **« J'ai autorisé · Vérifier l'accès »** | N'apparaît qu'avec une demande en cours : contrôle si l'autorisation a été donnée et active la session dans le tableau de bord. |
| **« Réglages »** | Ouvre les réglages techniques de l'application ; n'apparaît que si votre rôle/appareil le permet. |

Les messages à l'écran guident chaque phase : préparation, attente de l'autorisation, vérification en cours, session en cours d'activation, demande expirée, réseau absent, maison qui ne répond pas. Si un navigateur manque sur l'appareil, l'application le signale. En cas d'erreur d'accès refusé, vérifiez que vous utilisez le bon compte Google et que l'adresse de la maison est bien l'adresse sécurisée fournie par l'administrateur.

## 4. Code PIN de la maison et biométrie

Après l'accès Google, le tableau de bord demande le **code PIN à 6 chiffres** configuré pour la maison. Au démarrage, l'application couvre le tableau de bord jusqu'à ce que l'écran du code PIN soit confirmé : aucun contenu n'est visible avant le déverrouillage. L'exception, là où c'est actif dans les versions d'essai internes, est l'invité muni d'un code : après la confirmation Google, il n'accède qu'au périmètre accordé sans le PIN du propriétaire. Pour le propriétaire et le parcours classique, le PIN reste requis.

Si vous avez activé le **déverrouillage biométrique** (voir [Réglages](./impostazioni.md)), la demande Android d'empreinte ou d'autre biométrie forte apparaît avec le titre « Déverrouiller Home Control » et le bouton **« Utiliser le code PIN »** comme alternative. Le code PIN reste en tout cas vérifié par la maison ; si le code PIN de la maison change, la biométrie se désactive et doit être réactivée depuis les réglages.

Conseils pratiques :

- Choisissez un code PIN à 6 chiffres non banal (évitez les dates de naissance et les séquences évidentes).
- Protégez le compte Google avec la validation en deux étapes : le compte Google et le code PIN sont les clés de la maison.
- Si vous cédez ou perdez l'appareil, faites révoquer l'accès et les autorisations côté Web.

## 5. Si le réseau n'est pas disponible

Sans réseau, un écran bloquant **« Réseau indisponible »** apparaît et explique le problème (vérifiez le Wi-Fi ou les données mobiles ; la reconnexion est automatique).

| Bouton | Effet |
|---|---|
| **« Réessayer »** | Retente immédiatement la connexion. |
| **« Réglages »** | Ouvre les réglages techniques, si le rôle/appareil le permet. |

Les contrôles du tableau de bord restent bloqués jusqu'au retour du réseau, pour éviter des commandes « dans le vide ». Des variantes de message signalent une connexion en cours ou une maison lente, avec nouvel essai automatique.
