---
title: "Zones du tableau de bord et carte 2D"
description: "Personnaliser les noms, icônes et couleurs des zones et configurer la carte de la maison avec les repères des appareils."
sidebar_position: 3
---

# Zones du tableau de bord et carte 2D

Home Control organise la maison par **zones**, et non par pièces : Portails, Portes basculantes, Thermostat, Caméras, Alarme antivol, Lumières, Autres appareils et Horloge & météo. Chaque zone est une fiche du tableau de bord ; une fiche n'apparaît que si elle contient des appareils. La **carte 2D** affiche les mêmes appareils comme repères sur un plan ou sur un schéma neutre.

Ce sont le **propriétaire** ou l'**installateur autorisé** qui configurent les zones et la carte. L'utilisateur invité ne voit la carte que si elle est partagée et seulement avec les appareils qui lui sont accordés ; depuis la carte, il n'obtient pas de nouvelles commandes.

## Zones du tableau de bord

Dans **Paramètres → Zones du tableau de bord**, vous personnalisez chaque zone, y compris Horloge & météo.

| Contrôle | Effet |
| --- | --- |
| **Nom de la zone** (maximum 40 caractères) | Nom de la fiche dans le tableau de bord et dans la légende de la carte. |
| Menu **Icône** | Icône de la zone. Options : Portail, Garage, Bouclier, Thermomètre, Caméra, Ampoule, Maison, Prise, Horloge, Wi-Fi, Engrenage, Réglages, Liste, Téléphone, Autre. |
| **Couleur sur la carte** | Couleur des icônes des appareils de cette zone sur la carte. |
| **Automatique** | Revient à la couleur automatique pour cette zone. |
| **Enregistrer les zones** | Applique les noms, icônes et couleurs de toutes les zones. |
| **Réinitialiser les noms, icônes et couleurs** | Ramène les zones aux valeurs par défaut, avec confirmation. Ne touche ni aux appareils ni aux associations. |

L'ordre des fiches dans le tableau de bord se change avec **Réorganiser** sur l'écran principal : poignée de glissement ou flèches ‹ › pour déplacer une fiche même entre les pages ; les modifications s'enregistrent automatiquement et **Terminé** ferme le mode. L'ordre des appareils dans une zone se change en revanche dans [Associations des appareils](./plugin-e-associazioni.md).

## Configuration de la carte 2D

Dans **Paramètres → Carte 2D**, vous décidez si la carte est active, quel fond utiliser et où se trouvent les repères.

| Contrôle | Effet |
| --- | --- |
| Interrupteur **Activer la carte** | Affiche ou masque la carte et son bouton d'ouverture. |
| Interrupteur **Partager le fond avec les invités** | S'il est actif, les invités voient aussi l'image de fond. S'il est éteint, ils ne voient que les repères. Le partage avec les utilisateurs délégués est en déploiement progressif. |
| **Charger une image** | Charge le plan comme fond (image, maximum 8 MB). Remplacer l'image remet à zéro les positions des repères, avec confirmation. |
| **Réinitialiser le schéma/la grille** | Revient au schéma neutre par défaut, sans plan réel. |
| **Positionner les portails suggérés** | Propose des positions initiales pour les portails, à corriger ensuite à la main. |
| **Aperçu** | Affiche comment la carte apparaîtra, avant d'enregistrer. |
| Menu **Appareil à positionner** | Liste les appareils avec leur zone et indique lesquels sont déjà positionnés. |
| Bouton cadenas | L'éditeur démarre **verrouillé** pour éviter les déplacements accidentels : le cadenas déverrouille ou reverrouille les modifications. |
| Toucher sur la carte (éditeur déverrouillé) | Positionne ou déplace le repère de l'appareil sélectionné à l'endroit touché. |
| **+ Zoom / − Zoom / Centrer** | Agrandissent, réduisent ou réinitialisent le cadrage pendant la modification. |
| **Retirer** | Retire la position de l'appareil sélectionné. L'appareil reste dans le tableau de bord. |
| Liste des appareils avec **Supprimer** | Affiche qui est positionné et qui ne l'est pas ; **Supprimer** retire la position individuelle. |
| Compteur d'appareils positionnés | Indique combien d'appareils ont un repère sur le total. |
| **Enregistrer la carte** | Enregistre le fond, les interrupteurs et les positions. |

### Parcours conseillé

1. Activez **Activer la carte**.
2. Choisissez le fond : plan chargé ou schéma neutre.
3. Si vous avez des portails, essayez **Positionner les portails suggérés** comme point de départ.
4. Déverrouillez l'éditeur avec le cadenas.
5. Pour chaque appareil : sélectionnez-le dans le menu et touchez le bon endroit sur la carte.
6. Contrôlez le compteur et utilisez **Aperçu**.
7. Appuyez sur **Enregistrer la carte** et reverrouillez l'éditeur.

## Utiliser la carte

La carte s'ouvre depuis le bouton carte en haut ou en bas, ou en touchant le nom de la maison sur ordinateur.

| Contrôle | Effet |
| --- | --- |
| **+** et **−** | Zoom avant et arrière. Le geste à deux doigts fonctionne aussi. |
| **Centrer** | Réinitialise le cadrage initial. |
| Glissement | Déplace la vue sur la carte. |
| **Légende** | Ouvre la liste des zones présentes avec icône et couleur ; **✕** la ferme. |
| Toucher sur un repère | Ouvre le panneau de l'appareil avec les mêmes contrôles que le tableau de bord : impulsion portail ou porte basculante, lumières, thermostat, purificateur, prise tablette, capteur climat en lecture seule, fiche alarme antivol avec **Historique**, caméra individuelle. |
| **✕** du panneau | Ferme le panneau de l'appareil et revient à la carte. |
| **✕** de la carte | Ferme la carte et revient au tableau de bord. |

Après une impulsion donnée depuis la carte, si une caméra est associée à l'appareil, celle-ci est affichée en aperçu temporisé avec compte à rebours et bouton **✕ Fermer**, comme dans le tableau de bord.

## Confidentialité et conseils

- Un plan réel révèle la disposition de la maison : ne le chargez que si nécessaire et envisagez le schéma neutre, surtout pour les installations de démonstration.
- Ne partagez pas le fond avec les invités sans raison : les repères suffisent pour utiliser les commandes accordées.
- Les appareils de plugin désactivés ou non accordés à un utilisateur n'apparaissent pas sur sa carte ou ne sont pas commandables depuis celle-ci.
- Si vous remplacez le fond, préparez-vous à repositionner tous les repères : les anciennes positions sont remises à zéro.

## Problèmes courants

- **Je n'arrive pas à déplacer un repère :** l'éditeur est verrouillé ; déverrouillez-le avec le cadenas.
- **Un appareil n'est pas dans le menu :** il doit d'abord être associé dans le tableau de bord ; contrôlez [Plugin et associations](./plugin-e-associazioni.md).
- **La carte ne s'ouvre pas :** vérifiez que **Activer la carte** est actif et que vous avez enregistré.
- **Un invité voit les repères mais pas le fond :** c'est l'effet voulu de l'interrupteur **Partager le fond avec les invités** éteint.
