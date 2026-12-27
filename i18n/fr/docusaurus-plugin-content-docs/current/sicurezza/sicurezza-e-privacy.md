---
title: "Sécurité et confidentialité"
description: "Niveaux d'accès, PIN, autorisations révocables, caméras, intelligence artificielle et bonnes pratiques dans Home Control."
sidebar_position: 1
---

# Sécurité et confidentialité

Home Control est une maison numérique privée, et non un panneau centralisé où l'auteur verrait les habitations des autres. Chaque maison est séparée : les appareils, la carte, les intégrations, les images et les notifications appartiennent à une seule maison, et l'accès à une maison ne donne pas accès aux autres.

Ce n'est ni une alarme certifiée, ni un service d'urgence, ni un système anti-incendie, ni un contrôle critique pour la sécurité. Le système antivol, lorsqu'il est présent, est en lecture seule, déduit des notifications ; les automatisations visuelles contrôlent mais n'actionnent pas ; les notifications ne sont pas garanties en temps réel. Un accès manuel, des mesures physiques indépendantes et des copies de sauvegarde sont toujours nécessaires.

## Niveaux d'accès

| Niveau | À quoi il sert |
|---|---|
| Compte Google vérifié | Établit l'identité de la personne ; une invitation transférée ou une adresse déclarée ne suffisent pas |
| PIN de la maison | Après la connexion Google, avant de voir les données de la maison ; pour les membres de la famille et les installateurs, c'est le PIN de la maison du propriétaire qui s'applique |
| Appartenance et autorisations | Invitations personnelles, pour des appareils et des actions précis : refusé, lecture seule ou impulsion |
| Confirmations pour les actions sensibles | Les octrois, les retraits et les opérations délicates peuvent exiger le PIN et une nouvelle vérification Google récente |
| Session Admin séparée | L'administration de l'installation est distincte de l'espace maison et n'accorde pas l'accès aux maisons |
| Connexion de l'application vérifiée | L'application Android compare l'empreinte de connexion fournie par l'administrateur avant de faire confiance à un site |
| Biométrie sur l'appareil | Déverrouillage facultatif par empreinte ou biométrie forte, uniquement sur cet appareil ; le PIN reste vérifié et toujours disponible |

Changer de maison invalide la preuve PIN précédente. Si l'accès à une maison est révoqué, on revient au choix des maisons encore autorisées. L'identité personnelle, le PIN, les sessions et les préférences ne se transfèrent pas avec la maison et ne sont pas hérités par un nouveau propriétaire.

## PIN et compte : les clés de la maison

- Utilisez un PIN non trivial et ne le partagez pas en dehors des personnes autorisées, jamais dans des messages publics.
- Protégez le compte Google avec un mot de passe robuste et la vérification en deux étapes.
- Si vous soupçonnez que le PIN a été divulgué, changez-le selon la procédure de la maison et revérifiez les membres et les installateurs.
- Si vous changez le PIN, le déverrouillage biométrique sur l'appareil se désactive et doit être réactivé depuis les paramètres.
- Sur les appareils partagés, fermez l'espace maison et le panneau Admin ; si un téléphone est cédé ou perdu, révoquez ses autorisations.

## Autorisations minimales et révocables

Chaque accès supplémentaire naît d'une invitation ou d'un octroi précis et peut être désactivé ou retiré. En cas de doute sur l'appartenance, le rôle, l'expiration ou l'autorisation, l'opération est refusée.

| Rôle | Peut | Ne peut pas |
|---|---|---|
| Propriétaire de la maison | Commander et configurer sa propre maison, inviter et retirer des personnes | Voir d'autres maisons ou administrer l'ensemble de l'installation, s'il n'est pas aussi administrateur |
| Membre de la famille invité | Utiliser uniquement les appareils et les actions accordés | Modifier les paramètres techniques, inviter d'autres personnes, voir ce qui ne lui est pas attribué |
| Installateur de la maison | Vue technique réduite et masquée d'une seule maison, quelques paramètres autorisés, diagnostic dans le périmètre | Administrer la plateforme, gérer les utilisateurs, lire les identifiants en clair, voir d'autres maisons |
| Administrateur de l'installation | Projets, inscription, documents locaux, mises à jour, utilisateurs sous forme administrative | Entrer dans les maisons, regarder les caméras ou commander des appareils sans un rôle dans cette maison |

Bonnes pratiques pour le propriétaire : n'invitez que l'adresse Google réelle de la personne ; accordez d'abord la lecture, puis les éventuelles commandes ; pour les portails et les actionneurs sensibles, n'accordez la commande qu'à ceux qui en ont vraiment besoin ; autorisez l'installateur pour la durée et la maison nécessaires et retirez l'accès une fois le travail terminé ; revérifiez périodiquement les membres et les installateurs. La révocation empêche les accès ultérieurs, mais une commande déjà acceptée par l'appareil avant la révocation pourrait ne pas pouvoir être retirée.

Il n'existe pas de rôle d'assistance ayant accès aux maisons : il existe une adresse e-mail d'assistance locale configurable et, si nécessaire, un installateur autorisé par le propriétaire pour une maison précise.

## Caméras et images

Les caméras fonctionnent sur le réseau local : depuis l'ordinateur avec l'extension dédiée ou via la tablette de la maison comme pont, sans exposer l'enregistreur à Internet et sans ouvrir de ports sur le routeur. Hors de la maison, les images ne partent que pendant qu'un navigateur autorisé avec un compte Google et le PIN les demande, sous forme d'images actualisées et non de vidéo continue. Les identifiants des caméras restent protégés sur l'appareil ou dans la maison et ne doivent pas être communiqués à ceux qui peuvent travailler avec la vue masquée.

- Ne cadrez que votre propriété et informez les membres de la famille et les invités selon les règles applicables.
- N'accordez que les canaux nécessaires et utilisez les zones d'exclusion pour les espaces publics ou ceux des voisins.
- Évaluez les durées de conservation de l'historique, des photos et des enregistrements ; corrigez les événements au lieu de les accumuler.
- Les photos des résidents sur la tablette, lorsqu'elles sont utilisées, requièrent le consentement des personnes concernées : une exportation contient des noms et des photos et doit être conservée comme une pièce d'identité.
- Ne publiez pas d'images ou d'enregistrements de la maison.

## Intelligence artificielle : locale ou cloud, déclarée

L'analyse locale sur la tablette reste à la maison lorsque la règle le permet : la tablette activée analyse les images pour décider des alertes et la reconnaissance vocale peut avoir lieu sur l'appareil. Les services cloud des fabricants et les moteurs d'intelligence artificielle cloud ne sont utilisés que s'ils sont connectés par le propriétaire, avec ses propres clés personnelles : dans ce cas, les données nécessaires à la fonction quittent la maison vers ce fournisseur, selon ses conditions.

- Choisissez en connaissance de cause entre moteur local et cloud pour les automatisations et les mouvements, et contrôlez l'éventuel moteur de secours.
- Ne téléchargez des modèles que depuis le catalogue ou des sources officielles en en acceptant la licence ; les exportations de retours avec photos ne doivent être faites qu'en sachant ce qu'elles contiennent.
- Les corrections Inclure/Exclure apprennent au système sans envoyer de notifications rétroactives.

## Notifications avec photo

Les notifications de mouvement peuvent inclure un aperçu photographique, visible même sur l'écran verrouillé selon les paramètres du téléphone. Évaluez les aperçus et les sons canal par canal — automatisations, mouvement, batterie de la tablette — et n'accordez l'autorisation de notifications qu'aux appareils qui doivent recevoir des alertes. Dans l'historique, vous pouvez vérifier pourquoi une notification est partie ou non.

## Consentements et documents

La prise de connaissance de la politique de confidentialité et l'acceptation des conditions sont distinctes du consentement marketing, qui est facultatif, non précoché et révocable et ne doit pas conditionner l'utilisation essentielle. La personne qui gère une installation est responsable de l'identité, de l'hébergement, des copies de sauvegarde et des informations réelles ; les modèles ne remplacent pas une révision professionnelle et les textes à l'état de brouillon ne doivent pas être présentés comme en vigueur.

## Ce qu'il ne faut jamais partager

- PIN, mots de passe, codes à usage unique et identifiants des fabricants ou de l'enregistreur ;
- clés de protection, copies de sauvegarde et exportations complètes d'utilisateurs ou de preuves d'acceptation ;
- images, enregistrements et rapports de diagnostic dans des lieux publics : même nettoyés des secrets, ils peuvent contenir des horaires, des noms et des historiques ;
- l'accès à la maison avec des personnes non autorisées, même « juste pour un moment » : créez une invitation limitée et révocable.
