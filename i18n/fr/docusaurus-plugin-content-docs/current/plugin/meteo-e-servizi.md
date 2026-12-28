---
title: "Météo et services transversaux"
description: "Horloge et météo, notifications push et e-mail, carte, batterie de la tablette et accès avec un compte Google."
sidebar_position: 7
---

# Météo et services transversaux

Outre les cinq plugins, Home Control comprend des services qui traversent toute la maison : horloge et météo, notifications, carte, contrôle de la batterie de la tablette et accès avec un compte Google. Certains fonctionnent sans aucun plugin ; d'autres nécessitent la tablette de la maison ou la configuration du propriétaire.

## Horloge et météo

**Actif même sans plugin.** L'onglet **Horloge & météo** affiche l'heure, la date, la condition météorologique, la température et la localité. Si un capteur Shelly de température et d'humidité est associé, les valeurs réelles dans la maison remplacent la donnée externe et la batterie du capteur est également affichée ; la condition météorologique reste celle de la source choisie.

Configure le **propriétaire** (localité et source), avec l'installateur si le capteur local est présent.

| Commande | Effet |
| --- | --- |
| **Fuseau horaire** | Fuseau utilisé pour l'heure et les horaires de la maison. |
| **Format de l'heure** : 24 heures / 12 heures | Comment l'heure est affichée. |
| **Localité météo** | Ville ou localité pour la météo. Sans localité, la météo reste non configurée. |
| **Source météo** | Conditions actuelles ou prévisions, selon l'étiquette affichée. |
| **Enregistrer** | Applique les choix. |
| **Tester** | Vérifie la localité et affiche la température relevée. |
| **↻ Actualiser la météo** dans l'onglet | Relit immédiatement la météo. |

Délais : l'horloge se met à jour chaque seconde, la météo environ toutes les **30 minutes**, le capteur local environ chaque **minute**. La météo externe est une estimation pour la localité, pas une mesure dans la maison. Si la source est inaccessible, l'heure et la date restent et la température peut être absente ou précédente.

## Notifications push et e-mail

**Actives** pour les appareils autorisés. Elles avertissent sur les mouvements des caméras par catégorie, les résultats des automatisations, la batterie de la tablette, l'antivol et les mises à jour, selon les préférences personnelles. Les e-mails récapitulatifs concernent les automatisations programmées et nécessitent le courrier sortant configuré par le propriétaire.

Chaque utilisateur autorise son propre téléphone et choisit ses propres catégories ; le propriétaire configure les catégories générales, le courrier et les appareils.

| Commande | Effet |
| --- | --- |
| Interrupteur **Toutes** avec compteur | Active ou désactive ensemble les catégories disponibles. |
| Interrupteurs **Personnes, Véhicules, Vélos, Animaux, Automatisations, Batterie, Mises à jour** | Choix personnel pour chaque catégorie. |
| **Activer les notifications** | Autorise les notifications push sur cet appareil. |
| **Désactiver** | Cesse d'envoyer des push à cet appareil ; l'historique reste. |
| **Envoyer un test** et **Tester** par appareil | Vérifient que la notification arrive. |
| **Révoquer** par appareil | Cet appareil ne reçoit plus de push. |
| **Intervalle global des notifications push** 0–120 secondes (par défaut 10) | Après la première notification de mouvement, les suivantes au même destinataire sont regroupées ou bloquées pendant l'intervalle, même depuis des caméras différentes. **0** désactive le regroupement. Les événements restent dans l'historique ; les tests, l'antivol et les automatisations sont exclus. |
| E-mail des automatisations : par horaire, cases de notification dans l'application et e-mail, **Anomalies uniquement / Toujours** | Décident quand partent les récapitulatifs et les alertes des contrôles programmés. |

Limites : la livraison n'est pas garantie en temps réel ; le réseau, l'économie d'énergie et les autorisations du téléphone peuvent la retarder ou la bloquer. Le son et la priorité se personnalisent dans les paramètres du téléphone. N'utilisez pas les notifications comme unique alarme de sécurité. Un nouveau canal central d'envoi est en préparation et ne doit pas être considéré comme disponible.

## Carte 2D

**Active** ; le partage avec les utilisateurs délégués est en déploiement progressif. La carte affiche les appareils comme repères sur un plan ou un schéma neutre ; en touchant un repère, les mêmes commandes que le tableau de bord s'ouvrent. La carte n'ajoute pas de nouvelles commandes.

Configure le **propriétaire** ou l'**installateur** ; l'utilisateur la consulte dans la limite de ses autorisations. Détails et commandes complètes dans [Zones et carte](../impostazioni/aree-e-mappa.md).

| Commande | Effet |
| --- | --- |
| Interrupteur **Activer la carte** | Affiche ou masque la carte et le bouton d'ouverture. |
| **Charger une image** / **Rétablir le schéma/la grille** | Plan personnel ou schéma neutre. Remplacer l'arrière-plan réinitialise les repères, avec confirmation. |
| Zoom **− / +**, **Centrer**, **Légende**, **✕** | Navigation de la carte en consultation. |

Confidentialité : un plan réel révèle la disposition de la maison ; chargez-le uniquement si nécessaire. Le fond configuré est montré aux utilisateurs autorisés avec les repères accordés : pour ne pas le montrer aux invités, utilisez le schéma neutro.

## Batterie de la tablette et prise de recharge

**Actif** avec une tablette Android de la maison et une prise Shelly appairée. Affiche le pourcentage et l'état de charge de la tablette, avertit pour une batterie faible et conserve l'historique de 24 heures de lectures et de commandes de la prise. L'alimentation et la suspension de la recharge selon les seuils sont gérées par l'application sur la tablette : depuis le tableau de bord web, la prise est en **lecture seule**.

| Commande | Effet |
| --- | --- |
| Indicateur de batterie en haut | Pourcentage de la tablette, lorsqu'il est exposé, mis à jour environ toutes les **10 secondes**. |
| Onglet prise : état **En charge / En pause**, dernière lecture | Alimentation active ou suspendue. Alimentation active ne signifie pas nécessairement batterie en charge. |
| **Actualiser** | Relit l'état de la prise. |
| **Historique 24 heures** | Ouvre les compteurs d'activations, de suspensions et d'erreurs, la dernière batterie et le dernier contact. |
| Case **Toutes les lectures** | Si elle est cochée, affiche toutes les lectures ; sinon uniquement les activations, suspensions, alertes et erreurs. |
| **Actualiser l'historique** et fermeture **✕** | Relit l'historique ou ferme la fenêtre. |

Si la tablette s'éteint, le pont caméras, les automatisations programmées et l'analyse locale s'interrompent également : la prise et les seuils sont une protection, pas une garantie de continuité. Gardez la tablette alimentée, dans un lieu sûr et avec des restrictions de batterie adéquates.

## Accès avec un compte Google

**Actif** comme méthode d'accès à Home Control, avec le PIN de la maison. Le bouton **Continuer avec Google** vérifie qui vous êtes ; ensuite le PIN déverrouille la maison. L'enregistrement public de nouveaux utilisateurs est fermé et en préparation : ne le considérez pas comme disponible.

| Commande | Effet |
| --- | --- |
| **Continuer avec Google** | Accès avec son propre compte Google. |
| PIN de déverrouillage à 6 chiffres | Déverrouille la maison après la vérification du compte. |
| Écran de reconnexion | Si la session expire, permet d'accéder à nouveau et de réessayer. |
| Écran hors ligne avec **Réessayer** | Si le réseau n'est pas disponible, réessaie la connexion. |

## Google Home : non disponible

**Google Home n'est pas actif** : il n'est pas possible de connecter Home Control à Google Home ou de commander les appareils avec l'Assistant Google. Ne le confondez pas avec l'accès via un compte Google, qui sert uniquement à entrer dans Home Control. L'utilisation depuis la voiture est également en préparation et en vérification, et ne doit pas être considérée comme disponible dans chaque installation.

## Problèmes courants

- **Météo vide :** définissez la localité, appuyez sur **Tester**, puis **Enregistrer**.
- **Notifications en retard ou absentes :** vérifiez les catégories, l'autorisation push, les autorisations du téléphone et l'intervalle global ; essayez avec **Envoyer un test**.
- **Batterie de la tablette non mise à jour :** vérifiez la tablette allumée, l'application active et la prise accessible ; ouvrez l'historique 24 heures.
- **Un invité voit le fond de la carte :** c'est prévu pour les utilisateurs autorisés, avec les repères accordés ; pour ne pas montrer le plan aux invités, définissez le schéma neutre comme fond.
