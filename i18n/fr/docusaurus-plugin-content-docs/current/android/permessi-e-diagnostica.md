---
title: "Autorisations et diagnostic"
description: "Autorisations Android demandées et pourquoi, conséquences si elles sont refusées, centre développeur, état technique de la maison et pièces jointes pour le support."
sidebar_position: 9
---

# Autorisations et diagnostic

## Autorisations Android : pourquoi elles servent

L'application demande peu d'autorisations, uniquement lorsqu'une fonction les nécessite. Aucune autorisation de position, de contacts, de SMS ou de galerie permanente n'apparaît comme demandée : les photos, vidéos, modèles et rapports passent par les sélecteurs de fichiers Android, un à la fois, choisis par vous.


:::important À l'installation
Pour recevoir les notifications de façon fiable, dès l'installation activez l'**autorisation notifications**, réglez la batterie sur **Sans restriction** (retirez l'optimisation/limitation de batterie pour Home Control) et autorisez l'**utilisation en arrière-plan** : Paramètres Android › Applications › Home Control › Notifications / Batterie. Sans ces autorisations, Android peut retarder ou suspendre les alertes.
:::

| Autorisation | Quand elle est demandée | Pourquoi elle sert / si vous la refusez |
|---|---|---|
| **Internet** | Toujours (système) | Tableau de bord, notifications, caméras à distance, téléchargement de modèles. Sans réseau, l'application affiche l'écran « Réseau non disponible ». |
| **État du réseau** | Toujours (système) | Détecter le réseau absent et se reconnecter automatiquement. |
| **Notifications** | À la première fonction qui les utilise (par ex. l'optimisation de la batterie) | Alertes de mouvement, d'automatisations et de batterie. Sans autorisation, aucune alerte visible. Vous pouvez régler le son et l'importance par canal dans les paramètres Android. |
| **Microphone** | À la première utilisation de l'assistant vocal | Reconnaissance vocale sur l'appareil. Sans, pas de commandes vocales. |
| **Biométrie** | En activant le déverrouillage biométrique | Déverrouillage par empreinte ou biométrie forte. L'alternative PIN reste toujours présente. |
| **Service au premier plan** (usage spécial déclaré) | Avec le contrôle de la batterie de la tablette ou le pont caméras actifs | Contrôle de la recharge et envoi des images demandées par les navigateurs autorisés, avec une notification permanente qui indique la fonction. |
| **Démarrage automatique à l'allumage** | Système | Restaurer le contrôle de la batterie et le pont après le redémarrage de la tablette. |
| **Maintien actif bref** (wake lock) | Système | Terminer des opérations brèves (alertes et services) sans interruptions. |

La connexion à la maison nécessite toujours la connexion sécurisée (HTTPS) ; le trafic non chiffré n'est autorisé que vers les caméras d'ancienne génération sur le réseau local de la maison. La sauvegarde automatique Android des données de l'application est désactivée.

## Rôles et visibilité

Ce que vous voyez dépend de votre rôle et des plugins actifs du côté Web :

| Rôle | Ce qu'il peut faire dans l'application |
|---|---|
| **Utilisateur ordinaire / délégué** | Tableau de bord, notifications, Android Auto si autorisé et actif. Paramètres techniques limités ou masqués. |
| **Installateur / administrateur de la maison** | Connexion à la maison, matériel, caméras, batterie de la tablette, pont, modèles d'IA, état technique. |
| **Mode développeur** | Diagnostic avancé, registres et tests. À n'activer que sur demande du support et à désactiver ensuite. |

Plugins éteints sur le Web ⇒ sections correspondantes absentes dans l'application. Le téléphone et la tablette affichent des onglets différents. Au changement de compte ou de maison, les autorisations et le matériel ne se transfèrent pas en silence : une réassociation explicite est nécessaire, pour protéger la maison précédente.

## Centre développeur (uniquement sur demande du support)

La fenêtre **« Centre développeur »** s'atteint depuis [Paramètres](./impostazioni.md) › Général même avec le mode éteint, si votre rôle le prend en charge. Elle sert à recueillir un rapport technique lorsque le support le demande.

| Contrôle | Effet |
|---|---|
| ☑ **Mode développeur** | Déverrouille les contrôles de diagnostic dans les paramètres. |
| ☑ **Journal détaillé (60 minutes)** | Registre détaillé à durée limitée ; actif uniquement avec le mode développeur allumé. |
| Bouton **« Appliquer »** | Applique les deux choix ci-dessus. |
| Champ **Recherche** | Recherche un texte dans le rapport. |
| Rapport (diagnostic Web + diagnostic local) | Texte sélectionnable avec les registres de l'application et de la batterie. |
| **« Réessayer »** | Régénère le rapport. |
| **« Copier »** | Copie le rapport pour le coller où le support le demande. |
| **« Télécharger »** | Enregistre le rapport dans un fichier choisi par vous (« Rapport enregistré »). |
| **« Partager »** | Ouvre le partage Android. |
| **« Fermer »** | Ferme la fenêtre. |

Dans l'onglet Général, en mode développeur, vous trouvez aussi : case ☑ **Activer le journal complet de l'application (démarrage, tableau de bord, erreurs de réseau)** (allumée par défaut), champ **Conserver le diagnostic pendant (jours, 1–90)** (par défaut 14), **« Afficher le journal complet de l'application »**, **« Envoyer le journal complet par e-mail »** (avec confirmation qui explique le destinataire configuré sur le Web et les exigences : accès Google, PIN déverrouillé, adresse e-mail vérifiée ; avec protection contre les envois répétés rapprochés) et **« Supprimer le journal de diagnostic »** (avec confirmation, il efface l'historique sur l'appareil).

Les rapports exportés sont nettoyés des secrets, mais peuvent contenir des horaires, des noms d'appareils et l'historique des événements : ne les envoyez **qu'au support officiel/de confiance**.

## État technique de la maison

Si votre rôle le permet, du côté Web s'ouvre la fenêtre **« État technique de la maison »** : intégrations configurées, état technique, appareils associés (nom, service, groupe), registre des opérations (date, service, opération, résultat) et éventuel avertissement de **matériel en quarantaine**, qui nécessite une réassociation explicite (cela arrive par exemple après un changement de maison/serveur). Bouton **« Fermer »** pour sortir ; si la fenêtre n'est pas disponible pour votre rôle, un message dédié apparaît.

## Aider le support (sans risques)

| Quoi communiquer | Où vous le trouvez |
|---|---|
| **ID du projet** de la maison | Paramètres › Général, après accès et déverrouillage du PIN. |
| **Version de l'application** installée | Barre supérieure des Paramètres. |
| **Photo ou vidéo du problème** | Depuis le tableau de bord, pièces jointes volontaires (maximum 3 fichiers) via le sélecteur Android. |
| **Registre ou rapport technique** | Uniquement si le support le demande : envoi par e-mail au destinataire configuré sur le Web, ou copie/téléchargement/partage depuis le centre développeur. |

N'envoyez jamais à personne le PIN, les mots de passe des caméras ou les identifiants : le support officiel ne vous les demandera pas.
