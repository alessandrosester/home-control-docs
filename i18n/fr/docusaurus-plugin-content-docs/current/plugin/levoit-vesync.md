---
title: "Levoit / VeSync"
description: "Connecter les purificateurs Levoit via le compte VeSync et les commander depuis Home Control."
sidebar_position: 6
---

# Levoit / VeSync

## À quoi ça sert

Le plugin Levoit / VeSync affiche et commande les purificateurs d'air Levoit connectés à votre compte VeSync, dans l'onglet **Autres appareils** : état, qualité de l'air lorsqu'elle est exposée, durée de vie du filtre et commandes principales.

## Qui le configure

Le **propriétaire**. L'utilisateur utilise les commandes dans le tableau de bord ; l'utilisateur invité uniquement celles accordées.

## Ce qu'il faut au préalable

- Purificateurs appairés et vérifiés dans l'application officielle VeSync, avec votre compte officiel du fabricant.
- Accès au compte avec e-mail et mot de passe utilisables directement : si vous n'entrez dans l'application que via un fournisseur externe, vérifiez d'abord que vous pouvez accéder avec les identifiants du compte VeSync.
- Région correcte du compte : Europe pour les comptes européens, reste du monde sinon.

Aucun projet sur le portail du fabricant ni clés supplémentaires ne sont nécessaires.

## Connexion étape par étape

1. Activez le plugin dans **Paramètres → Plugin**.
2. Dans **Paramètres → Levoit / VeSync**, saisissez l'e-mail et le mot de passe de votre compte officiel.
3. Choisissez **Région** et **Code pays** cohérents avec l'enregistrement du compte.
4. Laissez l'**Intervalle de lecture** par défaut, sauf besoins particuliers.
5. Appuyez sur **Enregistrer**, puis **Test de connexion**.
6. Appuyez sur **Importer / Actualiser les appareils** et utilisez **Associer** pour chaque purificateur à afficher.
7. Vérifiez dans le tableau de bord, dans Autres appareils. Les purificateurs peuvent être renommés et réorganisés parmi les associations.

## Commandes

### Configuration

| Commande | Effet |
| --- | --- |
| Champ e-mail du compte | Compte officiel VeSync auquel les purificateurs sont appairés. |
| Champ mot de passe | Laissé vide, il conserve celui enregistré, qui n'est pas réaffiché. |
| Menu **Région** : Europe / Reste du monde | Doit correspondre à l'enregistrement du compte. |
| Champ **Code pays** (2 lettres) | Pays du compte, cohérent avec l'enregistrement. |
| **Intervalle de lecture** 60–3600 secondes, par pas de 30 (par défaut 300) | À quelle fréquence Home Control relit l'état pendant que vous regardez l'onglet. Plus court signifie un état plus frais mais plus de trafic vers le service du fabricant. |
| **Enregistrer** | Applique le compte, la région et l'intervalle. |
| **Test de connexion** | Vérifie que l'accès au compte fonctionne. |
| **Importer / Actualiser les appareils** | Liste les purificateurs du compte avec le modèle et la disponibilité des commandes. |
| **Associer** sur un purificateur | Le rend visible dans Autres appareils. S'il est déjà connecté, il est indiqué comme tel. |
| **Déconnecter** | Retire la connexion ; les purificateurs continuent avec les paramètres locaux et l'application officielle. |

### Tableau de bord

| Commande | Effet |
| --- | --- |
| **Allumer/Éteindre** | Actif uniquement avec un état frais et un appareil en ligne. |
| Mode **Automatique / Nuit / Manuel** | Uniquement si le modèle les expose ; nécessite le purificateur allumé. |
| Vitesse du ventilateur **1 / 2 / 3** | En mode manuel, si prise en charge. |
| Interrupteur **Écran** | Allume ou éteint l'écran du purificateur, si pris en charge. |
| Qualité de l'air | Plage affichée : Excellente, Bonne, Moyenne, Mauvaise ou Non disponible. Avec les commandes désactivées, c'est la dernière connue. |
| Barre **Durée de vie du filtre** en % | Ce qu'il reste avant le remplacement du filtre. |
| Temps depuis la dernière lecture et **Actualiser** | Dit à quel point la lecture est fraîche et la relit immédiatement. |

## Délais et seuils

- Aucune interrogation continue en arrière-plan : la lecture se met à jour pendant que vous regardez l'onglet, en respectant l'intervalle configuré (**60–3600 secondes**, par défaut 300).
- Après une commande, l'état est relu après environ **2 secondes**.

## Vérification du fonctionnement

1. **Test de connexion** réussi.
2. **Importer / Actualiser les appareils** liste les purificateurs attendus.
3. Après **Associer**, l'onglet affiche l'état, la qualité de l'air et le filtre cohérents avec l'application officielle.
4. L'allumage, le mode et la vitesse répondent et se reflètent dans l'application officielle.

## Limites et hors ligne

- Les fonctions dépendent du modèle : mode, vitesse, écran et qualité de l'air n'apparaissent que s'ils sont exposés.
- La connexion utilise des interfaces du service du fabricant **non officielles**, que le fabricant peut modifier en interrompant la compatibilité sans préavis.
- En cas d'erreurs répétées, n'insistez pas avec des accès continus : vérifiez d'abord dans l'application officielle.
- Si le service est inaccessible ou si le purificateur est hors ligne, l'onglet affiche un état non mis à jour ou non disponible et désactive les commandes ; le purificateur continue en local et depuis l'application officielle.

## Sécurité et confidentialité

Les identifiants saisis sont ceux complets de votre compte : utilisez un mot de passe dédié, saisissez-le uniquement dans Home Control et dans l'application officielle, et ne le partagez pas avec les membres de la famille ou les installateurs. Si vous soupçonnez une fuite, changez le mot de passe depuis l'application officielle et mettez à jour la connexion.

## Problèmes courants

- **Test de connexion échoué :** vérifiez l'e-mail, le mot de passe, la région et le code pays ; essayez l'accès dans l'application officielle.
- **Purificateur non importé :** vérifiez-le appairé et en ligne dans l'application officielle, puis appuyez sur **Importer / Actualiser les appareils**.
- **Commandes désactivées :** état non frais ou appareil hors ligne ; appuyez sur **Actualiser** et attendez la lecture.
- **Fonctions manquantes :** le modèle pourrait ne pas les exposer ; comparez avec ce qu'affiche l'application officielle.
