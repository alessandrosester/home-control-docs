---
title: "Accès et rôles"
description: "Accès avec compte Google et PIN de la maison, rôles, invitations et limites pratiques."
sidebar_position: 2
---

# Accès et rôles

Entrer dans une maison requiert deux éléments distincts : **qui vous êtes** et **la clé de la maison**.

1. **Compte Google.** Il établit l'identité de la personne. Une invitation transférée ou une adresse déclarée ne suffisent pas.
2. **PIN de la maison.** Après l'accès Google, avant de voir les données de la maison, le PIN est demandé. Les proches et les installateurs utilisent le PIN de la maison du propriétaire, et non un PIN inventé par eux. Exception là où c'est actif : la personne qui accepte une invitation par code à usage unique confirme avec son propre compte Google et n'entre que dans le périmètre accordé, sans le PIN du propriétaire (Web et Android, là où c'est actif) ; le parcours famille/legacy avec PIN reste pour les accès existants.

Dans l'application Android, l'accès Google s'effectue dans le navigateur externe du téléphone ou de la tablette, puis on revient dans l'application pour la vérification. Au démarrage, l'application couvre l'écran jusqu'à ce que le PIN soit confirmé : aucun contenu n'est visible avant le déverrouillage. Si le réseau est absent, un écran « Réseau non disponible » s'affiche avec le bouton **Réessayer** et les commandes restent bloquées, pour éviter des commandes à vide. Dans les versions d'essai internes, l'invité muni d'un code confirme avec Google sans le PIN du propriétaire pour le périmètre accordé ; le parcours classique reste avec PIN.

## Contrôles d'accès

| Contrôle | À quoi ça sert | Remarques |
|---|---|---|
| Continuer avec Google | Lance la vérification de l'identité | Utiliser le compte Google personnel autorisé |
| Ouvrir Google dans le navigateur | Dans l'application Android, ouvre le navigateur externe pour autoriser l'accès | La demande expire après quelques minutes : si elle expire, réessayer |
| J'ai autorisé · Vérifier l'accès | Contrôle l'autorisation et active la session | N'apparaît qu'avec une demande en cours |
| Champ PIN et clavier numérique | Déverrouille la maison après l'accès Google | La première fois, le PIN se crée avec un champ de confirmation ; bouton pour afficher ou masquer les chiffres saisis |
| Utiliser le PIN | Alternative au déverrouillage biométrique dans l'application | La biométrie est optionnelle et uniquement sur l'appareil ; le PIN reste toujours disponible et est vérifié |
| Réessayer | Nouvelle tentative lorsque le réseau ou la session ne répondent pas | Si la session Google a expiré, on se connecte d'abord à nouveau |
| Cases confidentialité et conditions | Prise de connaissance et acceptation, lorsqu'elles sont demandées | Obligatoires pour poursuivre ; le consentement marketing est séparé, facultatif et révocable |
| Ouvrir les maisons partagées | Choisit une maison dans laquelle on est invité | Changer de maison requiert le PIN de la nouvelle maison, sauf pour le périmètre accordé par une invitation par code active |

Règles pratiques :

- Ne partagez pas le PIN en dehors des personnes autorisées : qui connaît le compte et le PIN pourrait opérer comme cette personne. Traitez l'invitation comme une clé de maison limitée.
- Protégez le compte Google avec un mot de passe robuste et la vérification en deux étapes.
- Sur un appareil partagé, fermez la session en fin d'utilisation. Si un téléphone est perdu ou cédé, révoquez ses accès et les autorisations spéciales.
- Si vous soupçonnez que le PIN a été diffusé, changez-le et revérifiez les membres et les installateurs.
- Pour les opérations sensibles — accorder l'accès à un installateur, retirer des membres — le PIN et une nouvelle vérification Google récente peuvent être demandés.

## Les rôles

| Rôle | Peut | Ne peut pas |
|---|---|---|
| Propriétaire de la maison | Commander et configurer sa propre maison, inviter des proches et des installateurs avec des autorisations précises, désactiver ou retirer des accès | Voir d'autres maisons ; administrer toute l'installation s'il n'en est pas aussi administrateur ; lire le PIN ou les données d'accès d'autrui |
| Proche / invité | Voir la carte et les appareils accordés, exécuter uniquement les commandes accordées, gérer ses propres préférences et notifications | Modifier les paramètres techniques, inviter d'autres personnes, voir des appareils ou des images non attribués, rester après expiration ou retrait |
| Installateur de la maison | Vue technique réduite et masquée d'une seule maison, diagnostic dans le périmètre attribué, quelques paramètres techniques autorisés | Administrer la plateforme, gérer les utilisateurs, transférer la propriété, lire les données d'accès en clair, commander des appareils si ce n'est pas accordé |
| Administrateur de l'installation | Gérer la plateforme, l'enregistrement, les documents locaux et les mises à jour | Entrer dans les maisons, voir les caméras ou commander des appareils sans un rôle dans cette maison |

Il n'existe pas de rôle d'assistance avec accès aux maisons : pour une intervention technique, il faut de toute façon la concession installateur du propriétaire, limitée à cette maison.

Les autorisations d'un invité sont **par appareil et par action** : refuser (appareil masqué), lecture seule, ou impulsion le cas échéant. En cas de doute — rôle, expiration ou autorisation incertains — l'opération est refusée.

## Invitations

L'invitation est personnelle et limitée :

- elle s'adresse au compte Google réel de la personne ;
- elle contient un plan précis d'appareils et d'autorisations ;
- là où c'est actif, l'invitation par code à usage unique est valable 7 jours : l'invité saisit d'abord le code, puis confirme avec son propre compte Google et n'entre que dans le périmètre accordé, sans le PIN du propriétaire ; le parcours famille/legacy avec PIN reste pour les accès existants ;
- le propriétaire peut renvoyer l'e-mail avec un code de remplacement (toujours 7 jours de validité), distinguer les états accepté et expiré, et révoquer une invitation en la supprimant avec ses autorisations : la même adresse e-mail peut ensuite être invitée de nouveau. Les fonctions multi-utilisateur et de délégation restent en vérification progressive et ne sont pas disponibles partout ;
- modifier les autorisations crée une nouvelle révision : les anciennes concessions, en particulier celles d'installateur, ne se réactivent pas d'elles-mêmes ;
- la désactivation, le retrait ou l'expiration ferment les accès ultérieurs. Une commande déjà acceptée par l'appareil avant la révocation pourrait toutefois s'achever.

Bonnes pratiques pour le propriétaire : accordez le minimum nécessaire, d'abord la lecture puis d'éventuelles commandes ; pour les portails et les accès sensibles, n'accordez la commande qu'à qui en a vraiment besoin ; revérifiez périodiquement les membres et les installateurs ; une fois l'intervention terminée, désactivez l'accès de l'installateur et vérifiez qu'il ne reste pas de concessions opérationnelles.

## Limites à connaître

- L'enregistrement public de nouvelles maisons est fermé : on entre dans une maison existante par invitation ou configuration du propriétaire. L'enregistrement ouvert est **pas encore disponible** en tant que fonction générale.
- Le transfert de propriété d'une maison est prévu mais **pas encore disponible** : l'identité, le PIN et les préférences personnelles ne se transfèrent de toute façon pas avec la maison.
- Connaître le lien ou l'identifiant d'une maison n'accorde pas l'accès : il faut un compte Google autorisé et l'appartenance à la maison, avec le PIN ou, là où c'est actif, avec le périmètre accordé par une invitation par code confirmée via Google.
