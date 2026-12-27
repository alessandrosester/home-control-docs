---
title: "Plugin et associations des appareils"
description: "Activer les plugin depuis le catalogue et organiser les appareils associés dans les zones du tableau de bord."
sidebar_position: 2
---

# Plugin et associations des appareils

Un **plugin** connecte Home Control à un fabricant ou à un service, par exemple Shelly ou Dahua. L'**association** décide quels appareils déjà connectés apparaissent dans le tableau de bord, avec quel nom et dans quelle zone.

Ce sont deux choses différentes :

- activer un plugin ne connecte encore aucun appareil ;
- connecter le compte du fabricant n'affiche pas automatiquement tout dans le tableau de bord ;
- associer un appareil le rend visible et, lorsque c'est prévu, commandable ;
- retirer une association retire l'appareil de Home Control, mais ne l'efface pas de l'application du fabricant.

La configuration revient au **propriétaire** ou à l'**installateur autorisé**. L'utilisateur invité n'utilise que les appareils que le propriétaire lui a accordés.

## Catalogue Plugin

Dans **Paramètres → Plugin**, vous trouvez les fiches des cinq services connectables : Shelly, Smart Life / Tuya, Dahua, Simplya / Combivox et Levoit / VeSync. Chaque fiche affiche le nom, la description et le lien vers le site officiel du fabricant.

| Contrôle | Effet |
| --- | --- |
| Interrupteur **Actif/Inactif** sur une fiche | Active ou désactive la préférence pour ce fabricant dans le tableau de bord et les paramètres. |
| Lien **Site web** | Ouvre le site officiel du fabricant dans un nouvel onglet. |
| **Mettre à jour** | Relit la liste et l'état des plugin. |
| Menu **Appareil** de l'aperçu : Ordinateur / Tablette / Smartphone | Change la disposition simulée de l'aperçu du tableau de bord. |
| Menu **Profil** de l'aperçu : Actuel / Nouvel utilisateur | Affiche l'aperçu avec la maison actuelle ou comme la verrait une maison nouvelle et vide. |

:::note
L'application complète des préférences plugin est en déploiement progressif. Dans certaines installations, l'interrupteur enregistre la préférence et met à jour l'aperçu, mais les fiches déjà configurées peuvent rester visibles jusqu'à ce que le déploiement soit terminé : l'avis en haut de la page indique la situation. L'heure et la météo restent disponibles même sans plugin actifs.
:::

Désactiver un plugin **ne** déconnecte **pas** le compte du fabricant et **n'**efface **pas** les appareils. Pour déconnecter vraiment un fabricant, on utilise le bouton de déconnexion dans la fiche du service individuel, dans **Paramètres → Services**.

## Où s'ajoutent les appareils

Les nouveaux appareils s'ajoutent depuis les sections des services individuels, et non depuis la page des associations. En général, le parcours est toujours le même :

1. Activez le plugin depuis le catalogue, s'il n'est pas déjà actif.
2. Ouvrez la section du fabricant et suivez son guide de connexion intégré.
3. Connectez le compte officiel du fabricant en utilisant uniquement les données demandées sur cet écran.
4. Utilisez **Test de connexion**, lorsqu'il est présent : c'est une vérification en lecture seule et il ne commande rien.
5. Détectez les appareils et choisissez ceux à associer.
6. Donnez à chacun un nom reconnaissable et assignez-le à la bonne zone du tableau de bord.
7. Revenez dans le tableau de bord et vérifiez que l'état et les commandes répondent.

Les champs réservés n'affichent jamais la valeur déjà enregistrée : les laisser vides conserve la valeur précédente. Le bouton pour afficher ce que vous tapez ne révèle que le texte saisi à ce moment-là.

## Associations des appareils

Dans **Paramètres → Associations des appareils**, les appareils sont regroupés par zone, avec le nombre de chaque groupe. De là, on réorganise, on renomme, on déplace de zone ou on retire une association.

| Contrôle | Effet |
| --- | --- |
| Flèches **↑ ↓** du groupe | Déplacent tout le bloc de cette zone. Change aussi l'ordre dans le tableau de bord. |
| Flèches **↑ ↓** de l'appareil | Déplacent l'appareil dans sa zone. Il est aussi possible de le glisser. |
| **Modifier** | Ouvre la fenêtre de modification de l'appareil. |
| **Supprimer** | Retire l'association de Home Control, avec confirmation. L'appareil reste sur le service original du fabricant. |
| **Enregistrer l'ordre** | Enregistre l'ordre choisi pour les groupes et les appareils. |
| Ligne capteur climat : **Modifier** | Modifie le capteur associé à la fiche Horloge & météo. |
| Ligne capteur climat : **Supprimer** | Désassocie le capteur de Horloge & météo ; la fiche recommencera à utiliser la donnée météo externe. |

### Fenêtre Modifier l'appareil

| Contrôle | Effet |
| --- | --- |
| **Nom visible** (maximum 70 caractères) | Nom affiché dans le tableau de bord et sur la carte. Choisissez un nom clair, par exemple « Portail d'entrée ». |
| Menu **Zone du tableau de bord** | Décide dans quelle fiche l'appareil apparaît. Pour les capteurs sont aussi prévues les destinations spéciales « Portails → Petit box » et « Horloge & météo → Température et humidité ». Les lumières et la prise de la tablette ont une zone fixe. |
| Service et identifiant affichés | Informations en lecture seule : elles indiquent de quel fabricant provient l'appareil. Elles ne sont pas modifiables ici. |
| Menu **Caméra associée à l'impulsion** | Pour les portails et les portes basculantes : **Aucune caméra**, ou l'une des caméras disponibles à agrandir après une impulsion confirmée. |
| **Annuler** | Ferme sans enregistrer. |
| **Enregistrer les modifications** | Applique le nom, la zone et la caméra associée. |

## Conseils pratiques

- Donnez des noms brefs et sans ambiguïté : dans le tableau de bord et sur la carte, ils doivent se comprendre d'un coup d'œil, même pour un membre de la famille.
- N'associez que les appareils qui servent vraiment dans Home Control : moins de fiches, moins de confusion et moins d'autorisations à gérer.
- Après avoir déplacé un appareil de zone, contrôlez aussi les autorisations des utilisateurs invités : un appareil accordé reste accordé même s'il change de fiche.
- Si un appareil n'apparaît pas parmi ceux détectés, vérifiez-le d'abord dans l'application officielle du fabricant : il doit y être présent et accessible.
- Si une commande ne part pas, ne répétez pas tests et impulsions continuellement : contrôlez l'état, la connexion et les messages affichés.

## Problèmes courants

- **J'ai activé le plugin mais je ne vois pas d'appareils :** il manque la connexion du compte ou l'association des appareils individuels.
- **J'ai désactivé le plugin mais les fiches restent :** c'est l'effet du déploiement progressif décrit dans l'avis sur la page ; pour déconnecter le fabricant, utilisez la déconnexion dans sa fiche.
- **Un appareil est dans la mauvaise zone :** utilisez **Modifier** et changez la zone, puis enregistrez.
- **J'ai supprimé une association par erreur :** l'appareil existe encore dans l'application du fabricant ; réassociez-le depuis la section du service.
