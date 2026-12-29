---
title: "Notifications"
description: "Alertes sur le téléphone et par e-mail, catégories, intervalles et que faire si elles n'arrivent pas."
sidebar_position: 6
---

# Notifications

Home Control alerte sur les mouvements des caméras, les résultats des contrôles programmés, la batterie faible de la tablette, l'alarme et les mises à jour, selon les préférences de chaque personne. Les alertes arrivent comme notifications sur le téléphone via l'application Android et, pour les contrôles programmés, aussi par e-mail si elle est configurée.

Les notifications aident à savoir, mais **ne sont pas garanties en temps réel** et ne sont pas une alarme : le réseau, l'économie d'énergie et les autorisations du téléphone peuvent les retarder ou les bloquer. Pour la sécurité, il reste la centrale d'alarme, les mesures physiques et l'accès manuel.

## Catégories et préférences

Dans **Général → Notifications**, chaque personne choisit ses propres catégories :

| Contrôle | À quoi il sert | Remarques |
|---|---|---|
| Interrupteur Toutes | Active ou désactive toutes les catégories ensemble | Affiche le compteur actives/total |
| Personnes / Véhicules / Bicyclettes / Animaux | Alertes de mouvement par catégorie | Seules les catégories actives pour la maison apparaissent |
| Automatisations | Résultats des contrôles visuels programmés | Voir [Automatisations](automazioni.md) |
| Batterie | Batterie de la tablette sous le seuil défini | Arrive aux appareils autorisés |
| Mises à jour | Alertes de mise à jour, lorsqu'elles sont prévues | |
| Réessayer | Recharge les préférences après une erreur | |

Les préférences concernent le compte et l’appareil utilisés. Vérifiez séparément le téléphone et la tablette. Sans plugin autorisé, vous ne recevez aucune alerte opérationnelle. Les catégories dépendent des plugins autorisés.

## Notifications sur cet appareil

| Contrôle | À quoi il sert | Remarques |
|---|---|---|
| Activer les notifications | Autorise ce téléphone ou cette tablette à recevoir des alertes | Android demande l'autorisation : sans elle, aucune alerte visible |
| Propriétaire ·  Envoyer un test | Envoie une notification de test | Le résultat indique les envois réussis ou les appareils qui ne sont plus valides |
| Désactiver | Éteint les notifications sur cet appareil | L'historique et l'écran principal restent consultables |

Sur le téléphone, chaque type d'alerte a un **canal** séparé dans les paramètres Android de l'application — automatisations, mouvement des caméras, batterie de la tablette — avec un son et une importance réglables un par un. Les notifications de mouvement peuvent inclure une photo d'aperçu : évaluez s'il faut l'afficher sur l'écran verrouillé. En touchant la notification, le détail de l'événement s'ouvre, après le déverrouillage par code PIN ou biométrie.

## Horaires et intervalles

Pour ne pas être submergé d'alertes, la maison peut limiter les alertes de mouvement :

- **Plage horaire par caméra :** toujours, ou seulement dans une plage — par exemple la nuit — avec une exception facultative si l'alarme est activée.
- **Intervalle minimum par caméra :** temps minimum entre une alerte et la suivante sur le même canal.
- **Intervalle global :** après la première notification de mouvement, les suivantes adressées à la même personne sont regroupées ou bloquées pendant l'intervalle défini, même depuis des caméras différentes. Les événements restent de toute façon dans l'historique ; les tests, l'alarme et les automatisations ne sont pas soumis à cet intervalle.

Ces paramètres sont configurés par le propriétaire ou l'installateur. Dans l'historique des mouvements, chaque événement déclare pourquoi une notification est partie ou non : hors plage, intervalle actif, catégorie désactivée, aucun destinataire, photo jointe ou manquante. Voir [Caméras et événements](telecamere-ed-eventi.md).

## E-mail

Les e-mails concernent surtout les contrôles programmés : pour chaque horaire, on choisit s'il faut aussi envoyer un récapitulatif par e-mail, seulement en cas d'anomalie ou toujours, avec les images analysées. Ils nécessitent la messagerie sortante configurée et vérifiée par le propriétaire ; les notifications sur le téléphone fonctionnent aussi sans e-mail. Un rapport par e-mail peut aussi être prévu en cas de panne des caméras, s'il est activé.

## Si les notifications n'arrivent pas

Vérifiez dans cet ordre :

1. **Autorisation Android :** dans les paramètres du téléphone, les notifications de l'application sont-elles autorisées et le canal n'est-il pas mis en sourdine ?
2. Les préférences concernent le compte et l’appareil utilisés. Vérifiez séparément le téléphone et la tablette. Sans plugin autorisé, vous ne recevez aucune alerte opérationnelle. Les catégories dépendent des plugins autorisés.
3. Vérifiez que les notifications sont activées sur cet appareil.
4. **Plages et intervalles :** l'événement était-il hors plage horaire ou dans l'intervalle minimum ? L'historique le déclare.
5. **Réseau et batterie :** téléphone avec Internet, application non bloquée par l'économie d'énergie ; tablette de la maison allumée et sur le réseau domestique pour les événements et les contrôles programmés.
6. **Session et rôle :** accès Google valide et autorisations encore actives pour cette maison.

Si le test arrive mais pas les événements, le problème se trouve presque toujours dans les catégories, les plages horaires ou l'analyse des événements : comparez le résultat enregistré dans l'historique avant de modifier les paramètres au hasard.
