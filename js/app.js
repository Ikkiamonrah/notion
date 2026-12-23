/* Notion — cockpit quotidien (logique applicative, standard de la famille).
   Conventions : APPV et le cache du service worker avancent ensemble
   (format X.Y.Z), chaque version porte un commentaire ci-dessous et une
   NOTES dans sw.js. */
/* v1.1.0 : première version : vue Aujourd'hui (priorités et échéances),
   plans d'action filtrables, comptes rendus de réunion, indicateurs avec
   historique daté, revue hebdomadaire guidée, assistant IA (Mistral AI ou
   Gemini), synchronisation GitHub, export et import, carte de mise à jour. */
/* v1.1.1 : icônes au gabarit de la famille : fond radial sombre plein cadre
   (standard Collection Vinyles), tableau de bord blanc conservé, script et
   workflow de génération mis au standard avec déclenchement manuel. */
/* v1.0.2 : renumérotation : la construction se poursuit en série 1.0.x,
   le passage en 1.1.0 marquera la version terminée ; aucun changement
   fonctionnel. */
/* v1.0.3 : réunions : bouton « Créer une action » sur chaque compte rendu :
   la fenêtre d'action s'ouvre préremplie depuis la première décision (titre,
   borné à 120 caractères), le site est reporté, l'origine est citée dans les
   notes et les décisions suivantes y sont recopiées. */
/* v1.0.4 : icônes : la trame couleur de la famille s'applique au symbole :
   le tableau de bord prend le fond sombre #14161f et un bandeau d'accent
   au dégradé violet (#a78bfa → #6d5ae0, standard Collection Vinyles),
   contour, lignes et coche blancs conservés ; le contour supérieur de la
   carte est corrigé dans les icônes PNG (arête erronée à mi-hauteur du
   bandeau) et les icônes sont régénérées par le workflow. */
/* v1.0.5 : vues Gantt et Kanban au standard de Gestion des tâches : les
   actions ouvertes se tracent de leur début (champ facultatif « Début
   (Gantt) », à défaut la date de création) jusqu'à leur échéance sur un
   diagramme gradué par semaine avec trait du jour, et se répartissent
   par statut sur une planche Kanban dont les fiches se déplacent d'une
   colonne à l'autre en un appui long suivi d'un glissement ; un appui
   sur une ligne du Gantt ou une fiche du Kanban ouvre la fenêtre
   d'édition de l'action. */
/* v1.0.6 : uniformisation des boutons d'ajout au standard de Gestion des
   tâches (dégradé plein de la famille, .btn-succes de la barre d'outils GI)
   et couleur par site personnalisable : chaque site porte une pastille de
   couleur (palette par défaut attribuée par le nom, couleur personnalisée
   dans les Réglages, carte « Couleurs des sites ») affichée dans les vues
   Aujourd'hui, Actions, Gantt, Kanban et Réunions ; la personnalisation
   s'enregistre dans les données (tableau sites) et suit l'export, l'import
   et la synchronisation GitHub. */
/* v1.0.7 : vue Aujourd'hui, anti-redondance : une action portée en priorité
   du jour n'est plus répétée dans la liste des échéances immédiates (elle
   reste dans la vue Actions, sur le Gantt et dans le Kanban). */
/* v1.0.8 : vue « Faits marquants » : consignation au fil de l'eau classée
   par processus (1.1 à 1.8, standard du bilan hebdomadaire AIV), navigation
   par semaine ISO, et consolidation d'un bilan hebdomadaire copiable :
   faits de la semaine groupés par processus, derniers valeurs des
   indicateurs, points d'attention (actions en retard ouvertes) et
   priorités de la semaine suivante. */
/* v1.0.9 : vue « Archive » au standard de Gestion des tâches : une action
   peut être archivée depuis sa fiche (bouton Archiver), elle quitte alors les vues
   actives (Aujourd'hui, Actions, Gantt, Kanban), les compteurs, le
   contexte de l'assistant IA et le bilan hebdomadaire ; l'Archive la
   conserve avec recherche, tri et filtre par site, la date d'archivage est
   portée par la fiche, chaque action archivée reste modifiable,
   restaurable (elle retrouve son statut d'origine) ou supprimable
   définitivement. */
/* v1.0.10 : filtres rapides du Kanban au standard de Gestion des tâches :
   priorité (toutes, priorité du jour, hors priorité) et échéance (toutes,
   dépassée, aujourd'hui, sous 7 jours, sans échéance), appliqués à toutes
   les colonnes, les compteurs suivent le filtrage. */
/* v1.0.11 : la vue « Faits marquants » s'appelle « Activité » dans le menu
   (les données, la fenêtre de saisie et le bilan hebdomadaire sont
   inchangés) et la vue Indicateurs s'ouvre sur un tableau de bord
   scorecard : une tuile par indicateur avec la dernière valeur en grand,
   la tendance depuis le point précédent colorée selon le sens de
   l'objectif, l'objectif et le statut, au-dessus des fiches détaillées. */
/* v1.0.12 : la barre d'outils de l'Archive prend le visuel de Gestion des
   tâches (recherche élargie et listes déroulantes alignées sur une ligne
   flexible) et une vue CI s'ajoute entre Archive et IA : elle est vide
   pour l'instant et accueillera les outils CI au fil des mises à jour. */
/* v1.0.13 : le menu « CI » s'appelle « Outils CI » (libellés du bandeau et
   de la vue) ; la vue, ses identifiants internes et son contenu sont
   inchangés, elle reste prête à accueillir les outils CI. */
/* v1.0.14 : le statut d'une action se change en un geste depuis la fiche
   (liste déroulante dans la ligne d'actions, standard de Gestion des
   tâches) ; la fenêtre de modification reste disponible, les fiches
   archivées ne portent pas le sélecteur. */
/* v1.0.15 : sous-tâches des actions au standard de Gestion des tâches :
   saisie « une sous-tâche par ligne » ([x] devant une étape faite) dans
   la fenêtre de l'action, étapes cochables en un geste sur la fiche,
   progression (faites/total) sur les fiches du Kanban. */
/* v1.0.16 : Masterplan : le menu Revue disparaît, remplacé par le maître
   plan des projets d'amélioration continue (standard du maitre plan
   CI Riou Glass) : tableau des projets avec économies (potentiel,
   réalisé, extrapolé), dates de fin, pilote et sponsor, calendrier
   hebdomadaire à en-tête deux niveaux (mois, semaines) et barres
   colorées par statut ; fenêtre de saisie, semaine courante repérée,
   colonnes N° et Projets figées au défilement. */
/* v1.0.17 : navigation smartphone : en paysage, la bande latérale ne coupe
   plus les derniers menus (icônes seules compactées, défilement de
   secours, pastille violette sur le menu actif) ; en portrait étroit,
   le bandeau du bas se répartit sur deux rangées de libellés complets,
   tous les menus restant visibles et atteignables. */
/* v1.0.18 : au standard de Gestion des tâches, une action marquée
   « Fait » est archivée : elle rejoint l'Archive (date du jour),
   quitte les vues actives et s'y rouvre par « Rouvrir » ; les actions
   soldées d'avant le chantier sont rattrapées au chargement. */
/* v1.0.87 : navigation et traçabilité : les filtres des vues Actions,
   Réunions, Masterplan et Multi-sites sont mémorisés entre les visites,
   la charge à 7 et 30 jours est suivie par site, et chaque action créée
   depuis une décision conserve son lien avec le compte rendu d'origine. */
/* v1.0.86 : correction de la mise en page Multi-sites : les quatre panneaux
   sont répartis dans deux colonnes indépendantes de largeurs égales, sans
   rangée de détail commune ni trou vertical. Les données et interactions
   sont conservées. */
/* v1.0.85 : vue Multi-sites enrichie : espace de détail utilisé pour les
   comptes rendus et les projets CI, compteurs et échéances cliquables,
   filtres de site dans les vues Actions, Réunions et Masterplan. Données,
   identifiants et interactions existantes conservés. */
/* v1.0.84 : chantiers de fiabilité et de pilotage : suspicion de conflit
   sur les envois GitHub automatiques, calculs KPI testables, occurrences
   récurrentes réelles, import et export JSON couverts par des tests, et
   actions issues des outils CI rattachées à un site et à un projet avec
   suivi des statuts. Données, identifiants et interactions conservés. */
/* v1.0.83 : vue Multi-sites alignée sur les composants visuels
   d'Aujourd'hui : KPI compacts, panneaux cartographiés, filtre borné et
   thèmes sombre et clair harmonisés. Données et interactions conservées. */
/* v1.0.81 : chantiers de fiabilité : service worker sans repli HTML pour
   les ressources, activation des mises à jour sur action utilisateur,
   confirmations et copies de sécurité de la synchronisation GitHub,
   restauration d'une copie de sécurité et tests automatisés Node. */
/* v1.0.80 : corrections de conformité : pré-cache des icônes PNG,
   harmonisation des couleurs PWA, placeholders de version statiques
   alignés et historique README limité aux deux dernières mises à jour.
   Les données, les identifiants et toutes les interactions sont conservés. */
/* v1.0.79 : correction de la vue Indicateurs : chaque tuile de mesure
   conserve son contenu sur DEUX lignes en hauteur, avec une hauteur
   minimale doublée, et non une répartition des tuiles sur deux rangées.
   Les données, les identifiants et toutes les interactions sont conservés. */
/* v1.0.78 : vue Indicateurs : les tuiles de mesures de chaque
   indicateur sont réparties sur deux lignes, avec les données, les
   identifiants et toutes les interactions conservés. */
/* v1.0.77 : vue Indicateurs compacte : les lignes, en-têtes, boutons et
   tuiles de mesures sont resserrés pour afficher davantage de KPI. Les
   données, les identifiants, le rendu et toutes les interactions sont
   conservés ; la compression est portée par le CSS final. */
/* v1.0.76 : centre de notifications : le bouton de la barre supérieure
   ouvre une modale très visible listant les actions actives en retard ou
   marquées priorité, avec un compteur sur l'icône et l'ouverture de la
   fiche au clic. Les données et les autres fenêtres sont inchangées. */
/* v1.0.75 : vue Aujourd'hui : le panneau Focus du jour est remonté en
   tête de la colonne latérale, avant Charge de la semaine et Prochaines
   échéances, pour le rendre visible dès l'ouverture de la vue. */
/* v1.0.74 : vue Aujourd'hui : le panneau Répartition des actions
   actives est déplacé dans la colonne principale et Focus dans la
   colonne latérale ; la rangée commune est supprimée pour éviter le
   trou vertical. Les identifiants, données et interactions sont conservés. */
/* v1.0.73 : menu Aujourd'hui : icône Accueil (maison) à la place de
   l'icône soleil ; le libellé, la navigation et les données sont conservés. */
/* v1.0.72 : vue Aujourd'hui, section Prochaines échéances : seuls les
   titres des actions sont affichés. Le survol d'une carte ouvre une
   info-bulle avec le complément d'informations ; un clic ouvre toujours
   la fiche complète de l'action. */
/* v1.0.71 : pleine largeur des vues Aujourd'hui, Actions, Réunions,
   KPI, Masterplan, Archive et IA, notamment en paysage. La classe
   vue-large est étendue à toutes les vues et appliquée au chargement
   initial ; les données et les interactions sont conservées. */
/* v1.0.70 : correction du repli automatique du menu latéral : le rail
   d'icônes s'applique à tous les écrans de bureau et de tablette, sans
   borne haute ; la navigation mobile, les données et les interactions
   sont conservées. */
/* v1.0.69 : menu latéral replié automatiquement en rail d'icônes sur les
   largeurs intermédiaires ; les libellés deviennent des info-bulles, la
   navigation mobile, les données et les interactions sont conservées. */
/* v1.0.68 : correction de l'affichage des fiches de tâches dans les listes
   d'Aujourd'hui : le titre conserve toute la largeur disponible et les
   actions passent sous le contenu, avec retour à la ligne automatique. */
/* v1.0.67 : icône de recherche bornée à 16 px et barre de statistiques
   d'Aujourd'hui compacte : les indicateurs restent recalculés depuis les
   données, sans modification des fonctionnalités ou des interactions. */
/* v1.0.66 : tuiles de tâches à rail latéral dans Aujourd'hui et Actions.
   La couleur du rail suit le site, une case de gauche solde l'action et
   la progression des sous-tâches est affichée. Le Kanban, l'Archive,
   les données et les interactions existantes sont conservés. */
/* v1.0.65 : alignement structurel sur la maquette validée après retour
   de l'utilisateur sur le rendu publié. Barre latérale avec marque et
   pied de workspace, barre supérieure avec recherche globale, thème
   rapide, notifications et profil ; cockpit Aujourd'hui en deux colonnes
   avec quatre cartes KPI, charge de la semaine, répartition des actions
   et focus du jour. Les identifiants et les interactions existants sont
   conservés. */
/* v1.0.64 : proposition visuelle moderne validée par l'utilisateur :
   navigation latérale sur grand écran, cartes KPI dans Aujourd'hui,
   fiches et composants plus aérés, thèmes sombre et clair harmonisés.
   Couche css ajoutée en fin de style.css ; aucune logique métier
   modifiée, les données et les interactions restent intactes. */
/* v1.0.63 : barre de compteurs d'Aujourd'hui sur une seule ligne
   (valeur et libellé côte à côte, tuile de 28 px avec bordures
   contre 43 px) : bloc css posé en fin de style.css, blocs
   antérieurs non retouchés. */
/* v1.0.62 : barre de compteurs de la vue Aujourd'hui encore réduite
   en hauteur (tuile de 43 px avec bordures contre 56,5 px) : bloc css
   posé en fin de style.css, blocs antérieurs non retouchés. */
/* v1.0.61 : bandeau supérieur réduit au gabarit des bandeaux de vues
   (référence : le titre de la vue Actions, .vue h2, bloc de 38 px) :
   contenu de 24 px et padding vertical de 7 px, soit 38 px au total ;
   bloc css posé en fin de style.css, blocs antérieurs non retouchés. */
/* v1.0.60 : vue Aujourd'hui — nouvelle section « Prochaines échéances »
   : les actions actives à venir dans les trente prochains jours, pour
   anticiper la charge au-delà des échéances immédiates ; même rendu de
   fiche et mêmes interactions que les sections Priorités et Échéances. */
/* v1.0.59 : outils CI — bouton « PDF » dans la fenêtre de chacun
des dix outils : la feuille en cours (champs enregistrés ou non) est
exportée en fichier PDF généré par l'application, sans bibliothèque,
par un moteur de mise en page généralisé (pdfGenerer) qui réutilise
le format A4 Latin-1 du compte rendu ; garde sur feuille vide. */
/* v1.0.58 : comptes rendus — bouton « PDF » dans la fenêtre d'un
   compte rendu : le contenu affiché (titre, date, site, participants,
   compte rendu, décisions) est exporté en fichier PDF construit à la
   main par l'application (polices Helvetica WinAnsi, pages A4
   paginées, xref complet, aucun octet hors Latin-1 : une page neuve
   s'ouvre quand la marge basse est atteinte), à la manière de l'export
   Excel du maître plan ; garde sur feuille vide. */
/* v1.0.57 : vue Outils CI — les dix outils regroupés par utilité en
   quatre familles : analyse de problème (QQOQCP, 5 pourquoi, 6M,
   Pareto), résolution de problème (QR/QC, feuille A3), observation
   terrain (Gemba Walk, audit 5S), réflexion et idées (SWOT,
   brainstorming) ; intertitres .ci-famille pleine largeur dans la
   grille, aucune logique modifiée (les tuiles sont réordonnées dans
   index.html, les fenêtres et les liaisons sont inchangées). */
/* v1.0.47 : réunions : le bouton « Créer une action » de la fenêtre du
   compte rendu ouvre la fenêtre de création d'action des vues
   Aujourd'hui et Actions PAR-DESSUS la fenêtre ouverte : le
   préremplissage lit les champs en cours (décisions, site, date,
   titre), y compris non enregistrés ; la fenêtre de réunion reste
   ouverte dessous, Échap referme d'abord l'action. */
/* v1.0.46 : bandeau : l'entrée « Outils CI » remonte entre le Masterplan
   et l'Archive dans le menu de navigation (le tableau VUES suit le
   nouvel ordre ; aucune autre modification). */
/* v1.0.45 : outils CI : en mode paysage, les fenêtres des huit outils
   (5 pourquoi, SWOT, Gemba Walk, 6M, brainstorming, QQOQCP, audit
   5S, QR/QC) occupent la largeur de la page lors de la création ou
   de l'édition d'un formulaire, à la manière de la fenêtre d'une
   réunion depuis la v1.0.26 (règle css posée en fin de feuille de
   style, les largeurs antérieures surchargées par position) ; aucun
   comportement modifié. */
/* v1.0.44 : outils CI : septième et huitième outils, l'« audit 5S »
   (diagnostic d'une zone par les cinq piliers — trier, ranger,
   nettoyer, standardiser, pérenniser — : statut et constat par
   point de contrôle, score global, plan d'actions) et le « QR/QC »
   (résolution rapide d'un problème qualité : dommage constaté,
   analyse des causes, contre-mesures, suivi et vérification) ;
   même mécanique que les six premiers outils (feuille sauvegardée,
   trames enregistrées, copie formatée, bouton Effacer, Échap et
   clic hors contenu) ; aucun autre comportement modifié. */
/* v1.0.43 : outils CI : sixième outil, le « QQOQCP » : cadrage complet
   d'un problème par les six questions (quoi, où, quand, qui, comment,
   pourquoi) suivies d'un plan d'actions ; même mécanique que les cinq
   premiers outils (feuille sauvegardée, trames enregistrées, copie
   formatée, bouton Effacer, Échap et clic hors contenu) ; aucun autre
   comportement modifié. */
/* v1.0.42 : vue Archive : hauteur des fiches archivées normalisée sur
   celle des fiches de la vue Actions : la date d'archivage rejoint la
   ligne du statut (après l'échéance et le badge de récurrence) au lieu
   d'occuper une ligne propre, la fiche archivée retrouve ainsi la
   structure ligne à ligne de la fiche d'action ; aucun autre
   comportement modifié. */
/* v1.0.41 : vue Archive : hauteur des fiches archivées compressée en
   prenant pour standard les fiches de la vue Actions (padding et
   marges réduits, libellés resserrés, rangée d'actions compactée) ;
   chantier css uniquement, aucune logique modifiée. */
/* v1.0.40 : fenêtres : toutes les fenêtres de l'application (notamment
   celles des cinq outils CI) utilisent la hauteur disponible de la page
   pour maximiser l'espace de travail ; les ascenseurs des zones
   défilantes des fenêtres se masquent et ne réapparaissent qu'au
   survol de la zone défilante. */
/* v1.0.39 : cinquième outil CI, le « brainstorming » (production
   d'idées sur un thème) : thème ou question en tête, idées émises
   une par ligne, sélection des idées retenues une par ligne et plan
   d'actions ; même fonctionnement que les quatre premiers outils
   (feuille sauvegardée à chaque saisie, restaurée à l'ouverture,
   copie dans le presse-papiers, trames enregistrées, bouton Effacer
   avec confirmation). */
/* v1.0.38 : quatrième outil CI, le « 6M » (diagramme des causes) :
   l'effet constaté en tête, six familles de causes — matière,
   machine, main-d'œuvre, méthode, milieu, mesure, une cause par
   ligne — et un plan d'actions ; même fonctionnement que les trois
   premiers outils (feuille sauvegardée à chaque saisie, restaurée à
   l'ouverture, copie dans le presse-papiers, trames enregistrées,
   bouton Effacer, Échap et clic hors contenu). */
/* v1.0.37 : vue Archive au standard de la vue Actions (chantier
   css) : les boutons de chaque fiche archivée passent à droite du
   contenu (corps à gauche, actions contre le bord droit) à toutes
   les largeurs, et les tailles de police de la liste s'alignent
   sur l'échelle uniformisée de la v1.0.36 (titres 14 px, texte
   courant et boutons 13 px). */
/* v1.0.36 : uniformisation de la taille des polices dans toute
   l'application (chantier css) : l'échelle se réduit à quatre
   tailles de texte — 11 px pour les libellés annexes, 13 px pour
   le texte courant et tous les contrôles, 14 px pour les titres —
   auxquelles s'ajoutent les 16 px des titres de vues et de
   fenêtres ; les grandeurs d'affichage sont conservées. La vue
   Actions retrouve les tailles standard, les gains structurels
   des versions précédentes restent acquis. */
/* v1.0.35 : vue Actions — les boutons de chaque fiche passent à droite
   du contenu (corps à gauche, actions contre le bord droit) pour
   réduire la hauteur des fiches et afficher plus de tâches à l'écran ;
   le partage devient la règle à toutes les largeurs pour la seule
   liste de la vue Actions, le repli portrait deux colonnes reste la
   règle sur petit écran, et les fiches des autres vues gardent le
   standard. Chantier css : la logique applicative est inchangée. */
/* v1.0.34 : vue Actions — les fiches de tâches se compressent en
   hauteur (padding et marges réduits, libellés un cran plus petits,
   ligne d'actions resserrée) pour afficher plus de tâches à l'écran ;
   la compression est propre à la liste de la vue Actions, les
   fiches des autres vues gardent le standard, et le partage portrait
   corps à gauche / boutons à droite est préservé. */
/* v1.0.33 : outils CI — chaque feuille (5 pourquoi, SWOT, Gemba Walk)
   gagne un bouton « Effacer » : une confirmation interne s'affiche
   dès l'appui (« Voulez-vous effacer le formulaire ? »), la feuille
   se vide et l'effacement est aussitôt sauvegardé ; les trames
   enregistrées de l'outil restent intactes ; en portrait étroit, la
   rangée de boutons des trois fenêtres se replie sur deux rangées
   compactes (standard de la fenêtre de réunion). */
/* v1.0.32 : outils CI — troisième outil « Gemba Walk » au format de la
   trame de relevé : en-tête du constat (date, heure, secteur,
   observateurs, collaborateurs rencontrés), grille d'observation par
   axe (statut et constat pour chaque point de contrôle) et plan
   d'actions de suivi des écarts, du même fonctionnement que les deux
   premiers outils (feuille sauvegardée à chaque saisie, copie dans le
   presse-papiers, trames enregistrées) ; vue Aujourd'hui — la tuile
   de compteurs se fait plus compacte et sa hauteur ne varie plus
   (chaque libellé tient sur une seule ligne). */
/* v1.0.31 : Kanban — colonne « En retard » automatique en tête de la
   planche : une tâche non soldée à la date d'échéance planifiée s'y
   affiche, quel que soit son statut réel (elle ne s'en retire qu'en la
   soldant ou en replanifiant son échéance) ; vue Aujourd'hui — la
   tuile de compteurs de la tête de vue reprend la hauteur standard
   des compteurs de l'application. */
/* v1.0.30 : correction smartphone — en portrait étroit, les cinq
   boutons de la fenêtre de réunion se replient sur deux rangées
   compactes, libellés entiers (la ligne unique reste la règle sur
   écran plus large). */
/* v1.0.29 : vue Aujourd'hui : le bouton « + Ajouter une action »
   monte en tête de vue, à droite des compteurs, légèrement
   compressés pour lui laisser la place ; le bouton du bas de la vue
   disparaît. */
/* v1.0.28 : fenêtre d'édition d'un compte rendu : tous les boutons
   (Retranscription IA, Créer une action, Enregistrer, Annuler,
   Supprimer) sont regroupés en bas de la fenêtre sur une même ligne,
   toujours visible : le formulaire défile au-dessus d'elle. */
/* v1.0.27 : comptes rendus de réunion : à l'ouverture d'un compte rendu
   enregistré, la hauteur des champs Compte rendu et Décisions s'adapte
   au texte (le champ épouse son contenu, sans défilement interne ; les
   tailles de saisie de la v1.0.25 restent le plancher) ; la
   retranscription IA réadapte le champ Compte rendu. */
/* v1.0.26 : comptes rendus de réunion : la fiche de liste est allégée
   (la date, le sujet et les participants seuls restent affichés) ; un
   appui ouvre la fenêtre, qui occupe la largeur de la page en paysage,
   où le compte rendu et les décisions se lisent et se saisissent en
   entier (champs élargis depuis la v1.0.25). */
/* v1.0.25 : comptes rendus de réunion : la fiche de liste est détaillée
   (titre et date en tête, site et participants en méta, puis le contenu
   du compte rendu et des décisions, trois lignes affichées chacun) ; les
   champs Compte rendu et Décisions de la fenêtre sont élargis (huit et
   quatre lignes) pour saisir plus de données d'un seul regard. */
/* v1.0.24 : ergonomie paysage et consolidation des vues : toutes les vues
   occupent la pleine largeur de page en paysage (fenêtres d'édition d'une
   action, d'une réunion et du maître plan élargies aussi, champs début
   et échéance d'une action sur la même ligne) ; fiches des vues
   Aujourd'hui et Actions cliquables (elles s'ouvrent en modification) et,
   en portrait étroit, leurs boutons passent à droite pour compresser la
   hauteur ; réunions : champ participants, retranscription automatique
   du compte rendu par l'IA configurée, liste compressée titre et date ;
   maître plan : colonnes de semaines de largeur standardisée, unité par
   projet portée par l'indicateur (plus de kg codés en dur), export
   Excel ; nouveau statut « Annulé » (il archive comme « Fait », sans
   occurrence), badge « Fait » de l'Archive adouci ; le menu « Activité »
   est retiré pour le moment (les faits marquants restent dans les
   données) ; les trames des outils CI renseignées peuvent être
   enregistrées, rechargées et supprimées. */
/* v1.0.23 : Outils CI : les feuilles du « 5 pourquoi » et du « SWOT »
   sont désormais SAUVEGARDÉES dans les données (clé ci, reprises par
   l'export JSON et la synchronisation GitHub) et restaurées à
   l'ouverture de chaque outil ; la vue Outils CI occupe toute la
   largeur de page et, en paysage, les fenêtres des outils
   s'élargissent pour mieux utiliser la zone disponible. */
/* v1.0.22 : Outils CI : deuxième outil, le « SWOT » — une tuile ouvre
   la matrice 2×2 au format de la trame AIV (Strengths/Forces en haut
   à gauche, Weaknesses/Faiblesses en haut à droite,
   Opportunities/Opportunités en bas à gauche, Threats/Menaces en bas à
   droite, codes couleurs bleu, vert et orange, Faiblesses neutre) :
   un périmètre, un quadrant à renseigner par lignes, copie de la
   feuille dans le presse-papiers, à la manière du 5 pourquoi. */
/* v1.0.21 : Outils CI : premier outil, le « 5 pourquoi » — une tuile
   dans la vue Outils CI ouvre une feuille à renseigner (problème
   constaté, cinq « pourquoi », action corrective) copiable dans le
   presse-papiers, à la manière du bilan hebdomadaire ; la feuille
   n'est pas enregistrée dans les données. */
/* v1.0.20 : vue Actions : le bouton « + Ajouter une action » passe en
   tête de vue (plus besoin de faire défiler jusqu'au bas de la liste),
   les trois filtres tiennent sur une ligne et la recherche partage
   la ligne du bouton d'ajout ; les vues Gantt et Kanban s'étendent
   sur toute la largeur de page (colonnes du Kanban en largeur égale,
   hors empilement portrait). */
/* v1.0.19 : récurrence des actions au standard de Gestion des tâches :
   récurrence (chaque semaine, deux semaines, mois) choisie dans la
   fenêtre de l'action, badge ↻ sur les fiches actives, l'Archive et le
   Kanban, et occurrence suivante créée à la soldation : la copie repart
   active et à faire avec l'échéance décalée de la période, ses
   sous-tâches rendues à faire et la récurrence propagée. */
const APP = "Notion";
/* v1.0.89 : conseil IA quotidien en cache, alertes d'échéances et charge par responsable. */
const APPV = "1.0.90";
const DATA_KEY = "notion-v1";
const NAV_KEY = "notion-navigation";
const THEME_KEY = "notion-theme";
const GH_KEY = "notion-gh";
const IA_KEY = "notion-ia";
const CONSEIL_IA_KEY = "notion-conseil-ia";
const SYNC_BACKUP_KEY = "notion-sync-backup";

/* v1.0.24 : statut « Annulé » : au standard de Gestion des tâches
   « Terminée et Annulée archivent », une action annulée rejoint l'Archive
   avec la date du jour, sans créer d'occurrence ; « Annulé » n'ajoute
   pas de colonne au Kanban et ne figure pas dans le filtre de statut de
   la vue Actions (les annulées vivent dans l'Archive, comme les
   soldées). */
const STATUTS = { "a-faire": "À faire", "encours": "En cours", "attente": "En attente", "fait": "Fait", "annule": "Annulé" };
/* v1.0.19 : récurrences au standard de Gestion des tâches, identifiants
   repris à l'identique (hebdo, 2sem, mensuel) pour une conversion
   future de la boucle Gestion des tâches → Notion. */
const RECURRENCES = [{ id: "", label: "Sans récurrence", court: "" }, { id: "hebdo", label: "Chaque semaine", court: "semaine" }, { id: "2sem", label: "Toutes les deux semaines", court: "2 semaines" }, { id: "mensuel", label: "Chaque mois", court: "mois" }];
/* v1.0.8 : sections de processus du bilan hebdomadaire, standard du rapport
   hebdomadaire AIV (1.1 à 1.8) ; un fait marquant y est classé à la saisie. */
const FAITS_SECTIONS = [
  { id: "direction", num: "1.1", nom: "Processus Direction" },
  { id: "qse", num: "1.2", nom: "Processus QSE" },
  { id: "rh", num: "1.3", nom: "Processus RH" },
  { id: "adv", num: "1.4", nom: "Processus ADV/Commerce" },
  { id: "production", num: "1.5", nom: "Processus Production" },
  { id: "logistique", num: "1.6", nom: "Processus Logistique" },
  { id: "maintenance", num: "1.7", nom: "Processus Maintenance" },
  { id: "si", num: "1.8", nom: "Processus SI" }
];
const IA_SUGGESTIONS = [
  "Quelles actions sont en retard ?",
  "Résume l'état de mes indicateurs",
  "Quels sont mes projets CI en cours ?"
];

/* ---------- Aides ---------- */

function $(id) { return document.getElementById(id); }
function val(id) { const el = $(id); return el ? String(el.value || "") : ""; }
function esc(s) {
  return String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}
function uid() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 8); }
function todayISO() {
  const d = new Date();
  return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
}
function fmtDate(iso) {
  if (!iso) return "";
  const p = String(iso).split("-");
  return p.length === 3 ? p[2] + "/" + p[1] + "/" + p[0] : String(iso);
}
/* v1.0.5 : date AAAA-MM-JJ réellement existante (contrôle par
   aller-retour : l'analyseur normalise « 2026-02-31 » en 3 mars). */
function dateValide(e) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(String(e || ""))) return false;
  const d = new Date(e + "T12:00");
  return !isNaN(d.getTime()) &&
    d.getFullYear() === parseInt(String(e).slice(0, 4), 10) &&
    d.getMonth() + 1 === parseInt(String(e).slice(5, 7), 10) &&
    d.getDate() === parseInt(String(e).slice(8, 10), 10);
}
/* v1.0.5 : date ISO d'un objet Date. */
function isoDe(d) {
  const deux = n => (n < 10 ? "0" : "") + n;
  return d.getFullYear() + "-" + deux(d.getMonth() + 1) + "-" + deux(d.getDate());
}
/* v1.0.5 : écart en jours entiers entre deux dates ISO (b - a). */
function ecartJours(a, b) {
  return Math.round((new Date(b + "T12:00") - new Date(a + "T12:00")) / 86400000);
}
/* v1.0.8 : semaines ISO. Lundi de la semaine d'une date (à midi, à l'abri
   des heures d'été) puis numéro de semaine ISO (S01 à S53). L'année ISO
   d'une semaine est celle de son JEUDI : la semaine du lundi 29/12/2025
   appartient bien à l'année 2026 (le 4 janvier en fait partie), le pivot
   est le lundi de la semaine du 4 janvier de cette année ISO. */
function lundiDe(d) {
  const x = new Date(d.getFullYear(), d.getMonth(), d.getDate(), 12);
  x.setDate(x.getDate() - ((x.getDay() + 6) % 7));
  return x;
}
function anneeISO(lundi) {
  const jeudi = new Date(lundi.getFullYear(), lundi.getMonth(), lundi.getDate() + 3, 12);
  return jeudi.getFullYear();
}
function numeroSemaine(lundi) {
  const cible = new Date(lundi.getFullYear(), lundi.getMonth(), lundi.getDate(), 12);
  const pivot = lundiDe(new Date(anneeISO(cible), 0, 4, 12));
  return 1 + Math.round((cible - pivot) / (7 * 86400000));
}
function dateLongue() {
  return new Date().toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
}
function fmtNombre(v) {
  const n = Number(v);
  if (isNaN(n)) return String(v);
  return String(Math.round(n * 100) / 100).replace(".", ",");
}

/* ---------- État ---------- */

/* v1.0.23 : feuilles des outils CI conservées dans les données.
   Champs des deux feuilles, dans l'ordre de saisie ; l'identifiant du
   champ du DOM se compose en préfixant « f-5p- » ou « f-sw- ». */
const CI_5P_CHAMPS = ["probleme", "q1", "q2", "q3", "q4", "q5", "action"];
const CI_SWOT_CHAMPS = ["perimetre", "forces", "faiblesses", "opportunites", "menaces"];

/* v1.0.32 : feuille « Gemba Walk » (troisième outil CI) au format de la
   trame de relevé : cinq axes d'observation, seize points de contrôle,
   un statut et un constat terrain par point ; les identifiants du DOM
   se composent en préfixant « f-gw- » (statuts s1 à s16, constats
   c1 à c16, plan d'actions d'une ligne par écart). */
const CI_GW_AXES = [
  { nom: "Sécurité & Ergonomie", points: [
    "EPI portés et conformes (lunettes, gants, manchettes, ...)",
    "Allées de circulation dégagées et sécurisées",
    "Postures de travail et manutentions sécurisées",
    "Produits chimiques identifiés et sur rétention",
    "Présence des FDS sur poste de travail"
  ] },
  { nom: "Qualité & Standards", points: [
    "Fiche de sécurité au poste / fiche d'instruction / mode opératoire présent et appliqué",
    "Auto-contrôles enregistrés (traçabilité)",
    "Verres détectés non-conformes isolés",
    "Identification chariot mise en déchets conforme"
  ] },
  { nom: "Matériel & 5S", points: [
    "Poste propre et rangé (outils à leur place)",
    "Absence de fuites, bruits anormaux ou dégradations",
    "Outils de mesure fonctionnels"
  ] },
  { nom: "Logistique & Flux", points: [
    "Stockage produits entrants conformes",
    "Gestion des en-cours et chariots de produits sortants conformes"
  ] },
  { nom: "Climat & Échanges", points: [
    "Problèmes ou irritants remontés par l'opérateur",
    "Idées d'amélioration proposées"
  ] }
];
const CI_GW_STATUTS = ["", "OK", "Écart", "Remarques", "N/A"];
const CI_GW_CHAMPS = ["date", "heure", "secteur", "observateurs", "collaborateurs"]
  .concat(CI_GW_AXES.reduce((t, a) => t.concat(a.points), []).map((_, i) => "s" + (i + 1)))
  .concat(CI_GW_AXES.reduce((t, a) => t.concat(a.points), []).map((_, i) => "c" + (i + 1)))
  .concat(["plan"]);

/* v1.0.38 : feuille « 6M » (quatrième outil CI, diagramme des
   causes) : effet constaté, six familles de causes (matière,
   machine, main-d'œuvre, méthode, milieu, mesure, une cause par
   ligne) et plan d'actions ; les identifiants du DOM se composent
   en préfixant « f-6m- ». */
const CI_6M_BRANCHES = [
  { id: "matiere", nom: "Matière", sous: "Matières, produits, pièces" },
  { id: "machine", nom: "Machine", sous: "Équipements, outillage, réglages" },
  { id: "mainoeuvre", nom: "Main-d'œuvre", sous: "Compétences, effectif, organisation" },
  { id: "methode", nom: "Méthode", sous: "Modes opératoires, procédures, standards" },
  { id: "milieu", nom: "Milieu", sous: "Environnement, conditions de travail" },
  { id: "mesure", nom: "Mesure", sous: "Mesures, contrôles, moyens de mesure" }
];
const CI_6M_CHAMPS = ["effet"].concat(CI_6M_BRANCHES.map(b => b.id)).concat(["plan"]);
/* v1.0.39 : champs de la feuille brainstorming : thème, idées émises,
   idées retenues, plan d'actions. */
const CI_BS_CHAMPS = ["theme", "idees", "retenues", "plan"];
/* v1.0.43 : champs de la feuille QQOQCP : les six questions (quoi,
   où, quand, qui, comment, pourquoi) puis le plan d'actions. */
const CI_QQ_CHAMPS = ["quoi", "ou", "quand", "qui", "comment", "pourquoi", "plan"];
/* v1.0.44 : feuille « audit 5S » (septième outil CI) : les cinq
   piliers — trier (Seiri), ranger (Seiton), nettoyer (Seiso),
   standardiser (Seiketsu), pérenniser (Shitsuke) —, trois points de
   contrôle par pilier, un statut et un constat par point ; les
   identifiants du DOM se composent en préfixant « f-a5s- » (statuts
   s1 à s15, constats c1 à c15, plan d'actions d'une ligne par
   écart), le score global compte les points conformes parmi les
   points applicables (hors sans objet). */
const CI_A5S_PILIERS = [
  { nom: "Seiri — Trier / Débarrasser", points: [
    "Seuls les objets nécessaires à l'activité sont présents",
    "Les objets inutiles sont identifiés et évacués",
    "Les zones de stockage sont définies et identifiées"
  ] },
  { nom: "Seiton — Ranger", points: [
    "Chaque objet a une place définie et identifiée",
    "Les objets sont remis à leur place après usage",
    "Les repérages (marquages, étiquettes) sont lisibles"
  ] },
  { nom: "Seiso — Nettoyer", points: [
    "La zone est propre (sols, postes, équipements)",
    "Le nettoyage est planifié et réalisé",
    "Les sources de salissure sont traitées à la racine"
  ] },
  { nom: "Seiketsu — Standardiser", points: [
    "Les règles 5S de la zone sont écrites et affichées",
    "Les standards sont connus et appliqués",
    "Les écarts constatés sont traités de façon systématique"
  ] },
  { nom: "Shitsuke — Pérenniser", points: [
    "Le respect des règles est vérifié régulièrement",
    "Les audits précédents sont suivis d'actions",
    "L'équipe participe à l'amélioration continue"
  ] }
];
const CI_A5S_STATUTS = ["", "OK", "Écart", "Remarques", "N/A"];
const CI_A5S_CHAMPS = ["zone", "date", "auditeurs"]
  .concat(CI_A5S_PILIERS.reduce((t, p) => t.concat(p.points), []).map((_, i) => "s" + (i + 1)))
  .concat(CI_A5S_PILIERS.reduce((t, p) => t.concat(p.points), []).map((_, i) => "c" + (i + 1)))
  .concat(["plan"]);
/* v1.0.44 : champs de la feuille QR/QC : les quatre étapes (dommage
   constaté, analyse des causes, contre-mesures, suivi et
   vérification). */
const CI_QR_CHAMPS = ["dommage", "analyse", "mesures", "suivi"];
/* v1.0.55 : champs de la feuille Pareto : le thème de l'analyse, les
   données (une ligne par cause « libellé ; quantité ») et le plan
   d'actions. */
const CI_PARETO_CHAMPS = ["theme", "items", "plan"];
/* v1.0.56 : champs de la feuille A3 : les sept sections de la
   résolution de problème en une page (titre du sujet, contexte et
   justification, problème constaté, analyse des causes, objectif,
   plan d'actions, suivi et leçons retenues). */
const CI_A3_CHAMPS = ["theme", "contexte", "probleme", "analyse", "objectif", "actions", "suivi"];

/* Normalisation : textes libres repris tels quels (les quadrants du
   SWOT gardent leurs lignes, les textes ne sont PAS trimés), absents
   ou illisibles = chaînes vides ; les feuilles survivent ainsi au
   rechargement, à l'export JSON et à la synchronisation GitHub. */
/* v1.0.24 : trames enregistrées des outils CI : chaque trame conserve
   l'outil, un titre, sa date et les champs saisis ; les feuilles vivantes
   restent par ailleurs (saisie continue, clé ci). */
function normaliserCi(c) {
  const s = (o, k) => String((o && typeof o === "object" && o[k]) || "");
  const cinq = (c && typeof c === "object" && c["5p"]) || {};
  const swot = (c && typeof c === "object" && c.swot) || {};
  /* v1.0.32 : feuille Gemba Walk, même traitement que les deux autres. */
  const gw = (c && typeof c === "object" && c.gw) || {};
  /* v1.0.38 : feuille 6M, même traitement que les trois autres. */
  const sixm = (c && typeof c === "object" && c["6m"]) || {};
  /* v1.0.39 : feuille brainstorming, même traitement que les quatre autres. */
  const bs = (c && typeof c === "object" && c.bs) || {};
  /* v1.0.43 : feuille QQOQCP, même traitement que les cinq autres. */
  const qq = (c && typeof c === "object" && c.qq) || {};
  /* v1.0.44 : feuilles audit 5S et QR/QC, même traitement que les
     six autres. */
  const a5s = (c && typeof c === "object" && c.a5s) || {};
  const qr = (c && typeof c === "object" && c.qr) || {};
  /* v1.0.55 : feuille Pareto, même traitement que les sept autres. */
  const pareto = (c && typeof c === "object" && c.pareto) || {};
  /* v1.0.56 : feuille A3, même traitement que les huit autres. */
  const a3 = (c && typeof c === "object" && c.a3) || {};
  const lire = (champs, o) => {
    const r = {};
    champs.forEach(k => { r[k] = s(o, k); });
    return r;
  };
  const champsDe = o => o === "swot" ? CI_SWOT_CHAMPS : o === "gw" ? CI_GW_CHAMPS : o === "6m" ? CI_6M_CHAMPS : o === "bs" ? CI_BS_CHAMPS : o === "qq" ? CI_QQ_CHAMPS : o === "a5s" ? CI_A5S_CHAMPS : o === "qr" ? CI_QR_CHAMPS : o === "pareto" ? CI_PARETO_CHAMPS : o === "a3" ? CI_A3_CHAMPS : CI_5P_CHAMPS;
  const enregistrees = (c && typeof c === "object" && Array.isArray(c.enregistrees) ? c.enregistrees : [])
    .filter(t => t && typeof t === "object" && (t.outil === "5p" || t.outil === "swot" || t.outil === "gw" || t.outil === "6m" || t.outil === "bs" || t.outil === "qq" || t.outil === "a5s" || t.outil === "qr" || t.outil === "pareto" || t.outil === "a3"))
    .map(t => ({
      id: typeof t.id === "string" && t.id ? t.id : uid(),
      outil: t.outil === "swot" ? "swot" : t.outil === "gw" ? "gw" : t.outil === "6m" ? "6m" : t.outil === "bs" ? "bs" : t.outil === "qq" ? "qq" : t.outil === "a5s" ? "a5s" : t.outil === "qr" ? "qr" : t.outil === "pareto" ? "pareto" : t.outil === "a3" ? "a3" : "5p",
      titre: String(t.titre || "").trim(),
      date: dateValide(t.date) ? t.date : todayISO(),
      donnees: lire(champsDe(t.outil), t.donnees)
    }));
  return { "5p": lire(CI_5P_CHAMPS, cinq), swot: lire(CI_SWOT_CHAMPS, swot), gw: lire(CI_GW_CHAMPS, gw), "6m": lire(CI_6M_CHAMPS, sixm), bs: lire(CI_BS_CHAMPS, bs), qq: lire(CI_QQ_CHAMPS, qq), a5s: lire(CI_A5S_CHAMPS, a5s), qr: lire(CI_QR_CHAMPS, qr), pareto: lire(CI_PARETO_CHAMPS, pareto), a3: lire(CI_A3_CHAMPS, a3), enregistrees: enregistrees };
}

let state = { actions: [], reunions: [], kpis: [], masterplan: [], sites: [], faits: [], ci: normaliserCi() };

function etatDepuis(donnees) {
  const d = donnees && typeof donnees === "object" ? donnees : {};
  state = {
    actions: Array.isArray(d.actions) ? d.actions.filter(a => a && typeof a === "object").map(a => {
      /* v1.0.9 : archivage au standard de Gestion des tâches : drapeau
         archivee toujours booléen, date d'archivage ISO valide ou vide ;
         les autres champs sont repris tels quels.
         v1.0.15 : sous-tâches au standard de Gestion des tâches : liste
         normalisée, textes trimés non vides, drapeau « faite » booléen ;
         vide pour les données anciennes. */
      const b = Object.assign({}, a, {
        archivee: !!a.archivee,
        dateArchive: dateValide(a.dateArchive) ? a.dateArchive : "",
        recurrence: (a.recurrence === "hebdo" || a.recurrence === "2sem" || a.recurrence === "mensuel") ? a.recurrence : "",
        sousTaches: (Array.isArray(a.sousTaches) ? a.sousTaches : []).map(s => ({
          t: String((s && s.t) || "").trim(), f: !!(s && s.f)
        })).filter(s => s.t)
      });
      /* v1.0.18 : au standard de Gestion des tâches, une action « fait »
         est archivée : rattrapage des actions soldées d'avant le chantier,
         la date d'archivage absente prend la date du jour.
         v1.0.24 : l'invariant s'étend au statut « Annulé ». */
      if (b.statut === "fait" || b.statut === "annule") {
        b.archivee = true;
        if (!b.dateArchive) b.dateArchive = todayISO();
      }
      return b;
    }) : [],
    /* v1.0.24 : participants de la réunion repris et normalisés en
       chaîne, les autres champs restent tels quels. */
    reunions: Array.isArray(d.reunions) ? d.reunions.filter(r => r && typeof r === "object")
      .map(r => Object.assign({}, r, { participants: String(r.participants || "") })) : [],
    kpis: Array.isArray(d.kpis) ? d.kpis.filter(k => k && typeof k === "object").map(k => {
      const c = Object.assign({}, k);
      c.valeurs = Array.isArray(k.valeurs) ? k.valeurs.filter(v => v && typeof v === "object") : [];
      return c;
    }) : [],
    /* v1.0.16 : maître plan des projets CI (ancienne liste revues retirée) :
       textes trimés, dates de calendrier ISO valides ou vides, statut parmi
       les quatre statuts, identifiant généré si absent. */
    masterplan: Array.isArray(d.masterplan) ? d.masterplan.filter(p => p && typeof p === "object").map(p => ({
      id: typeof p.id === "string" && p.id ? p.id : uid(),
      numero: String(p.numero || "").trim(),
      titre: String(p.titre || "").trim(),
      site: String(p.site || "").trim(),
      indicateur: String(p.indicateur || "").trim(),
      /* v1.0.24 : unité du projet (€, kg, m²…) portée par la ligne. */
      unite: String(p.unite || "").trim(),
      savingPot: String(p.savingPot || "").trim(),
      savingReal: String(p.savingReal || "").trim(),
      savingExt: String(p.savingExt || "").trim(),
      dateFin: String(p.dateFin || "").trim(),
      remarques: String(p.remarques || "").trim(),
      pilote: String(p.pilote || "").trim(),
      sponsor: String(p.sponsor || "").trim(),
      debut: dateValide(p.debut) ? p.debut : "",
      fin: dateValide(p.fin) ? p.fin : "",
      statut: STATUTS[p.statut] ? p.statut : "a-faire"
    })) : [],
    /* v1.0.6 : couleurs de sites personnalisées : seules les entrées valides
       (nom non vide, couleur #RRGGBB) sont conservées, nom trimé, couleur en
       minuscules ; les sites sans personnalisation retombent sur la palette. */
    sites: Array.isArray(d.sites) ? d.sites.filter(s => s && typeof s === "object" &&
      typeof s.nom === "string" && s.nom.trim() && /^#[0-9a-fA-F]{6}$/.test(s.couleur || "")
    ).map(s => ({ nom: s.nom.trim(), couleur: String(s.couleur).toLowerCase() })) : [],
    /* v1.0.8 : faits marquants : texte requis, date ISO valide, section
       parmi les huit processus (sinon chaîne vide : le fait reste affiché
       dans la section « Non classé » du bilan). */
    faits: Array.isArray(d.faits) ? d.faits.filter(f => f && typeof f === "object" &&
      typeof f.texte === "string" && f.texte.trim()
    ).map(f => ({
      id: typeof f.id === "string" && f.id ? f.id : uid(),
      date: dateValide(f.date) ? f.date : "",
      section: FAITS_SECTIONS.some(s => s.id === f.section) ? f.section : "",
      texte: f.texte.trim()
    })) : [],
    ci: normaliserCi(d.ci)
  };
}

function chargerDonnees() {
  try {
    etatDepuis(JSON.parse(localStorage.getItem(DATA_KEY)));
  } catch (e) { /* stockage illisible : repli silencieux sur l'état vide */ }
}
function sauvegarder() { localStorage.setItem(DATA_KEY, JSON.stringify(state)); }

/* ---------- Thème (sombre par défaut au premier lancement) ---------- */

let themeMode = (function () {
  const v = localStorage.getItem(THEME_KEY);
  return v === "light" || v === "dark" || v === "system" ? v : "dark";
})();

function appliquerTheme() {
  const clair = themeMode === "light" || (themeMode === "system" && window.matchMedia("(prefers-color-scheme: light)").matches);
  document.documentElement.setAttribute("data-theme", clair ? "light" : "dark");
  const mt = document.querySelector('meta[name="theme-color"]');
  if (mt) mt.setAttribute("content", clair ? "#f3f5fb" : "#080b12");
  for (const b of document.querySelectorAll("#choix-theme button")) b.classList.toggle("act", b.dataset.themePref === themeMode);
  const rapid = $("btn-theme-rapid");
  if (rapid) {
    const label = clair ? "Activer le thème sombre" : "Activer le thème clair";
    rapid.title = label;
    rapid.setAttribute("aria-label", label);
  }
}

/* ---------- Toast ---------- */

function toast(msg) {
  const t = $("toast");
  t.textContent = msg;
  t.classList.add("open");
  clearTimeout(toast._h);
  toast._h = setTimeout(() => t.classList.remove("open"), 2600);
}

/* ---------- Fenêtre de confirmation interne (standard commun) ---------- */

let confirmReso = null;

function confirmer(titre, texte) {
  return new Promise(resolve => {
    $("confirm-titre").textContent = titre;
    $("confirm-texte").textContent = texte;
    $("modal-confirm").classList.add("open");
    confirmReso = resolve;
  });
}
function cloturerConfirm(ok) {
  if (!confirmReso) return;
  $("modal-confirm").classList.remove("open");
  const r = confirmReso;
  confirmReso = null;
  r(ok);
}

/* ---------- Synchronisation GitHub (module commun) ---------- */

const GH_DEFAUT = { owner: "", repo: "", file: "notion.json", token: "", pullOpen: false, saveAuto: true, lastSha: null, lastContent: null, lastData: null, lastSend: 0 };

function ghConfig() {
  try { return Object.assign({}, GH_DEFAUT, JSON.parse(localStorage.getItem(GH_KEY)) || {}); }
  catch (e) { return Object.assign({}, GH_DEFAUT); }
}
function ghSave(c) { localStorage.setItem(GH_KEY, JSON.stringify(c)); }

function b64e(str) {
  const bytes = new TextEncoder().encode(str);
  let bin = "";
  for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
  return btoa(bin);
}
function b64d(b64) {
  const bin = atob(String(b64).replace(/\s/g, ""));
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return new TextDecoder().decode(bytes);
}

function ghStatut(msg) {
  const el = $("gh-statut");
  el.textContent = msg;
  el.classList.remove("cachee");
}
function lireChampsGh() {
  const c = ghConfig();
  c.owner = $("gh-proprio").value.trim();
  c.repo = $("gh-depot").value.trim();
  c.file = $("gh-fichier").value.trim() || "notion.json";
  c.token = $("gh-jeton").value.trim();
  c.pullOpen = $("gh-auto").checked;
  c.saveAuto = $("gh-sauvegarde-auto").checked;
  ghSave(c);
}
function remplirChampsGh() {
  const c = ghConfig();
  $("gh-proprio").value = c.owner;
  $("gh-depot").value = c.repo;
  $("gh-fichier").value = c.file;
  $("gh-jeton").value = c.token;
  $("gh-auto").checked = !!c.pullOpen;
  $("gh-sauvegarde-auto").checked = c.saveAuto !== false;
  majInfoSauvegardeSecurite();
}

function enveloppeSauvegarde() {
  return { app: APP, version: APPV, date: new Date().toISOString(), donnees: state };
}
function contenuSauvegarde() { return b64e(JSON.stringify(enveloppeSauvegarde(), null, 2)); }
function dateIsoLisible(value) {
  const date = new Date(value);
  return isNaN(date.getTime()) ? "date inconnue" : date.toLocaleString("fr-FR");
}
function creerSauvegardeSecurite(source, donnees, date, version) {
  const copie = {
    app: APP,
    version: version || APPV,
    date: date || new Date().toISOString(),
    source: source === "distant" ? "distant" : "local",
    donnees: donnees
  };
  localStorage.setItem(SYNC_BACKUP_KEY, JSON.stringify(copie));
  majInfoSauvegardeSecurite();
  return copie;
}
function lireSauvegardeSecurite() {
  try {
    const copie = JSON.parse(localStorage.getItem(SYNC_BACKUP_KEY));
    if (!copie || typeof copie !== "object" || !copie.donnees || typeof copie.donnees !== "object") return null;
    return copie;
  } catch (e) { return null; }
}
function majInfoSauvegardeSecurite() {
  const el = $("sync-backup-info");
  if (!el) return;
  const copie = lireSauvegardeSecurite();
  el.textContent = copie
    ? "Copie de sécurité : " + (copie.source === "distant" ? "distant" : "local") + " du " + dateIsoLisible(copie.date) + "."
    : "Aucune copie de sécurité pour le moment.";
}
function sauvegarderSecuriteManuelle() {
  creerSauvegardeSecurite("local", state, new Date().toISOString(), APPV);
  toast("Sauvegarde de sécurité créée.");
}
async function restaurerSauvegardeSecurite() {
  const copie = lireSauvegardeSecurite();
  if (!copie) { toast("Aucune sauvegarde de sécurité."); return; }
  if (!(await confirmer("Restaurer la sauvegarde de sécurité", "La restauration remplace les données actuelles de cet appareil. Continuer ?"))) return;
  etatDepuis(copie.donnees);
  sauvegarder();
  renduComplet();
  toast("Sauvegarde de sécurité restaurée.");
}

function ghEmpreinteDonnees(donnees) {
  try { return JSON.stringify(donnees || state); } catch (e) { return ""; }
}
function ghContenuDistantIdentique(content, lastContent) {
  if (!content || !lastContent) return false;
  return String(content).replace(/\s/g, "") === String(lastContent).replace(/\s/g, "");
}
function ghLireDistant(j) {
  try {
    const data = JSON.parse(b64d(j.content));
    const donnees = data && data.donnees !== undefined ? data.donnees : data;
    if (!donnees || typeof donnees !== "object" || Array.isArray(donnees)) return null;
    return { data, donnees };
  } catch (e) { return null; }
}
function ghConflitAuto(c, j, sha) {
  /* Une réponse vide ne permet pas de reconnaître la version de référence :
     la sauvegarde automatique doit se suspendre au lieu de remplacer distant. */
  if (!j || typeof j !== "object") return true;
  if (c.lastSha && sha === c.lastSha) return false;
  if (ghContenuDistantIdentique(j.content, c.lastContent)) return false;
  return true;
}
function ghSuspendreAuto(message) {
  const texte = "Sauvegarde auto suspendue : " + message + " Utilisez Envoyer ou Récupérer pour choisir en connaissance de cause.";
  ghStatut(texte);
  console.warn("Sync GitHub : " + texte);
}

async function ghEnvoyer(auto) {
  if (!auto) lireChampsGh();
  const c = ghConfig();
  if (auto && c.saveAuto === false) return;
  if (!c.token || !c.owner || !c.repo) { if (!auto) toast("Renseignez propriétaire, dépôt et jeton."); return; }
  const etatLocal = ghEmpreinteDonnees(state);
  if (auto && c.lastData === etatLocal) return;
  const contenu = contenuSauvegarde();
  const url = "https://api.github.com/repos/" + c.owner + "/" + c.repo + "/contents/" + encodeURIComponent(c.file);
  const entetes = { "Authorization": "Bearer " + c.token, "Accept": "application/vnd.github+json" };
  try {
    let sha = null;
    let j = null;
    let distant = null;
    const r = await fetch(url, { headers: entetes });
    if (r.ok) {
      j = await r.json();
      sha = j && j.sha ? j.sha : null;
      distant = ghLireDistant(j);
    } else if (r.status !== 404) {
      const msg = "Échec de la lecture distante (statut " + r.status + ")";
      if (auto) { console.warn("Sync GitHub : " + msg); return; }
      ghStatut(msg);
      return;
    }
    /* Une sauvegarde automatique ne remplace jamais une version distante
       que cet appareil n'a pas encore acceptée. Le SHA ou le contenu de
       référence permet de reconnaître une version déjà synchronisée. */
    if (auto && ((r.ok && ghConflitAuto(c, j, sha)) || (!r.ok && (c.lastSha || c.lastContent)))) {
      ghSuspendreAuto(r.ok ? "la version distante a changé sans confirmation." : "le fichier distant a été supprimé depuis la dernière synchronisation.");
      return;
    }
    if (!auto) {
      const ok = await confirmer("Envoyer sur GitHub", "L'envoi remplace la sauvegarde distante. Une copie de sécurité sera conservée sur cet appareil. Date locale : " + dateIsoLisible(new Date().toISOString()) + ". Date distante : " + (distant ? dateIsoLisible(distant.data.date) : "aucune sauvegarde distante lisible") + ". Continuer ?");
      if (!ok) return;
      if (distant) creerSauvegardeSecurite("distant", distant.donnees, distant.data.date, distant.data.version);
      else creerSauvegardeSecurite("local", state, new Date().toISOString(), APPV);
    }
    const res = await fetch(url, { method: "PUT", headers: entetes, body: JSON.stringify({ message: APP + " " + APPV + (auto ? " (sauvegarde auto)" : " (envoi manuel)"), content: contenu, sha: sha || undefined }) });
    if (res.ok) {
      let nouveauSha = null;
      try {
        if (typeof res.json === "function") {
          const reponse = await res.json();
          nouveauSha = reponse.sha || (reponse.content && reponse.content.sha) || null;
        }
      } catch (e) { /* le contenu de référence reste utilisable au prochain passage */ }
      const nc = ghConfig();
      nc.lastSha = nouveauSha;
      nc.lastContent = contenu;
      nc.lastData = etatLocal;
      nc.lastSend = Date.now();
      ghSave(nc);
      if (!auto) { ghStatut("Sauvegarde envoyée sur GitHub."); toast("Sauvegarde envoyée."); }
    } else {
      const msg = "Échec de l'envoi (statut " + res.status + ")";
      if (auto) console.warn("Sync GitHub : " + msg); else { ghStatut(msg); toast("Échec de l'envoi GitHub."); }
    }
  } catch (e) {
    if (auto) console.warn("Sync GitHub : connexion à GitHub impossible");
    else { ghStatut("Connexion à GitHub impossible"); toast("Connexion à GitHub impossible."); }
  }
}

async function ghRecuperer(auto) {
  if (!auto) lireChampsGh();
  const c = ghConfig();
  if (!c.token || !c.owner || !c.repo) { if (!auto) toast("Renseignez propriétaire, dépôt et jeton."); return; }
  const url = "https://api.github.com/repos/" + c.owner + "/" + c.repo + "/contents/" + encodeURIComponent(c.file);
  try {
    const r = await fetch(url, { headers: { "Authorization": "Bearer " + c.token, "Accept": "application/vnd.github+json" } });
    if (!r.ok) { if (!auto) ghStatut("Fichier distant introuvable (statut " + r.status + ")."); return; }
    const j = await r.json();
    if (j.sha === c.lastSha) { if (!auto) ghStatut("Données déjà à jour."); return; }
    const data = JSON.parse(b64d(j.content));
    const donnees = data && data.donnees !== undefined ? data.donnees : data;
    if (!donnees || typeof donnees !== "object") { if (!auto) ghStatut("Fichier distant illisible."); return; }
    if (!auto) {
      const ok = await confirmer("Récupérer depuis GitHub", "La récupération remplace les données actuelles de cet appareil. Une copie de sécurité locale sera conservée. Date locale : " + dateIsoLisible(new Date().toISOString()) + " ; distante : " + dateIsoLisible(data.date) + ". Continuer ?");
      if (!ok) return;
    }
    creerSauvegardeSecurite("local", state, new Date().toISOString(), APPV);
    etatDepuis(donnees);
    sauvegarder();
    renduComplet();
    const nc = ghConfig();
    nc.lastSha = j.sha;
    nc.lastContent = j.content;
    nc.lastData = ghEmpreinteDonnees(donnees);
    ghSave(nc);
    if (!auto) { ghStatut("Données récupérées depuis GitHub."); toast("Données récupérées."); }
  } catch (e) {
    if (auto) console.warn("Sync GitHub : connexion à GitHub impossible");
    else { ghStatut("Connexion à GitHub impossible"); toast("Connexion à GitHub impossible."); }
  }
}

setInterval(() => ghEnvoyer(true), 300000);
document.addEventListener("visibilitychange", () => { if (!document.hidden) ghEnvoyer(true); });

/* ---------- Export et import ---------- */

function exporterSauvegarde() {
  const enveloppe = { app: APP, version: APPV, date: new Date().toISOString(), donnees: state };
  const blob = new Blob([JSON.stringify(enveloppe, null, 2)], { type: "application/json" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "sauvegarde-notion.json";
  a.click();
  URL.revokeObjectURL(a.href);
}

async function importerSauvegarde(texte) {
  const data = JSON.parse(texte);
  const donnees = data && data.donnees !== undefined ? data.donnees : data;
  if (!donnees || typeof donnees !== "object") { toast("Fichier illisible."); return; }
  if (!(await confirmer("Importer une sauvegarde", "L'import remplace les données actuelles de cet appareil. Continuer ?"))) return;
  etatDepuis(donnees);
  sauvegarder();
  renduComplet();
  toast("Sauvegarde importée.");
}

/* ---------- Indicateur hors ligne ---------- */

function majEtatConnexion() {
  const el = $("pied-connexion");
  if (el) el.style.display = navigator.onLine ? "none" : "inline";
}

/* ---------- Assistant IA ---------- */

const IA_DEFAUT = { provider: "mistral", key: "" };

function iaConfig() {
  try { return Object.assign({}, IA_DEFAUT, JSON.parse(localStorage.getItem(IA_KEY)) || {}); }
  catch (e) { return Object.assign({}, IA_DEFAUT); }
}
function iaSave(c) { localStorage.setItem(IA_KEY, JSON.stringify(c)); }
function lireChampsIa() {
  const c = iaConfig();
  c.provider = $("ia-fournisseur").value === "gemini" ? "gemini" : "mistral";
  c.key = $("ia-cle").value.trim();
  iaSave(c);
}
function remplirChampsIa() {
  const c = iaConfig();
  $("ia-fournisseur").value = c.provider;
  $("ia-cle").value = c.key;
}
function iaStatut(msg) {
  const el = $("ia-statut");
  el.textContent = msg;
  el.classList.remove("cachee");
}

async function iaAppel(texte) {
  const c = iaConfig();
  if (c.provider === "gemini") {
    const r = await fetch("https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=" + encodeURIComponent(c.key), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ contents: [{ parts: [{ text: texte }] }] })
    });
    if (!r.ok) throw new Error("statut " + r.status);
    const j = await r.json();
    return (j.candidates && j.candidates[0] && j.candidates[0].content && j.candidates[0].content.parts && j.candidates[0].content.parts[0] && j.candidates[0].content.parts[0].text) || "(réponse vide)";
  }
  const r = await fetch("https://api.mistral.ai/v1/chat/completions", {
    method: "POST",
    headers: { "Content-Type": "application/json", "Authorization": "Bearer " + c.key },
    body: JSON.stringify({ model: "mistral-small-latest", messages: [{ role: "user", content: texte }] })
  });
  if (!r.ok) throw new Error("statut " + r.status);
  const j = await r.json();
  return (j.choices && j.choices[0] && j.choices[0].message && j.choices[0].message.content) || "(réponse vide)";
}

async function iaTester() {
  lireChampsIa();
  const c = iaConfig();
  if (!c.key) { iaStatut("Renseignez d'abord la clé API."); return; }
  const b = $("btn-ia-tester");
  b.disabled = true;
  b.textContent = "Test en cours…";
  try {
    const rep = await iaAppel("Réponds uniquement par le mot : OK");
    iaStatut("Connexion réussie : " + String(rep).trim().slice(0, 40));
    majNavIa();
    majIaMsg();
  } catch (e) {
    iaStatut("Échec du test (" + (e && e.message ? e.message : "connexion impossible") + ").");
  } finally {
    b.disabled = false;
    b.textContent = "Tester la connexion";
  }
}

function iaContexte() {
  const t = todayISO();
  const lignes = ["Date : " + dateLongue() + "."];
  /* v1.0.9 : les actions archivées ne nourrissent pas le contexte de l'assistant. */
  const ouvertes = state.actions.filter(a => estActive(a));
  lignes.push("Actions ouvertes : " + ouvertes.length + ".");
  for (const a of ouvertes.slice(0, 20)) {
    let l = "- " + a.titre;
    const meta = [];
    if (a.site) meta.push(a.site);
    if (a.secteur) meta.push(a.secteur);
    if (a.resp) meta.push(a.resp);
    if (meta.length) l += " (" + meta.join(", ") + ")";
    if (a.ech) l += ", échéance " + fmtDate(a.ech) + (a.ech < t ? " (EN RETARD)" : "");
    if (a.statut) l += ", " + (STATUTS[a.statut] || a.statut);
    if (a.prio) l += ", priorité du jour";
    lignes.push(l);
  }
  const retard = ouvertes.filter(a => a.ech && a.ech < t).length;
  if (retard) lignes.push("Actions en retard : " + retard + ".");
  if (state.kpis.length) {
    lignes.push("Indicateurs :");
    for (const k of state.kpis) {
      const pts = k.valeurs.slice().sort((a, b) => (a.date < b.date ? -1 : 1));
      const der = pts[pts.length - 1];
