---
title: "Shelly"
description: "Connecter des appareils Shelly pour portails, portes basculantes, lumières, capteurs et prise de la tablette."
sidebar_position: 2
---

# Shelly

## À quoi ça sert

Le plugin Shelly commande et lit les appareils Shelly déjà ajoutés à la maison dans l'application officielle du fabricant. Dans le tableau de bord, il alimente :

- **Portails** et **Portes basculantes** : boutons à impulsion ;
- **Lumières** : allumage, luminosité et température de couleur où elle est prise en charge ;
- **Petit box** dans l'onglet Portails : capteur de contact en lecture seule (maximum 1) ;
- **Horloge & météo** : capteur de température et d'humidité dans la maison ;
- **Prise de la tablette** dans Autres appareils : lecture seule de l'état d'alimentation.

## Qui le configure

Le **propriétaire** ou l'**installateur autorisé**. L'utilisateur utilise les commandes dans le tableau de bord ; l'utilisateur invité uniquement celles accordées.

## Ce qu'il faut au préalable

- Appareils déjà ajoutés et vérifiés en ligne dans l'application officielle Shelly, avec votre compte officiel du fabricant.
- Capteurs sans fil associés à un appareil pont compatible et visibles dans le service du fabricant.
- Pour les portails et les portes basculantes : relais adapté à l'impulsion, avec **extinction automatique active entre 1,40 et 1,70 secondes**, vérifiée directement sur l'appareil par l'installateur. Home Control lit cette durée et ne la duplique pas. N'associez pas à une impulsion un appareil non adapté.
- Connexion Internet : la connexion passe par le service du fabricant.

## Connexion étape par étape

1. Activez le plugin Shelly dans **Paramètres → Plugin**.
2. Dans le compte officiel du fabricant, activez l'accès via son service et récupérez les données de connexion requises.
3. Dans **Paramètres → Shelly**, onglet **Connexion**, saisissez les données requises et enregistrez.
4. Appuyez sur **Test de connexion** : c'est une vérification en lecture seule et elle confirme combien d'appareils sont présents.
5. Dans l'onglet **Appareils**, appuyez sur **Détecter les appareils** et utilisez **Choisir** sur l'appareil à ajouter.
6. Vérifiez le nom visible et la zone, puis appuyez sur **Associer**.
7. Répétez pour chaque appareil et vérifiez dans le tableau de bord.

Ni le mot de passe du compte Shelly ni les données locales du relais individuel ne sont nécessaires : seules les données de connexion fournies par le portail officiel du fabricant sont nécessaires.

## Commandes

### Configuration

| Commande | Effet |
| --- | --- |
| Champs des données de connexion, avec afficher/masquer | Connectent le compte du fabricant. La valeur déjà enregistrée n'est pas réaffichée ; afficher/masquer ne révèle que ce que vous êtes en train de saisir. |
| **Enregistrer la nouvelle clé** | Enregistre les nouvelles données de connexion. |
| **Test de connexion** | Vérifie en lecture seule que la connexion fonctionne et combien d'appareils sont présents. |
| **Déconnecter** | Retire la connexion : les onglets Shelly cessent de lire et de commander jusqu'à ce que vous reconnectiez. |
| **Détecter les appareils** | Liste les appareils du compte, avec nom et modèle ; ceux déjà associés sont marqués. |
| **Choisir** | Préremplit le formulaire d'association avec cet appareil. |
| Champ identifiant de l'appareil | Indique quel appareil associer ; normalement, il est prérempli par **Choisir**. |
| **Nom visible** (70 caractères maximum) | Nom affiché dans le tableau de bord et sur la carte. |
| Menu **Zone** | Portails, Portails → Petit box (maximum 1), Portes basculantes, Thermostat, Caméras, Lumières, Autres appareils, Horloge & météo → capteur de température et d'humidité. Capteur climatique uniquement dans Horloge & météo ; ampoules uniquement dans Lumières ; prise de la tablette uniquement dans Autres appareils et uniquement si déjà appairée depuis l'application. |
| Menu **Caméra après l'impulsion** | Pour les portails et les portes basculantes : **Aucune**, ou une caméra visible à agrandir après une impulsion confirmée. |
| **Vérifier l'identifiant** | Lit l'état avant l'association : en ligne, contact, luminosité, batterie, inclinaison ; pour le capteur climatique, confirme la température, l'humidité et la batterie. |
| **Associer** | Rend l'appareil visible dans le tableau de bord dans la zone choisie. |
| **Déconnecter** (capteur climatique) | Dissocie le capteur de Horloge & météo. |
| Menu **Durée** de l'aperçu caméra : 5, 10, 15, 20, 30, 45 ou 60 secondes (par défaut 15) et **Enregistrer la durée** | Pendant combien de temps la caméra associée reste agrandie après une impulsion confirmée, avec compte à rebours et bouton **✕ Fermer**. |
| Interrupteur **Vibration des commandes**, **Tester la vibration**, **Enregistrer les commandes** | Active la vibration de confirmation des commandes, la teste et enregistre le choix. |

### Tableau de bord

| Commande | Effet |
| --- | --- |
| Bouton rond portail/porte basculante | Envoie **une seule impulsion** après vérification automatique ; se désactive pendant l'envoi et en cas de blocage. |
| Petit box | Lecture seule : contact **Ouvert/Fermé/Inconnu**, luminosité, batterie et inclinaison ; signale si la lecture est ancienne. |
| Capteur météo | Température, humidité et batterie du capteur dans Horloge & météo. |
| Lumière : **Allumer/Éteindre** | Allume ou éteint l'ampoule. |
| Curseur **Luminosité** 1–100 % | Règle l'intensité ; actif uniquement avec la lumière allumée et un état frais. |
| Curseur **Température de couleur** 2700–6500 K, si prise en charge | Règle le ton de la lumière ; boutons rapides **Chaude** (2700 K), **Neutre** (4600 K), **Froide** (6500 K). |
| **Actualiser** (lumières) | Relit l'état de l'ampoule. La consommation instantanée et le mode nuit sont affichés si l'appareil les expose. |
| Prise de la tablette | Lecture seule : alimentation active ou suspendue, dernière lecture, **Historique 24 heures** et **Actualiser**. Le tableau de bord ne commande pas la prise : c'est l'application sur la tablette qui la gère. |

## Délais et seuils

- Impulsion : extinction automatique du relais entre **1,40 et 1,70 secondes**, vérifiée par l'installateur.
- Capteur de contact : lecture considérée comme non mise à jour après environ **75 secondes**, masquée après **5 minutes** sans lecture.
- Lumières : aucune interrogation continue, pour contenir le trafic vers le service du fabricant ; après une commande, l'état est relu après environ **1,6 secondes**.
- Aperçu caméra après impulsion : **5–60 secondes**, par défaut 15.

## Vérification du fonctionnement

1. **Test de connexion** réussi et nombre d'appareils attendu.
2. Chaque appareil associé apparaît dans la bonne zone avec un état frais.
3. Une lumière répond à l'allumage et aux curseurs.
4. Une impulsion sur un portail ou une porte basculante est acceptée et, si elle est associée, la caméra s'agrandit. Vérifiez toujours en personne la position réelle.

## Limites et hors ligne

- Sans Internet ou avec un appareil hors ligne, les commandes ne partent pas et l'état est non disponible.
- « Commande acceptée » confirme l'acceptation, **pas la position physique** du portail ou de la porte basculante : sans capteur physique, il n'y a pas de confirmation de fermeture.
- Des demandes trop fréquentes peuvent être temporairement limitées par le fabricant : attendez, sans répéter les tests en continu.
- En déconnectant le service, les appareils continuent de fonctionner avec les commandes locales et l'application du fabricant.

## Sécurité et confidentialité

Les données de connexion donnent accès aux appareils du compte : conservez-les confidentielles, saisissez-les uniquement dans Home Control et dans le portail officiel du fabricant, et régénérez-les depuis le portail si vous soupçonnez une fuite. N'accordez l'impulsion sur les portails et les portes basculantes qu'à ceux qui en ont vraiment besoin.

## Problèmes courants

- **Appareil non détecté :** vérifiez-le en ligne dans l'application officielle ; les capteurs sans fil doivent être visibles via leur appareil pont.
- **Impulsion refusée :** l'extinction automatique du relais pourrait ne pas être dans la durée sûre : faites-la vérifier par l'installateur, ne forcez pas.
- **État ancien ou absent :** vérifiez la connexion et l'alimentation de l'appareil ; attendez une lecture fraîche avant de commander.
- **Les lumières ne réagissent pas aux curseurs :** elles doivent être allumées et accessibles ; appuyez sur **Actualiser** et réessayez une fois.
