---
title: "Utilisation quotidienne"
description: "Tableau de bord plein écran, geste pour les réglages, écran de veille avec horloge et météo, notifications et canaux Android."
sidebar_position: 3
---

# Utilisation quotidienne

## Le tableau de bord

L'écran principal est le **tableau de bord de la maison en plein écran** : les contenus, les zones et les commandes sont les mêmes que dans la partie Web (portails, portes basculantes, caméras, lumières, etc., selon les plugins actifs pour votre maison). L'application le charge depuis le site de votre installation.

| Geste / action | Effet |
|---|---|
| **Appui prolongé sur la page** | Recharge le tableau de bord. Utile si une section semble ne pas être à jour. |
| **Appui prolongé sur le bouton Volume +** | Ouvre les **Réglages** de l'application. Si l'écran de veille protégé est actif, il lance d'abord le déverrouillage par code PIN/biométrie. |
| **Appui sur une notification de mouvement** | Ouvre le détail de l'événement, après l'éventuel déverrouillage et la récupération du réseau. |

:::tip
Il n'y a pas de bouton fixe pour les réglages de l'application : le geste à retenir est l'**appui prolongé sur Volume +**. C'est conçu ainsi pour ne pas encombrer le tableau de bord, surtout sur la tablette murale.
:::

Depuis le tableau de bord, lorsqu'elles sont actives pour votre maison/appareil, on peut aussi ouvrir : les réglages techniques, l'état technique de la maison, l'autorisation Android Auto, l'association du pont caméras, l'assistant vocal, les enregistrements des caméras et l'historique des mouvements. Pour le support, vous pouvez joindre volontairement des photos ou des vidéos (maximum 3 fichiers) choisies avec le sélecteur Android : aucun accès permanent à la galerie.

La luminosité et le repos suivent les [réglages d'écran](./impostazioni.md) : après l'inactivité définie, la luminosité baisse ou l'écran de veille démarre.

## Écran de veille avec horloge et météo

Typique de la tablette murale, s'il est actif pour votre appareil. Il affiche :

- l'heure en grand ;
- l'icône et la température météo, les conditions actuelles et la localité (si disponibles ; sinon « Météo indisponible ») ;
- l'humidité et la batterie du capteur météo, si disponibles ;
- le pourcentage de batterie de la tablette, avec une couleur différente pendant la recharge ;
- l'inscription **« Touchez pour déverrouiller »**.

La météo se met à jour périodiquement. Au toucher :

| Situation | Effet |
|---|---|
| Authentification requise | La session est bloquée et l'écran du code PIN (ou de la biométrie) apparaît. Des messages d'état guident les phases (« Préparation du déverrouillage par code PIN… », « Ouverture de l'écran du code PIN… ») ; en cas d'erreur, l'application invite à réessayer. |
| Authentification non requise | Le toucher réveille directement le tableau de bord. |

Les palettes jour/nuit et l'opacité se règlent séparément dans les réglages d'écran ; la luminosité de repos est unique. L'écran de veille fonctionne avec l'application ouverte : Android peut en tout cas la suspendre selon ses règles d'économie d'énergie.

## Notifications

L'application utilise **trois canaux de notification Android séparés**, chacun avec un son et une importance réglables dans les réglages Android de l'application (Réglages Android › Applications › Home Control › Notifications) :

| Canal | Contenu |
|---|---|
| **Home Control · Automatisations** | Alertes des contrôles automatiques des portails et des portes basculantes. |
| **Home Control · Mouvement** (caméras) | Alertes pour les personnes et les véhicules détectés, avec photo lorsqu'elle est disponible. |
| **Home Control · Alertes batterie tablette** | Batterie de la tablette sous le seuil et notifications de test. |

À savoir :

- L'**autorisation de notifications** Android est demandée quand c'est nécessaire (par exemple en activant l'optimisation de la batterie de la tablette). Sans autorisation, les alertes n'apparaissent pas.
- Les notifications de mouvement peuvent inclure un **aperçu photographique** : en les touchant, on ouvre le détail de l'événement (voir [Caméras et mouvement](./telecamere-e-movimento.md)). Dans l'historique, vous voyez aussi si la photo était jointe et, si une notification n'est pas partie, la raison (hors plage horaire, intervalle entre alertes actif, catégorie désactivée, aucun destinataire).
- L'alerte de batterie faible de la tablette atteint les appareils autorisés pour les automatisations ; sur le téléphone, vous pouvez activer le flash de notification dans les réglages Android.
- Si elle est active, une notification arrive aussi pour de **nouveaux modèles d'IA locale** compatibles ou des mises à jour (voir [Assistant local](./assistente-locale.md)).
- Les services en arrière-plan (contrôle de la batterie, pont caméras) affichent une **notification permanente discrète** qui déclare la fonction active : c'est normal et c'est requis par Android.
- Les aperçus avec photo peuvent être visibles même sur l'écran verrouillé, selon vos réglages Android : évaluez canal par canal ce qu'il faut afficher.
