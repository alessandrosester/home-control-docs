---
title: "Mises à jour et migration"
description: "Mises à jour vérifiées, sauvegardes, migration, transfert et fermeture, avec les précautions nécessaires."
sidebar_position: 3
---

# Mises à jour et migration

Mettre à jour, déplacer ou fermer une installation sont des opérations de l'administrateur local et de l'opérateur d'hébergement, pas des membres de la famille ni de l'installateur d'une maison. Certaines de ces procédures sont encore en cours de vérification pour la distribution à des tiers : si votre installation ne les affiche pas ou si la personne qui vous l'a fournie ne les a pas autorisées, n'improvisez pas.

## Mises à jour

L'onglet **Mises à jour** du panneau Admin distingue quatre moments : vérification, téléchargement ou téléversement avec préparation, mise en file d'attente et installation effective par le processus local qualifié de l'hébergement. Un paquet préparé n'est pas encore installé, et la mise à jour automatique sans intervention ne doit pas être promise.

| Contrôle | Effet |
|---|---|
| Bouton **Vérifier** | Force une nouvelle vérification de disponibilité |
| Bouton **Télécharger** | Télécharge et prépare le paquet officiel disponible, sans l'installer |
| Champ **Fichier du paquet** et bouton **Téléverser** | Envoient un paquet choisi manuellement pour vérification et préparation |
| Bouton **Installer la mise à jour vérifiée** | Après confirmation, met en file d'attente le paquet vérifié ; le site pourrait entrer en maintenance |
| État du processus | Affiche l'installation en attente ou en file d'attente, installée par le processus local, ou annulée avec restauration de la version précédente |

Règles pratiques :

- n'utilisez que des paquets officiels vérifiés : l'intégrité, la compatibilité et la provenance comptent plus que le type d'archive ; méfiez-vous des paquets reçus de tiers ou modifiés ;
- avant de mettre à jour, préparez une sauvegarde restaurable et avertissez les utilisateurs de la maintenance possible ;
- la configuration privée, les données, les clés et les contenus de l'installation doivent être préservés ;
- si la mise à jour échoue, la restauration à la version précédente vérifiée doit intervenir : contrôlez l'état avant de rouvrir l'utilisation normale et ne forcez pas d'installations répétées sur un système incertain ;
- l'application Android suit son canal séparé : mettre à jour le site ne met pas à jour les téléphones et les tablettes.

## Sauvegardes : responsabilité de l'opérateur

Dans le panneau Admin, **il n'y a pas de bouton de copie ou de restauration** : les champs sur le pays et les jours de conservation servent uniquement à déclarer la politique dans les documents juridiques. La sauvegarde est la responsabilité de la personne qui gère l'installation, avec l'opérateur d'hébergement.

Une copie utile doit inclure, sous une forme protégée et cohérente :

- les données de l'installation ;
- la configuration privée et la clé de protection originale : sans elle, les profils, les identifiants et les références protégées peuvent devenir illisibles même avec des données intactes ;
- les contenus persistants à conserver, comme les images de référence et la carte privée si elle est présente ;
- les règles du serveur et les tâches planifiées ;
- les configurations de notification et d'intégration nécessaires à la restauration.

Conservez les copies chiffrées, avec un accès limité et hors des pages publiques. Testez la restauration sur une copie isolée avant d'en avoir besoin : une copie jamais testée n'est pas une garantie. N'incluez jamais de copies, de clés ou d'identifiants dans des signalements ou des archives publiques.

## Migration vers une autre adresse ou un autre hébergement

La migration est une opération d'opérateur, pas un bouton pour l'utilisateur final. En résumé sûr :

1. Préparez une copie vérifiée et une copie isolée de test, avec une adresse et une base de données séparées.
2. Dans le nouveau lieu, n'utilisez que le paquet vérifié obtenu par la distribution autorisée, en maintenant la configuration et les données hors des pages publiques.
3. Restaurez les données et les contenus avec la même clé de protection originale ; ne la régénérez pas.
4. Mettez à jour l'adresse définitive, les autorisations d'accès Google, la connexion sécurisée, les tâches planifiées et les configurations de notification.
5. Vérifiez la connexion Google, le PIN, le projet, les appareils, les notifications, les caméras et les révocations, sans envoyer de commandes réelles non planifiées.
6. Dans l'application Android, confirmez explicitement que le nouveau lieu est la même installation avant d'enregistrer la nouvelle adresse : les sessions et les autorisations ne se transfèrent pas sans nouvelle vérification, et le matériel peut exiger une réassociation explicite.
7. Convenez de la fenêtre d'arrêt, du passage final et du plan de retour ; maintenez l'ancien lieu jusqu'à ce que le nouveau soit stable, en évitant les automatisations en double.

Les identifiants de l'installation et du projet aident à reconnaître la continuité, mais à eux seuls ils n'accordent pas d'accès et ne prouvent pas qu'un nouveau lieu est fiable. Si la vérification de continuité échoue, restez sur l'ancienne configuration et n'envoyez pas d'identifiants au nouveau lieu.

## Transfert d'une maison : avec précaution

Le transfert de propriété d'une maison et celui de l'administration générale sont deux opérations séparées. Ils sont prévus mais **pas encore disponibles de manière générale** : ce wiki ne les promet pas et n'indique pas de dates. Tant qu'ils ne sont pas activés et annoncés, il n'existe pas de procédure à suivre en autonomie.

Le comportement prévu, lorsqu'il sera activé, protège les deux parties : invitation à usage unique avec échéance courte à un destinataire vérifié, double confirmation avec vérification Google et PIN affichant l'identité et la maison, possibilité de révoquer avant l'acceptation, identifiant et données de la maison préservés, identité, PIN, sessions et préférences personnelles de l'ancien propriétaire non transférés, invitations et autorisations précédentes révoquées, liaisons matérielles à réassocier avec les identifiants du nouveau propriétaire et identifiants historiques jamais remis en clair.

## Retraits et fermeture

| Action | Effet | Ce qu'elle ne fait pas |
|---|---|---|
| Désactiver une personne | Bloque son accès en maintenant l'enregistrement pour une éventuelle réactivation contrôlée | Elle ne supprime pas les preuves historiques |
| Réactiver une personne | Restaure uniquement l'accès courant prévu | Elle ne fait pas revivre des concessions révoquées ou expirées |
| Retirer une personne | Ferme l'appartenance et doit révoquer les sessions, les appareils et les autorisations liées | Une commande déjà acceptée par l'appareil avant la révocation pourrait tout de même s'achever |
| Éteindre l'inscription | Empêche de nouveaux projets | Elle ne supprime pas ceux qui existent |
| Révoquer une adresse ou définir une échéance | Bloque les accès liés | Elle ne supprime pas automatiquement le projet ni les preuves |
| Désactiver un projet | Le rend inactif après confirmation | Ce n'est pas une suppression définitive |

Chaque opération sur une personne exige une confirmation par PIN. Après le retrait, vérifiez que la personne ne voit plus la maison et que les appareils de notification et les accès spéciaux ont été révoqués.

:::caution Aucune suppression définitive depuis l'interface
Aucune fonction de désinstallation, de suppression de compte ou de suppression définitive d'une maison depuis le panneau Admin n'est documentée, et des délais de suppression ne doivent pas être promis. Retirer l'application du téléphone ou de la tablette ne supprime pas la maison et ne révoque pas à lui seul les invitations.
:::

Avant de mettre hors service une installation, l'opérateur doit au moins : avertir les propriétaires et les membres et révoquer les invitations, les installateurs et les autorisations ; exporter uniquement ce qui sert pour des obligations juridiques ou comptables, en protégeant les preuves d'acceptation ; décider avec les propriétaires du sort des données, des images, des enregistrements, des copies et des identifiants des fabricants ; déconnecter ou révoquer auprès des fabricants les autorisations qui ne sont plus nécessaires ; retirer de manière sûre la configuration privée, les clés, les données, les contenus et les copies selon la politique déclarée et les règles applicables ; vérifier que l'adresse, l'application et les appareils ne pointent plus vers une installation retirée ou remplacée.
