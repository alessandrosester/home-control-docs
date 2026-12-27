---
title: "Tablette murale et batterie"
description: "Recharge contrôlée de la tablette via une prise intelligente, seuils, minuteur de sécurité, alerte de batterie faible, historique et utilisation comme panneau mural."
sidebar_position: 6
---

# Tablette murale et batterie

Une tablette toujours branchée au chargeur reste à 100 % pendant des mois, et la batterie en souffre. Si le plugin prises est actif pour votre maison, l'onglet **Shelly** des paramètres (uniquement sur tablette, pas sur téléphone) allume et éteint le chargeur via une **prise intelligente**, en fonction du pourcentage de batterie.

La fonction travaille aussi écran éteint, tant qu'Android autorise le service en arrière-plan (vous verrez une notification permanente discrète qui l'indique). La clé du service prises reste du côté Web de la maison, pas sur la tablette.

## Optimisation de la recharge

| Contrôle | Valeurs (par défaut) | Effet |
|---|---|---|
| ☑ **Optimiser la recharge de la batterie sur cette tablette** | Désactivé par défaut | Active le contrôle périodique et la prise. À l'activation, il peut demander l'autorisation de notifications. |
| Bouton **« Ouvrir la gestion de la batterie Android »** | — | Ouvre les paramètres Android de l'application pour autoriser l'activité en arrière-plan. Autre possibilité : Paramètres Android › Applications › Home Control › Batterie. |
| Menu **Prise associée (une seule)** | Liste des prises | La prise qui alimente le chargeur de la tablette. |
| Bouton **« Rechercher les appareils depuis le compte Shelly Web »** | — | Liste les prises disponibles avec nom et modèle. Si quelque chose manque, l'erreur indique les solutions (accès Google, PIN déverrouillé, clé configurée sur le Web). |
| Bouton **« Réassocier la prise »** | — | Prépare une nouvelle autorisation limitée à la prise choisie, appliquée à l'appui sur « Enregistrer » (il faut un accès Google actif dans le tableau de bord). À utiliser si la session de la prise a expiré. |
| **Rallumer à (%)** | 20–70 (40) | Sous ce seuil, la prise se rallume et la tablette se recharge. |
| **Éteindre à (%)** | 50–95 (80) | Au-dessus de ce seuil, la prise s'éteint. Les deux seuils doivent être distants d'au moins **15 points**. |
| **Vérifier toutes les (min)** | 5–30 (10) | Toutes les combien de minutes l'application vérifie la batterie. |
| **Minuteur de sécurité Plug (min)** | 30–180 (120) | Si la tablette ou le réseau ne répondent pas, la prise se rallume dans ce délai, de sorte que la tablette ne reste pas déchargée. Le minuteur se renouvelle à chaque contrôle au-dessus du seuil minimum. |

Le cadre d'état affiche la batterie actuelle, le dernier contrôle (ou « Aucun contrôle effectué »), le résultat (alimentation activée ou suspendue, minuteur renouvelé, plugin suspendu avec alimentation allumée, alertes de rétablissement) et un rappel de sécurité.

À l'enregistrement avec la fonction active, l'application vérifie le modèle de la prise et l'état du service : les erreurs sont guidées (accès Google, PIN, connexion, modèle non adapté, plugin à réactiver sur le Web, prise à sélectionner). Si vous désactivez la fonction pendant que la prise est éteinte, l'application la rallume ; si le rétablissement n'est pas confirmé, elle vous avertit de la rallumer manuellement.

:::warning
N'utilisez que la prise et le chargeur prévus pour la tablette, vérifiez que le minuteur de sécurité est réglé et ne confiez pas à cette fonction des charges critiques autres que la tablette.
:::

## Alerte de batterie faible

| Contrôle | Valeurs | Effet |
|---|---|---|
| Champ **Envoyer un push sous (%)** | 1–100 | Sous ce pourcentage, une alerte part vers les appareils autorisés pour les automatisations. |
| Bouton **« Tester l'envoi du push batterie »** | — | Envoie une notification d'essai sur le canal **Home Control · Alertes batterie tablette** et affiche le résultat. |

## Historique de la batterie et des prises

Section de support : registre des lectures et des commandes à la prise.

| Contrôle | Valeurs (par défaut) | Effet |
|---|---|---|
| ☑ **Activer le journal complet (lectures, commandes Shelly, erreurs)** | — | Enregistre l'activité en détail (à durée limitée lorsque le centre développeur est actif). |
| **Conserver le journal pendant (jours)** | 1–365 (30) | Pendant combien de temps l'historique reste sur la tablette. |
| Bouton **« Afficher le journal batterie / Shelly »** | — | Ouvre la fenêtre « Historique de recharge » avec les jours conservés. |
| Bouton **« Envoyer le journal par e-mail »** | — | Après confirmation, il envoie les 500 dernières lignes au destinataire configuré sur le Web ; il faut une adresse e-mail vérifiée et le PIN déverrouillé. |

## La tablette comme panneau mural

Pour l'utilisation murale, combinez ces paramètres (détails dans [Paramètres](./impostazioni.md) et [Utilisation quotidienne](./uso-quotidiano.md)) :

- **Économiseur d'écran avec horloge et météo** actif, avec authentification requise pour en sortir : qui passe voit l'heure et la météo, pas la maison.
- **Luminosité de repos** faible et opacité nocturne réduite, pour ne pas éclairer la pièce la nuit.
- **Inactivité avant le repos** courte, de sorte que le panneau revienne vite au repos.
- **Recharge optimisée** active, avec des seuils par exemple de 40 %–80 %, pour préserver la batterie dans le temps.
- Autorisation d'**activité en arrière-plan** accordée à Android, sinon le contrôle de la batterie et le pont caméras peuvent être suspendus par le système.
