---
title: "Assistant local et modèles d'IA"
description: "Assistant vocal sur l'appareil, vision locale des caméras, gestion des modèles d'IA sur la tablette, catalogue, retours et confidentialité."
sidebar_position: 7
---

# Assistant local et modèles d'IA

Si c'est actif pour votre maison/appareil, la tablette activée pour l'IA locale devient le « cerveau » de la maison : elle analyse les images des caméras et héberge les modèles d'intelligence artificielle, de sorte que le traitement reste à la maison au lieu d'aller vers des services externes. L'activation de l'appareil se fait dans [Paramètres](./impostazioni.md) › Général › IA locale.

## Assistant vocal

Il s'active depuis le tableau de bord Web. L'écoute utilise la **reconnaissance vocale sur l'appareil** (elle fonctionne aussi sans réseau ; elle nécessite un Android récent et le service disponible, sinon « Reconnaissance hors ligne non disponible » apparaît). Les réponses sont **lues à voix haute** dans votre langue et peuvent être interrompues.

| Situation / contrôle | Effet |
|---|---|
| Première utilisation | L'application demande l'**autorisation du microphone**. Si vous la refusez, un message explique que sans microphone, il n'y a pas de commandes vocales. Si vous l'accordez pendant que l'application n'est pas au premier plan, touchez à nouveau pour réessayer. |
| Exportation des réponses/transcriptions | Vous pouvez enregistrer les réponses et les transcriptions dans un fichier texte choisi par vous avec le sélecteur Android. |

La liste des commandes vocales est celle de la partie Web/assistant de votre maison : demandez à l'installateur quelles phrases sont actives pour votre installation.

## Vision locale

La tablette activée analyse les images des caméras — personnes, véhicules, vélos, animaux, résidents de la maison, zones d'exclusion — pour décider quelles alertes envoyer, avec une éventuelle vérification via un modèle plus capable. Dans l'[historique des mouvements](./telecamere-e-movimento.md), vous voyez le résultat et les éventuelles vérifications. Le choix du moteur et de la stratégie se fait côté Web ; dans l'application, vous gérez l'appareil et les modèles. Sans modèle actif, certaines fonctions (zone rouge d'exclusion, vérification sur la tablette) affichent l'avertissement de choisir d'abord le moteur dans IA locale.

## Fenêtre « IA locale » — les modèles

Elle s'ouvre avec **« Modèles compatibles et Automatisations »** dans Général. Un modèle est le « moteur » que la tablette utilise pour comprendre les textes et les images : des modèles différents ont des poids et des capacités différents.

### Choisir et lire la fiche

| Élément | Signification |
|---|---|
| Menu **Modèles d'IA locaux** | Liste des modèles avec leur état : Disponible, Actif, Désactivé, À télécharger, Téléchargé, téléchargement en attente/en pause/en cours/à recommencer, Testé sur l'appareil ; pendant le téléchargement, vous voyez le pourcentage. |
| Fiche du modèle | Usage (chat, images, ou seulement des commandes sans images), poids (Léger/Moyen/Lourd), contexte, taille du téléchargement et espace occupé, révision la plus récente, taille d'images prise en charge et, lorsqu'il est disponible, le dernier test sur l'appareil (temps de chargement et de réponse, vitesse, mémoire, état thermique). |

### Utilisation du modèle

| Bouton | Effet |
|---|---|
| **« Activer »** | Rend le modèle sélectionnable dans les paramètres Web (chat, stratégie IA ou agent, selon le type de modèle). |
| **« Désactiver »** | Le retire des sélections Web. |

### Installation

| Bouton | Effet |
|---|---|
| **« Télécharger le modèle sélectionné »** | Télécharge le modèle ; le **Wi-Fi** est requis. Avant, la **licence du modèle** peut apparaître avec **« Lire la licence »**, **« Annuler »** et **« J'accepte et je télécharge »** : lisez et n'acceptez que si vous êtes d'accord. |
| **« Annuler le téléchargement »** | Interrompt le téléchargement en cours. |
| **« Mettre à jour le modèle »** | Demande une confirmation avec le nom du modèle ; la révision précédente reste installée jusqu'à ce que la nouvelle soit vérifiée et assignée. |
| **« Installer depuis un fichier »** | Pour les modèles avec une licence à accepter chez le fournisseur : acceptez la licence sur le site du fournisseur, téléchargez le paquet officiel et sélectionnez-le avec **« Choisir un fichier »** (le bouton vers le site externe et **Annuler** complètent la fenêtre). Le fichier est vérifié avant utilisation. |
| **« Supprimer le modèle sélectionné »** | Après confirmation, il retire le téléchargement et le cache et indique l'espace libéré. Si le modèle est actif ou assigné, l'application demande d'abord de le désactiver et de mettre à jour les assignations sur le Web. |

Des erreurs guidées signalent un espace insuffisant, un fichier incomplet ou non valide, un téléchargement à recommencer, un pont non disponible, une limite de modèles en chat ou une synchronisation en attente.

### Catalogue

| Bouton | Effet |
|---|---|
| **« Mettre à jour le catalogue »** | Relit la liste des modèles disponibles ; nécessite le tableau de bord ouvert avec accès Google et PIN déverrouillé. |
| **« Fréquence et notifications »** | Ouvre : champ **Intervalle en heures (1–168)** pour le contrôle périodique du catalogue ; case ☑ **Envoyer une notification push pour les nouveaux modèles compatibles et les mises à jour** (elle arrive sur l'appareil déjà configuré pour les notifications) ; **Annuler**/**Enregistrer**. |
| **« Trier les modèles »** | Choix unique du tri : Catalogue · Poids · Images · Nouveautés · Performances · Activation ; **Annuler** ferme sans changer. |
| **« Fermer »** | Ferme la fenêtre IA locale. |

### Retours (support)

Le groupe **Feedback** est réservé au support, avec le mode développeur vérifié et la tablette connectée : **« Exporter les retours »** et **« Importer les retours »**, avec le choix **« Seulement les réponses et corrections »** ou **« Inclure les photos des tests »**, l'avancement, le bouton **« Interrompre »** et les résultats avec les comptages. Les corrections Inclure/Exclure de l'historique des mouvements alimentent ces retours.

## Confidentialité

- Le traitement local a lieu sur la tablette : les images et les questions restent à la maison lorsque la règle de votre installation le permet.
- Ne téléchargez des modèles que depuis le catalogue ou depuis un fichier officiel du fournisseur, en acceptant sa licence.
- N'exportez les retours **avec les photos** que si vous êtes conscient du contenu : ils peuvent inclure des images des tests et des caméras.
- L'espace occupé par les modèles, le cache et les retours est visible dans [Paramètres](./impostazioni.md) › Gestion du stockage, où ces données sont protégées du nettoyage automatique.
