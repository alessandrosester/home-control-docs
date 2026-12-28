---
title: "Utilisateurs et partages"
description: "Inviter des membres de la famille et des installateurs avec des autorisations par appareil, gérer les maisons et comprendre les limites des fonctions en préparation."
sidebar_position: 4
---

# Utilisateurs et partages

Home Control distingue trois rôles dans la maison :

- **Propriétaire** : configure la maison, connecte les fabricants, invite d'autres personnes et décide des autorisations.
- **Installateur autorisé** : accède à la configuration technique accordée pour cette maison, sans devenir propriétaire.
- **Utilisateur invité (sous-utilisateur)** : ne voit et n'utilise que les appareils et les actions accordés, plus ses propres paramètres personnels.

Une invitation est comme une clé limitée : n'accordez que le nécessaire et révoquez-la lorsqu'elle ne sert plus. L'accès à une maison ne donne pas accès à d'autres maisons.

:::note
Les fonctions multi-utilisateurs et de délégation sont en préparation et en vérification et peuvent ne pas être disponibles dans chaque installation. Cette page décrit le comportement prévu là où la fonction est active ; ne la tenez pas pour disponible tant qu'elle n'est pas annoncée.
:::

## Sous-utilisateurs (propriétaire uniquement)

Dans **Paramètres → Sous-utilisateurs**, le propriétaire gère les invitations et les autorisations.

| Contrôle | Effet |
| --- | --- |
| **Nouveau sous-utilisateur** | Ouvre la création d'une nouvelle invitation. |
| **Mettre à jour** | Relit la liste des invitations et les états. |
| Liste des invitations/accès | Affiche qui a été invité et l'état de chaque accès ; les états accepté et expiré se distinguent au premier coup d'œil. La liste n'affiche aucun compteur de plugins ou d'appareils. |
| **Modifier / Modifier les autorisations** | Rouvre l'éditeur des autorisations de cette personne. |
| **Envoyer l'invitation** | Là où c'est actif, envoie une invitation avec un code à usage unique valable **7 jours**. Le parcours famille existant, avec PIN famille de 6 chiffres, reste pour les accès déjà en usage. |
| Renvoyer l'e-mail (invitations en attente, là où c'est actif) | Renvoie l'e-mail avec un code de remplacement, toujours valable 7 jours ; l'ancien code ne doit plus être utilisé. |
| **Aperçu du tableau de bord** | Affiche le tableau de bord comme le verrait ce sous-utilisateur : utile pour vérifier les autorisations avant d'envoyer. |
| **Révoquer / Révoquer l'accès** | Supprime l'invitation et les autorisations liées : la même adresse e-mail peut ensuite être invitée de nouveau. Les commandes déjà acceptées par un appareil avant la révocation pourraient ne plus pouvoir être retirées. |
| Champ code/invitation en lecture seule | Code ou lien à copier et à remettre à la personne si l'e-mail d'invitation ne part pas. |
| Section instructions application Android | Instructions extensibles pour aider le sous-utilisateur à installer et utiliser l'application. |

### Éditeur des autorisations

| Contrôle | Effet |
| --- | --- |
| Champ **E-mail** (maximum 254 caractères) | Adresse Google de la personne invitée. Après la création, il reste bloqué : pour changer de personne, une nouvelle invitation est nécessaire. |
| Interrupteurs par service (Shelly, Tuya, Dahua, Combivox, VeSync) | Affichent ou masquent les appareils de ce service dans l'éditeur, pour en définir les autorisations. |
| Menu autorisation par appareil : **Refuser** | L'appareil est masqué à cette personne. C'est le choix par défaut prudent. |
| Menu autorisation : **Lecture seule** | La personne voit l'état mais ne peut pas commander. |
| Menu autorisation : **Impulsion** | La personne peut envoyer l'impulsion, seulement là où c'est applicable, par exemple sur un portail. Ne l'accordez qu'à qui en a vraiment besoin. |
| **Enregistrer** (éditeur des autorisations) | Applique les autorisations choisies dans l'éditeur. |

Conseils : partez de **Refuser** pour tout, ajoutez **Lecture seule** là où une information est nécessaire et **Impulsion** seulement pour les appareils indispensables. Contrôlez le résultat avec **Aperçu du tableau de bord** et revérifiez périodiquement qui a encore accès.

## Ce que voit l'utilisateur invité

| Contrôle | Effet |
| --- | --- |
| Champ **Code d'invitation** (maximum 64 caractères) et **Accepter** | Là où c'est actif, l'invité saisit d'abord le code à usage unique reçu, puis confirme avec son propre compte Google : il n'entre que dans le périmètre accordé, sans le PIN du propriétaire (Web et Android, là où c'est actif). |
| Choix de la maison partagée | Sélectionne dans quelle maison invitée entrer. Pour les accès existants du parcours famille/legacy, le PIN de cette maison est nécessaire ; pour les invitations par code actives, la confirmation Google décrite ci-dessus s'applique. |
| Appareils assignés | Seulement ceux accordés, en lecture seule ou avec commande à impulsion selon les autorisations. |
| **Lire l'état** | Pour les appareils en lecture seule, relit l'état mis à jour. |
| Paramètres personnels : thème | Sombre, Clair ou Automatique, seulement pour soi. |
| Paramètres personnels : langue et **Enregistrer** | Langue de l'interface, seulement pour soi. |
| Notifications par catégorie (Personnes, Véhicules, Bicyclettes, Animaux) avec interrupteur **Toutes** | Alertes personnelles pour cette maison. |
| Bouton d'autorisation des notifications push | Autorise les notifications sur son propre téléphone. |
| **Assistance** | Ouvre l'assistance. |
| **Quitter** | Ferme l'accès sur cet appareil. |

L'utilisateur invité ne modifie pas les paramètres techniques, n'invite pas d'autres personnes, ne change pas les autorisations et ne voit pas les appareils, images ou registres non assignés. Après expiration, désactivation ou retrait, il ne peut plus entrer.

## Partage de la maison et rôle d'installateur

Là où la gestion des maisons est active, le propriétaire trouve pour chaque maison son propre rôle (Propriétaire, Installateur ou Invité) et les boutons de gestion. Les entrées visibles dépendent du rôle et de l'état de déploiement de la fonction.

| Contrôle | Effet |
| --- | --- |
| **Configuration de la maison** | Nom de la maison, nom du tableau de bord, fuseau horaire, étiquettes des appareils et éditeur de carte. Pour les rôles techniques aussi : secondes d'inactivité (15–86400, par défaut 60), luminosité au repos (0–100%, par défaut 20), luminosité active (0–100%, par défaut 70), interrupteur **Vibration** et bouton **Appliquer**. |
| **Membres** | Liste des membres de la maison. Avec champ PIN de confirmation, **Accorder le rôle d'installateur** et **Révoquer le rôle d'installateur** pour chaque membre. |
| **Nouvelle invitation** (partage) | Ouvre le formulaire d'invitation à la maison. |
| **Modifier les autorisations / Réinviter** | Change les autorisations d'une invitation ou l'envoie de nouveau. |
| **Révoquer l'accès** | Retire l'accès lié à cette invitation. |
| Champ e-mail du formulaire d'invitation (maximum 254 caractères) | Personne à inviter. |
| Menu **Rôle** : Invité / Installateur | Décide si la personne entre comme invitée ou comme installateur de la maison. |
| Menu autorisation par appareil : Aucune / Lecture seule / Impulsion | Autorisation pour chaque appareil inclus dans l'invitation. |
| Case **Envoyer un e-mail** | Si elle est cochée, l'invitation est aussi envoyée par e-mail. |
| Champ PIN et boutons **Appliquer / Annuler** | Confirme avec le PIN et enregistre, ou annule sans modifications. |
| Code ou lien d'invitation, lorsqu'il est généré | À remettre à la personne invitée ; traitez-le comme une clé. |
| **Technicien** et **Mode développeur** | Vues techniques réservées aux rôles autorisés ; voir [Paramètres avancés et assistance](./avanzate-e-assistenza.md). |

L'installateur ne doit être autorisé que pour la maison et le temps de l'intervention. Une fois le travail terminé, le propriétaire désactive ou retire l'accès et vérifie qu'il ne reste pas de concessions opérationnelles. L'installateur n'administre pas la plateforme, n'invite pas d'autres utilisateurs et ne lit pas de données réservées en clair.

## Transfert de la maison : pas encore disponible

Le transfert de propriété de la maison à une autre personne est **en préparation et ne doit pas être tenu pour disponible**. Là où des entrées de transfert apparaissent, elles ne doivent être utilisées que si la fonction a été annoncée comme active pour votre installation.

À titre d'orientation, le parcours prévu distingue qui envoie et qui reçoit, requiert une confirmation avec PIN, utilise un code avec expiration et permet de révoquer les offres en attente. L'identité personnelle, le PIN et les préférences ne se transfèrent pas avec la maison : le nouveau propriétaire utilise son propre compte et ses propres paramètres.

Tant que la fonction n'est pas active, pour changer qui gère une maison, adressez-vous à l'assistance ou à l'installateur de confiance au lieu de partager compte et PIN.

## Sécurité des invitations

- N'invitez que l'adresse réelle de la personne et vérifiez que c'est bien elle qui accepte.
- Ne partagez pas PIN et codes d'invitation dans des chats de groupe ou avec des personnes non autorisées.
- Pour les portails, les portes basculantes et les caméras, réfléchissez à deux fois avant d'accorder commande ou vision.
- Si une collaboration se termine, révoquez immédiatement l'accès ; si vous soupçonnez que le PIN a été diffusé, changez-le.
