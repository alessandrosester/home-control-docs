---
title: "Dahua"
description: "Caméras Dahua sur le réseau local, canaux, événements de mouvement et enregistrements."
sidebar_position: 4
---

# Dahua

## À quoi ça sert

Le plugin Dahua affiche dans le tableau de bord les caméras connectées à l'enregistreur Dahua du réseau domestique, permet d'agrandir un canal, recueille les événements de mouvement avec photo et classification (personne, véhicule, vélo, animal) et, lorsque la voie d'accès le prend en charge, permet de revoir les enregistrements liés aux événements.

## Qui le configure

Le **propriétaire** ou l'**installateur autorisé**. L'utilisateur regarde les caméras accordées ; l'utilisateur invité uniquement les canaux qui lui sont attribués.

## Ce qu'il faut au préalable

- Enregistreur Dahua allumé et accessible sur le réseau domestique, avec des caméras déjà configurées et visibles dans son interface.
- Sur l'enregistreur : adresse locale stable et un **utilisateur dédié avec uniquement des autorisations de visualisation** sur les canaux nécessaires.
- Données d'accès de l'enregistreur, pas celles de l'application mobile du fabricant.
- Pour le navigateur de bureau : l'[extension de navigateur](./estensione-browser.md) sur l'ordinateur de la maison.
- Pour regarder depuis l'extérieur de la maison : la tablette de la maison comme pont, ou un réseau privé virtuel domestique.

:::danger
N'ouvrez pas les ports de l'enregistreur vers Internet. Depuis l'extérieur de la maison, on passe par la tablette de la maison ou par un réseau privé virtuel domestique, sans jamais exposer l'enregistreur.
:::

## Connexion étape par étape

Les voies de visualisation sont complémentaires :

1. **Navigateur de bureau sur le réseau local** avec l'extension de navigateur : vidéo en direct dans le tableau de bord.
2. **Tablette de la maison comme pont** : fournit des images sur demande même depuis l'extérieur de la maison ; ce n'est pas un flux continu.
3. **Application Android** : visualisation locale et, si l'enregistreur le prend en charge, accès à distance via le service du fabricant ; la compatibilité dépend du modèle et des mises à jour de l'enregistreur et n'est pas garantie.

Dans Home Control :

1. Activez le plugin Dahua dans **Paramètres → Plugin**.
2. Dans **Paramètres → Dahua**, onglet **Connexion**, saisissez les données requises pour accéder à l'enregistreur sur le réseau local et enregistrez.
3. Dans l'onglet **Caméras**, donnez un nom à chaque canal, cochez **Associer** et **Afficher** pour ceux à voir dans le tableau de bord.
4. Appuyez sur **Enregistrer les caméras visibles**.
5. Revenez au tableau de bord et vérifiez la grille vidéo ; si nécessaire, utilisez **Réessayer la vidéo**.

## Commandes

### Configuration

| Commande | Effet |
| --- | --- |
| Mode de connexion : **Réseau local uniquement** | Fixe : l'enregistreur n'est accessible que depuis le réseau domestique. |
| Champs des données de connexion locale et utilisateur dédié | Indiquent à Home Control où se trouve l'enregistreur et avec quel utilisateur en visualisation seule se connecter. Le champ confidentiel laissé vide conserve la valeur enregistrée. |
| Menu **Protocole** | Connexion locale ou sécurisée avec certificat valide, selon la configuration de l'enregistreur. |
| **Enregistrer la connexion** | Applique les données de connexion. |
| **Déconnecter** | Retire la connexion dans Home Control ; n'efface pas les enregistrements sur l'enregistreur. |
| **Ouvrir l'interface de l'enregistreur** | Ouvre l'interface locale de l'enregistreur pour les vérifications et les configurations du fabricant. |
| **Télécharger le composant pour navigateur de bureau** | Télécharge l'extension de navigateur pour la vidéo locale sur l'ordinateur de la maison. |
| Pont tablette : **Actualiser l'état** | Vérifie si la tablette pont est en ligne. |
| Pont tablette : **Révoquer le pont** | Interrompt l'accès à distance via cette tablette. Une nouvelle association remplace la précédente. |
| Par canal : **Nom** (70 caractères maximum) | Nom de la caméra dans le tableau de bord. |
| Par canal : **Canal** 1–32 | Numéro du canal sur l'enregistreur. |
| Case **Associer** | Connecte ce canal à Home Control. |
| Case **Afficher** | Rend le canal visible dans le tableau de bord. Seuls les canaux associés et affichés apparaissent. |
| **Enregistrer les caméras visibles** | Applique les noms, les associations et la visibilité. Les lignes modifiables sont au nombre de 8 ; les autres canaux déjà associés restent inchangés. |
| **Réessayer la vidéo** | Revient au tableau de bord et redémarre la visualisation. |
| **Enregistrements** : secondes **avant** 0–30 (par défaut 5) et **après** 5–30 (par défaut 15), avec **Enregistrer** | Quelle quantité de vidéo inclure avant et après l'événement dans les enregistrements liés. |

### Tableau de bord et historique des mouvements

| Commande | Effet |
| --- | --- |
| Boutons **1**, **4**, **6** | Combien de caméras afficher ensemble dans la grille. |
| Toucher une caméra ou l'icône d'agrandissement | Met ce canal en plein cadre ; toucher à nouveau ou **✕** revient à la grille, sans ouvrir de flux supplémentaires. |
| **Agrandir** | Plein écran. |
| Changement de source vidéo | Lorsque les deux sont disponibles, choisit entre le réseau local et via la tablette. |
| **Réessayer la vidéo** | Réessaie de charger la vidéo après une erreur. |
| Flèches **Précédent / Suivant** et « Groupe X sur Y » | Font défiler les canaux au-delà de ceux visibles. |
| Filtres de mouvements : **Tout / Personnes / Véhicules / Vélos / Animaux** | N'affichent que les événements de cette catégorie ; les filtres n'apparaissent que pour les catégories actives. |
| Case **Notifiés uniquement** | Uniquement les événements qui ont généré une notification. |
| **Conservation de l'historique** : mode (catégories activées uniquement / tous les événements), jours 1–30, **Enregistrer** | Pendant combien de temps les événements restent. Réduire les jours demande confirmation car cela supprime les événements les plus anciens. |
| **Détail** de l'événement | Photo, caméra, heure, sujet détecté, résultat de la notification et enregistrement lié. |
| **Lire**, **Télécharger**, **Partager** l'enregistrement | Revoir, enregistrer ou partager la vidéo de l'événement, lorsqu'elle est disponible. Les formats originaux peuvent nécessiter le lecteur du fabricant. |
| **Inclure / Exclure** avec menu **Motif**, note et **Enregistrer la correction** | Apprend à Home Control quels événements signaler ou ignorer à l'avenir ; ne change pas le résultat original et n'envoie pas de notifications rétroactives. |
| **Supprimer l'événement** avec confirmation, **Fermer** | Efface le signalement individuel de l'historique ou ferme le détail. |
| **Demander dans le chat IA** | Pose une question à l'assistant sur la photo ou sur l'événement. |

## Délais et seuils

- Avec l'extension de navigateur, si le flux continu n'est pas possible, on passe à des images individuelles environ toutes les **3 secondes**, signalées comme telles.
- Les flux bloqués sont interrompus après environ **12 secondes**.
- En dehors du réseau local, sans tablette pont ou réseau privé, les demandes s'arrêtent et l'onglet indique « non disponible hors du réseau local » avec le bouton **Réessayer**.
- Événements conservés **1–30 jours** selon le choix ; enregistrements avec **0–30 secondes avant** et **5–30 secondes après** l'événement.

## Vérification du fonctionnement

1. Sur le réseau local, la grille affiche les canaux associés et affichés, avec les noms corrects.
2. Agrandissez un canal et revenez à la grille sans erreurs.
3. Générez un mouvement devant une caméra et vérifiez que l'événement apparaît dans l'historique avec photo et catégorie.
4. Si vous utilisez la tablette pont, **Actualiser l'état** la montre en ligne et depuis l'extérieur de la maison les images sur demande arrivent.

## Limites et hors ligne

- Le nombre de flux simultanés est limité par l'enregistreur : trop de canaux ouverts peuvent le saturer.
- La classification des événements peut se tromper : vérifiez la photo et le résultat avant d'agir.
- Les enregistrements via pont et l'accès à distance du fabricant pour les maisons déléguées ou transférées sont en cours de vérification et **ne doivent pas être considérés comme disponibles**.
- Les caméras génériques d'autres marques ne sont pas une compatibilité active.
- Si l'enregistreur est éteint ou hors réseau, les cadres affichent une attente, une erreur ou non disponible ; l'historique précédent reste consultable et l'enregistreur continue d'enregistrer selon ses paramètres lorsqu'il est allumé.

## Sécurité et confidentialité

Les images de la maison sont des données sensibles : utilisez un utilisateur en visualisation seule, limitez les utilisateurs et les autorisations, ne partagez pas l'accès à l'enregistreur et évaluez les obligations d'information envers les membres de la famille, les invités et les voisins filmés. N'exposez pas l'enregistreur à Internet.

## Problèmes courants

- **Canal absent dans le tableau de bord :** vérifiez les cases **Associer** et **Afficher** et que vous avez enregistré.
- **Vidéo figée ou en images :** réseau local lent ou flux refusé ; utilisez **Réessayer la vidéo** et réduisez les canaux affichés ensemble.
- **Depuis l'extérieur de la maison, on ne voit rien :** il faut la tablette pont en ligne ou un réseau privé domestique ; vérifiez l'état du pont.
- **Événements sans catégorie ou avec une mauvaise catégorie :** corrigez avec **Inclure/Exclure** et vérifiez le cadrage et l'éclairage de la caméra.
