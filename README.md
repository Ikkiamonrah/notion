# Notion

Application web progressive (PWA) de pilotage du quotidien professionnel : priorités du jour, plans d'action par site et responsable, comptes rendus de réunion, indicateurs datés avec objectifs, maître plan des projets CI et assistant IA. Sans serveur ni dépendance : toutes les données restent sur votre appareil.

**Accès à l'application : [ikkiamonrah.github.io/notion](https://ikkiamonrah.github.io/notion/)**

## Fonctionnalités

- Vue Aujourd'hui : date du jour, bouton d'ajout d'une action en tête de vue à droite des compteurs (tuile de compteurs compacte, hauteur stable, chaque libellé sur une seule ligne), compteurs (actions ouvertes, en retard, priorités), priorités du jour et échéances immédiates avec mise en avant des retards, sans répétition d'une action déjà affichée en priorité
- Plans d'action : barre en tête de vue (les trois filtres sur une ligne, la recherche partage la ligne du bouton d'ajout, plus besoin de faire défiler pour ajouter), fiche complète (titre, site, secteur, responsable, statut, récurrence, début du Gantt et échéance sur la même ligne, priorité du jour, notes, sous-tâches cochables saisies une par ligne), fiches compressées en hauteur (padding, marges et libellés resserrés, ligne d'actions compacte, boutons de chaque fiche placés à droite du contenu à toutes les largeurs pour réduire encore la hauteur des fiches : plus de tâches à l'écran), fenêtre de saisie élargie en paysage, fiches cliquables (un appui hors boutons ouvre la fenêtre de modification), boutons des fiches à droite en portrait étroit (corps à gauche, hauteur compressée, défilements raccourcis), filtres par statut, site, responsable et recherche libre, tri automatique (retards d'abord, puis priorités, puis échéances croissantes), statut modifiable en un geste depuis la fiche, récurrence au standard de Gestion des tâches (chaque semaine, deux semaines, mois ; badge sur la fiche et le Kanban, occurrence suivante créée à la soldation), soldation en un geste (l'action soldée rejoint l'Archive), statut « Annulé » à la création et à l'édition (une action annulée rejoint l'Archive avec la date du jour, sans créer d'occurrence, et se rouvre depuis l'Archive), réouverture depuis l'Archive
- Gantt : actions ouvertes tracées de leur date de début (à défaut, leur date de création) jusqu'à leur échéance, graduées par semaine avec trait du jour, titre et dates en clair au-dessus de chaque barre, un appui sur une ligne ouvre la fiche, la vue occupe toute la largeur de page
- Kanban : actions ouvertes réparties en colonnes par statut (en retard, à faire, en cours, en attente) étirées à la pleine largeur de page, « en retard » étant automatique (une tâche non soldée à la date d'échéance planifiée s'y affiche d'elle-même, ses fiches ne s'en détachent pas : le retard ne se retire qu'en soldant ou en replanifiant), fiches déplaçables d'une colonne à l'autre en un appui long suivi d'un glissement (le statut est mis à jour), un appui sur une fiche ouvre la fiche, filtres rapides par priorité du jour et par échéance (dépassée, aujourd'hui, sous 7 jours, sans échéance) appliqués à toutes les colonnes, les actions soldées rejoignent l'Archive plutôt qu'une colonne
- Comptes rendus de réunion : date, titre, site, participants, points abordés et décisions prises, retranscription automatique du compte rendu par l'IA configurée (les notes brutes sont restructurées en texte professionnel), création d'action en un geste depuis une décision, fiche de liste allégée (titre et date en tête, participants, un appui ouvre la fenêtre), compte rendu et décisions lus dans la fenêtre (champs élargis, hauteur adaptée au texte enregistré, tous les boutons regroupés en bas de la fenêtre sur une même ligne toujours visible (deux rangées compactes sur smartphone en portrait)), fenêtre occupant la largeur de la page en paysage, historique rangé du plus récent au plus ancien
- Indicateurs : nom, unité, objectif et sens de l'objectif (plus haut ou plus bas est mieux), points de mesure datés, tendance depuis la mesure précédente, statut objectif atteint ou sous l'objectif, tableau de bord scorecard en tête de vue (dernière valeur en grand, tendance colorée selon le sens de l'objectif, objectif et statut par indicateur)
- Masterplan : maître plan des projets d'amélioration continue (numéro, projet, indicateur avec son unité propre portée par la ligne : €, kg, m²…, économies potentielles, réalisées et extrapolées, date de fin, remarques, pilote, sponsor, statut), calendrier hebdomadaire à en-tête deux niveaux (mois puis semaines ISO) avec barres colorées par statut, semaine courante repérée, colonnes de semaines de largeur standardisée, colonnes N° et Projets figées au défilement, fenêtre de saisie élargie en paysage avec création, modification et suppression, export du maître plan en fichier Excel
- Archive : actions marquées « Fait » ou « Annulé » (archivées au standard de Gestion des tâches, date du jour) ou archivées en un geste depuis leur fiche, retirées des vues actives, des compteurs et du contexte de l'assistant, conservées avec recherche, tri et filtre par site, date d'archivage en ligne avec le statut (la fiche archivée garde la hauteur d'une fiche d'action), badge « Fait » au visuel adouci, restauration (statut conservé), réouverture des actions soldées ou annulées (repasse à faire) ou suppression définitive, fiches compressées en hauteur au standard de la vue Actions (padding et marges réduits, libellés et rangée d'actions resserrés), barre d'outils au visuel de Gestion des tâches (recherche élargie et listes déroulantes alignées sur une ligne flexible)
- Outils CI : outils d'amélioration continue en tuiles ; « 5 pourquoi » : feuille à renseigner (problème constaté, cinq « pourquoi », action corrective sur la cause racine) copiable dans le presse-papiers ; « SWOT » : matrice 2×2 forces, faiblesses, opportunités, menaces (en-têtes bilingues, une ligne par item) copiable dans le presse-papiers ; « Gemba Walk » : relevé terrain (date, heure, secteur, observateurs, collaborateurs rencontrés, grille d'observation par axe avec statut et constat pour chaque point de contrôle, plan d'actions de suivi des écarts une ligne par écart) copiable dans le presse-papiers ; « 6M » : diagramme des causes (effet constaté, six familles de causes — matière, machine, main-d'œuvre, méthode, milieu, mesure —, une cause par ligne, plan d'actions) copiable dans le presse-papiers ; « brainstorming » : production d'idées sur un thème (idées émises une par ligne, sélection des idées retenues, plan d'actions) copiable dans le presse-papiers ; « QQOQCP » : cadrage complet d'un problème (quoi, où, quand, qui, comment, pourquoi, plan d'actions) copiable dans le presse-papiers ; les feuilles des six outils sont sauvegardées dans les données et restaurées à l'ouverture ; bouton « Effacer » dans chaque feuille : une confirmation « Voulez-vous effacer le formulaire ? » s'affiche avant le vidage, puis la feuille se vide et l'effacement est aussitôt sauvegardé, sans toucher aux trames enregistrées ; une trame renseignée peut être enregistrée, rechargée dans les champs ou supprimée depuis la liste des trames de chaque outil
- Assistant IA (Mistral AI ou Google Gemini) : questions sur vos actions, vos retards, vos indicateurs et votre maître plan, réponses générées à partir de vos données locales, suggestions de questions rapides ; l'onglet IA n'apparaît dans le bandeau que si une clé API est renseignée dans les Réglages
- Réglages : thème (sombre par défaut au premier lancement), assistant IA (fournisseur, clé API, test de connexion), couleurs des sites (pastille par site, personnalisation enregistrée aussitôt), export et import JSON, synchronisation GitHub, réinitialisation
- Application installable, fonctionne hors connexion, interface adaptative smartphone, tablette et ordinateur (bandeau de navigation sur deux rangées en portrait étroit, icônes seules et toutes accessibles en paysage smartphone), tailles de police uniformisées dans toute l'application (échelle à quatre tailles : 11, 13, 14 et 16 px), boutons des fiches placés à droite du contenu dans les vues Actions et Archive, notifications et confirmations internes, carte de mise à jour avec bouton Recharger, fermeture des fenêtres par la touche Échap, fenêtres occupant la hauteur disponible de la page pour maximiser l'espace de travail (notamment les fenêtres des outils CI), ascenseurs des fenêtres masqués et révélés au survol de la zone défilante, raccourcis d'application (Actions, Indicateurs, Masterplan)

## Historique des mises à jour

Seules les deux dernières mises à jour sont conservées ici pour simplifier la lecture.

- 1.0.43 : outils CI : sixième outil, le « QQOQCP » (cadrage complet d'un problème : quoi, où, quand, qui, comment, pourquoi, plan d'actions)
- 1.0.42 : archive : hauteur des fiches normalisée sur la vue Actions, date d'archivage en ligne avec le statut (plus de ligne propre)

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
