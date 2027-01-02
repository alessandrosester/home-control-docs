---
title: "Utilisateurs et partages"
description: "Accès au logement avec Gmail et un code PIN"
sidebar_position: 4
---

# Utilisateurs et partages

:::note
Home Control Web 1.7.50 · Android 1.3.25
:::

## Propriétaire

Le propriétaire ouvre **Paramètres → Sous-utilisateurs**, saisit l’adresse Gmail de la personne et touche **Ajouter**. La ligne apparaît immédiatement. Home Control n’envoie ni courriel ni code.

Ouvrez **Plugins** sur la ligne Gmail. Tous les interrupteurs sont désactivés au départ. Chaque modification est enregistrée immédiatement. En cas d’erreur, rouvrez la fenêtre et vérifiez l’état enregistré.

Activez uniquement les plugins nécessaires. Par exemple, avec les portails activés et les portes de garage désactivées, la personne peut actionner les portails sans ouvrir le garage. Un plugin désactivé pour le logement reste indisponible. Vérifiez les droits après la migration et lors de l’ajout d’appareils à un plugin.

**Supprimer** demande confirmation et révoque l’accès au logement. Si vous ajoutez à nouveau la même adresse, tous les plugins sont désactivés. Une commande déjà reçue par un appareil peut aboutir.

## Sous-utilisateur

Connectez-vous avec le compte Google correspondant à l’adresse Gmail autorisée et saisissez le PIN du logement. Demandez-le en privé au propriétaire. Si vous avez accès à plusieurs logements, sélectionnez le bon avant de saisir le PIN.

Le tableau de bord affiche les plugins autorisés avec des appareils ou fonctions disponibles. S’il est vide, vérifiez votre compte et demandez au propriétaire de vérifier les plugins. Vous pouvez ajuster votre langue, votre thème et vos notifications. Le propriétaire gère la configuration du logement.

Les préférences concernent le compte et l’appareil utilisés. Vérifiez séparément le téléphone et la tablette. Sans plugin autorisé, vous ne recevez aucune alerte opérationnelle. Les catégories dépendent des plugins autorisés.

Pour les sous-utilisateurs, Android Auto suit automatiquement les droits des plugins. Aucun interrupteur supplémentaire n’est nécessaire. Si le propriétaire retire un plugin, ses commandes deviennent indisponibles.

Dans les paramètres de l’application, activez le déverrouillage biométrique pour ce compte, ce logement et cet appareil. Android accepte les données biométriques enregistrées sur l’appareil. Sur un téléphone partagé, utilisez le PIN si d’autres personnes ont enregistré leurs empreintes. Après modification du PIN ou des empreintes, une nouvelle activation peut être nécessaire.

## Maisons supplémentaires

Chaque maison a ses propres sous-utilisateurs. Sélectionnez la maison dans le tableau de bord, ouvrez les sous-utilisateurs dans les **Paramètres** et ajoutez l’adresse Gmail. La personne ne voit que les appareils, les caméras et les notifications de cette maison. Le code PIN est celui du foyer, le même dans toutes vos maisons. Si vous supprimez une maison supplémentaire, ses sous-utilisateurs perdent immédiatement l’accès.

## Partage de la maison et rôle d'installateur

Là où la gestion des maisons est active, le propriétaire trouve pour chaque maison son propre rôle (Propriétaire, Installateur ou Invité) et les boutons de gestion. Les entrées visibles dépendent du rôle et de l'état de déploiement de la fonction.

| Contrôle | Effet |
| --- | --- |
| **Configuration de la maison** | Nom de la maison, nom du tableau de bord, fuseau horaire, étiquettes des appareils et éditeur de carte. Pour les rôles techniques aussi : secondes d'inactivité (15–86400, par défaut 60), luminosité au repos (0–100%, par défaut 20), luminosité active (0–100%, par défaut 70), interrupteur **Vibration** et bouton **Appliquer**. |
| **Membres** | Liste des membres de la maison. Avec champ PIN de confirmation, **Accorder le rôle d'installateur** et **Révoquer le rôle d'installateur** pour chaque membre. |

L'installateur ne doit être autorisé que pour la maison et le temps de l'intervention. Une fois le travail terminé, le propriétaire désactive ou retire l'accès et vérifie qu'il ne reste pas de concessions opérationnelles. L'installateur n'administre pas la plateforme, n'invite pas d'autres utilisateurs et ne lit pas de données réservées en clair.

## Transfert de la maison : pas encore disponible

Le transfert de propriété de la maison à une autre personne est **en préparation et ne doit pas être tenu pour disponible**. Là où des entrées de transfert apparaissent, elles ne doivent être utilisées que si la fonction a été annoncée comme active pour votre installation.

À titre d'orientation, le parcours prévu distingue qui envoie et qui reçoit, requiert une confirmation avec PIN, utilise un code avec expiration et permet de révoquer les offres en attente. L'identité personnelle, le PIN et les préférences ne se transfèrent pas avec la maison : le nouveau propriétaire utilise son propre compte et ses propres paramètres.

Tant que la fonction n'est pas active, pour changer qui gère une maison, adressez-vous à l'assistance ou à l'installateur de confiance au lieu de partager compte et PIN.
