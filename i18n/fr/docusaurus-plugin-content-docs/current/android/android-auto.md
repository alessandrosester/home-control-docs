---
title: "Android Auto"
description: "Autoriser les portails et les portes basculantes en voiture si la fonction est active, durées, PIN, révocation et utilisation sûre au volant."
sidebar_position: 8
---

# Android Auto

:::info
Android Auto n'est disponible que **si c'est actif pour votre maison/appareil** et pour les appareils que vous avez autorisés. Si vous ne voyez pas la section dans l'application ou en voiture, la fonction n'est pas active pour vous : demandez à l'administrateur de la maison.
:::

Avec Android Auto, vous pouvez donner une impulsion aux portails et aux portes basculantes autorisés depuis l'écran de la voiture, sans prendre le téléphone en main. L'autorisation se donne depuis le téléphone, elle est limitée aux appareils choisis, elle a une expiration et peut être révoquée à tout moment.

## Autoriser depuis le téléphone

La section **Android Auto · IoT** se trouve dans [Paramètres](./impostazioni.md) › Général (elle apparaît avec le plugin prises actif pour la maison). L'état est écrit en clair : autorisation enregistrée avec la durée accordée, non autorisé, ou autorisation précédente en attente de vérification avec le compte actuel.

| Contrôle | Valeurs / effet |
|---|---|
| Menu **Expiration de la nouvelle autorisation** | **90 jours · 180 jours · 365 jours (1 an) · 730 jours (2 ans) · Jamais (sans expiration)**. « Enregistrer » mémorise seulement le choix : pour changer l'expiration déjà active, il faut réautoriser avec le PIN. Préférez une durée limitée à « Jamais ». |
| Bouton **« Autoriser / renouveler Android Auto »** | Ouvre la fenêtre **« Appareils Android Auto »** : cases à choix multiple avec nom et groupe (Portails/Portes basculantes) ; **Annuler**/**Continuer** (il faut au moins un appareil). |
| Fenêtre **« Autoriser Android Auto »** | Récapitulatif de la durée et champ **PIN de la maison** à 6 chiffres, masqué et **non enregistré** : il est vérifié une fois sur le téléphone. **Annuler**/**Autoriser**. |
| Bouton **« Révoquer Android Auto »** | Révocation immédiate de l'autorisation. Si la révocation n'est pas confirmée, réessayez ou utilisez le côté Web. |

Règles importantes :

- Une **nouvelle autorisation remplace la précédente** : revérifiez toujours la liste des appareils.
- La révocation est aussi possible depuis les paramètres Général du côté Web.
- La **déconnexion Google révoque** l'autorisation.
- Faites l'autorisation et la révocation **véhicule arrêté**, jamais en roulant.
- N'autorisez que les appareils nécessaires.

Si votre maison est **partagée/déléguée** et que la fonction est active pour vous, l'autorisation ouverte du côté Web fonctionne de façon similaire mais avec une durée fixe de **90 jours** et un PIN de 4 ou 6 chiffres, avec confirmation explicite.

## En voiture

L'écran en voiture affiche une grille simple :

| Élément | Effet |
|---|---|
| Titre **Home Control** et bouton **actualiser** | Recharge la liste et les états. |
| Étiquettes **Portails** / **Portes basculantes** | Regroupent les appareils autorisés. |
| Cadre d'un appareil | Toucher = impulsion de commande, avec retour visuel d'acceptation. Une deuxième impulsion n'est pas mise en file : attendez le résultat avant de toucher à nouveau. |
| Cadre **Alarme antivol** | Affiche l'état : Activée, Désactivée, Alarme détectée, État non actualisé, État inconnu. Il n'apparaît pas pour les accès délégués. C'est une lecture d'état, pas une commande d'activation. |
| Bouton **« Autres »** avec indicateur de page | Passe à l'écran suivant lorsque les appareils ne tiennent pas sur un seul. |
| Bouton **« Réessayer »** | Apparaît en cas d'erreur de connexion. |

Messages possibles : « Aucun portail ni porte basculante autorisé. Renouvelez l'autorisation depuis le téléphone. », « Autorisez Android Auto sur le téléphone… », « Connexion non disponible. Vérifiez le réseau et le WEB. ».

## Sécurité au volant

- En roulant, n'utilisez que les cadres essentiels, avec des touchers brefs ; pour tout le reste, arrêtez-vous.
- « Commande acceptée » signifie que l'impulsion est partie, pas que le portail est fermé : sans capteur physique, il n'y a pas de confirmation de position. Vérifiez toujours visuellement.
- Si vous changez de téléphone ou le cédez, révoquez immédiatement l'autorisation depuis le téléphone ou le Web.
