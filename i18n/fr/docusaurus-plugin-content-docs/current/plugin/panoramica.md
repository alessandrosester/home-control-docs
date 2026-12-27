---
title: "Vue d'ensemble des plugins"
description: "Les cinq plugins actifs de Home Control, comment les activer, compatibilité et comportement sans connexion."
sidebar_position: 1
---

# Vue d'ensemble des plugins

Home Control réunit dans un unique tableau de bord des appareils de fabricants différents. Chaque fabricant se connecte via un **plugin** : vous activez le plugin, connectez le compte officiel du fabricant et associez les appareils que vous voulez voir et commander.

Connecter un fabricant est une opération du **propriétaire** ou de l'**installateur autorisé**. L'**utilisateur** quotidien utilise les commandes dans le tableau de bord ; l'utilisateur invité ne voit que ce que le propriétaire lui a accordé.

## Les cinq plugins actifs

| Plugin | À quoi ça sert | Page |
| --- | --- | --- |
| **Shelly** | Portails et portes basculantes à impulsion, lumières, capteur de contact, capteur de température et d'humidité, prise de la tablette en lecture seule. | [Shelly](./shelly.md) |
| **Smart Life / Tuya** | Thermostats : température, mode automatique/manuel, allumage où il est pris en charge. | [Smart Life / Tuya](./smart-life-tuya.md) |
| **Dahua** | Caméras de l'enregistreur de la maison, événements de mouvement et enregistrements lorsqu'ils sont disponibles. | [Dahua](./dahua.md) |
| **Simplya / Combivox** | État de l'antivol en lecture seule, déduit des notifications. Ne commande pas la centrale. | [Simplya / Combivox](./simplya-combivox.md) |
| **Levoit / VeSync** | Purificateurs d'air : état, qualité de l'air, filtre et commandes principales. | [Levoit / VeSync](./levoit-vesync.md) |

À côté des plugins, il y a des services transversaux — météo, notifications, carte, batterie de la tablette, accès avec un compte Google — décrits dans [Météo et services](./meteo-e-servizi.md). Pour voir les caméras depuis le navigateur de l'ordinateur de la maison, il faut l'[extension de navigateur](./estensione-browser.md).

**Google Home n'est pas disponible** : il n'est pas possible de commander les appareils de Home Control via Google Home ou l'Assistant Google. L'accès avec un compte Google est en revanche actif et sert uniquement à entrer dans Home Control.

## Comment activer un plugin

1. Dans **Paramètres → Plugin**, activez l'interrupteur du fabricant.
2. Ouvrez la section du fabricant dans **Paramètres → Services** et lisez le guide de connexion intégré.
3. Préparez les appareils dans l'application officielle du fabricant : ils doivent être présents et fonctionnels là avant de les connecter ici.
4. Connectez le compte officiel du fabricant en saisissant uniquement les données requises dans l'écran de Home Control.
5. Effectuez le **Test de connexion**, lorsqu'il est présent : c'est une vérification en lecture seule.
6. Détectez les appareils, choisissez ceux à associer, donnez-leur un nom clair et attribuez-les à la bonne zone.
7. Revenez au tableau de bord et vérifiez l'état et les commandes.

| Commande | Effet |
| --- | --- |
| Interrupteur **Actif/Inactif** sur la carte du plugin | Active ou désactive la préférence pour ce fabricant. |
| Lien **Site web** | Ouvre le site officiel du fabricant. |
| **Actualiser** | Relit la liste et l'état des plugins. |
| Menus **Appareil** et **Profil** de l'aperçu | Simulent le tableau de bord sur Bureau, Tablette ou Smartphone, avec le profil actuel ou comme nouvelle maison. |
| **Test de connexion** dans l'onglet du service | Vérifie en lecture seule que la connexion fonctionne ; ne commande rien. |
| **Déconnecter / Se déconnecter** dans l'onglet du service | Retire vraiment la connexion avec le fabricant. |
| **Détecter les appareils** et **Choisir** | Listent les appareils du compte et préremplissent l'association de celui choisi. |
| **Associer** | Rend l'appareil visible dans le tableau de bord, dans la zone choisie. |

:::note
L'application complète des préférences des plugins est en déploiement progressif : dans certaines installations, l'interrupteur enregistre la préférence et met à jour l'aperçu, mais les onglets déjà configurés peuvent rester visibles. Désactiver un plugin ne déconnecte pas le compte et n'efface pas les appareils ; pour déconnecter, utilisez la déconnexion dans l'onglet du service. L'heure et la météo restent disponibles même sans plugin.
:::

## Compatibilité : ce qui est confirmé et ce qui ne l'est pas

La compatibilité dépend du modèle, des fonctions exposées par l'appareil et du plan du compte du fabricant. C'est pourquoi nous distinguons trois niveaux :

- **Confirmé** : fonctions décrites dans les pages des plugins et vérifiées dans l'utilisation réelle de l'installation.
- **Pris en charge en principe** : appareils du même fabricant déjà présents dans l'application officielle et détectés par Home Control ; les fonctions disponibles dépendent du modèle et peuvent être partielles.
- **Non vérifié** : modèles, fonctions ou voies d'accès jamais essayés sur du matériel réel. Ne les considérez pas comme fonctionnels tant qu'ils ne sont pas annoncés ou essayés sur votre installation.

Règles pratiques :

- Si une fonction n'est pas exposée par l'appareil (par exemple un mode du thermostat), le bouton correspondant reste désactivé ou absent, avec un message explicite.
- Les caméras génériques d'autres marques ne sont pas une compatibilité active : les caméras gérées sont les canaux de l'enregistreur Dahua configuré.
- Certaines connexions utilisent des services du fabricant avec des quotas ou des échéances : à quota épuisé, les lectures et les commandes s'arrêtent jusqu'à ce que le plan soit renouvelé.
- Avant d'acheter un appareil pour Home Control, vérifiez qu'il fonctionne dans l'application officielle du fabricant et demandez confirmation à l'installateur.

## Si quelque chose est hors ligne

Home Control n'invente pas les états : si un service est inaccessible ou si une donnée est ancienne, il le déclare et désactive les commandes jusqu'à ce que la lecture soit de nouveau fiable.

| Situation | Effet visible | Ce qui continue de fonctionner |
| --- | --- | --- |
| Service du fabricant inaccessible | États non mis à jour, commandes désactivées ou erreurs explicites. | Appareils avec commandes locales et application du fabricant. |
| Enregistreur de caméras éteint ou hors réseau | Canaux non disponibles avec bouton **Réessayer** ; historique précédent consultable. | Autres plugins ; enregistrement local si l'enregistreur est allumé. |
| Tablette de la maison éteinte ou déchargée | Pas d'images à distance des caméras, contrôles programmés non vérifiables, analyse locale arrêtée. | Tableau de bord local et commandes via les services des fabricants. |
| Téléphone qui transfère les notifications antivol éteint | État antivol figé au dernier événement connu. | Centrale antivol et son application, en autonomie. |
| Plugin désactivé depuis le catalogue | Préférence enregistrée ; effet visuel selon le déploiement progressif. | Connexion au fabricant, jusqu'à ce que vous utilisiez **Déconnecter**. |
| Service déconnecté dans son onglet | Lectures et commandes de ce fabricant arrêtées jusqu'à ce que vous reconnectiez. | Appareils avec application et commandes locales du fabricant. |

## Sécurité générale

- Saisissez les données d'accès aux fabricants uniquement dans les écrans de Home Control ou dans les applications officielles, jamais dans un chat ou un e-mail.
- Où c'est possible, utilisez des comptes dédiés avec des autorisations minimales, par exemple la visualisation seule pour les caméras.
- Les champs confidentiels ne réaffichent pas la valeur enregistrée : vide signifie « conserver la précédente ».
- Si vous soupçonnez qu'une donnée d'accès a été diffusée, changez-la depuis le portail officiel du fabricant et reconnectez le service.
