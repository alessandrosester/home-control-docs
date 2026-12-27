---
title: "Automatisations"
description: "Contrôles visuels programmés des portails et des portes basculantes : horaires, résultats, notifications et limites de sécurité."
sidebar_position: 8
---

# Automatisations

Dans Home Control, « automatisations » signifie une chose précise : **des contrôles visuels programmés des portails et des portes basculantes**. À des horaires prédéfinis, les caméras photographient les accès choisis et une analyse évalue s'ils sont fermés, ouverts ou non vérifiables, en enregistrant l'historique et en envoyant des alertes selon les choix.

Ce ne sont pas des scènes générales et elles **n'envoient pas de commandes** : aucun portail n'est ouvert ou fermé par un contrôle programmé. C'est une vérification, pas un actionnement, et elle n'équivaut pas à un capteur physique.

:::caution Sécurité physique
Un résultat « FERMÉ » est une évaluation visuelle sur une image, pas une garantie. Si le résultat est « OUVERT » ou « NON VÉRIFIABLE », vérifiez en personne ou par caméra avant d'agir, et ne commandez pas l'accès à distance sans être certain qu'il est libre. Maintenez toujours un accès manuel et des protections physiques indépendantes.
:::

## Comment cela fonctionne

Il faut la tablette de la maison active comme pont pour les caméras et un moteur d'analyse choisi par le propriétaire, local sur la tablette ou externe : voir [Assistant IA](assistente-ai.md). Sans tablette ou moteur, les contrôles sont non vérifiables ou non exécutés et l'historique l'enregistre ; les portails et les portes basculantes ne sont pas déplacés.

Les résultats possibles sont au nombre de trois :

| Résultat | Signification |
|---|---|
| FERMÉ | Sur l'image, l'accès apparaît fermé |
| OUVERT | Sur l'image, l'accès apparaît ouvert : anomalie à vérifier |
| NON VÉRIFIABLE | Image absente, sombre, couverte ou évaluation incertaine : aucune conclusion inventée |

## Configuration : horaires et alertes

La section **Automatisations** comporte trois onglets : **Historique**, **Appareils**, **Configuration**.

| Contrôle | À quoi il sert | Remarques |
|---|---|---|
| Interrupteur Activer les contrôles programmés | Active ou désactive les contrôles à horaire | Nécessite au moins un horaire et un appareil avec caméra |
| + Ajouter un horaire | Ajoute un horaire quotidien | Jusqu'à 12 horaires par jour, dans le fuseau horaire de la maison |
| Champ horaire | Heure du contrôle | L'exécution peut être légèrement retardée : elle n'est pas garantie à la seconde près |
| Case Notification dans l'application | Alerte sur le téléphone pour cet horaire | Indépendante de l'e-mail |
| Case Notification par e-mail | Récapitulatif par e-mail pour cet horaire, avec images | Nécessite une messagerie sortante configurée et vérifiée |
| Bouton Retirer | Supprime cet horaire | |
| Menu Quand envoyer les notifications | **Anomalies uniquement** ou **Toujours, même lorsque tout est fermé** | Vaut pour les alertes sur le téléphone et les e-mails sélectionnés |
| Enregistrer la configuration | Applique les horaires et les choix | |

## Appareils à vérifier

| Contrôle | À quoi il sert | Remarques |
|---|---|---|
| + Ajouter un appareil | Ajoute un accès à contrôler | Jusqu'à 16 accès |
| Case Contrôle programmé | Inclut l'accès dans les contrôles à horaire | La discussion peut utiliser la caméra même si la case est décochée |
| Champ Nom | Nom de l'accès, par exemple « Portail rue » | Obligatoire |
| Menu Type | Portail ou Porte basculante | Aide l'analyse à interpréter l'image |
| Menu Caméra | Canal qui cadre l'accès | À choisir parmi les caméras configurées |
| Champ Instructions pour l'analyse visuelle | Décrit la position et les critères ouvert/fermé | Plus il est précis, meilleure est l'évaluation |
| Photos de référence : type Fermé/Ouvert, lumière Jour/Nuit, Charger une image, Supprimer | Exemples visuels pour comparer les images | Maximum 5 par appareil, aucune obligatoire ; elles se chargent après le premier enregistrement |
| Enregistrer les automatisations | Applique la liste des accès | |
| Contrôler maintenant | Exécute immédiatement un contrôle hors horaire | Peut envoyer une alerte sur le téléphone si elle est activée ; e-mail uniquement aux horaires sélectionnés |

## Historique

| Contrôle | À quoi il sert | Remarques |
|---|---|---|
| Contrôler maintenant | Contrôle immédiat aussi depuis l'onglet historique | |
| Champ Conservation de l'historique (jours) et Enregistrer | Combien de temps conserver les contrôles passés, de 1 à 30 jours | Réduire demande une confirmation car cela supprime les plus anciens |
| Précédents / Suivants | Parcourt les contrôles | Chaque contrôle affiche les résultats par appareil et le résultat de l'envoi des alertes |
| Actualiser l'historique | Relit la liste | |
| Comparer | Comparaison entre l'image actuelle et l'originale, avec le résultat attendu | Aide à comprendre une évaluation erronée |
| Essayer la photo dans la discussion IA | Demande à l'assistant d'évaluer cette image | Voir [Assistant IA](assistente-ai.md) |

## Limites et maintenance

- Le cadrage, la lumière et les obstacles décident de la qualité : une caméra déplacée, un objectif sale ou l'obscurité totale produisent « NON VÉRIFIABLE », à juste titre.
- Mettez à jour les photos de référence et les instructions lorsque la scène change : véhicule habituel, végétation, travaux.
- Les alertes suivent les préférences personnelles de la catégorie **Automatisations** : voir [Notifications](notifiche.md). La livraison n'est pas garantie en temps réel.
- Pour commander réellement un accès, on utilise le bouton à impulsion, avec ses avertissements : voir [Portails et accès](cancelli-e-accessi.md).
