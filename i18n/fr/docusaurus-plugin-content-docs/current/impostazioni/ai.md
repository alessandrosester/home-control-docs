---
title: "Assistant IA et paramètres IA"
description: "Configurer le chat, les fournisseurs IA, la stratégie, les modèles, l'historique Inclure/Exclure, les coûts et la confidentialité."
sidebar_position: 5
---

# Assistant IA et paramètres IA

L'assistant IA aide à comprendre ce qui se passe à la maison : il répond aux questions sur l'état des appareils, résume les mouvements et les contrôles, analyse les photos des événements et, uniquement s'il est activé, propose des commandes à confirmer. L'IA peut aussi évaluer les photos des mouvements des caméras et des contrôles programmés sur les portails et les portes basculantes.

L'IA **peut se tromper** ou ne pas disposer de données fraîches. Pour les commandes importantes, vérifiez toujours dans le tableau de bord. La configuration revient au **propriétaire** ou à l'**installateur autorisé** ; l'utilisateur utilise le chat dans les limites des autorisations reçues.

## Le chat

Le chat s'ouvre depuis le bouton flottant **Assistant IA**, s'il est activé.

| Contrôle | Effet |
| --- | --- |
| **Écrivez un message** (maximum 1200 caractères ; 600 avec photo jointe) | Champ pour la question. Sur ordinateur, on envoie aussi avec la touche Entrée du clavier. |
| **Envoyer** | Envoie la question à l'assistant. |
| **Interrompre le traitement** | Arrête la réponse en cours. |
| Suggestions rapides | Questions déjà prêtes lorsque le chat est vide, par exemple contrôle général, état des appareils, batteries, mouvements d'aujourd'hui, état du thermostat ou de l'alarme antivol. |
| Commandes rapides, si activées | Actions proposées dans le chat, par exemple augmenter la température d'un degré ou envoyer une commande à un portail. Elles requièrent en tout cas une confirmation. |
| Photo jointe avec **Retirer la photo** | Joint la photo d'un événement ou d'un contrôle pour poser une question à son sujet ; **Retirer la photo** la retire avant l'envoi. |
| Microphone | Dictée vocale, si activée ; pendant la dictée, il devient le bouton pour l'arrêter. |
| Menu **Langue de la voix** | Italiano, English, Deutsch, Français, Español pour la dictée et la lecture. |
| **Arrêter la lecture** | Interrompt la lecture à voix haute de la réponse. |
| Menu **Historique des conversations** | Rouvre une conversation précédente. |
| **Nouvelle conversation** | Commence une conversation vide. |
| **Exporter la conversation** | Télécharge le texte de la conversation. |
| **Supprimer cette conversation** | Efface la conversation ouverte. |
| **Supprimer toutes les conversations** | Efface tout l'historique du chat. |
| **Réduire le chat** / **Fermer le chat** | Réduit ou ferme la fenêtre sans effacer les conversations. |
| **Copier** sur une réponse | Copie le texte de la réponse. |
| **Lire / Arrêter la lecture** sur une réponse | Lit la réponse à voix haute ou arrête la lecture, si la synthèse vocale est active. |
| Vote **Correct / Incorrect** | Signale si la réponse était juste ; aide à améliorer les évaluations. |
| **Ajouter/Modifier la correction** avec champ texte (maximum 1200 caractères), **Enregistrer**, **Annuler** | Après un vote négatif, explique ce qui était erroné. |
| **Confirmer l'action / Annuler** | Si l'assistant propose une action sur la maison, rien ne se passe tant que vous ne confirmez pas. **Annuler** rejette la proposition. |
| Détails extensibles avec **Détails photo / Ouvrir la vidéo / Détails événement / Afficher la photo** | Affichent les événements, photos et contrôles liés à la réponse. |

## Onglets des paramètres IA

Dans **Paramètres → IA**, vous trouvez les onglets **Chat IA**, **OpenAI**, **OpenRouter**, **Stratégie IA**, **Mise à jour modèles** (propriétaire uniquement) et **Historique Inclure/Exclure**. Certaines entrées techniques n'apparaissent qu'en mode développeur : elles sont destinées à l'assistance et ne servent pas dans l'utilisation normale.

### Chat IA

| Contrôle | Effet |
| --- | --- |
| Interrupteur **Activer l'assistant** | Affiche ou masque le chat. S'il est éteint, l'assistant n'est pas utilisable. |
| Interrupteur **Commandes sur la maison** | S'il est actif, l'assistant peut proposer des commandes, toujours avec confirmation. S'il est éteint, il répond seulement aux questions. |
| Interrupteurs voix : entrée vocale, lecture des réponses, lecture automatique, voix cloud | Activent la dictée, la lecture à voix haute, la lecture automatique des réponses et la voix via un service externe. Chaque interrupteur a un bouton ⓘ d'explication. |
| **Conservation des conversations (jours)** (1–180) | Nombre de jours pendant lesquels les conversations restent avant d'être supprimées. |
| **Enregistrer** | Applique les interrupteurs et la conservation. |
| Menu modèle par défaut pour le texte et pour les photos | Choisit quel modèle répond aux questions de texte et lequel analyse les photos, parmi ceux disponibles pour votre compte. |
| Interrupteur réserve automatique gratuite | S'il est actif, en cas de limite du modèle choisi, on se rabat sur un modèle gratuit disponible. |
| **Enregistrer les paramètres du chat** | Applique les modèles et la réserve. |
| Interrupteur **Activer l'agent**, menu modèle, **Temps maximum** (5–60 secondes), **Limite de lectures** (1–6) | Configurent l'agent qui recueille des informations avant de répondre. Des temps et des limites plus élevés donnent des réponses plus complètes mais plus lentes. |
| **Enregistrer**, **Test complet**, **Télécharger le rapport**, **Envoyer le rapport** (agent) | Enregistre la configuration, exécute un essai complet et permet de télécharger ou d'envoyer le rapport d'essai à l'assistance. |

### OpenAI et OpenRouter : les fournisseurs IA

OpenAI et OpenRouter sont des services IA externes. Ils s'utilisent avec un **compte personnel du propriétaire**, créé sur le portail officiel du fournisseur : c'est là que l'on obtient les données d'accès à saisir dans les écrans appropriés de Home Control. Home Control ne fournit pas le compte et ne paie pas les consommations à votre place.

| Contrôle | Effet |
| --- | --- |
| Champ réservé données d'accès (OpenAI) | Connecte votre compte OpenAI. Laissé vide, il conserve la valeur déjà enregistrée, qui n'est jamais réaffichée. |
| Menu **Modèle de base** et **Modèle avancé** (OpenAI) | Choix des modèles parmi ceux lus depuis votre compte. La liste ne garantit pas que chaque modèle analyse les photos : le contrôle réel le vérifie. |
| Menu de choix du modèle préféré : base ou avancé (OpenAI, base par défaut) | Détermine lequel des deux modèles OpenAI ci-dessus les automatisations et les caméras Dahua utilisent lorsque le moteur choisi dans la **Stratégie IA** est OpenAI. Le chat utilise ses propres modèles et ne suit pas ce choix. |
| **Enregistrer** (OpenAI) | Enregistre les données d'accès et les modèles. |
| **Vérifier la clé** (OpenAI) | Contrôle que les données saisies fonctionnent. |
| **Mettre à jour les modèles** | Relit la liste des modèles disponibles pour votre compte. |
| Champs réservés principal et secondaire (OpenRouter) | Connectent le compte OpenRouter ; le second est facultatif et sert de réserve. |
| Case **Supprimer la clé secondaire** | Si elle est présente et cochée lors de l'enregistrement, elle supprime la donnée secondaire enregistrée. |
| Menu **Modèle automatisations**, **Modèle mouvements**, **Modèle de réserve** (OpenRouter) | Modèles utilisés pour les contrôles programmés, l'analyse des mouvements et la réserve en cas de limite. La réserve peut être un modèle gratuit ou le choix automatique. |
| **Enregistrer**, **Test**, **Mettre à jour les modèles** (OpenRouter) | Enregistre, exécute un essai et met à jour la liste des modèles. |
| Modèle pour le chat avec **Enregistrer le modèle** | Choisit le modèle OpenRouter utilisé dans le chat. |
| **Appels de fonctions** (propriétaire uniquement) : menu modèle gratuit, **Enregistrer le modèle**, **Mettre à jour les candidats**, **Test** | Configure le modèle qui prépare les actions proposées dans le chat. Le **Test** est démonstratif et n'exécute pas d'actions réelles. |

Les statistiques et les seuils de décision, lorsqu'ils sont visibles, sont des outils pour le propriétaire et l'assistance : ne les modifiez pas sans raison.

L'état des modèles gratuits distingue les résultats réels récents des essais quotidiens ou manuels : Home Control ne suspend plus localement un modèle pour une durée déterminée. Les limites et quotas du fournisseur et l'éventuel moteur de réserve configuré restent valables.

### Stratégie IA

La stratégie décide **quel moteur** analyse les automatisations et les mouvements : modèle local sur la tablette de la maison, OpenRouter ou OpenAI, avec un éventuel moteur de réserve.

| Contrôle | Effet |
| --- | --- |
| Menu **Moteur principal** pour **Automatisations** | Moteur qui évalue les photos des contrôles programmés sur les portails et les portes basculantes. |
| Menu **Moteur principal** pour **Mouvements caméras** | Moteur qui classe les photos des événements de mouvement. |
| Menu **Moteur de réserve** | Moteur utilisé si le principal n'est pas disponible ; il peut être **Aucun repli**, c'est-à-dire aucune réserve. |
| **Enregistrer la stratégie** | Applique les choix. |
| Interrupteur ignorer les photos de référence (automatisations) | S'il est actif, l'évaluation ne compare pas avec les photos de référence chargées. |
| Interrupteur **Amélioration automatique des photos de personnes** | S'il est actif, améliore automatiquement les photos avec des personnes avant l'analyse. |
| Interrupteur **Utiliser la photo améliorée dans la notification** | S'il est actif, la notification affiche la photo améliorée au lieu de l'originale. |
| **Intervalle global des notifications push** (0–120 secondes, par défaut 10) | Après la première notification de mouvement, les suivantes au même destinataire sont regroupées ou bloquées pendant cet intervalle, même depuis des caméras différentes. **0** désactive le regroupement. Les événements restent en tout cas dans l'historique ; les essais, l'alarme antivol et les automatisations sont exclus. |

### Mise à jour des modèles (propriétaire uniquement)

| Contrôle | Effet |
| --- | --- |
| Interrupteur **Contrôle hebdomadaire** | Tous les 7 jours, contrôle les modèles et envoie un rapport par e-mail. Il ne remplace jamais les modèles automatiquement. |
| **Enregistrer** | Applique le choix sur le contrôle hebdomadaire. |
| **Contrôler maintenant** | Lance immédiatement un contrôle. |
| **Mettre à jour l'état** | Relit l'état du dernier contrôle. |
| Sections **Dernier rapport** et **Historique des contrôles** | Affichent le résultat le plus récent et les contrôles précédents. |

Les modèles locaux sur la tablette et les qualifications des modèles gratuits sont en évolution et dépendent d'essais sur l'appareil spécifique : ne tenez pas pour acquises la disponibilité ou la performance d'un modèle précis.

### Historique Inclure / Exclure

Lorsque vous corrigez un événement de mouvement avec **Inclure** ou **Exclure** (par exemple « personne de la maison » à ne pas signaler, ou « véhicule personnel »), Home Control retient la règle pour les évaluations suivantes. La correction ne change pas le résultat original et n'envoie pas de notifications rétroactives.

| Contrôle | Effet |
| --- | --- |
| Onglets **Événements corrigés** / **Règles** | Séparent les événements corrigés des règles créées. |
| Filtre **Tous / Inclure / Exclure** | Affiche toutes les entrées, seulement celles à inclure ou seulement celles à exclure. |
| Actions de modification sur les entrées | Corrigent une règle existante. |
| Case **Active/Désactivée** par règle | Une règle désactivée n'est pas appliquée mais n'efface rien. |
| Suppression d'une règle | Supprime définitivement aussi les événements associés à cette règle. Ne l'utilisez que si vous êtes sûr. |

## Coûts et confidentialité

- **Coûts :** les questions, l'analyse des photos et la voix via des fournisseurs externes consomment le forfait de votre compte chez ce fournisseur, selon ses tarifs et quotas. À quota épuisé, les réponses et les analyses s'arrêtent ou se rabattent sur le moteur de réserve selon la stratégie ; les commandes manuelles dans le tableau de bord restent disponibles.
- **Confidentialité :** les questions, photos d'événements et images envoyées à un moteur externe quittent la maison vers le fournisseur choisi. Les vérifications locales sur la tablette restent à la maison lorsque la règle le permet. La reconnaissance des personnes de la maison ne se fait qu'en local et seulement après consentement ; pour le véhicule personnel, certaines photos de référence peuvent être utilisées par les moteurs externes autorisés.
- **Données d'accès :** saisissez-les uniquement dans les écrans IA de Home Control et sur le portail officiel du fournisseur. Ne les partagez pas avec des membres de la famille ou des installateurs : qui les possède peut consommer votre forfait.
- Sans compte IA connecté ou sans réseau, le chat et les analyses externes ne fonctionnent pas ; le tableau de bord et les commandes manuelles restent utilisables.
