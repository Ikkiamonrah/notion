# Notion

Application web progressive (PWA) de pilotage du quotidien professionnel : priorités du jour, plans d'action par site et responsable, comptes rendus de réunion, indicateurs datés avec objectifs, maître plan des projets CI et assistant IA. Sans serveur ni dépendance : toutes les données restent sur votre appareil.

**Accès à l'application : [ikkiamonrah.github.io/notion](https://ikkiamonrah.github.io/notion/)**

## Fonctionnalités

- Vue Aujourd'hui : date du jour, compteurs (actions ouvertes, en retard, priorités), priorités du jour et échéances immédiates avec mise en avant des retards, sans répétition d'une action déjà affichée en priorité
- Plans d'action : barre en tête de vue (les trois filtres sur une ligne, la recherche partage la ligne du bouton d'ajout, plus besoin de faire défiler pour ajouter), fiche complète (titre, site, secteur, responsable, échéance, début du Gantt facultatif, statut, récurrence, priorité du jour, notes, sous-tâches cochables saisies une par ligne), filtres par statut, site, responsable et recherche libre, tri automatique (retards d'abord, puis priorités, puis échéances croissantes), statut modifiable en un geste depuis la fiche, récurrence au standard de Gestion des tâches (chaque semaine, deux semaines, mois ; badge sur la fiche et le Kanban, occurrence suivante créée à la soldation), soldation en un geste (l'action soldée rejoint l'Archive), réouverture depuis l'Archive
- Gantt : actions ouvertes tracées de leur date de début (à défaut, leur date de création) jusqu'à leur échéance, graduées par semaine avec trait du jour, titre et dates en clair au-dessus de chaque barre, un appui sur une ligne ouvre la fiche, la vue occupe toute la largeur de page
- Kanban : actions ouvertes réparties en colonnes par statut (à faire, en cours, en attente) étirées à la pleine largeur de page, fiches déplaçables d'une colonne à l'autre en un appui long suivi d'un glissement (le statut est mis à jour), un appui sur une fiche ouvre la fiche, filtres rapides par priorité du jour et par échéance (dépassée, aujourd'hui, sous 7 jours, sans échéance) appliqués à toutes les colonnes, les actions soldées rejoignent l'Archive plutôt qu'une colonne
- Comptes rendus de réunion : date, titre, site, points abordés et décisions prises, création d'action en un geste depuis une décision, historique rangé du plus récent au plus ancien
- Indicateurs : nom, unité, objectif et sens de l'objectif (plus haut ou plus bas est mieux), points de mesure datés, tendance depuis la mesure précédente, statut objectif atteint ou sous l'objectif, tableau de bord scorecard en tête de vue (dernière valeur en grand, tendance colorée selon le sens de l'objectif, objectif et statut par indicateur)
- Masterplan : maître plan des projets d'amélioration continue (numéro, projet, indicateur, économies potentielles, réalisées et extrapolées, date de fin, remarques, pilote, sponsor, statut), calendrier hebdomadaire à en-tête deux niveaux (mois puis semaines ISO) avec barres colorées par statut, semaine courante repérée, colonnes N° et Projets figées au défilement, fenêtre de saisie avec création, modification et suppression
- Activité (faits marquants) : consignation au fil de la semaine classée par processus (Direction, QSE, RH, ADV/Commerce, Production, Logistique, Maintenance, SI), navigation par semaine ISO, bilan hebdomadaire consolidé en un geste (faits groupés, indicateurs, points d'attention, priorités S+1) copiable dans le presse-papiers
- Archive : actions marquées « Fait » (archivées au standard de Gestion des tâches, date du jour) ou archivées en un geste depuis leur fiche, retirées des vues actives, des compteurs et du bilan hebdomadaire, conservées avec recherche, tri et filtre par site, date d'archivage portée par la fiche, restauration (statut conservé), réouverture des actions soldées (repasse à faire) ou suppression définitive, barre d'outils au visuel de Gestion des tâches (recherche élargie et listes déroulantes alignées sur une ligne flexible)
- Outils CI : outils d'amélioration continue en tuiles ; « 5 pourquoi » : feuille à renseigner (problème constaté, cinq « pourquoi », action corrective sur la cause racine) copiable dans le presse-papiers ; « SWOT » : matrice 2×2 forces, faiblesses, opportunités, menaces (en-têtes bilingues, une ligne par item) copiable dans le presse-papiers ; les feuilles des deux outils sont sauvegardées dans les données et restaurées à l'ouverture
- Assistant IA (Mistral AI ou Google Gemini) : questions sur vos actions, vos retards, vos indicateurs et votre maître plan, réponses générées à partir de vos données locales, suggestions de questions rapides ; l'onglet IA n'apparaît dans le bandeau que si une clé API est renseignée dans les Réglages
- Réglages : thème (sombre par défaut au premier lancement), assistant IA (fournisseur, clé API, test de connexion), couleurs des sites (pastille par site, personnalisation enregistrée aussitôt), export et import JSON, synchronisation GitHub, réinitialisation
- Application installable, fonctionne hors connexion, interface adaptative smartphone, tablette et ordinateur (bandeau de navigation sur deux rangées en portrait étroit, icônes seules et toutes accessibles en paysage smartphone), notifications et confirmations internes, carte de mise à jour avec bouton Recharger, fermeture des fenêtres par la touche Échap, raccourcis d'application (Actions, Indicateurs, Masterplan)

## Historique des mises à jour

Seules les deux dernières mises à jour sont conservées ici pour simplifier la lecture.

- 1.0.23 : Outils CI : les feuilles du « 5 pourquoi » et du « SWOT » sont sauvegardées dans les données et restaurées à l'ouverture ; la vue Outils CI occupe toute la largeur de page et ses fenêtres s'élargissent en paysage
- 1.0.22 : Outils CI : deuxième outil, le « SWOT » — une tuile ouvre la matrice 2×2 au format de la trame (forces, faiblesses, opportunités, menaces, en-têtes bilingues), une ligne par item, copiable dans le presse-papiers

## Installation

1. Ouvrez l'adresse de l'application dans votre navigateur.
2. Ajoutez-la à votre écran d'accueil : elle s'installe comme une application et fonctionne hors connexion.

## Sauvegarde des données

- Les données sont enregistrées dans le stockage local du navigateur, par appareil ; l'application fonctionne intégralement hors ligne.
- Export et import JSON depuis les Réglages ; le fichier exporté (`sauvegarde-notion.json`) peut être déposé sur Google Drive ou tout autre stockage via l'app Fichiers.
- Synchronisation GitHub : envoi et récupération manuels, récupération automatique à l'ouverture, sauvegarde automatique toutes les 5 minutes, jeton stocké uniquement sur l'appareil.
- Pensez à exporter régulièrement une sauvegarde JSON depuis les Réglages.

## Structure du dépôt

- `index.html` : page unique de l'application (vues, fenêtres d'édition, réglages, carte de mise à jour)
- `css/style.css` : charte graphique commune
- `js/app.js` : logique de l'application (données, rendu, assistant IA, GitHub, export/import)
- `sw.js` : service worker assurant le cache et le fonctionnement hors connexion
- `manifest.webmanifest` : manifeste PWA (installation, icônes, raccourcis)
- `icon.svg`, `icon-192.png`, `icon-512.png` : icônes de l'application
- `scripts/icones.js` et `.github/workflows/icones.yml` : génération et publication automatiques des icônes PNG

## Confidentialité

- Vos données (actions, réunions, indicateurs, projets CI, feuilles des outils CI, réglages) sont enregistrées dans le stockage local de votre navigateur et ne quittent jamais votre appareil.
- Aucune donnée n'est envoyée à un serveur tiers, sauf aux services que vous configurez : API Mistral AI ou Gemini (assistant), et GitHub (synchronisation des sauvegardes).
