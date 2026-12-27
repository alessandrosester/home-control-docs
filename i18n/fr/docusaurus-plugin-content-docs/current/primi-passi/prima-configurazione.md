---
title: "Première configuration"
description: "Du premier accès à une maison vide jusqu'aux premières vérifications, sans installation du serveur."
sidebar_position: 3
---

# Première configuration

Cette page guide le propriétaire du premier accès à une maison encore vide jusqu'aux premières vérifications. Elle concerne la configuration de la maison, et non l'installation technique de la plateforme : celle-ci est le travail de l'opérateur ou de l'installateur, avec des prérequis et des procédures dédiés qui ne sont pas décrits ici. Si la maison n'existe pas encore ou si l'accès n'est pas actif, adressez-vous à la personne qui gère l'installation.

## 1. Premier accès

1. Connectez-vous avec le compte Google du propriétaire : voir [Accès et rôles](accesso-e-ruoli.md).
2. La première fois, créez le PIN de la maison et confirmez-le. Choisissez un PIN non banal : c'est la clé quotidienne de la maison.
3. Si la notice de confidentialité et les conditions apparaissent, lisez-les et sélectionnez les cases obligatoires. Le consentement marketing est facultatif et peut être modifié par la suite.
4. Une maison vide affiche un encadré de bienvenue avec trois points de départ : **Général**, **Plugin** et **Documentation**.

| Contrôle | À quoi ça sert | Remarques |
|---|---|---|
| Général | Nom de la maison, langue, thème, heure et météo, notifications | Première étape conseillée |
| Plugin | Liste des connexions aux fabricants, avec interrupteur d'activation | N'activer que ce que l'on possède vraiment |
| Documentation | Guide intégré et recherche | Utile pendant les connexions |
| Paramètres (engrenage) | Ouvre toutes les sections de configuration | Dans les paramètres, il devient **Retour** |

## 2. Nom, langue et thème

Dans **Général**, définissez le nom de la maison et le nom de l'écran principal, la langue de l'interface et le thème (sombre, clair, automatique selon le système, ou jour-nuit selon l'aube et le crépuscule de la localité météo). Enregistrez et vérifiez que l'écran principal affiche le nom choisi.

## 3. Heure, localité et météo

Toujours dans **Général**, onglet heure et météo :

| Contrôle | À quoi ça sert | Remarques |
|---|---|---|
| Fuseau horaire | Aligne l'horloge, les horaires des automatisations et l'historique | Choisissez celui de la maison |
| Format de l'heure | 24 heures ou 12 heures | Préférence personnelle |
| Localité météo | Ville pour les conditions et la température extérieures | Sans localité, la météo reste non configurée |
| Source météo | Conditions actuelles ou prévisions | Selon les options affichées |
| Tester | Vérifie la localité et affiche la température relevée | Faites-le avant d'enregistrer |
| Enregistrer | Applique les choix | L'onglet Horloge et météo se met à jour tout seul |

Si, à la maison, il y a un capteur de température et d'humidité connecté, il pourra être associé par la suite : ses valeurs remplaceront la donnée externe dans l'onglet, la condition météo du fournisseur choisi restant inchangée.

## 4. Activez les connexions, une à la fois

Dans **Plugin**, vous trouvez les connexions aux fabricants pris en charge, chacune avec une description, un lien vers le site officiel et un interrupteur **Actif/Inactif**. L'heure et la météo restent disponibles même sans aucune connexion active. Désactiver une connexion ne déconnecte pas le compte du fabricant et n'efface pas les appareils.

Règle d'or : **une connexion à la fois**, dans cet ordre :

1. Vérifiez que les appareils fonctionnent déjà dans l'application du fabricant et sont joignables.
2. Activez la connexion et suivez le guide intégré dans sa section, avec l'icône d'information à côté du titre.
3. Exécutez le test de connexion, qui est en lecture seule.
4. Détectez les appareils et associez chacun à une zone, avec un nom visible clair.
5. Revenez à l'écran principal et vérifiez l'état et les commandes avant de passer à la connexion suivante.

Les données d'accès aux services des fabricants ne doivent être saisies que dans les écrans de configuration de Home Control ou dans les applications officielles, jamais partagées dans des chats ou des signalements. Lorsque c'est possible, utilisez des comptes dédiés avec des autorisations minimales : pour les caméras, un utilisateur en visualisation seule.

:::caution Sécurité physique
Pour les portails et les portes basculantes, avant la première commande, l'installateur doit vérifier sur l'appareil l'arrêt automatique de l'impulsion et sa durée sûre. N'associez pas une commande par impulsion à un appareil inadapté, et faites le premier essai avec l'accès libre et surveillé. Voir [Portails et accès](../guida-utente/cancelli-e-accessi.md).
:::

## 5. Zones et ordre des onglets

Les zones prédéfinies sont Portails, Portes basculantes, Thermostat, Caméras, Alarme, Lumières, Autres appareils et Horloge et météo. Un onglet n'apparaît que s'il contient des appareils. Les noms, les icônes et la couleur sur la carte sont personnalisables dans **Zones du tableau de bord** ; l'ordre des onglets se modifie avec **Réordonner** dans l'écran principal et s'enregistre automatiquement. Voir [Écran principal](../guida-utente/dashboard.md).

Si vous voulez la carte, chargez-la par la suite : un plan réel révèle la disposition de la maison, évaluez donc s'il faut la partager et avec qui. Voir [Carte](../guida-utente/mappa.md).

## 6. Personnes et alertes

- Invitez les proches et l'installateur uniquement lorsque la maison fonctionne, avec les autorisations minimales : voir [Accès et rôles](accesso-e-ruoli.md).
- Sur le téléphone de chaque personne, activez les notifications et faites un essai : voir [Notifications](../guida-utente/notifiche.md).
- S'il y a une tablette murale, configurez-la après la maison : écran de veille, recharge contrôlée et pont pour les caméras sont des fonctions de la tablette.

## 7. Vérifications finales

Avant de considérer la maison comme prête, contrôlez :

- [ ] L'accès Google et le PIN fonctionnent ; une fois sorti et rentré, la maison se déverrouille correctement.
- [ ] Chaque appareil apparaît dans la bonne zone, avec un nom clair et un état à jour.
- [ ] Un appareil déconnecté exprès résulte « non disponible », sans états inventés.
- [ ] Caméras visibles à la maison et, si c'est prévu, depuis l'extérieur de la maison via la tablette.
- [ ] Notification d'essai reçue sur le téléphone.
- [ ] Invitations et autorisations revérifiées ; aucun accès technique resté actif sans raison.
- [ ] Accès manuel aux portails et aux portes toujours possible, indépendamment de Home Control.
