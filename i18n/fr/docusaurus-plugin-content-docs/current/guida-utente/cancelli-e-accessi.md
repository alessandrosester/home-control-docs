---
title: "Portails et accès"
description: "Boutons à impulsion pour portails et portes basculantes, délais, aperçu de la caméra et sécurité physique."
sidebar_position: 2
---

# Portails et accès

Les zones **Portails** et **Portes basculantes** contiennent un bouton pour chaque accès commandé par impulsion. Appuyer sur le bouton équivaut à appuyer sur la télécommande ou sur le bouton mural : **une seule impulsion** part, et l'appareil s'éteint de lui-même grâce à son extinction automatique, vérifiée avant l'envoi.

:::danger La sécurité physique avant tout
Une impulsion déplace un accès réel. Avant de commander à distance, assurez-vous que personne — personnes, animaux, véhicules — ne se trouve dans le rayon de mouvement et que l'accès est libre. Maintenez toujours un moyen manuel d'entrer et de sortir, indépendant de Home Control, d'Internet et des services des fabricants. Home Control n'est pas un système de sécurité certifié et ne remplace pas les photocellules, les bords sensibles, les serrures et les protections de l'installation.
:::

## Contrôles

| Contrôle | À quoi il sert | Remarques |
|---|---|---|
| Bouton rond avec nom et icône | Envoie une impulsion à ce portail ou à cette porte basculante | Il se désactive pendant l'envoi et si l'état n'est pas fiable ; une deuxième impulsion n'est pas mise en file d'attente |
| ✕ Fermer sur l'aperçu | Ferme la caméra agrandie après l'impulsion | L'aperçu a un compte à rebours et se ferme tout seul |
| Petit boîtier (capteur, s'il est présent) | Affiche le contact Ouvert/Fermé/Inconnu, la luminosité, la batterie et l'inclinaison | Lecture seule, un capteur maximum dans la zone Portails ; signale si la lecture est ancienne |

Si une caméra est associée à l'appareil, après une impulsion confirmée, cette caméra est agrandie dans le cadre Caméras pendant le temps choisi par le propriétaire — de 5 à 60 secondes — afin que vous puissiez voir l'accès se déplacer. C'est une aide visuelle, pas une preuve de fermeture.

## Délais de l'impulsion

- La durée de l'impulsion est celle de l'extinction automatique définie sur l'appareil lui-même : le guide pour l'installateur indique une durée sûre **entre 1,40 et 1,70 seconde**, à vérifier directement sur l'appareil avant l'utilisation. Home Control lit cette durée et ne la duplique pas.
- Si l'extinction automatique ne semble pas active et sûre, la commande est bloquée : c'est une protection, pas une panne. Appelez l'installateur.
- Après l'impulsion, attendez le mouvement complet avant d'évaluer : les portails et les portes basculantes prennent leur temps, et appuyer à nouveau peut inverser ou arrêter la course selon la logique de l'automatisation existante.

## Ce que signifie « commande acceptée »

Le retour confirme que la commande a été acceptée par l'appareil, **pas la position** du portail ou de la porte basculante. Sans capteur physique de contact, Home Control ne peut pas savoir si l'accès est ouvert, fermé ou arrêté à mi-course. Le capteur « petit boîtier », lorsqu'il est présent et à jour, ajoute une indication de contact, mais reste une lecture à interpréter : si elle est ancienne, la fiche le déclare.

Pour un contrôle programmé à des horaires prédéfinis, il existe la vérification visuelle par caméras, décrite dans [Automatisations](automazioni.md) : elle photographie et évalue, mais **n'envoie pas de commandes** et n'équivaut pas à un capteur.

## Autorisations et utilisation par d'autres personnes

- Activez uniquement les plugins nécessaires. Par exemple, avec les portails activés et les portes de garage désactivées, la personne peut actionner les portails sans ouvrir le garage. Un plugin désactivé pour le logement reste indisponible. Vérifiez les droits après la migration et lors de l’ajout d’appareils à un plugin.
- L'installateur ne commande les accès que si cela lui a été expressément accordé.
- Pour les sous-utilisateurs, Android Auto suit automatiquement les droits des plugins. Aucun interrupteur supplémentaire n’est nécessaire. Si le propriétaire retire un plugin, ses commandes deviennent indisponibles.

## Si la commande ne part pas

- **Bouton désactivé ou état non disponible :** le service du fabricant ou l'appareil ne répondent pas, ou Internet manque. Le portail continue de fonctionner avec la télécommande et les commandes locales ; réessayez plus tard sans appuyer de façon répétée.
- **Impulsion acceptée mais aucun mouvement :** vérifiez visuellement ou avec la caméra associée, contrôlez l'alimentation et les protections de l'automatisation, puis faites intervenir l'installateur. N'envoyez pas d'impulsions en rafale.
- **Capteur « Inconnu » ou lecture ancienne :** le capteur ne communique plus depuis un moment : la position doit être vérifiée en personne ou par caméra.
