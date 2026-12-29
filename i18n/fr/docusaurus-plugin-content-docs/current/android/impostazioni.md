---
title: "Réglages de l'application"
description: "Structure à trois onglets des réglages Android et onglet Généraux complet — ID du projet, IA locale, biométrie, écran, stockage et diagnostic."
sidebar_position: 4
---

# Réglages de l'application

Ils s'ouvrent avec l'**appui prolongé sur le bouton Volume +** depuis le tableau de bord (avec un éventuel déverrouillage préalable, si l'écran de veille protégé est actif).

:::note
Home Control Web 1.7.38 · Android 1.3.16
:::

Le tableau de bord affiche les plugins autorisés avec des appareils ou fonctions disponibles. S’il est vide, vérifiez votre compte et demandez au propriétaire de vérifier les plugins. Vous pouvez ajuster votre langue, votre thème et vos notifications. Le propriétaire gère la configuration du logement.

Dans les paramètres de l’application, activez le déverrouillage biométrique pour ce compte, ce logement et cet appareil. Android accepte les données biométriques enregistrées sur l’appareil. Sur un téléphone partagé, utilisez le PIN si d’autres personnes ont enregistré leurs empreintes. Après modification du PIN ou des empreintes, une nouvelle activation peut être nécessaire.

## Propriétaire

La barre supérieure est fixe : elle affiche le nom de l'application avec la version installée et deux boutons.

| Bouton | Effet |
|---|---|
| **« Fermer »** | Sort **sans enregistrer** les modifications en attente. |
| **« Enregistrer »** | Valide et applique tout ; en haut apparaît le résultat (✓ tout va bien, ⚠ quelque chose à corriger). |

Chaque section possède une **icône d'information** qui ouvre l'explication en langage simple. L'accès aux réglages techniques peut être limité par le rôle de votre compte : pour modifier du matériel déjà associé, un accès Google actif et le code PIN déverrouillé sont nécessaires.

## Les trois onglets

| Onglet | Quand il apparaît | Contenu |
|---|---|---|
| **Généraux** | Toujours | ID du projet, IA locale, stockage, diagnostic, sécurité/biométrie, écran, Android Auto (s'il est actif). |
| **Shelly** | Uniquement sur tablette (pas sur téléphone) et avec le plugin prises actif | Optimisation de la recharge de la batterie, alerte de batterie faible, historique. Voir [Tablette et batterie](./tablet-e-batteria.md). |
| **Dahua** (ou **Bridge AI** si le plugin caméras n'est pas actif) | Uniquement si l'appareil est habilité pour l'IA locale | Caméras, notifications de mouvement, pont caméras. Voir [Caméras et mouvement](./telecamere-e-movimento.md). |

Si un onglet manque, la fonction correspondante n'est pas active pour votre maison/appareil.

## Onglet Généraux

### ID du projet

| Contrôle | Effet |
|---|---|
| **ID du projet** | Numéro d'identification de la maison, sélectionnable et copiable. Visible uniquement après l'accès Google et le déverrouillage par code PIN (sinon apparaît « Connectez-vous et déverrouillez le tableau de bord pour afficher l'ID »). Utile à communiquer au support. |
| Bouton **« Se connecter avec l'ID »** | N'apparaît que sur les installations existantes pas encore vérifiées : il vérifie l'identité de la maison actuelle avec comparaison de l'empreinte (voir [Premier démarrage](./primo-avvio.md)), sans réinitialiser le matériel ni les données locales. |

### IA locale (entrée)

Visible uniquement sur les appareils éligibles.

| Contrôle | Effet |
|---|---|
| Bouton **« Appareil habilité pour l'IA locale »** (avec le nom de l'appareil) | Ouvre le choix à option unique : **« Aucun appareil »** ou **cet appareil**. Habiliter cet appareil en fait la tablette IA de la maison et fait apparaître l'onglet caméras/pont et le bouton des modèles ; le désactiver les masque. |
| Bouton **« Modèles compatibles et Automatisations »** | Ouvre la gestion des modèles d'IA locale (voir [Assistant local](./assistente-locale.md)). |

### Sécurité — déverrouillage biométrique

L'état est écrit clairement : active, désactivée, ou biométrie forte indisponible sur cet appareil (dans ce cas, on utilise le code PIN).

| Bouton | Effet |
|---|---|
| **« Activer le déverrouillage biométrique »** | Demande le code PIN à 6 chiffres (« Confirmer le code PIN Home Control », champ masqué, boutons **Annuler**/**Continuer**), puis la vérification biométrique Android. L'activation est immédiate, indépendante d'« Enregistrer ». |
| **« Désactiver le déverrouillage biométrique »** | Demande confirmation, en rappelant que le code PIN traditionnel reste disponible. |

La biométrie est facultative, ne vaut que sur cet appareil (empreinte ou autre biométrie forte) et ne remplace pas le code PIN : le code PIN reste vérifié par la maison et toujours disponible comme alternative avec « Utiliser le code PIN ». Si le code PIN de la maison change, la biométrie se désactive et doit être réactivée ici.

### Écran et luminosité

| Contrôle | Valeurs (par défaut) | Effet |
|---|---|---|
| **Normale (%)** | 1–100 (80) | Luminosité pendant l'utilisation. |
| **Repos (%)** | 0–100 (20) | Luminosité au repos, identique jour et nuit. |
| **Opacité diurne (%)** | 0–100 (100) | Intensité des textes, icônes, météo et batterie de l'écran de veille le jour, sans changer la luminosité de l'écran. |
| **Opacité nocturne (%)** | 0–100 (70) | Comme ci-dessus, la nuit. |
| **Inactivité avant le repos (secondes)** | 5–3600 (60) | Après combien de secondes sans toucher le repos ou l'écran de veille démarre. |
| ☑ **Éteindre l'écran avec Android au lieu de l'assombrir** | Désactivé par défaut | Délègue l'extinction à Android. Exclut l'écran de veille avec horloge. |
| ☑ **Écran de veille avec horloge et météo (toucher pour déverrouiller)** | Désactivé par défaut | Active l'écran de veille décrit dans [Utilisation quotidienne](./uso-quotidiano.md). Exclut l'extinction native : en activer un désactive l'autre. |
| ☑ **Demander une authentification pour quitter l'écran de veille (code PIN ou biométrie)** | Activé par défaut | Le toucher bloque la session et demande le déverrouillage. Si la biométrie n'est pas disponible, la mention indique « toujours le code PIN ». |

L'écran de veille fonctionne avec l'application ouverte ; Android peut en tout cas la suspendre.

### Gestion du stockage

Affiche l'espace occupé par l'application et permet un nettoyage prudent des seuls anciens fichiers temporaires.

| Élément | Signification / effet |
|---|---|
| Tableau **Espace de l'appareil** | Espace total Android, taille de l'application, données utilisateur, cache et espace libre. |
| **Détail des fichiers détectés** | Estimation par catégorie : modèles d'IA téléchargés, cache protégé des moteurs d'IA, retours et références IA protégés, tableau de bord, fichiers de session des caméras distantes, configurations, autre cache/autres données. Les téléchargements enregistrés hors de l'application ne sont pas inclus. |
| État du nettoyage automatique | Indique le nettoyage quotidien et la dernière exécution, avec les fichiers supprimés et l'espace libéré. Android peut reporter le nettoyage automatique. |
| Bouton **« Actualiser l'espace »** | Relit les valeurs affichées. |
| Bouton **« Nettoyer les temporaires de plus de 7 jours »** | Suppression immédiate des seuls temporaires inutilisés depuis plus de 7 jours. Les modèles, le cache IA, les retours, les références, les configurations, les historiques et les fichiers inconnus sont **protégés** et ne sont pas touchés. |

### Diagnostic de l'application (aperçu)

La section diagnostic est conçue pour le support : journal de l'application, conservation limitée dans le temps, envoi du journal par e-mail au destinataire configuré sur le Web et suppression de l'historique. Les contrôles détaillés apparaissent en mode développeur ; le bouton **« Centre développeur »** reste accessible même avec le mode désactivé, si votre rôle le prend en charge. N'activez ces fonctions que sur demande du support : voir [Autorisations et diagnostic](./permessi-e-diagnostica.md).

### Android Auto

S'il est actif pour votre maison/appareil, au bas de l'onglet Généraux vous trouverez la section d'autorisation pour la voiture : choix des portails/portes basculantes, durée et révocation. Elle est décrite dans [Android Auto](./android-auto.md).
