---
title: "Climat, éclairage et appareils"
description: "Thermostat, lumières, purificateurs d'air, prise de la tablette et état de l'alarme en lecture seule."
sidebar_position: 4
---

# Climat, éclairage et appareils

Cette page rassemble les fiches d'utilisation quotidienne autres que les portails et les caméras. Les fonctions affichées dépendent du modèle de l'appareil : si un bouton manque ou est désactivé, l'appareil n'expose pas cette fonction ou l'état n'est pas à jour.

## Thermostat

La fiche affiche la température définie au centre, la température ambiante, l'état du chauffage et la protection antigel. S'il y a plusieurs thermostats, les flèches ‹ › et le compteur « 1 / N » permettent de passer de l'un à l'autre. Lorsque le thermostat est éteint, la fiche affiche **OFF**.

| Contrôle | À quoi il sert | Remarques |
|---|---|---|
| Boutons − et + | Diminuent ou augmentent la température définie d'un pas | Le pas, le minimum et le maximum dépendent du thermostat ; désactivés si l'état n'est pas frais |
| Automatique / Manuel | Change le mode de fonctionnement | Seulement si le thermostat expose les deux |
| Allumer/Éteindre | Allume ou éteint le thermostat | Seulement si l'appareil le prévoit |
| Indicateur de batterie | Charge du thermostat en pourcentage | Vérifiez-la avant la saison froide |
| Actualiser les données | Relit immédiatement l'état dans la fenêtre de détail | Les notes en bas de fiche signalent des données anciennes ou des fonctions non prises en charge |

L'état « Chauffage allumé/éteint » est une **estimation** issue de la comparaison entre la température ambiante et la température définie, pas la confirmation du contact de la chaudière. Un état vieux d'environ dix minutes est traité comme non frais et bloque les commandes : le thermostat continue de toute façon de fonctionner en local et depuis son application. Les fonctions délicates comme la réinitialisation, l'étalonnage et les programmes restent dans l'application du fabricant.

## Lumières

| Contrôle | À quoi il sert | Remarques |
|---|---|---|
| Allumer/Éteindre | Commande l'ampoule individuelle | État affiché : Allumée, Éteinte ou Non disponible |
| Curseur Luminosité | Règle l'intensité de 1 à 100 % | Actif seulement lorsque l'ampoule est allumée et joignable |
| Curseur Température de couleur | De chaude à froide, là où elle est prise en charge | Boutons rapides **Chaude**, **Neutre**, **Froide** |
| Actualiser | Relit l'état | La consommation instantanée et le mode nuit sont également affichés, si l'appareil les expose |

Les lumières sont relues sur demande ou lors du passage à l'écran, sans interrogation continue. Sans Internet ou avec une ampoule hors réseau, l'état est non disponible et les curseurs se désactivent ; l'interrupteur mural continue de fonctionner.

## Purificateurs d'air

Dans la zone **Autres appareils**, chaque purificateur affiche l'état, la qualité de l'air — Excellente, Bonne, Moyenne, Mauvaise ou Non disponible — la durée de vie du filtre en pourcentage et le temps écoulé depuis la dernière lecture.

| Contrôle | À quoi il sert | Remarques |
|---|---|---|
| Allumer/Éteindre | Commande le purificateur | Actif seulement avec un état frais et un appareil joignable |
| Automatique / Nuit / Manuel | Modes de fonctionnement | Seulement si le modèle les expose ; nécessite le purificateur allumé |
| Vitesse du ventilateur 1 / 2 / 3 | Puissance du ventilateur en mode manuel | Si elle est prise en charge par le modèle |
| Interrupteur Écran | Allume ou éteint l'écran du purificateur | Si pris en charge |
| Actualiser | Relit l'état | La qualité affichée lorsque les contrôles sont désactivés est la dernière connue |

La connexion aux purificateurs utilise des interfaces du fabricant qui peuvent changer et interrompre la compatibilité sans préavis : en cas d'erreurs répétées, vérifiez d'abord dans l'application officielle, sans insister avec des accès continus. Le purificateur continue avec les paramètres locaux.

## Prise de la tablette

La fiche de la prise qui alimente la tablette de la maison est en **lecture seule** : elle affiche **En charge / En pause** — alimentation active ou suspendue — et la dernière lecture. Les commandes et les seuils de recharge sont gérés par l'application sur la tablette, pour ne pas la maintenir toujours au maximum de charge.

| Contrôle | À quoi il sert | Remarques |
|---|---|---|
| Historique 24 heures | Ouvre les compteurs d'activations, de suspensions et d'erreurs, avec la dernière batterie | Aide à comprendre si la recharge se comporte comme prévu |
| Case Toutes les lectures | Affiche chaque lecture au lieu des seuls événements | Dans l'historique |
| Actualiser / Actualiser l'historique | Relit l'état ou l'historique | « Alimentation active » ne signifie pas nécessairement batterie en charge |

Si la tablette s'éteint, le pont caméras, les contrôles programmés et l'analyse locale s'interrompent également : la recharge contrôlée est une protection, pas une garantie de continuité. N'utilisez que la prise et le chargeur prévus et ne confiez pas à la fonction des charges critiques autres que la tablette.

## Alarme : lecture seule

La fiche **Alarme** affiche l'état déduit — **Activée, Désactivée, Alarme, Inconnu** — avec la date et l'heure du dernier événement et le bouton **Historique**.

| Contrôle | À quoi il sert | Remarques |
|---|---|---|
| Historique | Liste des événements interprétés, jusqu'à six mois | Boutons **Actualiser** et **Fermer** dans la fenêtre |
| Actualiser l'historique | Relit les événements dans les paramètres du service | Réservé à ceux qui configurent |

Home Control **ne commande pas l'alarme** : l'état est déduit des notifications de l'installation reçues sur un téléphone ou une tablette de la maison, non vérifié directement depuis la centrale. Pour activer et désactiver, on utilise l'application et les appareils de l'installation. Si ce téléphone est éteint, sans réseau ou avec les notifications bloquées, les événements n'arrivent pas et l'état reste celui du dernier événement connu : ce n'est pas une garantie de sécurité et cela ne remplace ni la centrale, ni le transmetteur, ni la surveillance.

## Autres appareils

Les appareils sans contrôles dédiés apparaissent avec leur nom et l'indication de les gérer depuis les associations, dans les paramètres du propriétaire. Il n'existe pas de section générale énergie ou consommations : seuls sont affichés la puissance instantanée des ampoules, lorsqu'elle est disponible, les batteries des capteurs, du thermostat et de la tablette, et l'historique de la prise de la tablette.
