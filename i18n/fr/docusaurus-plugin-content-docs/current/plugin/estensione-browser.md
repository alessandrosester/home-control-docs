---
title: "Extension de navigateur pour les caméras"
description: "Voir les caméras Dahua depuis le navigateur de bureau de la maison sans exposer l'enregistreur à Internet."
sidebar_position: 8
---

# Extension de navigateur pour les caméras

## À quoi ça sert

L'**extension de navigateur** permet au tableau de bord ouvert dans le navigateur de l'ordinateur de la maison, sur le même réseau domestique, d'afficher la vidéo locale de l'enregistreur Dahua. Ainsi, les caméras se voient en direct sans exposer l'enregistreur à Internet et sans modifier sa configuration de sécurité.

Elle est active sur les navigateurs de bureau compatibles ; elle ne fonctionne **pas** sur le navigateur du smartphone. Depuis l'extérieur de la maison, la visualisation passe par la tablette de la maison comme pont ou par un réseau privé virtuel domestique, sans jamais exposer l'enregistreur.

## Qui la configure

Le **propriétaire** ou l'**installateur autorisé**, sur l'ordinateur de la maison. L'utilisateur l'utilise simplement en ouvrant le tableau de bord et l'onglet Caméras.

## Ce qu'il faut au préalable

- Ordinateur de la maison sur le même réseau domestique que l'enregistreur, avec un navigateur de bureau compatible.
- Plugin Dahua déjà configuré dans Home Control, avec des canaux associés et affichés : voir [Dahua](./dahua.md).
- Données d'accès de l'enregistreur, de préférence l'utilisateur dédié en visualisation seule.
- Tableau de bord déjà ouvert et avec accès effectué.

## Installation et connexion

1. Dans **Paramètres → Dahua**, appuyez sur **Télécharger le composant pour navigateur de bureau**.
2. Extrayez le paquet téléchargé dans un dossier stable de l'ordinateur, que vous ne déplacerez pas : le déplacer peut faire perdre les paramètres de l'extension.
3. Dans le navigateur, ouvrez la gestion des extensions, activez le mode développeur et chargez l'extension depuis le dossier extrait, selon les indications du navigateur.
4. Ouvrez le tableau de bord de Home Control et effectuez l'accès.
5. Ouvrez le panneau de l'extension et saisissez les données requises pour accéder à l'enregistreur sur le réseau local.
6. Appuyez sur **Connecter au tableau de bord ouvert** et autorisez uniquement les accès proposés : le tableau de bord et l'enregistreur.
7. Revenez à l'onglet Caméras et vérifiez la vidéo.

Les données de l'enregistreur doivent aussi être saisies dans l'extension : elles ne sont pas récupérées depuis le tableau de bord et ne sont pas envoyées au serveur de Home Control.

## Commandes

| Commande | Effet |
| --- | --- |
| Champs des données de connexion locale de l'enregistreur | Indiquent à l'extension où se trouve l'enregistreur et avec quel utilisateur se connecter. Préférez l'utilisateur en visualisation seule. |
| Champ mot de passe | Donnée d'accès de l'enregistreur pour l'extension. |
| Case **Mémoriser le mot de passe dans Chrome sur cet appareil** | Si elle est cochée, le navigateur conserve le mot de passe sur cet ordinateur. Sur les ordinateurs partagés, ne la cochez **pas** : le stockage local du navigateur n'est pas une protection complète. |
| **Connecter au tableau de bord ouvert** | Connecte l'extension au tableau de bord déjà ouvert et authentifié, en demandant l'autorisation pour le tableau de bord et l'enregistreur. |
| Ligne d'état | Dit si l'extension est connectée ou s'il y a un problème. |
| Dans le tableau de bord : **Réessayer la vidéo** | Réessaie de charger la vidéo d'un canal en erreur. |
| Dans le tableau de bord : vues **1 / 4 / 6**, agrandissement, changement de source | Combien de caméras voir, mise au point sur un canal et choix entre le réseau local et la tablette lorsque les deux sont disponibles. |

## Comportement et délais

- En agrandissant une caméra, les flux cachés sont suspendus et repris au retour à la grille : ainsi, l'enregistreur n'est pas saturé.
- Un flux bloqué est interrompu après environ **12 secondes**.
- Si la vidéo continue est refusée, on passe à des images individuelles environ toutes les **3 secondes**, signalées dans l'onglet.
- Les tentatives automatiques pour un canal en erreur sont limitées ; utilisez **Réessayer la vidéo** après avoir vérifié le réseau et l'enregistreur.
- En dehors du réseau local, un message explicite apparaît et les demandes s'arrêtent, au lieu de réessayer indéfiniment.

## Vérification du fonctionnement

1. La ligne d'état de l'extension indique la connexion réussie.
2. Dans le tableau de bord, la grille Caméras affiche la vidéo en direct des canaux visibles.
3. Agrandissez un canal et revenez à la grille : la vidéo reprend.
4. Fermez et rouvrez le navigateur : si vous avez choisi de mémoriser le mot de passe, la connexion se rétablit ; sinon, saisissez à nouveau les données.

## Limites et hors ligne

- Compatibilité à vérifier sur le modèle exact d'enregistreur et sur son propre réseau : tous les modèles ne se comportent pas de la même manière.
- Conservez le même dossier de l'extension pour garder les paramètres.
- Après une mise à jour de l'extension, reconnectez-la depuis son panneau et rechargez le tableau de bord.
- Si l'extension est absente ou déconnectée, le tableau de bord le signale ; la voie tablette et l'application Android restent possibles.
- Le nombre de flux simultanés est limité par l'enregistreur.

## Sécurité et confidentialité

- Utilisez l'utilisateur de l'enregistreur en visualisation seule, pas l'utilisateur administrateur.
- Sur les ordinateurs partagés, ne mémorisez pas le mot de passe et fermez la session à la fin de l'utilisation.
- Autorisez uniquement les accès proposés pour le tableau de bord et l'enregistreur ; si l'extension demande autre chose, arrêtez-vous et demandez à l'installateur.
- N'exposez pas l'enregistreur à Internet pour « voir depuis l'extérieur » : utilisez la tablette pont ou un réseau privé domestique.

## Problèmes courants

- **Le tableau de bord signale l'extension absente :** vérifiez qu'elle est installée et active dans le navigateur, puis reconnectez-la depuis le panneau avec le tableau de bord ouvert.
- **Vidéo en images au lieu de continue :** le flux continu a été refusé ; vérifiez le réseau local et la charge de l'enregistreur, réduisez les canaux affichés.
- **Canal en erreur :** utilisez **Réessayer la vidéo** une fois ; si cela persiste, vérifiez le canal et les autorisations de l'utilisateur en visualisation seule sur l'enregistreur.
- **Après avoir déplacé le dossier, cela ne fonctionne plus :** rechargez l'extension depuis le nouvel emplacement et reconnectez-la au tableau de bord.
