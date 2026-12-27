---
title: "Home Control"
description: "Ce qu'est Home Control, sa philosophie et comment lire ce guide."
sidebar_position: 1
---

# Home Control

Home Control réunit sur un seul écran les appareils connectés d'une maison : portails et portes basculantes, caméras, thermostat, lumières, purificateurs d'air et autres appareils compatibles. Il s'utilise depuis le navigateur sur ordinateur et smartphone, ou depuis l'application Android sur téléphone et tablette. Une tablette laissée à la maison peut devenir le panneau mural, avec horloge et météo au repos.

Ce guide est écrit pour les personnes qui utilisent la maison au quotidien et pour l'installateur qui la configure. Il explique ce que l'on voit, ce que fait chaque bouton et ce qu'il faut attendre lorsque quelque chose n'est pas joignable. Il n'est pas nécessaire de connaître le fonctionnement interne du programme.

## Philosophie HMS et intégrations {#hms-philosophy}

HMS signifie **Home Management System** : un système modulaire de gestion intelligente et centralisée de l'habitation, conçu pour intégrer dans un environnement unique des appareils, installations, services et automatisations de fabricants différents. L'objectif de Home Control est d'offrir une alternative plus accessible et plus immédiate aux plateformes domotiques traditionnelles, tout en conservant flexibilité, autonomie et possibilités d'extension.

La philosophie repose sur six principes fondamentaux :

1. **Local First** — privilégier le traitement et la gestion en local, en gardant le contrôle des données et de l'installation entre les mains du propriétaire.
2. **Cloud Connected** — utiliser des services cloud externes lorsque c'est nécessaire, par exemple pour les notifications push, l'authentification ou les intégrations qui requièrent les infrastructures des fabricants.
3. **Privacy by Design** — limiter le partage des données, protéger les identifiants et séparer les informations personnelles des services externes.
4. **Plugin Based** — utiliser des intégrations modulaires pour connecter des appareils et des services d'entreprises différentes, sans lier l'ensemble du système à un seul fabricant.
5. **AI Local First** — privilégier l'intelligence artificielle exécutée en local, en recourant éventuellement à des modèles cloud comme soutien ou alternative.
6. **User Ownership** — laisser au propriétaire le contrôle de son installation, des utilisateurs, des autorisations et des appareils connectés.

### L'architecture en résumé

Home Control se compose de deux applications complémentaires :

- **Home Control Web** est le centre de gestion de l'installation, des intégrations, des automatisations, des utilisateurs et des configurations.
- **Home Control Android** permet d'utiliser les fonctionnalités du système depuis un smartphone ou une tablette, de recevoir des notifications et d'interagir avec son habitation.

La tablette Android peut en outre jouer le rôle de **hub local**, lorsque la configuration installée le permet, en hébergeant des services de connexion, le traitement IA et des fonctionnalités de support.

## La philosophie : la maison comme périmètre

L'idée de fond, résumée dans le sigle HMS, est simple : **une maison, un périmètre**. Appareils, carte, images, automatisations et notifications appartiennent à cette seule maison. Être autorisé dans une maison ne donne pas accès à une autre, et chaque accès supplémentaire naît d'une concession précise, limitée et révocable.

De cette idée découlent certains choix que vous retrouverez dans tout le guide :

- **Accès minimal.** À un proche ou à un installateur, on n'accorde que ce dont il a besoin : certains appareils, en lecture seule ou avec commande, pour le temps nécessaire.
- **État honnête, jamais inventé.** Si un appareil ne répond pas ou si une donnée est ancienne, l'interface le déclare — « non disponible », « non mis à jour », « non vérifiable » — et désactive les commandes au lieu d'afficher un état présumé. « Commande acceptée » ne signifie pas « portail fermé » : sans capteur physique, il n'y a aucune confirmation de la position.
- **Local d'abord, cloud déclaré.** Les caméras restent sur le réseau domestique et ne sont pas exposées à Internet. Les services des fabricants des appareils et les éventuels moteurs d'intelligence artificielle externes ne sont utilisés que si le propriétaire les connecte, et le guide le dit clairement là où cela se produit.
- **Sécurité physique avant l'automatisation.** Home Control n'est ni une alarme certifiée ni un système d'urgence. Il faut toujours un accès manuel, des mesures physiques indépendantes et des copies de sauvegarde. Les notifications aident, mais elles ne sont pas garanties en temps réel.

## Trois plans à ne pas confondre

Home Control distingue trois plans séparés. Aucun rôle n'implique les autres.

| Plan | Ce que cela concerne | Exemple |
|---|---|---|
| Installation | La plateforme dans son ensemble : enregistrement, projets présents, documents, mises à jour | La personne qui gère l'installation décide d'ouvrir ou non l'enregistrement |
| Maison | Appareils, carte, membres et installateur de cette seule maison | Le propriétaire invite un proche à voir uniquement certains appareils |
| Compte personnel | Identité Google, langue, thème, préférences et PIN | Changer de langue n'accorde pas de nouvelles autorisations |

La personne qui administre l'installation ne voit pas pour autant les maisons, les caméras ou les commandes. L'installateur d'une maison n'administre pas la plateforme. Un invité ne devient pas propriétaire. Une même personne peut avoir des rôles différents dans des maisons différentes : chaque fois, elle choisit explicitement sur quelle maison opérer. Les détails se trouvent dans [Accès et rôles](primi-passi/accesso-e-ruoli.md).

## Zones, pas pièces

L'écran principal est organisé en **zones** personnalisables — Portails, Portes basculantes, Thermostat, Caméras, Alarme, Lumières, Autres appareils, Horloge et météo — et non en pièces. Il n'y a ni scènes ni macros générales : les automatisations prévues sont les contrôles visuels programmés des portails et des portes basculantes, décrits dans [Automatisations](guida-utente/automazioni.md). Chaque zone n'apparaît que si elle contient des appareils connectés et actifs pour cette maison.

## Qui fait quoi

- **Propriétaire de la maison :** commande les appareils, configure les connexions et les zones, décide des invitations et des autorisations.
- **Proche ou invité :** utilise uniquement les appareils et les actions accordés, avec ses propres préférences personnelles.
- **Installateur :** accède à une vue technique réduite d'une seule maison, pour la durée de l'intervention.
- **Administrateur de l'installation :** gère la plateforme, sans accès implicite aux maisons.

## État du projet, dit clairement

Home Control est un projet personnel et démonstratif, en évolution. Certaines fonctions décrites dans ce guide dépendent des appareils connectés, du rôle du compte et de ce qui est actif pour chaque maison : si une section n'apparaît pas, cela signifie généralement que la connexion correspondante n'est pas active ou que votre rôle ne la prévoit pas.

D'autres fonctions sont prévues mais **pas encore disponibles** pour tous — par exemple l'enregistrement public de nouvelles maisons, le transfert de propriété d'une maison, l'utilisation depuis la voiture et la connexion à des assistants domestiques externes. Là où c'est nécessaire, le guide les indique comme pas encore disponibles au lieu de les promettre.

## Langues et appareils

L'interface est prévue en italien, anglais, français, espagnol et allemand ; la langue personnelle suit le compte. La même maison peut être suivie depuis un navigateur sur ordinateur, un smartphone, une tablette et l'application Android, avec les différences pratiques expliquées dans [Vue d'ensemble](primi-passi/panoramica.md).

## Comment lire ce guide

- **Premiers pas** explique l'écosystème, l'accès et la première configuration d'une maison vide.
- **Guide de l'utilisateur** décrit l'utilisation quotidienne : écran principal, portails, caméras, climat et lumières, carte, notifications, assistant et automatisations.
- Les tableaux « Contrôle | À quoi ça sert | Remarques » énumèrent les boutons, cases, menus et champs tels qu'ils apparaissent à l'écran. Les étiquettes peuvent varier légèrement selon la langue et la configuration.
- Les avertissements de sécurité physique doivent être lus avant de commander les portails et les portes basculantes : une impulsion déplace un accès réel, avec des personnes et des véhicules autour.

Pour commencer : [Vue d'ensemble](primi-passi/panoramica.md), puis [Accès et rôles](primi-passi/accesso-e-ruoli.md) et [Première configuration](primi-passi/prima-configurazione.md).
