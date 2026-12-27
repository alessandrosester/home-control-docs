---
title: "Paramètres généraux"
description: "Navigation des paramètres, thème, langue, autorisations, notifications, heure et météo, PIN et verrouillage pour inactivité."
sidebar_position: 1
---

# Paramètres généraux

Les paramètres servent à personnaliser la maison et son propre accès. Le **propriétaire** voit la configuration complète de la maison. L'**installateur autorisé** ne voit que la partie technique accordée. L'**utilisateur invité** n'entre pas dans les paramètres complets : il ne peut modifier que ses propres préférences personnelles, comme le thème, la langue et les notifications.

:::caution
Changer un paramètre de la maison peut concerner tous les utilisateurs de cette maison. Les préférences personnelles, en revanche, ne concernent que son propre compte ou appareil.
:::

## Comment se déplacer dans les paramètres

Touchez l'icône en forme d'engrenage pour ouvrir les paramètres. Dans les paramètres, vous trouvez **← Retour au tableau de bord** pour revenir à l'écran principal. Le menu peut être compressé avec le bouton prévu ; sur smartphone, il défile horizontalement.

| Groupe | Entrées | À quoi ça sert |
| --- | --- | --- |
| Généraux | Généraux, Plugin, Associations des appareils, Zones du tableau de bord, Sous-utilisateurs, Carte 2D | Organiser la maison, les appareils, les personnes et la carte. Sous-utilisateurs est réservée au propriétaire. |
| Avancés | Avancés, IA, Mouvements, Automatisations | Sécurité de l'accès, assistant IA, historique des mouvements et contrôles programmés. |
| Services | Shelly, Smart Life / Tuya, Dahua, Simplya / Combivox, Levoit / VeSync | Configurer les fabricants connectés. Seuls les services activés apparaissent. |
| Compte | Assistance, Documentation, Déconnexion / Quitter | Demander de l'aide, lire les guides et quitter. |

Chaque section a un titre et une description. Lorsqu'il est présent, le bouton **ⓘ** ouvre une explication ; **Fermer** la referme sans rien modifier.

## Onglet Généraux

La section Généraux est divisée en quatre onglets internes : **Paramètres de base**, **Autorisations**, **Notifications**, **Heure et Météo**.

### Paramètres de base

| Contrôle | Effet |
| --- | --- |
| Compte | Affiche l'adresse e-mail vérifiée avec laquelle vous êtes entré. Sert à contrôler que vous utilisez le bon compte. |
| **Quitter** | Ferme l'accès sur cet appareil. |
| **Nom de la maison** (maximum 50 caractères) | Nom avec lequel vous reconnaissez la maison. Ne change ni les appareils ni les autorisations. |
| **Nom du tableau de bord** (maximum 50 caractères) | Nom affiché sur l'écran principal. |
| **Rechargement automatique** (0–1440 minutes, par défaut 60) | Toutes les combien de minutes la page se recharge toute seule. **0** désactive le rechargement automatique. Une valeur basse met à jour plus souvent mais peut interrompre ce que vous regardez. |
| **Enregistrer** | Applique le nom de la maison, le nom du tableau de bord et le rechargement automatique. |
| Thème : **Sombre** | Apparence sombre toujours active. |
| Thème : **Clair** | Apparence claire toujours active. |
| Thème : **Automatique** | Suit l'apparence choisie sur l'appareil. |
| Thème : **Jour-Nuit** | Suit le lever et le coucher du soleil de la localité météo définie. |
| **Langue** | Choisissez entre Italiano, English, Français, Español et Deutsch. |
| **Enregistrer la langue** | Applique la langue choisie à votre interface. |
| Interrupteur communications marketing, si présent | Active ou désactive les communications facultatives. Ne concerne pas les notifications de sécurité de la maison. |
| **Appliquer** (notice d'information) | Enregistre le choix sur les communications facultatives. |

Si plusieurs maisons ou des maisons partagées sont actives, dans cet onglet peut apparaître la liste des maisons avec votre rôle et les boutons pour la configuration, les membres et le partage. Voir [Utilisateurs et partages](./utenti-e-condivisioni.md).

### Autorisations

Ici, vous contrôlez quels appareils peuvent rester autorisés pour votre compte. C'est un onglet important si vous avez changé de téléphone ou utilisé un ordinateur qui n'est pas le vôtre.

| Contrôle | Effet |
| --- | --- |
| Liste des appareils autorisés | Affiche le nom et le dernier accès de chaque appareil reconnu. |
| **Révoquer** sur un appareil | Retire l'autorisation à cet appareil : il devra être autorisé de nouveau. |
| **Nom de l'appareil** (maximum 80 caractères) | Nom reconnaissable pour l'appareil que vous utilisez, par exemple « Téléphone personnel ». |
| **Renommer** | Enregistre le nouveau nom de l'appareil actuel. |
| **Tout révoquer** (accès précédents) | Ferme les accès plus anciens listés dans la section dédiée. |
| Champ PIN de confirmation | Requis pour les actions sensibles : confirme que c'est bien vous qui demandez la modification. |
| **Mettre à jour** | Relit la liste des autorisations. |
| **Révoquer tous les accès** | Retire l'autorisation à tous les appareils. Utilisez-le si vous soupçonnez un accès qui n'est pas le vôtre ; puis rentrez seulement depuis les appareils de confiance. |
| État d'autorisation voiture et **Révoquer**, si présents | Affiche si l'accès depuis la voiture est actif ou expiré et permet de le révoquer avec confirmation. L'accès depuis la voiture est en préparation et ne doit pas être tenu pour disponible dans chaque installation. |

### Notifications

Les notifications sont personnelles : chaque utilisateur choisit ses propres catégories et autorise son propre téléphone.

| Contrôle | Effet |
| --- | --- |
| Interrupteur **Toutes** | Active ou désactive ensemble les catégories disponibles. Le compteur affiche combien sont actives sur le total. |
| **Personnes** | Alertes pour les mouvements classés comme personne. |
| **Véhicules** | Alertes pour les véhicules. |
| **Bicyclettes** | Alertes pour les bicyclettes. |
| **Animaux** | Alertes pour les animaux. |
| **Automatisations** | Résultats des contrôles programmés sur les portails et les portes basculantes. |
| **Batterie** | Alertes sur la batterie de la tablette de la maison. |
| **Mises à jour** | Alertes relatives aux mises à jour, lorsqu'elles sont disponibles. |
| **Réessayer** | Recharge les préférences si le chargement a échoué. |
| **Activer les notifications** | Autorise les notifications push sur cet appareil. Le téléphone peut demander une confirmation supplémentaire. |
| **Désactiver** | Cesse d'envoyer des notifications push à cet appareil. L'historique reste consultable. |
| **Envoyer un test** | Envoie une notification de test pour vérifier qu'elle arrive. |
| **Test** sur un appareil enregistré | Envoie le test uniquement à cet appareil. |
| **Révoquer** sur un appareil enregistré | Cet appareil ne recevra plus de notifications push. |

La livraison n'est pas garantie en temps réel : le réseau, l'économie d'énergie et les autorisations du téléphone peuvent la retarder. Les notifications ne remplacent pas une alarme.

### Heure et Météo

| Contrôle | Effet |
| --- | --- |
| **Fuseau horaire** | Fuseau utilisé pour l'heure et les horaires de la maison. Laissez celui proposé si la maison est en Italie. |
| **Format de l'heure : 24 heures / 12 heures** | Choisit comment l'heure est affichée dans la fiche Horloge & météo. |
| **Localité météo** (maximum 75 caractères) | Ville ou localité pour laquelle afficher la météo. Sans localité, la météo reste non configurée. |
| **Source météo** | Choisit entre les deux sources proposées : conditions actuelles ou prévisions, selon l'étiquette affichée. |
| Encadré **Capteur climat** | Affiche le capteur de température et d'humidité associé, ou indique qu'il n'y en a pas. Le capteur s'associe depuis la section Shelly. |
| **Enregistrer** | Applique le fuseau horaire, le format de l'heure, la localité et la source météo. |
| **Test** | Vérifie la localité et affiche la température relevée, ainsi vous contrôlez que vous avez écrit la bonne localité. |

Si un capteur climat est associé dans la maison, la température et l'humidité réelles du capteur remplacent la donnée externe ; la condition météo reste celle de la source choisie. La météo externe est une estimation pour la localité, pas une mesure dans la maison.

## PIN et verrouillage pour inactivité {#pin-lock}

Après l'accès avec le compte Google, la maison est protégée par un **PIN de 6 chiffres**. La première fois, vous le créez et le confirmez ; ensuite, vous le saisissez pour déverrouiller. Qui avait un PIN plus court est guidé pour le remplacer par un PIN de 6 chiffres.

| Contrôle | Effet |
| --- | --- |
| Pavé numérique 0–9 | Saisit les chiffres du PIN à l'écran. |
| Effacer / retour arrière | Corrige le dernier chiffre saisi. |
| Afficher/masquer le PIN | Affiche ou masque les chiffres pendant que vous les tapez. Ne l'utilisez que si personne ne regarde l'écran. |
| Interrupteur **Verrouillage automatique pour inactivité** | S'il est actif, après le temps choisi, le tableau de bord se verrouille et demande de nouveau le PIN. |
| **Secondes d'inactivité** (15–86400) | Temps sans activité avant le verrouillage. Des valeurs basses protègent davantage mais demandent le PIN plus souvent. |
| Interrupteur **Déverrouillage à la réouverture** | Retient l'appareil à la réouverture. Requiert une confirmation avec PIN pour l'activer et n'est pas compatible avec le verrouillage pour inactivité. Ne l'activez que sur des appareils personnels. |
| **Enregistrer** | Applique les choix sur le verrouillage. |
| **Changement de PIN** : PIN actuel, nouveau PIN, confirmation | Remplace le PIN. Tous les champs sont de 6 chiffres. |
| **Changer le PIN** | Confirme le changement. À partir de ce moment, seul le nouveau PIN est valable. |

Ne partagez pas le PIN en dehors des personnes autorisées : c'est une clé de la maison. Si vous pensez qu'il a été diffusé, changez-le et revérifiez les appareils autorisés et les utilisateurs invités.

## Problèmes courants

- **Je ne vois pas une entrée de menu :** cela peut dépendre du rôle, d'un plugin non actif ou d'une fonction non activée dans cette installation.
- **Les notifications n'arrivent pas :** contrôlez les interrupteurs de catégorie, l'autorisation push sur cet appareil, les autorisations de notification du téléphone et testez avec **Envoyer un test**.
- **La météo est vide :** définissez la localité, appuyez sur **Test**, puis **Enregistrer**.
- **Le tableau de bord se verrouille trop souvent :** augmentez les secondes d'inactivité, sans désactiver la protection sur les appareils partagés.
