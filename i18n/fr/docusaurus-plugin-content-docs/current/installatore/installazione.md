---
title: "Installation"
description: "Scénarios, prérequis et procédure guidée de première installation de Home Control, lorsque la distribution est autorisée."
sidebar_position: 1
---

# Installation

:::caution Distribution autorisée
Cette page décrit la procédure prévue pour les personnes qui reçoivent Home Control par une **distribution autorisée**. Le wiki seul n'autorise pas à obtenir, copier, installer pour des tiers ou redistribuer le logiciel, et il ne contient aucun téléchargement du logiciel. Certaines procédures de distribution indépendante sont encore **en cours de vérification** : si une étape n'est pas disponible dans votre installation, arrêtez-vous et demandez à la personne qui vous l'a fournie, sans chercher de raccourcis.
:::

Il n'est pas nécessaire de programmer : la première installation se fait avec une procédure guidée. Il faut toutefois de la préparation, des données réelles et la possibilité de s'arrêter si quelque chose ne va pas. Home Control n'est ni une alarme certifiée ni un système d'urgence : conservez toujours un accès manuel et des mesures physiques indépendantes.

## Scénarios possibles

| Scénario | Ce que cela signifie | Qui fait quoi |
|---|---|---|
| Maison déjà prête | Quelqu'un a déjà préparé l'installation et vous invite comme propriétaire, membre de la famille ou installateur d'une maison | Vous vous connectez avec votre compte Google et le PIN de la maison ; vous ne réinstallez rien |
| Nouvelle installation autorisée | Un opérateur de confiance prépare un nouvel espace vide et vous remet les données pour la procédure guidée | Vous accomplissez les sept étapes et devenez administrateur de cette installation et propriétaire de la première maison |
| Installation existante à corriger | La maison fonctionne déjà, mais quelque chose doit être corrigé | On ne répète pas la première installation : on utilise l'administration, le diagnostic et les sauvegardes |
| Distribution à des tiers | Vous souhaiteriez installer Home Control pour d'autres personnes ou le proposer à d'autres | Ce n'est pas promis par ce wiki : il faut une autorisation explicite et des procédures vérifiées |

Une même personne peut avoir des rôles différents dans des maisons différentes. Être administrateur d'une installation ne donne pas accès aux maisons des autres ; être installateur d'une maison ne permet pas d'administrer l'ensemble de l'installation.

## Prérequis généraux

Avant de commencer, l'opérateur qui prépare l'installation doit avoir prévu :

- une adresse définitive du site, accessible avec une connexion sécurisée (HTTPS) valide ;
- un espace d'hébergement adapté, avec une **base de données dédiée et vide** et son utilisateur dédié : jamais la base de données d'une autre application ou d'une autre maison ;
- une zone privée, hors des pages publiques, pour la configuration, les clés et les sauvegardes ;
- un paquet officiel intègre et vérifié, obtenu uniquement par la distribution autorisée ;
- un **code à usage unique** d'installation, remis en privé par l'opérateur, à utiliser pendant sa courte durée de validité et à ne jamais partager ni enregistrer ;
- la possibilité de créer, dans votre propre projet Google, l'accès Google pour cette installation ;
- un compte Google personnel, protégé aussi par la validation en deux étapes, qui deviendra administrateur ;
- les données réelles de la personne qui gère l'installation : gestionnaire, hébergement, pays de la base de données et des sauvegardes, durées de conservation, contact pour la confidentialité et éventuel e-mail d'assistance ;
- un plan de sauvegarde et de restauration déjà testé sur une copie isolée.

S'il manque ne serait-ce qu'un seul de ces éléments, ne commencez pas. Une page d'installation accessible ne signifie pas que n'importe qui peut revendiquer l'installation : sans code à usage unique valide, la procédure ne continue pas.

## Préparation depuis le navigateur

Depuis Web 1.7.50, ni ligne de commande ni réglages du serveur ne sont nécessaires.

1. Envoyez le contenu du dossier `webroot` du paquet dans le dossier public de votre hébergement.
2. Ouvrez le site. La première page contrôle PHP, les extensions, HTTPS et les dossiers et indique ce qui manque.
3. Appuyez sur le bouton pour créer le dossier privé à côté du dossier public.
4. Avec le gestionnaire de fichiers de l’hébergement, ouvrez `setup-code.php` dans le dossier privé, copiez le code et collez-le dans la page. Le code prouve que l’hébergement est à vous.

Si l’hébergement n’autorise pas de dossier à côté du dossier public, un opérateur doit préparer l’installation.

## Procédure guidée en sept étapes

La procédure montre toujours à quelle étape vous vous trouvez et signale les erreurs de manière générique, sans exposer de données privées. L'interface est prévue en italien, anglais, français, espagnol et allemand.

### Étape 1 — Langue et code à usage unique

| Contrôle | Effet |
|---|---|
| Menu **Langue** | Choisit la langue de la procédure parmi l'anglais, l'italien, l'allemand, l'espagnol et le français |
| Bouton **Choisir la langue** | Applique la langue choisie |
| Champ **Code d'installation à usage unique** | Champ masqué et obligatoire : il reçoit le code privé remis par l'opérateur |
| Bouton **Continuer** | Vérifie le code et réserve l'installation à cette procédure ; avec un code non valide, on ne continue pas |

### Étape 2 — Vérification du compte Google

Ici, vous reliez le compte Google qui administrera l'installation. Les instructions à l'écran guident dans la création de l'accès Google pour cette installation : il faut copier exactement l'origine autorisée affichée, et **il ne faut jamais saisir le secret** de l'accès Google.

| Contrôle | Effet |
|---|---|
| Champ en lecture seule **Origine autorisée** | Affiche la valeur exacte à copier dans la configuration Google |
| Champ **Identifiant d'accès Google** | Champ obligatoire dans lequel coller l'identifiant créé pour cette installation |
| Bouton **Continuer** | Enregistre l'identifiant et affiche le bouton de connexion Google |
| Bouton de connexion Google | Lance la vérification de l'identité avec le compte choisi |
| Message d'attente | Indique que la procédure attend la connexion Google |

Si vous répétez la vérification plus tard, ce doit être le même compte Google déjà relié à la procédure : un compte différent est refusé.

### Étape 3 — Documents officiels

| Contrôle | Effet |
|---|---|
| Section dépliante **Licence officielle** | Affiche le texte complet de la licence, en lecture seule |
| Section dépliante **Conditions d'utilisation** | Affiche le texte officiel montré à cette étape, en lecture seule |
| Case **J'accepte la licence et les conditions officielles** | Obligatoire : sans coche, on ne continue pas |
| Bouton **Continuer** | Enregistre l'acceptation liée à votre compte et à la version des documents affichés |

Les documents officiels sont séparés des documents locaux de votre installation et ne se modifient pas localement. Si un texte est indiqué comme brouillon ou en révision, il ne faut pas le présenter à d'autres comme déjà en vigueur.

### Étape 4 — Base de données dédiée et vide

La procédure vérifie uniquement que la connexion fonctionne, que les autorisations suffisent et que la base de données est vide. Une base de données déjà utilisée par autre chose n'est pas adaptée.

| Contrôle | Effet |
|---|---|
| Champ **Hôte** | Adresse de la base de données fournie par l'opérateur ; obligatoire |
| Champ **Port** | Port de la base de données ; obligatoire, avec une valeur initiale déjà proposée |
| Champ **Nom de la base de données** | Nom de la base de données dédiée et vide ; obligatoire |
| Champ **Utilisateur** | Utilisateur dédié à cette base de données ; obligatoire |
| Champ **Mot de passe** | Champ masqué et obligatoire ; il ne doit pas être communiqué aux membres de la famille ou aux installateurs de la maison |
| Bouton **Continuer** | Effectue les vérifications et n'avance que si la base de données est adaptée et vide |

### Étape 5 — Données de l'installation et du gestionnaire

Ces données alimentent les documents locaux de confidentialité et de conditions : elles doivent décrire la réalité, et non être inventées ou copiées d'une autre installation.

| Contrôle | Effet |
|---|---|
| Champ en lecture seule **Adresse du site** | Affiche l'adresse définitive fixée par l'opérateur ; elle ne se change pas ici |
| Menu **Type de gestionnaire** | Choisit entre **Personne physique** et **Entreprise** |
| Champs **Nom**, **Adresse**, **Contact confidentialité** | Identifient la personne qui gère l'installation ; obligatoires |
| Champ **Données d'enregistrement** | Données de l'activité, si applicables ; facultatif |
| Champ **E-mail d'assistance** | Adresse locale pour les signalements ; facultatif et ne crée aucun accès aux maisons |
| Champs **Fournisseur d'hébergement**, **Pays de la base de données**, **Pays des sauvegardes** | Déclarent où se trouvent l'installation, les données et les sauvegardes |
| Champ **Jours de conservation des sauvegardes** | Déclare pendant combien de jours les copies sont conservées |
| Menu **Mécanisme de transfert** | Déclare la base du transfert des données : Espace économique européen, décision d'adéquation, clauses contractuelles types, les deux, autre ou à définir |
| Champ **Référence du transfert** | Détail ou référence du mécanisme choisi |
| Bouton **Continuer** | Génère l'aperçu des documents locaux à relire |

Déclarer l'hébergement et les sauvegardes dans les documents ne crée pas de copies et ne les restaure pas : la protection réelle reste la responsabilité de la personne qui gère l'installation.

### Étape 6 — Relecture des documents locaux et démarrage

Lisez les documents dans toutes les langues que vous utiliserez. Si les modèles ne décrivent pas correctement votre situation, interrompez et faites-les relire par un professionnel avant de les publier.

| Contrôle | Effet |
|---|---|
| Sections dépliantes des documents locaux | Affichent la confidentialité et les conditions locales dans chaque langue |
| Case **J'ai vérifié et j'autorise la publication** | Obligatoire : confirme la relecture et l'autorisation de publier |
| Case **J'ai pris connaissance de la politique de confidentialité locale** | Obligatoire |
| Case **J'accepte les conditions d'utilisation locales** | Obligatoire |
| Bouton **Retour aux paramètres** | Ramène à l'étape 5 sans rien démarrer |
| Bouton **Initialiser l'installation** | Lance l'initialisation de la seule base de données dédiée et vide ; il n'écrase ni ne supprime de données existantes |

### Étape 7 — Achèvement

| Élément | Signification |
|---|---|
| Titre **Installation terminée** | La première maison est prête et l'inscription reste fermée |
| **Identifiant du projet** | Numéro stable qui reconnaît la maison ; ce n'est pas un mot de passe et il n'accorde aucun accès |
| Lien **Ouvrir Admin** | Mène au panneau d'administration de l'installation |

À la fin, le compte Google vérifié est administrateur de l'installation et propriétaire de la première maison. La zone maison reste séparée et exige une connexion Google et un PIN.

## Nouvelle vérification et blocages

Aux étapes 3 à 6 se trouve le bouton **Vérifier à nouveau Google**. Il ramène à l'étape 2 et écarte les données de la base de données et les acceptations recueillies, pour ne pas conserver de secrets ni de consentements au-delà d'une nouvelle vérification d'identité ; la langue, le code et le compte déjà relié restent liés à la procédure.

| Situation | Que faire |
|---|---|
| Procédure non disponible ou bloquée | Contactez la personne qui gère l'hébergement ; ne forcez pas de nouvelles tentatives |
| Installation déjà existante | Elle n'est pas réinitialisée : utilisez l'administration et le diagnostic |
| Interruption pendant le démarrage | Ne supprimez pas de données ni de configurations pour réessayer : un diagnostic et une restauration locale par l'opérateur sont nécessaires |
| Base de données non vide ou non adaptée | Arrêtez-vous : il faut une base de données dédiée et vide, préparée par l'opérateur |
| Documents locaux non adaptés | Interrompez et faites-les relire avant de les publier |

## Activer les notifications

Les notifications passent par un service central géré par l’auteur de Home Control. Ouvrez Admin, onglet **Notifications**, et copiez le code de demande. Envoyez-le à l’auteur : vous recevrez un code d’activation valable uniquement pour votre installation. Collez-le dans la même page. Connectez-vous ensuite depuis l’application Android sur chaque téléphone et autorisez les notifications.

## Juste après l'installation

1. Entrez dans le panneau Admin et vérifiez le projet, l'état et l'inscription fermée.
2. Contrôlez les données du gestionnaire, de l'assistance, de l'hébergement et des sauvegardes déclarées.
3. Relisez les documents locaux publiés dans les langues utilisées.
4. Entrez dans la zone maison, protégez le PIN et accomplissez le guide initial de la maison vide.
5. Reliez une intégration à la fois, en vérifiant le compte du fabricant, les autorisations et l'état avant la première action.
6. N'ouvrez pas l'inscription tant que les documents, les sauvegardes, l'assistance et les règles d'admission ne sont pas prêts.
7. Conservez hors des pages publiques la configuration, les clés et les sauvegardes ; le code à usage unique utilisé ne doit pas être réutilisé ni partagé.
