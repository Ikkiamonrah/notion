# Notion

Application web progressive (PWA) de pilotage du quotidien professionnel : priorités du jour, plans d'action par site et responsable, comptes rendus de réunion, indicateurs datés avec objectifs, revue hebdomadaire guidée et assistant IA. Sans serveur ni dépendance : toutes les données restent sur votre appareil.

**Accès à l'application : [ikkiamonrah.github.io/notion](https://ikkiamonrah.github.io/notion/)**

## Fonctionnalités

- Vue Aujourd'hui : date du jour, compteurs (actions ouvertes, en retard, priorités), encart de rappel de la revue hebdomadaire dès sept jours sans revue, priorités du jour et échéances immédiates avec mise en avant des retards, sans répétition d'une action déjà affichée en priorité
- Plans d'action : fiche complète (titre, site, secteur, responsable, échéance, début du Gantt facultatif, statut, priorité du jour, notes), filtres par statut, site, responsable et recherche libre, tri automatique (retards d'abord, puis priorités, puis échéances croissantes), soldation et réouverture en un geste
- Gantt : actions ouvertes tracées de leur date de début (à défaut, leur date de création) jusqu'à leur échéance, graduées par semaine avec trait du jour, titre et dates en clair au-dessus de chaque barre, un appui sur une ligne ouvre la fiche
- Kanban : actions réparties en colonnes par statut, fiches déplaçables d'une colonne à l'autre en un appui long suivi d'un glissement (le statut est mis à jour), un appui sur une fiche ouvre la fiche, filtres rapides par priorité du jour et par échéance (dépassée, aujourd'hui, sous 7 jours, sans échéance) appliqués à toutes les colonnes
- Comptes rendus de réunion : date, titre, site, points abordés et décisions prises, création d'action en un geste depuis une décision, historique rangé du plus récent au plus ancien
- Indicateurs : nom, unité, objectif et sens de l'objectif (plus haut ou plus bas est mieux), points de mesure datés, tendance depuis la mesure précédente, statut objectif atteint ou sous l'objectif, tableau de bord scorecard en tête de vue (dernière valeur en grand, tendance colorée selon le sens de l'objectif, objectif et statut par indicateur)
- Revue hebdomadaire guidée : cinq points de contrôle (purger les actions terminées, mettre à jour les indicateurs, relire les comptes rendus, définir les priorités, nettoyer les échéances) et notes de la semaine, historique daté
- Activité (faits marquants) : consignation au fil de la semaine classée par processus (Direction, QSE, RH, ADV/Commerce, Production, Logistique, Maintenance, SI), navigation par semaine ISO, bilan hebdomadaire consolidé en un geste (faits groupés, indicateurs, points d'attention, priorités S+1) copiable dans le presse-papiers
- Archive : actions archivées en un geste depuis leur fiche, retirées des vues actives, des compteurs et du bilan hebdomadaire, conservées avec recherche, tri et filtre par site, date d'archivage portée par la fiche, restauration (statut conservé) ou suppression définitive, barre d'outils au visuel de Gestion des tâches (recherche élargie et listes déroulantes alignées sur une ligne flexible)
- CI : vue dédiée aux outils CI, vide pour l'instant, qui les accueillera au fil des prochaines mises à jour
- Assistant IA (Mistral AI ou Google Gemini) : questions sur vos actions, vos retards, vos indicateurs et vos revues, réponses générées à partir de vos données locales, suggestions de questions rapides ; l'onglet IA n'apparaît dans le bandeau que si une clé API est renseignée dans les Réglages
- Réglages : thème (sombre par défaut au premier lancement), assistant IA (fournisseur, clé API, test de connexion), couleurs des sites (pastille par site, personnalisation enregistrée aussitôt), export et import JSON, synchronisation GitHub, réinitialisation
- Application installable, fonctionne hors connexion, interface adaptative smartphone, tablette et ordinateur, notifications et confirmations internes, carte de mise à jour avec bouton Recharger, fermeture des fenêtres par la touche Échap, raccourcis d'application (Actions, Indicateurs, Revue)

## Historique des mises à jour

Seules les deux dernières mises à jour sont conservées ici pour simplifier la lecture.

- 1.0.12 : Archive : barre d'outils au visuel de Gestion des tâches (recherche élargie et listes déroulantes alignées sur une ligne flexible) ; CI : nouvelle vue entre Archive et IA, qui accueillera les outils CI
- 1.0.11 : Activité : le menu des faits marquants est renommé Activité (saisie, navigation et bilan inchangés) ; Indicateurs : tableau de bord scorecard en tête de vue, une tuile par indicateur (dernière valeur, tendance, objectif, statut)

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

- Vos données (actions, réunions, indicateurs, revues, réglages) sont enregistrées dans le stockage local de votre navigateur et ne quittent jamais votre appareil.
- Aucune donnée n'est envoyée à un serveur tiers, sauf aux services que vous configurez : API Mistral AI ou Gemini (assistant), et GitHub (synchronisation des sauvegardes).
