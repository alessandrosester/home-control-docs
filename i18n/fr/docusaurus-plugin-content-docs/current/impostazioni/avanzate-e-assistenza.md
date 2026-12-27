---
title: "Paramètres avancés et assistance"
description: "Sauvegarde de la configuration, courrier sortant, mode développeur pour l'assistance, assistance et documentation."
sidebar_position: 6
---

# Paramètres avancés et assistance

La section **Paramètres avancés** regroupe des outils délicats : PIN et verrouillage, sauvegarde de la configuration, courrier sortant pour les rapports et les notifications, et le mode développeur pour le diagnostic. Ce sont des outils du **propriétaire** et, pour le diagnostic, de l'**installateur autorisé**. L'utilisateur invité ne les utilise pas.

Le PIN et le verrouillage pour inactivité sont expliqués dans [Paramètres généraux](./generali.md#pin-lock).

## Sauvegarde de la configuration

La sauvegarde conserve la configuration de la maison pour pouvoir la restaurer. Elle est protégée par un PIN et par une phrase de protection choisie par vous : sans cette phrase, la sauvegarde ne se rouvre pas.

| Contrôle | Effet |
| --- | --- |
| **Exporter la sauvegarde** | Ouvre la fenêtre d'exportation. |
| Champ PIN (6 chiffres) | Confirme que c'est bien vous qui exportez ou restaurez. |
| Champ phrase de protection (minimum 12 caractères) | Phrase qui protège la sauvegarde. Conservez-la dans un endroit sûr, séparé de la sauvegarde elle-même. |
| **Exporter** | Crée la sauvegarde protégée à conserver. |
| **Importer la sauvegarde** | Ouvre la fenêtre de restauration. |
| Choix du fichier de sauvegarde | Sélectionne la sauvegarde à restaurer. |
| **Restaurer** | Remplace la configuration actuelle par celle de la sauvegarde, avec confirmation. Les modifications faites après la sauvegarde sont perdues. |
| **Annuler** | Ferme sans exporter ni restaurer. |

Conseils : exportez une sauvegarde après chaque configuration importante et avant des modifications importantes ; conservez-la hors de l'appareil de la maison ; vérifiez que vous vous souvenez de la phrase de protection. Une sauvegarde jamais testée est un espoir, pas une garantie : si possible, testez la restauration avec l'installateur.

## Courrier sortant pour les notifications et les rapports

Home Control peut envoyer des e-mails pour les résultats des automatisations programmées et pour certains rapports. La configuration requiert les données du service de courrier choisi par le propriétaire ; c'est une opération de propriétaire ou d'installateur, à faire une fois puis à laisser tranquille.

| Contrôle | Effet |
| --- | --- |
| Interrupteur **Activer** | Active ou désactive l'envoi d'e-mails. S'il est éteint, aucun e-mail ne part ; les notifications push continuent de fonctionner. |
| Champs du service de courrier (serveur, port, utilisateur, donnée réservée, expéditeur, destinataire) | Données fournies par votre service de courrier. Le champ réservé n'affiche pas la valeur déjà enregistrée : vide signifie « conserver la précédente ». |
| Menu **Sécurité** | Choisit le type de protection de la connexion parmi les options proposées ; il doit correspondre à ce qu'indique le service de courrier. |
| **Enregistrer** | Applique la configuration. |
| **Envoyer un test** | Envoie un e-mail de test au destinataire pour vérifier que tout fonctionne. |

Si le test n'arrive pas, contrôlez les données saisies, le dossier spam et les limites du service de courrier avant de réessayer de nombreuses fois. Sans courrier configuré, le bouton d'envoi des signalements d'assistance peut rester désactivé.

## Maintenance et archive de données

Dans certaines installations apparaissent des onglets de **Maintenance** et d'**Archive de données**, réservés au propriétaire. Ils concernent les contrôles périodiques de mise à jour et les connexions de service : ce sont des outils de gestion de l'installation, ils ne servent pas dans l'utilisation quotidienne et ne doivent être modifiés que sur indication de l'assistance ou de l'installateur. Les interrupteurs et les menus présents décident si et à quelle fréquence exécuter les contrôles ; les boutons de test exécutent une vérification immédiate sans changer la configuration enregistrée.

## Mode développeur : uniquement pour l'assistance et le diagnostic

Le mode développeur déverrouille des sections techniques supplémentaires : registres détaillés, diagnostic par service, compteurs et seuils avancés. Il sert à l'installateur ou à l'assistance pour comprendre un problème ; il ne sert **pas** à utiliser la maison et ne doit pas rester actif sans raison.

| Contrôle | Effet |
| --- | --- |
| Interrupteur **Mode développeur** | Affiche ou masque les sections techniques supplémentaires. |
| Interrupteur **Registre détaillé** | Enregistre des informations plus détaillées pour le diagnostic. |
| **Appliquer** | Applique les deux choix. |
| Menu **Période** : 1 / 7 / 30 jours | Intervalle de temps des registres affichés. |
| Menu **Filtre service** | Affiche seulement les registres d'un service (par exemple Shelly, Dahua, météo) ou tous. |
| Champ **Rechercher** (maximum 100 caractères) | Recherche un mot dans les registres. |
| **Mettre à jour** | Relit les registres. |
| **Copier**, **Télécharger**, **Partager** | Copient, téléchargent ou partagent les registres pour les envoyer à l'assistance. |
| **Charger plus** | Affiche des registres plus anciens. |
| Boutons de diagnostic par service | Vérifications en lecture seule pour chaque fabricant connecté. |

Avant d'envoyer des registres à l'assistance, rappelez-vous qu'ils peuvent contenir des horaires et des habitudes de la maison : ne les envoyez qu'à la personne qui vous assiste et seulement s'ils sont demandés. N'incluez jamais de PIN ou de données d'accès dans les signalements.

## Assistance

Dans **Paramètres → Assistance**, vous trouvez deux voies :

| Contrôle | Effet |
| --- | --- |
| **Chat d'assistance** | Ouvre l'assistant IA pour les questions les plus courantes. Dans le panneau partagé peut apparaître un formulaire de question (maximum 500 caractères) avec bouton **Envoyer** et réponses avec sources. |
| **Objet** (maximum 120 caractères, obligatoire) | Titre bref du problème signalé. |
| **Message** (maximum 6000 caractères, obligatoire) | Description du problème : ce que vous avez fait, ce que vous attendiez, ce qui s'est passé, depuis quand. |
| **Pièces jointes** | Images ou vidéos à l'appui du signalement ; les limites de nombre et de taille sont affichées à l'écran. |
| **Envoyer** | Envoie le signalement. Il n'est actif que si le service e-mail est configuré. |

Un bon signalement indique : l'appareil ou la fiche concernés, l'heure du problème, le message d'erreur exact et si le problème se répète. N'écrivez pas de PIN, de données d'accès aux fabricants ou d'autres secrets : l'assistance ne vous les demandera jamais.

Il n'existe pas d'assistance qui puisse entrer dans votre maison, voir les caméras ou lire vos données sans une concession explicite de votre part : si une intervention technique est nécessaire, autorisez un installateur pour cette maison et révoquez l'accès une fois le travail terminé.

## Documentation

| Contrôle | Effet |
| --- | --- |
| **Rechercher dans la documentation** | Recherche un mot ou un sujet dans les guides. |
| Sections extensibles | Ouvrent les sujets avec les liens vers les pages d'aide. |
| **Demander à l'assistant** | Transmet la question à l'assistant IA. |

Les guides de connexion des différents fabricants se trouvent aussi dans leurs sections dans **Paramètres → Services**, avec des étapes numérotées.
