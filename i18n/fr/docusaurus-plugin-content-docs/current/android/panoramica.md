---
title: "Application Android — aperçu"
description: "À quoi sert l'application Android de Home Control, différence entre téléphone et tablette, philosophie du produit, exigences et langues."
sidebar_position: 1
---

# Application Android — aperçu

L'application Android est la **porte d'entrée mobile et murale** de votre maison Home Control. Elle affiche le tableau de bord de votre installation, le protège par l'accès Google et le code PIN de la maison, et ajoute les fonctions que seul un appareil Android à la maison peut offrir : notifications avec photo, caméras locales, contrôle de la recharge de la tablette, assistant vocal et intelligence artificielle locale sur la tablette et — si c'est actif pour votre maison/appareil — Android Auto.

:::info
Certaines fonctions décrites dans cette section n'apparaissent que si elles sont actives pour votre maison/appareil : elles dépendent des plugins activés dans la partie Web, du rôle de votre compte et du type d'appareil (téléphone ou tablette). Si une entrée n'est pas présente, cela signifie généralement que cette fonction n'est pas active pour vous.
:::

## Un appareil, un rôle

| Appareil | Rôle typique | Ce qu'il fait en plus |
|---|---|---|
| **Téléphone** | Commander à distance et recevoir des alertes | Notifications de mouvement avec photo, alertes d'automatisations et de batterie, autorisation Android Auto si elle est active |
| **Tablette à la maison** | Panneau mural et « cerveau » local | Écran de veille avec horloge et météo, pont pour les caméras vers le Web, analyse locale des images, contrôle de la recharge de la batterie via une prise intelligente |

Les réglages techniques n'apparaissent que là où ils ont du sens : par exemple, l'onglet pour la batterie de la tablette n'existe pas sur le téléphone, et les sections caméras n'apparaissent que sur l'appareil habilité pour l'IA locale.

## La philosophie du produit

- **Sécurité en couches.** La connexion à la maison est vérifiée avec une empreinte à comparer avec celle fournie par l'administrateur ; l'accès Google se fait dans le navigateur externe ; le code PIN de la maison est vérifié par la maison elle-même ; la biométrie est facultative et ne vaut que sur cet appareil. Les autorisations spéciales (Android Auto, pont caméras, prise pour la batterie) sont limitées et révocables.
- **Vie privée à la maison.** Les identifiants des caméras restent protégés sur l'appareil ; les images ne sortent de la maison que lorsqu'un navigateur autorisé les demande ou comme aperçu d'une notification. L'IA locale traite les images sur la tablette. La sauvegarde automatique Android des données de l'application est désactivée.
- **Aucune surprise.** Chaque section des réglages possède une icône d'information qui explique en langage simple ce qu'elle fait. Les opérations délicates demandent confirmation et expliquent les conséquences avant de les exécuter.
- **État honnête.** Si le réseau manque ou si la maison ne répond pas, l'application le dit clairement et bloque les commandes, au lieu de faire semblant que tout fonctionne.
- **Matériel sous contrôle.** Si vous changez de maison/serveur, les autorisations matérielles ne se transfèrent pas en silence : elles doivent être confirmées de nouveau explicitement.

Home Control n'est ni une alarme certifiée ni un système d'urgence : c'est une aide pour voir et commander la maison, à associer toujours à un accès manuel et à des mesures physiques indépendantes.

## Ce qu'il faut

| Exigence | Pourquoi |
|---|---|
| ID d'installation et adresse sécurisée (HTTPS) de la maison | Fournis par l'administrateur/l'installateur, ils servent à la première connexion |
| Compte Google autorisé pour cette maison | C'est l'identité avec laquelle vous entrez dans le tableau de bord |
| Code PIN de la maison à 6 chiffres | Deuxième niveau de protection, configuré côté Web |
| Connexion réseau (Wi-Fi domestique ou données mobiles) | Pour atteindre le tableau de bord et recevoir les notifications |
| Tablette à la maison (facultatif) | Pour le panneau mural, le pont caméras, l'IA locale et la recharge contrôlée |

## Langues

L'interface est disponible en **italien, anglais, français, espagnol et allemand**. La langue suit la préférence de votre compte/tableau de bord lorsqu'elle est disponible, sinon celle du système ; si la langue du système ne fait pas partie de celles prises en charge, l'application utilise l'italien. Les notifications et — s'il est actif — Android Auto suivent eux aussi la langue choisie. Certaines fenêtres mineures pourraient ne pas encore être traduites dans toutes les langues.

## Par où commencer

1. [Premier démarrage et connexion à la maison](./primo-avvio.md)
2. [Utilisation quotidienne](./uso-quotidiano.md)
3. [Réglages](./impostazioni.md)
