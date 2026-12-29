---
title: "Premier démarrage et connexion à la maison"
description: "Accès au logement avec Gmail et un code PIN"
sidebar_position: 2
---

# Premier démarrage et connexion à la maison

:::note
Home Control Web 1.7.38 · Android 1.3.16
:::

## 1. Accès au logement

Sur Android, ouvrez l’adresse Web de l’installation dans le navigateur et choisissez **Ouvrir l’app Android**. Vérifiez le logement avant de confirmer. Le lien identifie l’installation sans accorder d’accès.

Vérifiez que l’adresse affichée correspond à celle du propriétaire. Touchez **Continuer** uniquement si elles correspondent. Sinon, annulez et vérifiez le lien.

## 2. Accès Google

Après la connexion, un écran plein écran guide l'accès avec le compte Google autorisé pour la maison.

| Bouton | Effet |
|---|---|
| **« Ouvrir Google dans le navigateur »** | Ouvre le navigateur externe de l'appareil pour se connecter avec le compte Google autorisé et appuyer sur « Autoriser Home Control Android ». La demande expire après **5 minutes** : si elle expire, répétez la procédure. |
| **« J'ai autorisé · Vérifier l'accès »** | N'apparaît qu'avec une demande en cours : contrôle si l'autorisation a été donnée et active la session dans le tableau de bord. |
| **« Réglages »** | Ouvre les réglages techniques de l'application ; n'apparaît que si votre rôle/appareil le permet. |

Les messages à l'écran guident chaque phase : préparation, attente de l'autorisation, vérification en cours, session en cours d'activation, demande expirée, réseau absent, maison qui ne répond pas. Si un navigateur manque sur l'appareil, l'application le signale. En cas d'erreur d'accès refusé, vérifiez que vous utilisez le bon compte Google et que l'adresse de la maison est bien l'adresse sécurisée fournie par l'administrateur.

## 3. Code PIN de la maison et biométrie

Connectez-vous avec le compte Google correspondant à l’adresse Gmail autorisée et saisissez le PIN du logement. Demandez-le en privé au propriétaire. Si vous avez accès à plusieurs logements, sélectionnez le bon avant de saisir le PIN.

Dans les paramètres de l’application, activez le déverrouillage biométrique pour ce compte, ce logement et cet appareil. Android accepte les données biométriques enregistrées sur l’appareil. Sur un téléphone partagé, utilisez le PIN si d’autres personnes ont enregistré leurs empreintes. Après modification du PIN ou des empreintes, une nouvelle activation peut être nécessaire.

Conseils pratiques :

- Protégez le compte Google avec la validation en deux étapes : le compte Google et le code PIN sont les clés de la maison.
- Si vous cédez ou perdez l'appareil, faites révoquer l'accès et les autorisations côté Web.

## 4. Si le réseau n'est pas disponible

Sans réseau, un écran bloquant **« Réseau indisponible »** apparaît et explique le problème (vérifiez le Wi-Fi ou les données mobiles ; la reconnexion est automatique).

| Bouton | Effet |
|---|---|
| **« Réessayer »** | Retente immédiatement la connexion. |
| **« Réglages »** | Ouvre les réglages techniques, si le rôle/appareil le permet. |

Les contrôles du tableau de bord restent bloqués jusqu'au retour du réseau, pour éviter des commandes « dans le vide ». Des variantes de message signalent une connexion en cours ou une maison lente, avec nouvel essai automatique.
