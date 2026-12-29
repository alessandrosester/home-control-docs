---
title: "Diagnostic"
description: "Contrôles pratiques pour l'installateur et l'administrateur lorsque quelque chose est hors ligne ou ne répond pas, sans exposer de secrets."
sidebar_position: 4
---

# Diagnostic

Home Control déclare honnêtement son état : si un service est inaccessible ou si une donnée est ancienne, l'interface le signale comme non disponible, non à jour ou non vérifiable et désactive les commandes, au lieu d'afficher un état présumé. « Commande acceptée » ne signifie pas « portail fermé » : sans capteur physique, il n'y a pas de confirmation de position.

Travaillez par exclusion, du plus simple au plus spécifique, et notez l'heure et le symptôme avant de changer des paramètres. Ce n'est pas un système d'urgence : s'il y a un risque physique, utilisez l'accès manuel et des mesures indépendantes.

## Contrôles pratiques

### Accès et réseau

| Symptôme | Contrôles |
|---|---|
| Écran de réseau non disponible | Vérifiez le Wi-Fi ou les données mobiles de l'appareil ; attendez la reconnexion automatique et utilisez **Réessayer**. Les commandes restent bloquées tant que le réseau n'est pas revenu, pour éviter des commandes dans le vide |
| La connexion Google ne s'achève pas | Utilisez le même compte autorisé ; dans l'application Android, la demande d'autorisation expire après quelques minutes, donc répétez depuis le bouton de connexion dans le navigateur externe |
| PIN refusé | Connectez-vous avec le compte Google correspondant à l’adresse Gmail autorisée et saisissez le PIN du logement. Demandez-le en privé au propriétaire. Si vous avez accès à plusieurs logements, sélectionnez le bon avant de saisir le PIN. |
| Maison qui n'est plus visible | Le tableau de bord affiche les plugins autorisés avec des appareils ou fonctions disponibles. S’il est vide, vérifiez votre compte et demandez au propriétaire de vérifier les plugins. Vous pouvez ajuster votre langue, votre thème et vos notifications. Le propriétaire gère la configuration du logement. |
| Liaison de l'application à confirmer | Comparez l'empreinte de liaison affichée par l'application avec celle fournie par l'administrateur avant de confirmer ; ne vous liez jamais à des adresses reçues d'inconnus |

### Plugins et appareils hors ligne

| Symptôme | Contrôles |
|---|---|
| Une intégration entière est hors ligne | Vérifiez que le service du fabricant est actif pour la maison, que le compte du fabricant est le bon et que ses autorisations ne sont pas expirées ni révoquées |
| Un seul appareil ne répond pas | Contrôlez l'alimentation et le réseau de l'appareil, puis mettez à jour l'état : si la donnée est ancienne, l'interface doit le déclarer |
| Commande acceptée mais aucun mouvement | Le retour confirme l'acceptation, pas la position physique : vérifiez sur place, l'alimentation et la mécanique, sans répéter d'impulsions à l'aveugle |
| Section absente dans l'application Android | Les sections suivent les plugins actifs, le rôle et le type d'appareil : un onglet batterie, par exemple, a du sens sur la tablette et non sur le téléphone |

### Notifications

| Symptôme | Contrôles |
|---|---|
| Aucune notification sur le téléphone | Vérifiez l'autorisation de notifications Android, les catégories actives pour la maison et que l'appareil figure parmi les destinataires autorisés |
| Notification avec photo manquante | Dans l'historique de l'événement, il est indiqué si la photo était jointe, manquante ou non confirmée, et pourquoi une notification n'est pas partie : hors plage horaire, intervalle actif, catégorie désactivée ou aucun destinataire |
| Alertes de batterie de la tablette absentes | Contrôlez le seuil défini, l'autorisation de notifications et que le service en arrière-plan de la tablette est autorisé par Android |

Les notifications ne sont pas garanties en temps réel : ne fondez pas la sécurité physique sur elles.

### Caméras

| Symptôme | Contrôles |
|---|---|
| Caméras visibles à la maison mais pas à l'extérieur | À la maison, on utilise le réseau local ; hors de la maison, il faut la tablette pont active sur le Wi-Fi de la maison ou la liaison à distance de l'enregistreur, si elle est configurée. Aucun port ne doit être exposé à Internet |
| Images figées ou en retard | Hors de la maison arrivent des images mises à jour pendant qu'un navigateur autorisé les demande, pas une vidéo continue : un retard est normal, un blocage prolongé doit être signalé |
| Accès aux caméras refusé | Les identifiants de l'enregistreur restent protégés sur l'appareil ou dans la maison : si le mot de passe de l'enregistreur change, il doit aussi être mis à jour là où il est configuré, par le propriétaire ou par la personne autorisée |
| Événements de mouvement étranges | Contrôlez les catégories actives par canal, la plage horaire, l'intervalle entre alertes et les zones d'exclusion ; corrigez les événements avec Inclure/Exclure au lieu de tout désactiver |

### Tablette, batterie et intelligence artificielle locale

| Symptôme | Contrôles |
|---|---|
| La prise de recharge ne suit pas les seuils | Vérifiez la prise associée, les seuils de rallumage et d'extinction, l'intervalle de contrôle et la minuterie de sécurité ; si vous désactivez la fonction avec la prise éteinte et que la restauration n'est pas confirmée, rallumez-la manuellement |
| L'analyse locale ne démarre pas | Contrôlez que la tablette est l'appareil habilité pour l'analyse locale, qu'un modèle est actif et qu'il y a de l'espace libre ; sans modèle actif, certaines fonctions affichent un avertissement explicatif |
| Application lente ou espace plein | Contrôlez l'espace de l'appareil et le nettoyage des fichiers temporaires anciens : les modèles, les configurations et les historiques sont protégés et ne doivent pas être supprimés à la main |

## Mode développeur : uniquement à la demande de l'assistance

Le mode développeur débloque des journaux détaillés, des tests et des rapports techniques. Activez-le **uniquement à la demande de l'assistance de confiance** et désactivez-le après l'intervention. Les rapports exportés sont nettoyés des secrets, mais peuvent contenir des horaires, des noms d'appareils et l'historique des événements : envoyez-les uniquement à l'assistance officielle ou à l'installateur autorisé, jamais dans des lieux publics.

## Que recueillir pour l'assistance, sans secrets

Un bon signalement contient :

- ce que vous attendiez et ce qui s'est passé, avec la date et l'heure ;
- la maison et le rôle avec lequel vous étiez entré (propriétaire, membre de la famille, installateur, administrateur), sans données d'accès ;
- l'appareil utilisé (téléphone, tablette, ordinateur) et si vous étiez à la maison ou à l'extérieur ;
- le symptôme précis : message affiché, état déclaré, appareil ou canal concerné ;
- ce que vous avez déjà essayé et avec quel résultat ;
- des photos ou de courtes vidéos uniquement si elles sont choisies volontairement et sans personnes ni détails privés non nécessaires.

N'envoyez jamais : PIN, mots de passe, codes à usage unique, identifiants des fabricants ou de l'enregistreur, clés, sauvegardes, exportations complètes d'utilisateurs ou de preuves d'acceptation, images privées non nécessaires. Si l'assistance vous demande un secret, arrêtez-vous et vérifiez qui vous le demande.
