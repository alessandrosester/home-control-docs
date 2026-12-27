---
title: "Vue d'ensemble"
description: "Navigateur, application Android, téléphone et tablette de la maison : comment se compose Home Control et ce qu'il faut pour commencer."
sidebar_position: 1
---

# Vue d'ensemble

Home Control s'utilise de trois manières complémentaires. La maison est la même : c'est l'appareil depuis lequel vous la regardez qui change et, avec lui, certaines fonctions disponibles.

| Mode | À quoi ça sert | Remarques |
|---|---|---|
| Navigateur sur ordinateur | Écran complet, configuration, caméras sur le réseau domestique | Pour la vidéo locale des caméras, le composant additionnel pour navigateur de bureau peut être nécessaire, installé par l'installateur |
| Navigateur sur smartphone | Contrôle rapide hors de la maison | Les caméras depuis l'extérieur de la maison arrivent via la tablette de la maison, si elle est active |
| Application Android sur téléphone | Alertes avec photo, commandes à distance, détail des événements | Toucher une notification de mouvement ouvre l'événement, après le déverrouillage |
| Application Android sur tablette à la maison | Panneau mural, écran de veille avec horloge et météo, pont pour les caméras, analyse locale des événements | Les paramètres techniques n'apparaissent que là où ils ont du sens : par exemple, la gestion de la recharge n'existe pas sur le téléphone |

## Un appareil, un rôle

Le téléphone sert à recevoir des alertes et à commander à distance. La tablette à la maison peut rester toujours allumée sur le support mural : elle affiche l'heure et la météo au repos, se réveille d'un toucher, sert de pont pour que les images des caméras restent à la maison et ne puissent être demandées que par les personnes autorisées, et peut héberger l'analyse locale des événements de mouvement. Si la tablette s'éteint ou perd le réseau domestique, la vision à distance des caméras, les contrôles programmés et l'analyse locale s'interrompent ou résultent non vérifiables : l'écran le déclare au lieu de feindre un état.

## Scénarios pris en charge

- **Maison unique avec propriétaire :** la situation de base. Le propriétaire connecte les appareils, les organise en zones et les commande.
- **Proches invités :** ils voient et, si c'est accordé, commandent uniquement les appareils attribués. Voir [Accès et rôles](accesso-e-ruoli.md).
- **Installateur autorisé :** vue technique réduite d'une seule maison, pour l'intervention.
- **Tablette murale :** panneau domestique avec écran de veille, recharge contrôlée via une prise intelligente et alerte de batterie faible.
- **Plusieurs maisons pour la même personne :** par exemple la sienne et celle d'un parent où elle est invitée. Chaque maison se choisit explicitement et requiert son propre PIN.

Ne sont en revanche pas disponibles en tant que fonctions générales : l'enregistrement public de nouvelles maisons, le transfert de propriété, l'utilisation depuis la voiture et la connexion à des assistants domestiques externes. Elles sont prévues ou en cours de vérification et doivent être considérées comme **pas encore disponibles** tant qu'elles ne sont pas annoncées.

## Ce qu'il faut pour commencer

1. **Un compte Google** pour chaque personne qui doit entrer. L'identité est personnelle et ne se partage pas.
2. **Le PIN de la maison**, défini par le propriétaire et communiqué uniquement aux personnes autorisées.
3. **Les appareils déjà fonctionnels dans leurs applications** et connectés au réseau domestique ou au service du fabricant, selon le type. Home Control les réunit : il ne remplace pas la première installation physique, qui reste le travail de l'installateur.
4. **Pour les caméras :** un enregistreur sur le réseau domestique et, pour les voir depuis l'extérieur de la maison, la tablette de la maison active comme pont. On n'ouvre pas de ports de l'enregistreur vers Internet.
5. **Pour les alertes sur le téléphone :** l'application Android installée et l'autorisation de notification accordée.

Les connexions aux différents fabricants sont configurées par le propriétaire ou l'installateur autorisé, une à la fois, en vérifiant l'état avant la première commande. La séquence conseillée pour une maison vide se trouve dans [Première configuration](prima-configurazione.md).

## Ce que Home Control n'est pas

- Ce n'est pas une alarme certifiée : l'état de l'alarme est en lecture seule, déduit des notifications du système. Voir [Climat, lumières et appareils](../guida-utente/clima-luci-dispositivi.md).
- Il ne confirme pas la position des portails et des portes basculantes sans capteur physique : il confirme uniquement que la commande a été acceptée. Voir [Portails et accès](../guida-utente/cancelli-e-accessi.md).
- Il n'organise pas la maison par pièces et n'offre pas de scènes générales : les zones et les contrôles visuels programmés sont sa logique. Voir [Automatisations](../guida-utente/automazioni.md).
- Il ne garantit pas les notifications en temps réel : le réseau, l'économie d'énergie et les autorisations du téléphone peuvent les retarder.

## Langues

L'interface et l'application sont prévues en italien, anglais, français, espagnol et allemand. La langue suit la préférence du compte lorsqu'elle est disponible ; certaines fenêtres mineures pourraient ne pas encore être traduites dans toutes les langues.
