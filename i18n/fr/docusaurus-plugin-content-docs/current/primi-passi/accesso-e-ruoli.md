---
title: "Accès et rôles"
description: "Accès au logement avec Gmail et un code PIN"
sidebar_position: 2
---

# Accès et rôles

:::note
Home Control Web 1.7.38 · Android 1.3.16
:::

Connectez-vous avec le compte Google correspondant à l’adresse Gmail autorisée et saisissez le PIN du logement. Demandez-le en privé au propriétaire. Si vous avez accès à plusieurs logements, sélectionnez le bon avant de saisir le PIN.

Dans l'application Android, l'accès Google s'effectue dans le navigateur externe du téléphone ou de la tablette, puis on revient dans l'application pour la vérification. Au démarrage, l'application couvre l'écran jusqu'à ce que le PIN soit confirmé : aucun contenu n'est visible avant le déverrouillage. Si le réseau est absent, un écran « Réseau non disponible » s'affiche avec le bouton **Réessayer** et les commandes restent bloquées, pour éviter des commandes à vide.

## Accès refusé ou bloqué

Sélectionnez **Réessayer** et utilisez le compte Gmail autorisé. Demandez au propriétaire de vérifier l’adresse. Après cinq refus de connexion Google, le compte reste bloqué jusqu’au déblocage par l’administrateur. Les erreurs de PIN sont traitées séparément.

Dans **Admin → Liste noire**, l’administrateur voit l’adresse, le nombre de tentatives, la date et l’origine de la dernière tentative et le début du blocage. **Actualiser** recharge la liste. Sélectionnez **Débloquer** puis confirmez pour remettre le compteur à zéro. Le propriétaire doit toujours autoriser l’adresse.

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

Règles pratiques :

- Ne partagez pas le PIN en dehors des personnes autorisées : qui connaît le compte et le PIN pourrait opérer comme cette personne.
- Protégez le compte Google avec un mot de passe robuste et la vérification en deux étapes.
- Sur un appareil partagé, fermez la session en fin d'utilisation. Si un téléphone est perdu ou cédé, révoquez ses accès et les autorisations spéciales.
- Si vous soupçonnez que le PIN a été diffusé, changez-le et revérifiez les membres et les installateurs.
- Pour les opérations sensibles — accorder l'accès à un installateur, retirer des membres — le PIN et une nouvelle vérification Google récente peuvent être demandés.

## Les rôles

| Rôle | Peut | Ne peut pas |
|---|---|---|
| Propriétaire de la maison | Configuration et gestion des utilisateurs | Voir d'autres maisons ; administrer toute l'installation s'il n'en est pas aussi administrateur ; lire le PIN ou les données d'accès d'autrui |
| Sous-utilisateur | Plugins autorisés et préférences personnelles | Configuration et gestion des utilisateurs |
| Installateur de la maison | Vue technique réduite et masquée d'une seule maison, diagnostic dans le périmètre attribué, quelques paramètres techniques autorisés | Administrer la plateforme, gérer les utilisateurs, transférer la propriété, lire les données d'accès en clair, commander des appareils si ce n'est pas accordé |
| Administrateur de l'installation | Gérer la plateforme, l'enregistrement, les documents locaux et les mises à jour | Entrer dans les maisons, voir les caméras ou commander des appareils sans un rôle dans cette maison |

Il n'existe pas de rôle d'assistance avec accès aux maisons : pour une intervention technique, il faut de toute façon la concession installateur du propriétaire, limitée à cette maison.

## Accès au logement

Le propriétaire ouvre **Paramètres → Sous-utilisateurs**, saisit l’adresse Gmail de la personne et touche **Ajouter**. La ligne apparaît immédiatement. Home Control n’envoie ni courriel ni code.

Le tableau de bord affiche les plugins autorisés avec des appareils ou fonctions disponibles. S’il est vide, vérifiez votre compte et demandez au propriétaire de vérifier les plugins. Vous pouvez ajuster votre langue, votre thème et vos notifications. Le propriétaire gère la configuration du logement.

## Limites à connaître

- Le transfert de propriété d'une maison est prévu mais **pas encore disponible** : l'identité, le PIN et les préférences personnelles ne se transfèrent de toute façon pas avec la maison.
- Le lien seul ne donne pas accès à la maison. Il faut un compte autorisé et le PIN de la maison.
