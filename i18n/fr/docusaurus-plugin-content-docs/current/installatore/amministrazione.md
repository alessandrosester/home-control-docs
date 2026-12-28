---
title: "Administration"
description: "Le panneau Admin de Home Control, onglet par onglet, avec l'effet de chaque contrôle."
sidebar_position: 2
---

# Administration

Le panneau **Admin** gère l'ensemble de l'installation : projets, inscription, utilisateurs sous forme administrative, documents juridiques locaux et mises à jour. Il est séparé de la zone maison et utilise sa propre session : sortir d'Admin n'équivaut pas à sortir de la zone maison et inversement, donc sur un appareil partagé, fermez les deux sessions.

L'administrateur ne voit que des données administratives minimales — projet, propriétaire, rôle, état, échéances, acceptations — et **n'entre pas** dans les maisons, ne regarde pas les caméras, ne commande pas d'appareils et ne lit pas les identifiants ni les PIN des autres. S'il doit intervenir dans la maison d'autrui, il lui faut de toute façon une concession d'installateur pour cette maison.

Avant les onglets peut apparaître un écran juridique obligatoire, lorsque vous devez prendre connaissance de documents mis à jour ou les accepter.

| Contrôle | Effet |
|---|---|
| Liste de documents avec texte dépliant | Affiche les documents applicables et leur version |
| Case confidentialité | Obligatoire : enregistre la prise de connaissance de la politique |
| Case conditions | Obligatoire : enregistre l'acceptation des conditions |
| Case marketing | Facultative et séparée : elle ne conditionne pas l'utilisation essentielle |
| Bouton **Continuer** | Enregistre les choix et, s'ils sont complets, ouvre le panneau |

Les onglets sont au nombre de six : **Général, Base de données, Projets, Utilisateurs, Documents juridiques, Mises à jour**. Certaines rubriques n'apparaissent que lorsque la fonction correspondante est active dans l'installation : l'inscription publique, les délégations généralisées et d'autres fonctions fermées ou en cours de vérification ne doivent pas être promises comme disponibles.

## Onglet Général

### Adresse du site

| Contrôle | Effet |
|---|---|
| Champ **Adresse du site** | Affiche l'adresse définitive de l'installation ; elle peut être en lecture seule |
| Bouton **Aperçu** | Affiche en aperçu l'adresse principale, l'adresse Admin et l'origine à autoriser pour l'accès Google, sans rien changer |
| ID d'installation portable | Un ID unique à fournir au propriétaire pour la connexion Android de sa maison : il contient les données publiques d'acheminement et de vérification nécessaires. Traitez-le tout de même comme une donnée à remettre uniquement au propriétaire, à ne pas publier ni transférer à d'autres. |

Changer d'adresse ne se fait pas en modifiant ce champ : cela exige la procédure de migration avec l'opérateur.

### Assistance

| Contrôle | Effet |
|---|---|
| Champ **E-mail d'assistance** | Adresse locale pour les signalements ; il peut rester vide si vous ne proposez pas d'assistance par e-mail |
| Indication d'envoi de courrier | Dit si l'envoi est prêt ou si la configuration manque |
| Bouton **Appliquer** | Enregistre l'adresse ; désactivé tant que les données ne sont pas chargées |

Définir un e-mail d'assistance ne crée pas de rôle d'assistance et n'accorde pas d'accès aux maisons.

### Gestionnaire local, hébergement et copies déclarées

Ces données alimentent les documents juridiques locaux et doivent décrire la réalité.

| Contrôle | Effet |
|---|---|
| Menu **Type de gestionnaire** | Choisit entre **Personne physique** et **Entreprise** |
| Champs **Nom**, **Adresse**, **Contact confidentialité**, **Données d'enregistrement** | Identifient la personne qui gère l'installation |
| Champs **Fournisseur d'hébergement**, **Pays de la base de données**, **Pays des sauvegardes** | Déclarent où se trouvent l'installation, les données et les sauvegardes |
| Champ **Jours de conservation des sauvegardes** | Déclare les jours de conservation, de 0 à 3650 |
| Menu **Mécanisme de transfert** | Choisit entre à définir, Espace économique européen, décision d'adéquation, clauses contractuelles types, les deux ou autre |
| Champ **Référence du transfert** | Détail du mécanisme choisi |
| Bouton **Appliquer** | Enregistre les données du gestionnaire et de l'hébergement ; désactivé si la gestion juridique n'est pas active |

Ces champs déclarent la situation dans les documents : ils ne créent pas de sauvegardes, ne les restaurent pas et ne déplacent pas de données.

## Onglet Base de données

Il sert à vérifier et, uniquement lorsque c'est autorisé, à mettre à jour la connexion à la base de données. Ce n'est pas un outil pour parcourir ou modifier les données des maisons.

| Contrôle | Effet |
|---|---|
| Champs **Hôte**, **Port**, **Nom de la base de données**, **Utilisateur de la base de données** | Paramètres de connexion ; tous obligatoires |
| Champ **Mot de passe de la base de données** | Champ masqué : il n'affiche pas celui qui existe et se vide après l'envoi |
| Bouton **Tester** | Vérifie les paramètres saisis sans appliquer le changement |
| Bouton **Mettre à jour la base de données** | Applique les nouveaux paramètres après confirmation explicite ; désactivé lorsque la mise à jour n'est pas autorisée |
| Message d'état | Indique le résultat du test ou de l'enregistrement |

Testez toujours avant de mettre à jour, gardez à portée de main les paramètres précédents et une sauvegarde vérifiée : un changement erroné peut rendre l'installation inaccessible. Ne saisissez jamais les données d'une autre installation et ne communiquez jamais le mot de passe aux membres de la famille ou aux installateurs.

## Onglet Projets

### Préparation et inscription

L'inscription de nouveaux projets est **fermée par défaut** et, dans de nombreuses installations, elle reste fermée ou contrôlée tant que la distribution n'est pas annoncée. Ne la présentez pas comme disponible si l'interrupteur n'est pas actif.

| Contrôle | Effet |
|---|---|
| Bouton **Préparer la structure des projets** | Visible uniquement lorsqu'il est nécessaire sur une installation existante : il prépare de manière additive la structure pour plusieurs projets, en préservant les données ; il n'ouvre pas l'inscription et ne transfère pas la propriété |
| Boutons **Annuler** / **Appliquer** dans la confirmation | Annulent ou appliquent la préparation |
| Texte d'état de l'inscription | Dit si l'inscription est ouverte ou fermée |
| Interrupteur **Autoriser l'inscription publique** | Ouvre ou ferme les nouveaux projets sur cette installation ; il reste désactivé tant que les documents juridiques requis ne sont pas publiés. En l'éteignant, les projets existants ne sont pas supprimés |

Chaque nouvel inscrit, lorsque l'inscription est active, reçoit une maison vide et séparée, sans appareils ni contenus copiés d'autres, et ne devient pas administrateur.

### Mode et adresses autorisées

Cette partie n'apparaît que lorsque la politique des adresses autorisées est présente.

| Contrôle | Effet |
|---|---|
| Menu **Mode** | Choisit entre **Inscription ouverte** et **Adresses autorisées uniquement** |
| Champ **E-mail** | Adresse Google à autoriser ; obligatoire |
| Champ **Échéance** | Date au-delà de laquelle l'autorisation n'est plus valable ; obligatoire |
| Champ **Fuseau horaire** | Fuseau avec lequel interpréter l'échéance ; obligatoire |
| Bouton **Ajouter** | Insère l'adresse dans la liste |
| Champs date et fuseau d'une ligne existante | Permettent de modifier l'échéance et le fuseau de cette adresse |
| Bouton **Renouveler** | Enregistre la nouvelle échéance ; ne réactivez pas en silence une autorisation révoquée pour des raisons de sécurité |
| Bouton **Révoquer** | Demande confirmation et révoque l'autorisation ; désactivé si elle est déjà révoquée |

Chaque ligne affiche aussi l'état : en attente, actif, expiré ou révoqué. L'échéance ou la révocation doivent bloquer les accès liés, sans supprimer automatiquement le projet ni les preuves historiques.

### Liste des projets et échéances de projet

| Contrôle | Effet |
|---|---|
| Ligne du projet | Affiche le propriétaire et l'identifiant numérique stable du projet |
| Interrupteur **Actif/Inactif** | Active ou désactive le projet après confirmation ; désactivé lorsqu'il n'est pas modifiable d'ici. Désactiver ne supprime pas |
| Champ **Date** de l'échéance du projet | Définit l'échéance d'accès de l'ensemble du projet ; obligatoire |
| Champ **Fuseau horaire** | Fuseau avec lequel interpréter la date ; obligatoire |
| Bouton **Enregistrer** l'échéance | Demande confirmation et définit ou renouvelle l'échéance du projet |
| Bouton **Révoquer** l'échéance | Demande confirmation et retire la concession à échéance ; désactivé s'il n'y a pas d'échéance |

L'échéance du projet concerne l'ensemble de la maison ; l'échéance d'une adresse autorisée concerne la personne individuelle. Aucune des deux ne supprime le projet.

## Onglet Utilisateurs

| Contrôle | Effet |
|---|---|
| Menu **Projet** | Filtre la liste : **Tous** ou un seul projet |
| Texte d'état | Explique si la gestion des membres est active ou si la liste est en lecture seule |
| Ligne utilisateur | Affiche le compte, le projet, le rôle — administrateur, propriétaire, installateur ou membre de la famille — et l'état : actif, inactif, désactivé ou retiré |
| Interrupteur d'activation | Éteindre désactive la personne, allumer la réactive ; il n'apparaît que lorsqu'il est modifiable |
| Bouton **Retirer** | Lance le retrait de l'appartenance ; il n'apparaît que lorsqu'il est modifiable |

La désactivation, la réactivation et le retrait ouvrent une fenêtre de confirmation :

| Contrôle | Effet |
|---|---|
| Champ **PIN** | PIN numérique obligatoire pour confirmer l'opération |
| Bouton **Annuler** | Ferme sans rien modifier |
| Bouton **Appliquer** | Effectue l'opération choisie |

Les propriétaires et les administrateurs ne sont pas désactivables ni retirables par ces contrôles, et on ne peut pas supprimer le seul administrateur depuis cette interface. Le retrait doit révoquer immédiatement les autorisations, les sessions et les appareils liés, en ne conservant que les preuves historiques requises.

Le propriétaire d'une maison dispose lui aussi d'une vue des membres limitée à son propre projet, avec le même interrupteur, le même bouton de retrait et la même confirmation par PIN. La personne qui entre comme installateur ne voit que son propre rôle et les limites de son accès, pas la liste gérable.

## Onglet Documents juridiques

Il gère les documents **locaux** de l'installation. Les documents officiels de l'auteur restent séparés et non modifiables localement ; les textes en brouillon ne doivent pas être présentés comme en vigueur.

| Contrôle | Effet |
|---|---|
| État du document | Affiche la version et la date de publication, ou brouillon ou non disponible |
| Menu type de document | Choisit entre **Politique de confidentialité**, **Conditions d'utilisation** et **Marketing** |
| Zones de texte par langue | Texte du document en italien, anglais, français, espagnol et allemand ; désactivées si la gestion juridique n'est pas active |
| Section **Aperçu** | Affiche le texte résultant dans les cinq langues, avec les données du gestionnaire insérées |
| Bouton **Enregistrer le brouillon** | Enregistre sans publier |
| Bouton **Publier** | Rend courante la nouvelle version ; les versions précédentes et les acceptations historiques restent immuables |

Une confidentialité et des conditions complètes et publiées sont nécessaires avant d'ouvrir l'inscription ; le marketing reste facultatif pour l'utilisateur. Une modification substantielle peut exiger une nouvelle prise de connaissance ou acceptation. Si les modèles ne décrivent pas correctement l'installation, arrêtez-vous et faites-les relire par un professionnel.

### Preuves d'acceptation

| Contrôle | Effet |
|---|---|
| Liste des comptes | Affiche pour chaque compte le rôle et l'état des choix sur la confidentialité, les conditions et le marketing, avec la version et la date lorsqu'elles sont présentes |
| Bouton **Tout exporter** | Télécharge les preuves d'acceptation de tous les comptes |
| Bouton d'exportation par ligne | Télécharge les preuves du compte individuel, lorsqu'il est présent |

Les exportations contiennent des données personnelles et des preuves juridiques : conservez-les dans un lieu protégé, ne les envoyez pas aux membres de la famille ou aux installateurs et ne les publiez pas.

## Onglet Mises à jour

| Contrôle | Effet |
|---|---|
| Ligne **Version installée** | Affiche la version actuellement utilisée |
| Ligne **Version disponible** | Affiche la dernière version compatible détectée, ou un tiret si elle est inconnue |
| État et date de vérification | Disent s'il y a une mise à jour, si c'est déjà à jour, incompatible ou non disponible, et quand cela a été contrôlé |
| Section **Notes de version** | Affiche les notes, uniquement si elles sont présentes |
| Bouton **Vérifier** | Force une nouvelle vérification ; désactivé pendant une opération en cours |
| Bouton **Télécharger** | Télécharge et prépare le paquet officiel disponible ; préparer n'installe pas encore |
| Champ **Fichier du paquet** | N'accepte que le type d'archive prévu, pour le téléversement manuel |
| Bouton **Téléverser** | Envoie le paquet choisi pour vérification et préparation |
| Bouton **Installer la mise à jour vérifiée** | Après confirmation, met en file d'attente le paquet vérifié pour l'installation locale qualifiée ; le site pourrait entrer en maintenance |

N'utilisez que des paquets officiels vérifiés : une archive n'est pas fiable uniquement en raison de son type. Avant de mettre à jour, il faut une sauvegarde restaurable et un avis aux utilisateurs. La mise à jour automatique sans intervention ne doit pas être promise : le navigateur prépare et met en file d'attente, l'application revient au processus local de l'hébergement qualifié. Détails dans [Mises à jour et migration](aggiornamenti-e-migrazione).
