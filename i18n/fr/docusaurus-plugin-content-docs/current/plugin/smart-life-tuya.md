---
title: "Smart Life / Tuya"
description: "Connecter les thermostats Smart Life / Tuya et les utiliser dans l'onglet Thermostat."
sidebar_position: 3
---

# Smart Life / Tuya

## À quoi ça sert

Le plugin Smart Life / Tuya lit et règle les thermostats déjà appairés dans l'application officielle du fabricant, dans l'onglet **Thermostat** du tableau de bord : température ambiante et définie, mode automatique ou manuel, chauffage estimé, protection antigel, batterie et allumage où il est pris en charge. Plusieurs thermostats sont pris en charge, consultables un à la fois.

## Qui le configure

Le **propriétaire** ou l'**installateur autorisé** : la connexion nécessite également la configuration sur le portail officiel du fabricant, c'est donc une opération à faire une fois calmement. L'utilisateur règle ensuite la température dans le tableau de bord.

## Ce qu'il faut au préalable

- Thermostat appairé et fonctionnel dans l'application officielle Smart Life, avec votre compte officiel du fabricant.
- Configuration terminée sur le portail officiel du fabricant pour la maison intelligente, avec les services nécessaires actifs et le compte de l'application connecté selon le guide intégré dans Home Control.
- Région cohérente : le centre de données choisi doit correspondre à la région du compte de l'application (Europe centrale ou Europe occidentale).
- Plan du fabricant actif : les quotas et les échéances des plans gratuits ou d'essai peuvent arrêter les lectures et les commandes.

Le seul compte de l'application ne suffit pas : sans la configuration sur le portail officiel, Home Control ne peut pas lire le thermostat. Le mot de passe de l'application Smart Life ne doit pas être saisi dans Home Control.

## Connexion étape par étape

Il existe deux voies, selon la configuration disponible pour votre compte : le **partage d'appareil** et la **connexion officielle**. Le guide intégré dans la section du service indique les étapes numérotées.

### Partage d'appareil

1. Activez le plugin dans **Paramètres → Plugin** et ouvrez **Paramètres → Smart Life / Tuya**.
2. Dans l'onglet de partage, saisissez le code utilisateur affiché par l'application officielle.
3. Appuyez sur **Générer le QR de connexion** et cadrez le code avec l'application officielle.
4. Après l'approbation dans l'application, appuyez sur **J'ai approuvé**.
5. Détectez les appareils, associez le thermostat et vérifiez la lecture avec **Test de lecture**.
6. Activez **Activer** et, si vous voulez commander depuis Home Control, l'interrupteur **Commandes du thermostat**.

### Connexion officielle

1. Sur le portail officiel du fabricant, terminez la configuration et récupérez les données de connexion requises.
2. Dans Home Control, choisissez le centre de données cohérent avec le compte de l'application et saisissez les données requises, puis enregistrez.
3. Appuyez sur **Test de connexion** : vérification en lecture seule.
4. Appuyez sur **Détecter les appareils**, utilisez **Choisir** sur le thermostat et **Lire l'état** pour confirmer la lecture.
5. Donnez un nom visible, laissez la zone **Thermostat** et appuyez sur **Associer**.
6. Facultatif : connectez un second projet comme réserve et associez à chaque thermostat l'appareil correspondant dans le projet de réserve.

## Commandes

### Configuration

| Commande | Effet |
| --- | --- |
| Onglets internes du service | Séparent le partage, la connexion officielle et les appareils, avec un indicateur d'état. |
| Champ code utilisateur de l'application | Identifie le compte à connecter dans la voie de partage. |
| **Générer le QR de connexion** | Crée le code à cadrer avec l'application officielle. |
| **J'ai approuvé** | Confirme que vous avez approuvé la connexion dans l'application. |
| **Déconnecter** | Retire la connexion ; le thermostat continue de fonctionner en local et depuis l'application officielle. |
| Par thermostat : **Test de lecture**, **Activer**, interrupteur **Commandes du thermostat** | Vérifie la lecture, active le thermostat dans Home Control et décide si les commandes sont autorisées ou seulement la lecture. |
| **Détecter**, champs identifiant et nom, **Associer au thermostat** | Trouve les appareils partagés et associe celui choisi. |
| **Actualiser le thermostat maintenant** | Force une relecture immédiate. |
| Menu **Zone géographique** : Europe centrale / Europe occidentale | Centre de données de la connexion officielle ; doit correspondre à la région du compte de l'application. |
| Champs des données de connexion principale et de réserve, avec afficher/masquer | Connectent les projets configurés sur le portail officiel. Les valeurs enregistrées ne sont pas réaffichées. |
| **Enregistrer**, **Test de connexion**, **Déconnecter** (principal et réserve) | Enregistre les données, vérifie en lecture seule, déconnecte ce projet. |
| **Vérifier l'état** | Contrôle l'accessibilité des projets principal et de réserve. |
| **Détecter les appareils**, **Choisir**, **Lire l'état**, **Associer** | Liste les appareils, préremplit l'association, confirme la lecture et rend le thermostat visible. L'association nécessite une lecture d'état réussie. |
| **Nom visible** (70 caractères maximum) et menu **Zone** (par défaut Thermostat) | Nom et onglet du thermostat dans le tableau de bord. |
| Association de réserve : **Détecter la réserve**, menu de choix, **Associer la réserve**, **Retirer la réserve** | Connecte ou déconnecte le même thermostat dans le projet de réserve. |
| Indicateur **Quota mensuel** | Estimation locale des demandes mensuelles utilisées et restantes (référence environ 26 000 par mois) : ce n'est pas le solde officiel du fabricant. |

### Tableau de bord et détail

| Commande | Effet |
| --- | --- |
| Température définie, ambiante, **Chauffage**, **Antigel** | État du thermostat. « Chauffage allumé/éteint » est une estimation à partir de la comparaison entre l'ambiante et la température définie, pas la confirmation du contact de la chaudière. |
| Boutons **−** et **+** | Abaissent ou élèvent la température définie d'un pas ; le pas, le minimum et le maximum dépendent du thermostat. Désactivés si l'état n'est pas frais. |
| **Automatique** / **Manuel** | Mode du thermostat, uniquement s'il les expose tous les deux. |
| **Allumer/Éteindre** | Uniquement si l'appareil l'expose. Éteint, l'onglet affiche **OFF**. |
| Indicateur de batterie | Niveau de batterie du thermostat, s'il est exposé. |
| Flèches ‹ › et compteur « 1 / N » | Passent d'un thermostat à l'autre, s'il y en a plus d'un. |
| Détail : **Commandes** avec interrupteurs, menus et champs numériques, chacun avec **Appliquer** | Fonctions supplémentaires exposées par le modèle. Les fonctions délicates comme la réinitialisation, l'étalonnage, les programmes et les minuteurs sont exclues. |
| **Valeurs lues**, **Actualiser les données**, **Fermer**, **Retour au tableau de bord** | Valeurs actuelles, relecture immédiate et fermeture du détail. |
| **Configurer les températures affichées** avec **Annuler / Enregistrer la correspondance** | Choisit quelles valeurs utiliser pour la température actuelle et définie, le chauffage, l'antigel et les décimales (0–3), lorsque le modèle expose plusieurs valeurs. À utiliser avec l'installateur. |

## Délais et seuils

- Lecture mise à jour à des intervalles entre **10 et 300 secondes** (par défaut 15), surtout pendant que vous utilisez le tableau de bord, pour contenir le quota du fabricant.
- État plus ancien qu'environ **10 minutes** : traité comme non frais, commandes bloquées jusqu'à ce qu'une nouvelle lecture arrive.
- Des notes en bas d'onglet signalent des données anciennes, une inaccessibilité ou des fonctions non prises en charge.

## Vérification du fonctionnement

1. **Test de connexion** ou **Test de lecture** réussis.
2. L'onglet Thermostat affiche l'ambiante et la température définie cohérentes avec l'application officielle.
3. **−** et **+** changent la température définie et la nouvelle valeur se reflète aussi dans l'application officielle.
4. Le mode et l'allumage, s'ils sont présents, répondent.

## Limites et hors ligne

- À quota épuisé ou plan expiré, les lectures et les commandes s'arrêtent jusqu'à ce que le plan soit renouvelé ; le projet de réserve ne garantit pas un quota indépendant.
- Les fonctions et les échelles de température dépendent du modèle : si le thermostat n'expose pas de température réglable ou de mode, les boutons restent désactivés avec un message explicite.
- Si le service est inaccessible, l'onglet affiche le dernier état comme non mis à jour ou l'erreur du fabricant ; le thermostat continue en local et depuis l'application officielle.

## Sécurité et confidentialité

Saisissez les données de connexion uniquement dans Home Control et sur le portail officiel du fabricant ; ne les partagez pas avec les membres de la famille ou les installateurs. Celui qui les possède peut accéder aux appareils du compte. Le mot de passe de l'application n'est pas nécessaire et ne doit pas être saisi.

## Problèmes courants

- **Thermostat non détecté :** vérifiez qu'il apparaît dans l'application officielle et que la région et le centre de données coïncident.
- **Lecture réussie mais commandes bloquées :** état non frais, interrupteur **Commandes du thermostat** éteint ou fonction non exposée par le modèle.
- **Tout arrêté du jour au lendemain :** possible quota ou plan du fabricant expiré ; vérifiez l'indicateur de quota et le portail officiel.
- **Températures incohérentes :** vérifiez avec l'installateur la configuration des températures affichées dans le détail.
