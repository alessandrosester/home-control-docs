---
title: "Caméras et événements"
description: "Vision en direct à 1, 4 ou 6 caméras, historique des mouvements, corrections Inclure/Exclure et enregistrements."
sidebar_position: 3
---

# Caméras et événements

La fiche **Caméras** affiche les images de l'enregistreur de la maison. Les caméras restent sur le réseau domestique : depuis l'ordinateur de la maison, on les voit en direct avec le composant supplémentaire pour navigateur ; depuis l'extérieur de la maison, elles arrivent via la tablette de la maison comme pont, en images actualisées sur demande et seulement pendant qu'un utilisateur autorisé les regarde. On n'ouvre pas de ports de l'enregistreur vers Internet.

## Vision en direct

| Contrôle | À quoi il sert | Remarques |
|---|---|---|
| Boutons 1 / 4 / 6 | Choisissent combien de caméras afficher ensemble | Chaque cadre affiche le nom et le numéro de canal |
| Toucher sur une caméra | La met en plein cadre ; toucher à nouveau ou ✕ pour revenir à la grille | Agrandir n'ouvre pas de flux supplémentaires sur l'enregistreur |
| Développer | Plein écran du cadre caméras | Utile sur la tablette murale |
| Précédente / Suivante | Fait défiler les groupes de caméras au-delà de celles visibles | Indicateur « Groupe X sur Y » |
| Changer de source | Passe entre le réseau local et la tablette pont | Seulement lorsque les deux voies sont disponibles |
| Réessayer la vidéo | Redémarre la vision après une erreur | Dans l'application Android et lorsque la fiche le propose |

États possibles : « emplacement libre » et « aucune caméra visible » indiquent des canaux non configurés ou non accordés à votre rôle ; « non disponible hors réseau local » signifie que vous êtes hors de la maison et que la tablette pont n'est pas active ou joignable. Si le flux continu n'est pas possible, la vision passe à des images individuelles environ toutes les 3 secondes, signalées comme telles. Trop de canaux ouverts ensemble peuvent saturer l'enregistreur : la vue à 1 est la plus légère.

Dans l'application Android, à la maison, on utilise immédiatement le réseau local ; hors de la maison, la connexion à distance de l'enregistreur peut prendre le relais, si elle est active et prise en charge par le modèle, sinon il faut le réseau de la maison ou un réseau privé domestique. La compatibilité dépend de l'enregistreur et n'est pas garantie.

## Historique des mouvements

Chaque mouvement détecté devient un événement avec aperçu, caméra, horaire, sujet reconnu — personne, véhicule, bicyclette, animal — et résultat de la notification. Toucher la notification sur le téléphone ouvre le détail de l'événement, après le déverrouillage.

Les filtres de l'historique sont compacts, pour laisser plus de place aux événements. Sur téléphone et tablette, les fenêtres de reconnaissance et de filtre et celle de classification avec les modèles gratuits gardent visibles le **✕** de fermeture et l'action principale (par exemple l'analyse immédiate), tandis que le contenu central défile.

| Contrôle | À quoi il sert | Remarques |
|---|---|---|
| Filtres Tout / Personnes / Véhicules / Bicyclettes / Animaux | Affiche seulement une catégorie | Seules les catégories actives pour la maison apparaissent |
| Case Notifiés uniquement | Seulement les événements qui ont généré une notification | Utile pour comprendre pourquoi une alerte n'est pas partie |
| Précédents / Suivants | Parcourt les pages d'événements | Vingt événements par page |
| Détail | Ouvre la photo, le résultat et les actions sur l'événement individuel | Inclut l'état de la notification : publiée, hors plage, intervalle actif, catégorie désactivée, aucun destinataire, photo jointe ou manquante |
| Demander dans la discussion IA | Question à l'assistant sur la photo de l'événement | Voir [Assistant IA](assistente-ai.md) |
| Supprimer l'événement | Efface l'événement de l'historique | Demande une confirmation |
| Conservation de l'historique | Mode et jours de conservation, de 1 à 30 | Réduire les jours supprime les événements les plus anciens et demande une confirmation |

La classification automatique peut se tromper : vérifiez la photo et le résultat avant d'agir, et n'utilisez pas les événements comme seule alarme de sécurité.

Là où ils sont affichés, le propriétaire peut régler les seuils du détecteur local séparément pour le **jour** et la **nuit** (par défaut **70 %** chacun) : ils sont indépendants des seuils des moteurs cloud. Relever un seuil réduit les détections incertaines mais peut manquer des sujets réels ; l'abaisser fait l'inverse. Aucun seuil ne garantit une précision déterminée.

## Apprendre au système : Inclure et Exclure

Dans le détail de l'événement, **Inclure** et **Exclure** enregistrent votre correction et améliorent les alertes futures. La correction ne change pas le résultat original et n'envoie pas de notifications rétroactives.

| Contrôle | À quoi il sert | Remarques |
|---|---|---|
| Inclure | « Cette alerte était juste / à signaler » | Motifs typiques : alerte correcte, personne ou véhicule à signaler, coursier, facteur, technicien, invités |
| Exclure | « Cette alerte n'était pas nécessaire » | Motifs typiques : aucune personne ou véhicule, photo trop sombre ou incertaine, mouvement du portail, véhicule garé, personne de la maison |
| Menu Motif | Classe la correction | Obligatoire ; les entrées peuvent varier entre l'écran Web et l'application |
| Note / étiquette privée | Détail libre sur la correction | Pour les personnes de la maison, une étiquette et le consentement peuvent être nécessaires : la comparaison n'a lieu qu'en local sur la tablette |
| Enregistrer la correction | Enregistre la correction | La confirmation « Correction enregistrée » apparaît |
| Case Activée/Désactivée sur les règles | Active ou désactive une règle apprise pour cette caméra | Désactiver ne supprime rien |

Pour réduire les alertes inutiles, il existe aussi les **zones d'exclusion** : des zones du cadrage — rue, portail qui bouge, véhicule garé — dont les sujets ne génèrent pas d'alertes. Le propriétaire ou l'installateur les dessine en touchant quatre sommets sur le contour à exclure, lorsque l'analyse locale sur la tablette est active.

## Enregistrements

Lorsque la voie d'accès le prend en charge, depuis le détail de l'événement, on peut revoir l'enregistrement de l'enregistreur autour du mouvement.

| Contrôle | À quoi il sert | Remarques |
|---|---|---|
| Lire | Démarre la vidéo de l'événement | Intervalle configurable : secondes avant et après l'événement |
| Télécharger la vidéo | Enregistre l'enregistrement sur l'appareil | Si le format original n'est pas convertible, on télécharge l'original, qui peut nécessiter le lecteur du fabricant |
| Partager | Prépare la vidéo et ouvre le partage | Ne partagez qu'avec ceux qui doivent la voir : ce sont des images de la maison |
| Fermer | Revient à l'historique | Les états « non prise en charge / non disponible » indiquent une connexion, un horaire ou un écrasement à vérifier |

Les enregistrements via la tablette pont et certaines voies de lecture pour les maisons partagées sont en cours de vérification et **pas encore disponibles** en général : si le bouton n'apparaît pas ou si la lecture n'est pas prise en charge, l'enregistreur continue de toute façon d'enregistrer selon ses paramètres.

## Confidentialité et bon usage

Ne cadrez que votre propriété, informez les membres de la famille et les invités, utilisez les zones d'exclusion pour les zones publiques et les voisins et n'accordez aux invités et à l'installateur que les canaux nécessaires. Les aperçus dans les notifications peuvent être visibles sur l'écran verrouillé selon les paramètres du téléphone : évaluez-les canal par canal. Voir [Notifications](notifiche.md).
