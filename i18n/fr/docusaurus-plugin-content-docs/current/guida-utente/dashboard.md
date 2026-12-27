---
title: "Écran principal"
description: "Barre supérieure, zones, horloge et météo, état des appareils et comportement hors réseau."
sidebar_position: 1
---

# Écran principal

L'écran principal — le « tableau de bord » — est la maison en un coup d'œil : des fiches par zone, réparties sur plusieurs pages, avec les mêmes contrôles sur ordinateur, smartphone et tablette. Une fiche n'apparaît que si elle contient des appareils connectés et actifs ; l'alarme n'apparaît que si sa fiche est activée. Si une section manque, en général la connexion correspondante n'est pas active ou votre rôle ne la prévoit pas.

## Barre supérieure

| Contrôle | À quoi il sert | Remarques |
|---|---|---|
| Logo Home Control | Revient à la première page de l'écran principal | À côté peuvent apparaître le nom de la maison et le nombre d'appareils configurés |
| Carte 2D | Ouvre la carte en plein écran | Seulement si la carte est activée ; voir [Carte](mappa.md) |
| Écran X sur Y | Indique la page actuelle | Les fiches se poursuivent sur les pages suivantes |
| Réorganiser | Active la réorganisation des fiches | Devient **Terminer** pour sortir ; les modifications s'enregistrent d'elles-mêmes |
| Indicateur de batterie de la tablette | Affiche la charge de la tablette de la maison | Seulement lorsque l'appareil l'expose |
| Actualiser la page | Recharge l'écran avec les données les plus récentes | Utile après une configuration |
| Plein écran | Active ou désactive l'affichage en plein écran | Dans l'application Android, il peut ouvrir les paramètres de l'application |
| Paramètres (engrenage) | Ouvre la configuration | Dans les paramètres, il devient **Retour** |
| Assistant IA | Ouvre la discussion de l'assistant | Bouton flottant, si activé ; voir [Assistant IA](assistente-ai.md) |

En bas, vous trouvez les flèches **Page précédente / Page suivante** avec des points tactiles, les raccourcis **Historique : Mouvements** et **Historique : Automatisations** et, sur mobile, le bouton carte. On se déplace aussi entre les pages avec le geste de balayage. Dans l'application Android, un appui prolongé sur la page la recharge ; les paramètres de l'application s'ouvrent avec un appui prolongé sur la touche Volume +.

## Zones et réorganisation

Les zones prédéfinies sont **Portails**, **Portes basculantes**, **Thermostat**, **Caméras**, **Alarme**, **Lumières**, **Autres appareils** et **Horloge et météo**. Les noms et les icônes sont personnalisables par le propriétaire ; ce n'est pas une organisation par pièces.

| Contrôle | À quoi il sert | Remarques |
|---|---|---|
| Réorganiser | Affiche sur chaque fiche une poignée de glisser et des flèches ‹ › | Les fiches se déplacent aussi entre des pages différentes |
| Terminer | Ferme la réorganisation | Le nouvel ordre est déjà enregistré |
| Toucher sur la fiche compacte | Ouvre la fenêtre avec les mêmes boutons | Avec **Fermer** et, pour le propriétaire, **Associer des appareils** |
| Messages en bas | Confirmations et erreurs des actions | Les actions destructrices demandent une confirmation avec **Annuler / OK** |

## Horloge et météo

La fiche affiche l'heure et la date actuelles, l'icône et la description de la météo, la température et la localité. Si un capteur de température et d'humidité dans la maison est associé, ses valeurs réelles et sa batterie remplacent la donnée externe, tandis que la condition météo reste celle du fournisseur choisi.

| Contrôle | À quoi il sert | Remarques |
|---|---|---|
| ↻ Actualiser la météo | Relit immédiatement la météo | En automatique, elle s'actualise environ toutes les demi-heures ; l'horloge chaque seconde |
| Indicateur de batterie du capteur | Charge du capteur climatique en pourcentage | Si le capteur ne répond pas, la donnée est ancienne ou absente |

Sans localité configurée, la météo reste non configurée ; la donnée externe est une estimation pour la localité, pas une mesure dans la maison. Sur la tablette au repos, l'économiseur d'écran avec horloge et météo affiche aussi l'humidité et la batterie de la tablette : un toucher la réveille, en demandant le code PIN ou la biométrie si c'est ainsi défini.

## État des appareils : honnête par principe

Chaque fiche déclare ce qu'elle sait vraiment :

- **État à jour :** l'appareil a répondu récemment et les commandes sont actives.
- **Non à jour / donnée ancienne :** la dernière lecture date d'un certain temps ; la fiche le signale et peut bloquer les commandes jusqu'à ce que la lecture redevienne fiable.
- **Non disponible :** le service du fabricant ou l'appareil ne répondent pas ; les commandes restent désactivées et aucun état n'est inventé.
- **Commande acceptée :** l'appareil a reçu l'ordre. Pour les portails et les portes basculantes, ce n'est pas une confirmation de position : voir [Portails et accès](cancelli-e-accessi.md).

Les lectures s'actualisent lorsque c'est nécessaire — en ouvrant l'écran, sur demande avec **Actualiser**, ou à intervalles réduits — pour ne pas consommer les quotas des services des fabricants. Après une commande, l'état est relu après quelques secondes.

## Hors réseau et session expirée

- **Réseau absent :** écran bloquant « Réseau non disponible » avec bouton **Réessayer** ; les contrôles restent bloqués pour éviter des commandes dans le vide. La reconnexion est automatique lorsque le réseau revient.
- **Serveur lent :** message d'attente avec nouvelles tentatives automatiques ; touchez pour réessayer immédiatement.
- **Session Google expirée :** écran de reconnexion pour se connecter à nouveau, puis bouton pour réessayer.
- **Verrouillage pour inactivité :** si activé par le propriétaire, après le temps choisi, l'écran se verrouille et demande à nouveau le code PIN.

Dans tous ces cas, les appareils physiques continuent de fonctionner avec leurs commandes locales et avec les applications des fabricants : Home Control est une fenêtre sur la maison, pas la seule façon de l'utiliser.
