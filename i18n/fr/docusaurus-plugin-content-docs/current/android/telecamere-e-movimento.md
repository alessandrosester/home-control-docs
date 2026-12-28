---
title: "Caméras et mouvement"
description: "Connexion aux caméras à la maison et à distance, notifications de mouvement par canal, zone d'exclusion, historique, résidents, enregistrements et pont pour le Web."
sidebar_position: 5
---

# Caméras et mouvement

Cette partie concerne l'appareil activé pour l'IA locale (généralement la tablette à la maison), si le plugin caméras est actif pour votre maison. L'onglet s'appelle **Dahua** ; sans ce plugin, il ne reste que la section du pont pour l'IA locale (onglet **Bridge AI**). Les identifiants des caméras restent protégés sur l'appareil et ne sont pas envoyés au site pendant les tests.

## Connexion à l'enregistreur

À la maison, l'application utilise immédiatement la connexion locale ; hors de la maison, si elle est active, la connexion à distance prend le relais, sinon le Wi-Fi de la maison ou un VPN est nécessaire.

| Contrôle | Valeurs (par défaut) | Effet |
|---|---|---|
| **Adresse de l'enregistreur (DVR)** | Fournie par l'installateur | Adresse locale de l'enregistreur des caméras. |
| **Port HTTP** | 1–65535 (80) | Port de la connexion locale. |
| **Utilisateur DVR** | « admin » par défaut | Utilisateur de l'enregistreur ; mieux vaut un utilisateur dédié en visualisation seule. |
| **Mot de passe DVR** | Champ masqué | Enregistré de façon protégée sur l'appareil. Si vous changez le mot de passe sur l'enregistreur, mettez-le aussi à jour ici. |
| **Canaux actifs à diagnostiquer** (par ex. 1,2,3,4,5) | Synchronisé depuis le tableau de bord Web | Liste des canaux caméra actifs, corrigeable ici. |
| Bouton **« Configurer les caméras »** | — | Ouvre la configuration des notifications de mouvement par canal (ci-dessous). |
| Bouton **« Intervalle et rapports »** | — | Ouvre l'intervalle par défaut entre alertes et les rapports de panne (ci-dessous). |
| Bouton **« Tester le DVR · Canal 1 »** | — | Vérification directe de l'adresse, du port, de l'authentification et de l'image du canal 1 ; le résultat montre la taille de l'image ou les solutions. Il n'enregistre pas et n'envoie pas le mot de passe au site. |
| ☑ **Activer la connexion à distance (P2P) lorsque l'enregistreur n'est pas joignable sur le réseau local** | Désactivé par défaut | Hors de la maison (réseau mobile ou autre Wi-Fi), il joint l'enregistreur via son service à distance, avec les mêmes identifiants et sans ouvrir de ports sur le routeur. L'enregistreur doit apparaître en ligne dans son service ; la première connexion hors de la maison peut prendre quelques secondes. |
| **Numéro de série (SN) du DVR** | — | Nécessaire pour la connexion à distance. |
| Bouton **« Tester la connexion à distance »** | — | Teste la connexion à distance même depuis la maison, avec l'image réelle du canal 1. Peut demander de longues attentes ; le résultat est en langage simple. |

D'autres tests et diagnostics détaillés (stabilité de la connexion à distance, vérification de tous les canaux, état des flux locaux) sont réservés au support/installateur en mode développeur.

:::warning
Ne filmez que votre propriété, informez la famille et les invités, protégez les identifiants de l'enregistreur comme ceux de la maison et utilisez les zones d'exclusion pour les rues et les propriétés des voisins.
:::

## Notifications de mouvement par caméra

Depuis le bouton **« Configurer les caméras »** s'ouvre la liste **« Notifications de mouvement »** avec les canaux (nom de la caméra ou « Canal N »). Touchez un canal pour ouvrir sa fenêtre :

| Contrôle | Par défaut | Effet |
|---|---|---|
| **Nom de la caméra** | Vide | Nom affiché dans les notifications et dans l'historique (par ex. « Entrée »). |
| ☑ **Personnes** | Désactivé | Alerte lorsqu'une personne est détectée. |
| ☑ **Véhicules** | Désactivé | Alerte pour les véhicules. |
| ☑ **Vélos** | Suit les personnes/véhicules jusqu'à ce que vous le régliez | Alerte pour les vélos. |
| ☑ **Animaux** | Désactivé | Alerte pour les animaux. |
| Bouton **« Zone rouge d'exclusion »** | — | Ouvre l'éditeur de la zone à ignorer (ci-dessous). Nécessite un moteur d'IA locale choisi et un modèle actif sur la tablette ; sinon, un avertissement explicatif apparaît. |
| **Blocage des nouveaux mouvements sur le canal (secondes)** | 60 (0–3600) | Intervalle minimum entre une alerte et la suivante sur le même canal, pour ne pas recevoir de rafales de notifications. |

Dans les versions d'essai internes, les seuils du détecteur local pour le jour et la nuit sont configurables séparément (par défaut **70 %** chacun) et restent indépendants des seuils cloud. Le début et la fin réels du mouvement sont distincts de l'intervalle entre notifications : l'attente entre une alerte et la suivante n'efface pas l'événement, qui reste dans l'historique.
| ☑ **Toujours** (horaires des notifications) | Activé | Alertes à toute heure. En le désactivant, les horaires de la plage apparaissent. |
| **De / À** (sélecteurs d'heure) | 22:00–07:00 | Plage horaire pendant laquelle les alertes sont autorisées ; les deux horaires doivent être différents. |
| ☑ **Envoyer hors plage si l'alarme antivol est activée** | Désactivé | Exception : avec l'alarme antivol activée, les alertes partent aussi hors plage. |
| **Annuler / Enregistrer** | — | « Enregistrer » applique les modifications à ce canal uniquement. |

La fenêtre **« Intervalle et rapports »** vaut pour toutes les caméras :

| Contrôle | Valeurs (par défaut) | Effet |
|---|---|---|
| **Intervalle par défaut par caméra (secondes)** | 0–3600 (60) | Intervalle entre alertes proposé pour les canaux. |
| ☑ **Envoyer un rapport par e-mail lorsqu'une panne se produit** | — | Envoie un rapport au destinataire configuré sur le Web en cas de panne. |
| **Annuler / Enregistrer** | — | Applique ou rejette les modifications globales. |

Les destinataires des alertes sont gérés par le compte côté Web : ici, on ne choisit pas un téléphone.

### Zone rouge d'exclusion

Affiche l'aperçu de la caméra. Touchez **quatre sommets dans l'ordre** le long du contour de la zone à exclure (par exemple la rue, un portail qui bouge, un véhicule garé).

| Bouton | Effet |
|---|---|
| **« Redessiner »** | Efface les sommets pour recommencer. |
| **Annuler** | Ferme sans enregistrer. |
| **Enregistrer** | Enregistre la zone : les sujets entièrement à l'intérieur de la zone rouge ne génèrent pas d'alertes. |

## Historique des mouvements

La liste **« Historique des mouvements »** affiche les événements avec le nom de la caméra et l'heure (« Aucun événement enregistré » si elle est vide).

| Bouton | Effet |
|---|---|
| **« Événements précédents »** / **« Plus récents »** | Font défiler la liste dans le temps. |
| **« Fermer »** | Ferme l'historique. |

Le détail d'un événement (titre = nom de la caméra) affiche la description, l'**état de la notification** (publiée, acceptée, en cours d'envoi, hors plage horaire, intervalle actif, catégorie désactivée, aucun destinataire ; photo jointe, manquante ou non confirmée), les temps d'analyse et de livraison, l'éventuelle confirmation du détecteur local et les images **« Recadrage de la personne »** et **« Image complète »** avec les temps d'acquisition.

Avec **« Inclure »** et **« Exclure »**, vous apprenez au système à distinguer les alertes utiles des alertes inutiles :

| Action | Motifs dans le menu déroulant | Effet |
|---|---|---|
| **« Inclure »** | Alerte correcte · Personne à signaler · Véhicule à signaler · Personne avec colis · Livreur avec fourgon · Invités · Facteur · Technicien | Confirme que l'événement devait être signalé. |
| **« Exclure »** | Alerte à exclure · Aucune personne ni véhicule · Photo trop sombre ou incertaine · Mouvement du portail · Véhicule garé · Personne de la maison | Signale une fausse alerte. |

Dans les deux cas, vous pouvez ajouter un **motif facultatif** en texte libre, puis **Annuler** ou **Enregistrer** (« Correction enregistrée »). **« Fermer »** revient à la liste.

## Résidents sur la tablette

Si elle est présente pour votre maison/appareil, la fenêtre **« Résidents sur la tablette »** aide à reconnaître les personnes de la maison et à réduire les alertes inutiles (motif « Personne de la maison » dans l'historique).

| Contrôle | Effet |
|---|---|
| Liste des profils (nom · nombre de photos d'exemple) | Touchez un profil pour l'ouvrir. |
| **« Créer un résident »** | Demande le **nom du résident** (Annuler/Enregistrer). |
| **« Ajouter une photo »** | Ajoute des photos via le sélecteur Android. Il faut au moins **trois photos nettes et différentes** par profil. |
| **« Supprimer »** | Retire le profil et les photos confirmées de la tablette, après confirmation. |
| **« Exporter »** | Enregistre un fichier avec les noms et les photos confirmées dans la destination choisie avec **« Choisir un fichier »**. |
| **« Importer »** | Lit un fichier choisi par vous et indique combien de photos d'exemple ont été importées. |
| **« Fermer »** | Ferme la fenêtre. |

:::warning
N'utilisez les photos des résidents qu'avec le consentement des personnes concernées. Le fichier exporté contient des noms et des photos : conservez-le comme une pièce d'identité. Les photos restent sur la tablette ; l'exportation n'a lieu que si vous la demandez.
:::

## Enregistrements

La fenêtre **« Enregistrement DVR »** par canal récupère l'enregistrement depuis l'enregistreur ou la mémoire et le lit dans le cadre vidéo. Les états sont indiqués en clair : en lecture, terminée, non prise en charge, ou non disponible avec les solutions (connexion, horaire, enregistrement écrasé).

| Bouton | Effet |
|---|---|
| **« Télécharger la vidéo »** | Enregistre la vidéo dans le dossier Download/Home Control de l'appareil. Si le format d'origine n'est pas convertible, l'original est téléchargé. |
| **« Partager le MP4 »** | Prépare la vidéo et ouvre le partage Android. |
| **« Fermer »** | Ferme la fenêtre. |

## Pont caméras pour le Web

La tablette à la maison peut servir de **pont** : elle reste sur le Wi-Fi de la maison et fournit les images des caméras au tableau de bord Web lorsque vous êtes dehors, sans ouvrir de ports sur le routeur. Des images actualisées partent (pas de vidéo continue) et uniquement pendant qu'un navigateur autorisé avec accès Google et PIN les demande.

| Contrôle | Effet |
|---|---|
| ☑ **Activer cet appareil comme pont caméras pour Home Control Web** | Active le pont (sans le plugin caméras, le libellé parle de pont partagé pour Home Control et l'IA locale). |
| État et **compte Web associé** | Affiche si le pont est connecté (avec les canaux demandés), en attente de navigateur, hors ligne avec le motif, révoqué ou en erreur sur un canal ; et à quel compte il est associé, ou « non associé ». |
| Bouton **« Réassocier Camera Bridge à mon compte Google »** | À l'appui sur « Enregistrer », la tablette se réassocie avec l'accès Google et le PIN actifs dans l'application. |

À la première activation, le pont s'associe au compte Web ouvert dans l'application : enregistrez d'abord une éventuelle nouvelle adresse du tableau de bord, puis activez le pont. Si la maison a été transférée ou partagée (si c'est actif pour votre maison), l'association guidée depuis le Web demande l'adresse, le port et les identifiants de l'enregistreur, avec un éventuel numéro de série pour la connexion à distance de secours ; les identifiants restent protégés uniquement pour cette association.
