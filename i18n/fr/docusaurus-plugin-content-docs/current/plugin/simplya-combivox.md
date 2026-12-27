---
title: "Simplya / Combivox"
description: "État de l'antivol Simplya / Combivox en lecture seule, déduit des notifications."
sidebar_position: 5
---

# Simplya / Combivox

## À quoi ça sert

Le plugin Simplya / Combivox affiche dans le tableau de bord l'état déduit du système antivol — **Activé**, **Désactivé**, **Alarme** ou **Inconnu** — avec la date et l'heure du dernier événement et l'historique. L'état est déduit des textes des notifications de l'application du fabricant reçues sur un téléphone ou une tablette Android de la maison.

:::danger
Home Control **ne commande pas l'antivol** et n'en vérifie pas l'état directement depuis la centrale. Pour activer et désactiver, on utilise l'application et les appareils du système. Ce plugin n'est pas une alarme certifiée ni un service d'urgence.
:::

## Qui le configure

Le **propriétaire**, avec l'installateur du système pour la partie antivol. L'utilisateur consulte l'état et l'historique ; aucun rôle ne peut commander la centrale depuis Home Control.

## Ce qu'il faut au préalable

- Système Simplya / Combivox fonctionnel, avec l'application officielle du fabricant qui reçoit les notifications d'état et d'alarme sur un téléphone ou une tablette Android.
- Cet appareil Android toujours allumé, avec réseau, exécution en arrière-plan autorisée et sans restrictions de batterie qui bloquent le transfert.
- Guide intégré dans l'onglet du service, avec les étapes numérotées pour la configuration sur l'appareil Android.

## Connexion étape par étape

1. Vérifiez que l'application officielle du fabricant reçoit vraiment les notifications d'activation, de désactivation et d'alarme.
2. Activez le plugin dans **Paramètres → Plugin** et ouvrez **Paramètres → Simplya / Combivox**.
3. Cochez **Afficher l'onglet antivol dans le tableau de bord**.
4. Donnez un nom à l'appareil qui transférera les notifications et appuyez sur **Générer le code**.
5. Copiez immédiatement le code avec **Copier** : il n'est affiché qu'une seule fois. Ne le partagez pas.
6. Sur l'appareil Android, suivez le guide intégré : installez l'application d'automatisation indiquée, accordez-lui l'accès aux notifications limité à la seule application antivol, autorisez l'exécution en arrière-plan sans restrictions de batterie et créez la règle qui transfère le titre et le texte de ces notifications à Home Control en utilisant le code généré.
7. Activez ou désactivez le système avec ses appareils et vérifiez que l'événement apparaît dans le tableau de bord.

Il faut un code pour chaque téléphone ou tablette qui transfère. Si un code se perd, révoquez-le et créez-en un autre.

## Commandes

### Configuration

| Commande | Effet |
| --- | --- |
| Case **Afficher l'onglet antivol dans le tableau de bord** | Si elle n'est pas cochée, l'onglet reste masqué même si des événements arrivent. |
| Champ nom du nouvel appareil (80 caractères maximum) | Nom reconnaissable du téléphone ou de la tablette qui transférera les notifications. |
| **Générer le code** | Crée le code de connexion personnel pour cet appareil, affiché une seule fois. |
| Champ code en lecture seule et **Copier** | Affiche et copie le code qui vient d'être généré, à saisir dans la règle sur l'appareil Android. |
| Liste des appareils autorisés avec date d'activation | Appareils qui peuvent transférer les notifications. |
| **Révoquer** | Bloque immédiatement les transferts depuis cet appareil. |
| **Actualiser l'historique** | Relit l'historique des événements. |
| **Effacer** l'historique | Supprime l'historique antivol affiché. |
| **Test d'interprétation** : champ texte (240 caractères maximum), exemples **Activé / Désactivé / Alarme**, **Enregistrer l'événement** | Teste comment un texte de notification serait interprété et enregistre un événement de test. Ne modifie pas l'antivol réel. |

### Tableau de bord et historique

| Commande | Effet |
| --- | --- |
| Onglet **Antivol** | État déduit et date-heure du dernier événement, en lecture seule. |
| **Historique** | Ouvre l'historique antivol. |
| **Actualiser** et **Fermer** dans l'historique | Relit les événements ou ferme la fenêtre. |

L'historique conserve les événements jusqu'à **6 mois** ; les 3 notifications les plus récentes et la dernière activation ou désactivation restent toujours protégées.

## Vérification du fonctionnement

1. L'application officielle reçoit la notification d'une activation ou d'une désactivation réelle.
2. Peu après, l'onglet Antivol affiche le nouvel état avec la date et l'heure mises à jour.
3. L'historique liste l'événement interprété correctement.
4. Répétez avec la désactivation. Ne simulez pas d'états pour tester : utilisez des événements réels ou le **Test d'interprétation**, qui ne touche pas au système.

## Limites et hors ligne

- Si le téléphone est éteint, sans réseau, avec la batterie optimisée ou avec l'accès aux notifications révoqué, les événements n'arrivent pas et l'état reste celui du dernier événement connu.
- Des textes de notification inhabituels peuvent être classés comme simple information, avec un état **Inconnu** ou inchangé.
- L'état affiché n'est pas une garantie de sécurité et ne remplace pas la centrale, le transmetteur ou la surveillance.
- En révoquant le code ou en éteignant le téléphone, l'historique et le dernier état restent consultables mais ne se mettent pas à jour ; le système continue de fonctionner de manière autonome.

## Sécurité et confidentialité

Le code de connexion autorise le transfert des notifications : traitez-le comme une clé, ne le partagez pas et révoquez-le si l'appareil est remplacé ou cédé. N'accordez l'accès aux notifications que pour l'application antivol, pas pour toutes les applications. Les événements antivol révèlent les habitudes de la maison : limitez qui peut les voir avec les autorisations utilisateur.

## Problèmes courants

- **État figé à un ancien événement :** téléphone éteint, sans réseau, batterie optimisée ou accès aux notifications révoqué. Vérifiez l'appareil qui transfère.
- **Événements classés comme information :** le texte de la notification est inhabituel ; testez le texte avec le **Test d'interprétation** et signalez le cas à l'assistance sans données confidentielles.
- **Onglet absent dans le tableau de bord :** cochez **Afficher l'onglet antivol dans le tableau de bord** et vérifiez que le plugin est actif.
- **Code perdu :** révoquez l'appareil et générez un nouveau code, puis mettez à jour la règle sur le téléphone.
