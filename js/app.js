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
/* v1.0.94 : les cartes de comptes rendus portent leur propre gestionnaire
   inline et les ressources sont versionnées pour éviter tout script en cache. */
const APPV = "1.0.94";
const DATA_KEY = "notion-v1";
const NAV_KEY = "notion-navigation";
const THEME_KEY = "notion-theme";
const GH_KEY = "notion-gh";
const IA_KEY = "notion-ia";
const CONSEIL_IA_KEY = "notion-conseil-ia";
const CONSEIL_IA_VERSION = 2;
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
      lignes.push("- " + k.nom + " : " + (der ? fmtNombre(der.val) + " " + (k.unite || "") + " au " + fmtDate(der.date) : "aucune mesure") + (k.objectif !== null && k.objectif !== undefined && k.objectif !== "" ? " (objectif " + fmtNombre(k.objectif) + (k.unite || "") + ", " + (k.sens === "bas" ? "plus bas est mieux" : "plus haut est mieux") + ")" : ""));
    }
  }
  /* v1.0.16 : résumé du maître plan des projets CI (remplace la revue). */
  const masterplan = state.masterplan || [];
  const mpOuverts = masterplan.filter(p => p.statut !== "fait");
  if (masterplan.length) {
    lignes.push("Masterplan : " + mpOuverts.length + " projet(s) CI ouvert(s) sur " + masterplan.length + ".");
    for (const p of masterplan) {
      lignes.push("- " + (p.numero ? p.numero + " : " : "") + p.titre + " (" + STATUTS[p.statut] + (p.dateFin ? ", fin : " + p.dateFin : "") + ")");
    }
  }
  return lignes.join("\n");
}

function majIaMsg() {
  const c = iaConfig();
  $("ia-msg").textContent = c.key
    ? "Posez vos questions : l'assistant répond à partir de vos actions, de vos indicateurs et de votre maître plan."
    : "Aucune clé API renseignée. Ouvrez les Réglages, renseignez le fournisseur et la clé API, puis testez la connexion.";
}
function majNavIa() {
  const b = document.querySelector('nav button[data-vue="ia"]');
  if (b) b.style.display = iaConfig().key ? "" : "none";
}

async function iaEnvoyer() {
  const c = iaConfig();
  if (!c.key) { toast("Renseignez la clé API dans les Réglages."); return; }
  const q = $("ia-input").value.trim();
  if (!q) return;
  const chat = $("ia-chat");
  chat.insertAdjacentHTML("beforeend", '<div class="ia-q"></div>');
  chat.lastChild.textContent = q;
  $("ia-input").value = "";
  chat.insertAdjacentHTML("beforeend", '<div class="ia-r">Réflexion…</div>');
  const rep = chat.lastChild;
  try {
    const texte = await iaAppel(iaContexte() + "\n\nQuestion : " + q);
    rep.textContent = texte;
  } catch (e) {
    rep.textContent = "Échec : " + (e && e.message ? e.message : "connexion impossible") + ".";
  }
  chat.scrollTop = chat.scrollHeight;
}

/* v1.0.89 : conseil IA quotidien mis en cache sur l'appareil. L'amorçage
   utilise le cache du jour et ne fait qu'un appel automatique ; le bouton
   force une actualisation manuelle. L'indicateur de tentative évite de
   relancer automatiquement un appel déjà échoué le même jour. */
function conseilIaPrompt() {
  return "Vous êtes un conseiller en amélioration continue, gestion industrielle et management. " +
    "À partir du contexte fourni, proposez en français trois conseils courts et actionnables, " +
    "un pour chaque domaine : amélioration continue, gestion industrielle et management. " +
    "Pour chacun, indiquez une priorité concrète, une action à lancer et un indicateur de suivi. " +
    "Structurez la réponse avec les trois titres « Amélioration continue », « Gestion industrielle » et « Management ». " +
    "N'inventez aucun chiffre et signalez les données manquantes.\n\nContexte :\n" + iaContexte();
}

function lireConseilIaCache() {
  if (typeof localStorage === "undefined") return null;
  try {
    const c = JSON.parse(localStorage.getItem(CONSEIL_IA_KEY) || "null");
    if (c && c.date === todayISO() && c.version === CONSEIL_IA_VERSION && typeof c.texte === "string") return c;
  } catch (e) { /* cache illisible ou ancien format : nouvelle génération possible */ }
  return null;
}

function ecrireConseilIaCache(texte, tentative) {
  if (typeof localStorage === "undefined") return;
  try {
    localStorage.setItem(CONSEIL_IA_KEY, JSON.stringify({
      date: todayISO(), version: CONSEIL_IA_VERSION, texte: String(texte || ""), tentative: !!tentative
    }));
  } catch (e) { /* stockage indisponible : le conseil reste affiché */ }
}

function afficherConseilIa(texte) {
  const sortie = $("conseil-ia-sortie"), bouton = $("conseil-ia-generer");
  if (sortie) sortie.textContent = texte;
  if (bouton) bouton.textContent = "Actualiser les conseils";
}

let conseilIaEnCours = null;

async function genererConseilIa(options) {
  const opts = options && typeof options === "object" ? options : {};
  const automatique = opts.automatique === true;
  const forcer = opts.forcer === true;
  const bouton = $("conseil-ia-generer");
  const sortie = $("conseil-ia-sortie");
  if (!bouton || !sortie) return null;
  const cache = lireConseilIaCache();
  if (cache && cache.texte.trim() && !forcer) {
    afficherConseilIa(cache.texte);
    return cache.texte;
  }
  /* Une tentative automatique déjà effectuée ce jour n'est pas relancée,
     même en cas d'échec. Le bouton manuel reste toujours disponible. */
  if (automatique && cache && cache.tentative) return null;
  const c = iaConfig();
  if (!c.key) {
    bouton.textContent = "Générer les conseils";
    sortie.innerHTML = '<p class="aide">Renseignez la clé API dans les Réglages. Les conseils seront générés automatiquement une fois par jour.</p>';
    if (!automatique) toast("Renseignez la clé API dans les Réglages.");
    return null;
  }
  if (conseilIaEnCours) return conseilIaEnCours;
  /* Sans conseil exploitable, toute tentative est datée pour éviter une
     nouvel appel automatique le même jour. Un ancien conseil valide
     est conservé si une actualisation manuelle échoue. */
  if (!cache || !cache.texte.trim()) ecrireConseilIaCache("", true);
  bouton.disabled = true;
  bouton.textContent = automatique ? "Génération automatique…" : "Génération…";
  sortie.textContent = "Analyse de vos données…";
  conseilIaEnCours = (async () => {
    try {
      const texte = await iaAppel(conseilIaPrompt());
      ecrireConseilIaCache(texte, true);
      afficherConseilIa(texte);
      return texte;
    } catch (e) {
      sortie.textContent = "Échec : " + (e && e.message ? e.message : "connexion impossible") + ".";
      bouton.textContent = "Générer les conseils";
      if (!automatique) toast("Échec de la génération des conseils.");
      return null;
    } finally {
      bouton.disabled = false;
    }
  })();
  try {
    return await conseilIaEnCours;
  } finally {
    conseilIaEnCours = null;
  }
}

function initialiserConseilIa() {
  genererConseilIa({ automatique: true }).catch(() => {});
}

/* ---------- Navigation entre vues ---------- */

let vueActive = "accueil";
/* v1.0.24 : le menu « Activité » (faits marquants) est retiré pour le
   moment : les faits déjà consignés restent dans les données (clé
   faits, préservée par la normalisation et l'export JSON) et la vue
   pourra être rétablie sans perte. */
const VUES = ["accueil", "actions", "gantt", "kanban", "reunions", "kpis", "masterplan", "sites", "ci", "archives", "revue", "ia"];
/* v1.0.71 : toutes les vues disponibles utilisent la largeur utile de
   l'affichage ; la liste reste explicite pour les futures vues. */
const VUES_PLEINE_LARGEUR = ["accueil", "actions", "gantt", "kanban", "reunions", "kpis", "masterplan", "sites", "ci", "archives", "revue", "ia"];

/* v1.0.87 : les filtres sont des préférences de navigation, conservées
   séparément des données métier dans une clé localStorage dédiée. */
function lireContexteNavigation() {
  try {
    const c = JSON.parse(localStorage.getItem(NAV_KEY) || "{}");
    return c && typeof c === "object" && !Array.isArray(c) ? c : {};
  } catch (e) { return {}; }
}
function ecrireContexteNavigation(c) {
  try { localStorage.setItem(NAV_KEY, JSON.stringify(c)); } catch (e) { /* stockage indisponible */ }
}
function filtresVue(v) {
  if (v === "actions") return {
    statut: val("act-f-statut"), site: val("act-f-site"),
    resp: val("act-f-resp"), texte: val("act-f-texte")
  };
  if (v === "reunions") return { site: val("reu-f-site") };
  if (v === "masterplan") return { site: val("mp-f-site") };
  if (v === "sites") return { site: val("sites-f-site") };
  return null;
}
function memoriserFiltresVue(v) {
  const f = filtresVue(v);
  if (!f) return;
  const c = lireContexteNavigation();
  c[v] = f;
  ecrireContexteNavigation(c);
}
function restaurerFiltresVue(v) {
  const c = lireContexteNavigation();
  const f = c && c[v];
  if (!f || typeof f !== "object") return;
  if (v === "actions") {
    const statuts = ["tous", "ouvertes", "a-faire", "encours", "attente", "retards", "priorites", "echeances7", "echeances30"];
    const statut = $("act-f-statut");
    const site = $("act-f-site"), resp = $("act-f-resp"), texte = $("act-f-texte");
    if (statut) statut.value = statuts.indexOf(f.statut) !== -1 ? f.statut : "ouvertes";
    if (site && typeof f.site === "string") site.value = f.site;
    if (resp && typeof f.resp === "string") resp.value = f.resp;
    if (texte && typeof f.texte === "string") texte.value = f.texte;
    return;
  }
  const id = v === "reunions" ? "reu-f-site" : v === "masterplan" ? "mp-f-site" : v === "sites" ? "sites-f-site" : "";
  const select = id ? $(id) : null;
  if (select && typeof f.site === "string") select.value = f.site;
}

function showVue(v, options) {
  if (VUES.indexOf(v) === -1) v = "accueil";
  const precedent = vueActive;
  if (precedent && precedent !== v) memoriserFiltresVue(precedent);
  vueActive = v;
  const m = document.querySelector("main");
  if (m) m.classList.toggle("vue-large", VUES_PLEINE_LARGEUR.indexOf(v) !== -1);
  for (const s of document.querySelectorAll("main .vue")) s.classList.toggle("cachee", s.id !== "vue-" + v);
  for (const b of document.querySelectorAll("nav button")) {
    const actif = b.dataset.vue === v;
    b.classList.toggle("act", actif);
    if (actif) b.setAttribute("aria-current", "page");
    else b.removeAttribute("aria-current");
  }
  /* Un raccourci qui vient de régler explicitement les filtres ne doit pas
     les remplacer par l'ancienne sélection de la vue de destination. */
  const restaurer = !options || options.restaurer !== false;
  if (restaurer && precedent !== v) restaurerFiltresVue(v);
  /* v1.0.82 : la vue active est rendue à sa sélection, sans rendre les
     vues masquées à chaque modification des données. */
  rendreVue(v);
  memoriserFiltresVue(v);
  ameliorerAccessibilite();
}

/* ---------- Rendu : vue Aujourd'hui ---------- */

/* v1.0.24 : une action du jeu actif n'est ni soldée, ni annulée, ni
   archivée : les vues actives, les compteurs, le Gantt, le Kanban et le
   contexte de l'assistant partagent ce filtre. */
function estActive(a) {
  return a.statut !== "fait" && a.statut !== "annule" && !a.archivee;
}

function actionsTriees(liste) {
  const t = todayISO();
  return liste.slice().sort((a, b) => {
    /* v1.0.24 : une action annulée rejoint le groupe des soldées en fin
       de tri (elle est archivée de toute façon). */
    const fa = (a.statut === "fait" || a.statut === "annule") ? 1 : 0, fb = (b.statut === "fait" || b.statut === "annule") ? 1 : 0;
    if (fa !== fb) return fa - fb;
    const ra = a.ech && a.ech < t && !fa ? 0 : 1, rb = b.ech && b.ech < t && !fb ? 0 : 1;
    if (ra !== rb) return ra - rb;
    const pa = a.prio && !fa ? 0 : 1, pb = b.prio && !fb ? 0 : 1;
    if (pa !== pb) return pa - pb;
    if (a.ech && b.ech && a.ech !== b.ech) return a.ech < b.ech ? -1 : 1;
    if (a.ech && !b.ech) return -1;
    if (!a.ech && b.ech) return 1;
    return (b.cree || "") < (a.cree || "") ? -1 : 1;
  });
}

/* ---------- Aides : couleurs par site (v1.0.6) ---------- */
/* Palette par défaut : un site sans couleur personnalisée reçoit l'une de
   ces teintes, attribuée de façon stable par son nom (hachage simple). */
const SITES_PALETTE = ["#a78bfa", "#f87171", "#facc15", "#4ade80", "#60a5fa", "#f472b6", "#fb923c", "#2dd4bf", "#c084fc", "#38bdf8"];

function couleurSite(nom) {
  const n = (nom || "").trim();
  if (!n) return "";
  const persos = state.sites.filter(s => s.nom === n);
  if (persos.length) return persos[persos.length - 1].couleur;
  let h = 0;
  for (let i = 0; i < n.length; i++) h = (Math.imul(h, 31) + n.charCodeAt(i)) >>> 0;
  return SITES_PALETTE[h % SITES_PALETTE.length];
}

/* Pastille HTML de la couleur du site, vide si aucun site. */
function puceSite(nom) {
  const n = (nom || "").trim();
  if (!n) return "";
  return '<span class="site-puce" style="background:' + couleurSite(n) + '"></span>';
}

/* Tous les sites connus : personnalisés, portés par les actions, portés par
   les comptes rendus ; triés, sans doublon. */
function listeSites() {
  const sites = [];
  for (const s of state.sites) if (s.nom && sites.indexOf(s.nom) === -1) sites.push(s.nom);
  for (const a of state.actions) if (a.site && sites.indexOf(a.site) === -1) sites.push(a.site);
  for (const r of state.reunions) if (r.site && sites.indexOf(r.site) === -1) sites.push(r.site);
  for (const p of state.masterplan) if (p.site && sites.indexOf(p.site) === -1) sites.push(p.site);
  sites.sort();
  return sites;
}

/* v1.0.15 : sous-tâches au standard de Gestion des tâches. */

/* Lecture d'une zone de saisie « une sous-tâche par ligne » : une ligne
   commençant par [x] (ou [X]) est une étape faite, les puces et
   numérotations accidentelles sont retirées, les lignes vides ignorées. */
function lireSousTaches(texte) {
  const sortie = [];
  for (const brute of String(texte || "").split(/\r?\n/)) {
    let l = brute.trim().replace(/^[-*•]\s+/, "").replace(/^\d+[.)]\s+/, "");
    if (!l) continue;
    let faite = false;
    const m = /^\[(x|X)\]\s*/.exec(l);
    if (m) { faite = true; l = l.slice(m[0].length); }
    l = l.trim();
    if (l) sortie.push({ t: l, f: faite });
  }
  return sortie;
}

/* Écriture inverse pour la fenêtre de l'action : une étape faite est
   préfixée par [x], le retour à la ligne sépare les étapes. */
function ecrireSousTaches(liste) {
  return (liste || []).map(s => (s.f ? "[x] " : "") + s.t).join("\n");
}

/* Progression des sous-tâches : nombre d'étapes faites et total. */
function progressionSousTaches(a) {
  const liste = (a && a.sousTaches) || [];
  let faites = 0;
  for (const s of liste) if (s.f) faites++;
  return { faites: faites, total: liste.length };
}

/* Sous-tâches affichées sur une fiche : une ligne par étape, la case
   cochable porte l'identifiant de l'action et le rang de l'étape, une
   étape faite est barrée et estompée. */
function sousTachesCarte(a) {
  const liste = (a && a.sousTaches) || [];
  if (!liste.length) return "";
  let h = '<div class="sous-taches">';
  for (let n = 0; n < liste.length; n++) {
    h += '<div class="sous-tache' + (liste[n].f ? " faite" : "") + '">' +
      '<span class="case' + (liste[n].f ? " cochee" : "") + '" data-id="' + esc(a.id) + '" data-soustache="' + n + '" role="checkbox" aria-label="' + esc(liste[n].t) + '"></span>' +
      '<span class="sous-tache-texte">' + esc(liste[n].t) + "</span></div>";
  }
  return h + "</div>";
}

/* Coche ou décoche la n-ième sous-tâche d'une action depuis sa fiche,
   sans ouvrir la fenêtre de modification. */
function basculerSousTache(id, index) {
  const a = state.actions.find(x => x.id === id);
  if (!a || !Array.isArray(a.sousTaches) || !a.sousTaches[index]) return;
  a.sousTaches[index].f = !a.sousTaches[index].f;
  sauvegarder();
  renduComplet();
}

/* v1.0.19 : badge de récurrence au standard de Gestion des tâches ;
   porté par les fiches actives, l'Archive et le Kanban. */
function badgeRecurrence(a) {
  const r = RECURRENCES.find(x => x.id === ((a && a.recurrence) || ""));
  if (!r || !r.id) return "";
  return '<span class="badge recurrence" title="Action récurrente : ' + r.label.toLowerCase() + '">↻ ' + r.court + "</span>";
}

function carteAction(a, compacte, archive) {
  const t = todayISO();
  /* v1.0.9 : une fiche archivée ne porte jamais l'accent du retard ni
     l'étoile des priorités : elle est hors du jeu actif. v1.0.24 : une
     action annulée est hors du jeu actif au même titre qu'une soldée. */
  const horsJeu = a.statut === "fait" || a.statut === "annule";
  const retard = a.ech && a.ech < t && !horsJeu && !archive;
  /* v1.0.66 : le rail des cartes actives reprend la couleur du site. */
  const teinte = a.site ? couleurSite(a.site) : "var(--accent)";
  const progression = progressionSousTaches(a);
  /* v1.0.6 : le site est précédé de sa pastille de couleur. */
  const morceaux = [];
  if (a.site) morceaux.push(puceSite(a.site) + esc(a.site));
  if (a.secteur) morceaux.push(esc(a.secteur));
  if (a.resp) morceaux.push(esc(a.resp));
  /* v1.0.24 : la fiche active porte son identifiant et la classe
     cliquable (un appui hors boutons, sélecteur et cases ouvre la
     fenêtre de modification) ; le contenu est enveloppé dans un corps
     pour le partage portrait corps à gauche / boutons à droite. */
  let h = '<div class="carte' + (archive ? "" : " cliquable tuile-rail") + '" data-id="' + esc(a.id) + '"' + (!archive ? ' style="--tuile-site:' + esc(teinte) + '"' : "") + '>';
  /* v1.0.66 : la case de gauche porte la soldation sans doubler le
     bouton « Fait » de la ligne d'actions. */
  if (!archive) h += '<button class="tuile-check" data-op="fait" data-id="' + esc(a.id) + '" title="Marquer comme faite" aria-label="Marquer comme faite">✓</button>';
  h += '<div class="carte-corps">';
  h += '<b class="titre">' + esc(a.titre) + (a.prio && !horsJeu && !archive ? ' <span class="prio">★ priorité</span>' : "") + "</b>";
  if (morceaux.length) h += '<div class="meta">' + morceaux.join(" · ") + "</div>";
  h += '<div><span class="badge ' + esc(a.statut || "a-faire") + '">' + esc(STATUTS[a.statut] || a.statut || "À faire") + "</span>";
  if (a.ech) h += ' <span class="ech' + (retard ? " retard" : "") + '"> · ' + (retard ? "En retard : " : "Échéance : ") + esc(fmtDate(a.ech)) + "</span>";
  /* v1.0.19 : badge de récurrence après l'échéance, actif et Archive. */
  h += " " + badgeRecurrence(a) + (a.sourceCi ? " " + badgeSourceCi(a) : "") + (a.sourceReunion ? " " + badgeSourceReunion(a) : "");
  /* v1.0.42 : la date d'archivage rejoint la ligne du statut (v1.0.9 :
     portée par la fiche, elle vivait sur une ligne propre) pour que la
     fiche archivée garde ligne pour ligne la hauteur de la fiche
     d'action. */
  if (archive && a.dateArchive) h += ' <span class="ech"> · Archivée le ' + esc(fmtDate(a.dateArchive)) + "</span>";
  h += "</div>";
  if (a.notes) h += '<div class="notes">' + esc(a.notes) + "</div>";
  /* v1.0.15 : étapes cochables de l'action, sous les notes, standard de
     Gestion des tâches ; visibles et cochables aussi sur l'Archive. */
  h += sousTachesCarte(a);
  /* v1.0.66 : progression compacte des sous-tâches sur les cartes actives. */
  if (!archive && progression.total) {
    const pourcentage = Math.round(progression.faites / progression.total * 100);
    h += '<div class="tuile-progression"><div class="tuile-progression-track"><span style="width:' + pourcentage + '%;background:' + esc(teinte) + '"></span></div><span>' + progression.faites + "/" + progression.total + " sous-tâches</span></div>";
  }
  h += "</div>";
  h += '<div class="actions-ligne">';
  if (archive) {
    h += '<button class="btn-sec" data-op="edit" data-id="' + esc(a.id) + '">Modifier</button>';
    /* v1.0.18 : une action soldée se rouvre (elle quitte l'Archive et
       repasse à faire) ; une action archivée sans être soldée se
       restaure, statut conservé. v1.0.24 : une action annulée se rouvre
       de la même façon. */
    if (a.statut === "fait" || a.statut === "annule") h += '<button class="btn-sec" data-op="fait" data-id="' + esc(a.id) + '">↩ Rouvrir</button>';
    else h += '<button class="btn-sec" data-op="restaurer" data-id="' + esc(a.id) + '">Restaurer</button>';
    h += '<button class="btn-sec" data-op="suppr" data-id="' + esc(a.id) + '">Supprimer</button>';
  } else {
    /* v1.0.14 : sélecteur de statut en un geste sur la fiche active,
       standard de Gestion des tâches ; la fiche archivée n'en porte pas. */
    h += '<select class="carte-statut" data-op="statut" data-id="' + esc(a.id) + '" aria-label="Modifier le statut">' +
      Object.keys(STATUTS).map(s => '<option value="' + s + '"' + ((a.statut && STATUTS[a.statut] ? a.statut : "a-faire") === s ? " selected" : "") + ">" + STATUTS[s] + "</option>").join("") + "</select>";
    h += '<button class="btn-sec' + (a.prio ? " actif" : "") + '" data-op="prio" data-id="' + esc(a.id) + '">' + (a.prio ? "★ Priorité" : "☆ Priorité") + "</button>";
    /* v1.0.66 : la soldation est portée par la case de gauche. */
    /* v1.0.9 : archivage au standard de Gestion des tâches. */
    h += '<button class="btn-sec" data-op="archiver" data-id="' + esc(a.id) + '">Archiver</button>';
    if (!compacte) h += '<button class="btn-sec" data-op="edit" data-id="' + esc(a.id) + '">Modifier</button>';
    h += '<button class="btn-sec" data-op="suppr" data-id="' + esc(a.id) + '">Supprimer</button>';
  }
  h += "</div></div>";
  return h;
}


/* v1.0.72 : informations complémentaires des actions de la section
   Prochaines échéances, réservées à l'info-bulle au survol. */
function infosActionAvenir(a) {
  const infos = [];
  if (a.ech) infos.push("Échéance : " + fmtDate(a.ech));
  if (a.debut) infos.push("Début : " + fmtDate(a.debut));
  if (a.site) infos.push("Site : " + a.site);
  if (a.secteur) infos.push("Secteur : " + a.secteur);
  if (a.resp) infos.push("Responsable : " + a.resp);
  if (a.statut) infos.push("Statut : " + (STATUTS[a.statut] || a.statut));
  const recurrence = RECURRENCES.find(r => r.id === ((a && a.recurrence) || ""));
  if (recurrence && recurrence.id) infos.push("Récurrence : " + recurrence.label);
  const progression = progressionSousTaches(a);
  if (progression.total) infos.push("Sous-tâches : " + progression.faites + "/" + progression.total + " faites");
  if (a.notes) infos.push("Notes : " + a.notes);
  return infos.join("\n");
}

/* Carte compacte de Prochaines échéances : le titre seul reste visible,
   les informations restent accessible dans l'attribut title au survol.
   La carte demeure cliquable et ouvre la fiche complète de l'action. */
function carteActionAvenir(a) {
  const teinte = a.site ? couleurSite(a.site) : "var(--accent)";
  const infos = infosActionAvenir(a) || "Ouvrir la fiche pour consulter les informations.";
  return '<div class="carte cliquable tuile-rail carte-avenir" data-id="' + esc(a.id) + '" style="--tuile-site:' + esc(teinte) + '" title="' + esc(infos) + '">' +
    '<div class="carte-corps"><b class="titre">' + esc(a.titre) + "</b></div></div>";
}

/* v1.0.65 : cartes de pilotage de la maquette validée, calculées à partir
   des données réelles pour ne pas inventer d'indicateurs. */
function renduChargeSemaine(ouvertes, t) {
  const jours = ["Dim", "Lun", "Mar", "Mer", "Jeu", "Ven", "Sam"];
  const points = [];
  let total = 0, maximum = 1;
  for (let i = 0; i < 7; i++) {
    const iso = dateISOPlusJours(t, i);
    const nombre = ouvertes.filter(a => a.ech === iso).length;
    total += nombre;
    if (nombre > maximum) maximum = nombre;
    points.push({ iso: iso, nombre: nombre, jour: jours[new Date(iso + "T12:00:00").getDay()] });
  }
  $("acc-charge-total").textContent = total + (total > 1 ? " actions planifiées" : " action planifiée");
  $("acc-charge").innerHTML = '<div class="bars-modern">' + points.map((p, i) =>
    '<div class="bar-wrap-modern' + (i === 0 ? " today" : "") + '"><div class="bar-modern" style="height:' + Math.max(8, Math.round(p.nombre / maximum * 100)) + '%"></div><span>' + p.jour + "</span></div>"
  ).join("") + "</div>";
}

/* v1.0.89 : charge consolidée par responsable, calculée uniquement sur les
   actions actives. Les retards et les priorités sont comptés séparément pour
   faciliter la redistribution des affectations. */
function chargeParResponsable(ouvertes, t) {
  const date = t || todayISO();
  const lignes = new Map();
  for (const a of ouvertes) {
    const nomBrut = String(a.resp || "").trim();
    const nom = nomBrut || "Non renseigné";
    if (!lignes.has(nom)) lignes.set(nom, {
      nom: nom, sansResponsable: !nomBrut, ouvertes: 0, retards: 0, priorites: 0
    });
    const ligne = lignes.get(nom);
    ligne.ouvertes += 1;
    if (a.ech && a.ech < date) ligne.retards += 1;
    if (a.prio) ligne.priorites += 1;
  }
  return Array.from(lignes.values()).sort((a, b) =>
    b.retards - a.retards || b.priorites - a.priorites || b.ouvertes - a.ouvertes ||
    Number(a.sansResponsable) - Number(b.sansResponsable) || a.nom.localeCompare(b.nom)
  );
}

function renduChargeResponsables(ouvertes) {
  const cont = $("acc-responsables");
  if (!cont) return;
  const lignes = chargeParResponsable(ouvertes, todayISO());
  if (!lignes.length) {
    cont.innerHTML = '<p class="aide">Aucune action active à répartir.</p>';
    return;
  }
  cont.innerHTML = lignes.map(ligne => {
    const metriques = '<span class="charge-responsable-metriques">' +
      '<span>' + ligne.ouvertes + ' ouverte' + (ligne.ouvertes > 1 ? 's' : '') + '</span>' +
      '<span' + (ligne.retards ? ' class="retard"' : '') + '>' + ligne.retards + ' retard' + (ligne.retards > 1 ? 's' : '') + '</span>' +
      '<span>' + ligne.priorites + ' priorité' + (ligne.priorites > 1 ? 's' : '') + '</span></span>';
    if (ligne.sansResponsable) {
      return '<div class="charge-responsable sans-responsable"><span class="charge-responsable-nom">' +
        esc(ligne.nom) + '</span>' + metriques + '</div>';
    }
    return '<button type="button" class="charge-responsable" data-resp="' + esc(ligne.nom) + '" ' +
      'title="Filtrer les actions de ' + esc(ligne.nom) + '"><span class="charge-responsable-nom">' +
      esc(ligne.nom) + '</span>' + metriques + '</button>';
  }).join("");
}

function renduRepartition(ouvertes) {
  const familles = [
    { id: "a-faire", label: "À faire", couleur: "#8b5cf6" },
    { id: "encours", label: "En cours", couleur: "#22d3ee" },
    { id: "attente", label: "En attente", couleur: "#fbbf24" }
  ];
  const total = ouvertes.length;
  $("acc-repartition").innerHTML = familles.map(f => {
    const nombre = ouvertes.filter(a => (a.statut || "a-faire") === f.id).length;
    const part = total ? Math.round(nombre / total * 100) : 0;
    return '<div class="repartition-ligne"><div class="repartition-top"><span>' + f.label + "</span><span>" + nombre + " · " + part + " %</span></div><div class=\"progress-modern\"><div style=\"width:" + part + "%;background:" + f.couleur + "\"></div></div></div>";
  }).join("") + (total ? "" : '<div class="aide">Aucune action active.</div>');
}

function renduFocus(ouvertes, t) {
  const retards = ouvertes.filter(a => a.ech && a.ech < t).length;
  const priorities = ouvertes.filter(a => a.prio).length;
  if (retards) {
    $("acc-focus-titre").textContent = "Résorber les " + retards + " retard" + (retards > 1 ? "s" : "") + " avant la revue de performance.";
    $("acc-focus-texte").textContent = "Commencez par les actions critiques pour restaurer la visibilité sur le pilotage.";
  } else if (priorities) {
    $("acc-focus-titre").textContent = "Traiter les " + priorities + " priorité" + (priorities > 1 ? "s" : "") + " du jour.";
    $("acc-focus-texte").textContent = "Aucune action en retard : concentrez-vous sur les priorités pour sécuriser la journée.";
  } else {
    $("acc-focus-titre").textContent = "Votre journée est à jour.";
    $("acc-focus-texte").textContent = "Aucune priorité ni retard : vous pouvez planifier les prochaines échéances avec sérénité.";
  }
}

function renduAccueil() {
  const t = todayISO();
  $("acc-date").textContent = dateLongue();
  /* v1.0.9 : les actions archivées ne comptent ni ne s'affichent ici. */
  const ouvertes = state.actions.filter(a => estActive(a));
  $("mini-ouvertes").textContent = String(ouvertes.length);
  $("mini-retard").textContent = String(ouvertes.filter(a => a.ech && a.ech < t).length);
  $("mini-prios").textContent = String(ouvertes.filter(a => a.prio).length);

  const prios = actionsTriees(ouvertes.filter(a => a.prio));
  $("acc-prios").innerHTML = prios.length ? prios.map(a => carteAction(a, false)).join("") :
    '<div class="vue-vide"><b>Aucune priorité définie</b>Marquez une action comme priorité du jour depuis la vue Actions.</div>';

  /* v1.0.7 : anti-redondance — une action déjà affichée dans les priorités du
     jour ne se répète pas dans les échéances immédiates ; elle reste visible
     dans la vue Actions, sur le Gantt et dans le Kanban. */
  const echs = actionsTriees(ouvertes.filter(a => a.ech && a.ech <= t && !a.prio));
  $("acc-echs").innerHTML = echs.length ? echs.map(a => carteAction(a, false)).join("") :
    '<div class="vue-vide"><b>Aucune échéance immédiate</b>Les actions à venir au-delà d\u2019aujourd\u2019hui sont dans la vue Actions.</div>';

  /* v1.0.60 : prochaines échéances — les actions actives dont l'échéance
     est À VENIR dans les trente prochains jours (aujourd'hui et les
     retards restent dans la section Échéances), triées par date
     croissante via actionsTriees, plafonnées à six fiches ; la
     anti-redondance des priorités du jour est conservée. */
  const borne = dateISOPlusJours(t, 30);
  const avenir = actionsTriees(ouvertes.filter(a => a.ech && a.ech > t && a.ech <= borne && !a.prio)).slice(0, 6);
  $("acc-a-venir").innerHTML = avenir.length ? avenir.map(a => carteActionAvenir(a)).join("") :
    '<div class="vue-vide"><b>Aucune échéance à venir</b>Aucune action active n\u2019a d\u2019échéance dans les trente prochains jours.</div>';

  /* v1.0.65 : taux de réalisation = actions soldées / (actions actives +
     soldées), hors annulées et actions archivées sans solde, puis cartes de
     pilotage calculées sur les données réelles. */
  const soldees = state.actions.filter(a => a.statut === "fait").length;
  const totalRealisation = ouvertes.length + soldees;
  $("mini-taux").textContent = (totalRealisation ? Math.round(soldees / totalRealisation * 100) : 0) + " %";
  renduChargeSemaine(ouvertes, t);
  renduChargeResponsables(ouvertes);
  renduRepartition(ouvertes);
  renduFocus(ouvertes, t);
}

/* v1.0.60 : décalage de jours d'une date ISO (midi pour neutraliser les
   variations d'heure d'été et les fuseaux). */
function dateISOPlusJours(iso, jours) {
  const d = new Date(iso + "T12:00:00");
  d.setDate(d.getDate() + jours);
  return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
}

/* ---------- Rendu : vue Actions ---------- */

function remplirFiltres() {
  /* Les sites des comptes rendus et du Masterplan restent sélectionnables,
     même lorsqu'ils ne portent pas encore d'action. */
  const sites = listeSites(), resps = [];
  for (const a of state.actions) {
    if (a.resp && resps.indexOf(a.resp) === -1) resps.push(a.resp);
  }
  sites.sort(); resps.sort();
  const ms = $("act-f-site"), mr = $("act-f-resp");
  const vs = ms.value, vr = mr.value;
  ms.innerHTML = '<option value="">Tous les sites</option>' + sites.map(s => '<option value="' + esc(s) + '">' + esc(s) + "</option>").join("");
  mr.innerHTML = '<option value="">Tous les responsables</option>' + resps.map(r => '<option value="' + esc(r) + '">' + esc(r) + "</option>").join("");
  ms.value = sites.indexOf(vs) !== -1 ? vs : "";
  mr.value = resps.indexOf(vr) !== -1 ? vr : "";
}

function renduActions() {
  remplirFiltres();
  const statut = $("act-f-statut").value;
  const site = $("act-f-site").value;
  const resp = $("act-f-resp").value;
  const texte = $("act-f-texte").value.trim().toLowerCase();
  const t = todayISO();
  const raccourci = statut === "retards" || statut === "priorites";
  const borne7 = dateISOPlusJours(t, 7), borne30 = dateISOPlusJours(t, 30);
  let liste = state.actions.filter(a => {
    if (a.archivee) return false;
    if (statut === "echeances7" || statut === "echeances30") {
      if (a.statut === "fait" || a.statut === "annule") return false;
      const borne = statut === "echeances7" ? borne7 : borne30;
      if (!a.ech || a.ech < t || a.ech > borne) return false;
    } else if (raccourci) {
      if (a.statut === "fait" || a.statut === "annule") return false;
      if (statut === "retards" && (!a.ech || a.ech >= t)) return false;
      if (statut === "priorites" && !a.prio) return false;
    } else {
      if (statut === "ouvertes" && (a.statut === "fait" || a.statut === "annule")) return false;
      if (statut !== "tous" && statut !== "ouvertes" && a.statut !== statut) return false;
    }
    if (site && a.site !== site) return false;
    if (resp && a.resp !== resp) return false;
    if (texte) {
      const global = (a.titre + " " + (a.site || "") + " " + (a.secteur || "") + " " + (a.resp || "") + " " + (a.notes || "")).toLowerCase();
      if (global.indexOf(texte) === -1) return false;
    }
    return true;
  });
  liste = actionsTriees(liste);
  $("act-liste").innerHTML = liste.length ? liste.map(a => carteAction(a, false)).join("") :
    '<div class="vue-vide"><b>Aucune action</b>Créez une action pour suivre un plan d\u2019action par site, secteur ou responsable.</div>';
}

/* ---------- Rendu : vue Archive (v1.0.9) ---------- */

/* Filtre des sites de l'Archive : seuls les sites portés par des actions
   archivées sont proposés ; la sélection courante est conservée si elle
   reste pertinente. */
function remplirFiltresArchive() {
  const sites = [];
  for (const a of state.actions) if (a.archivee && a.site && sites.indexOf(a.site) === -1) sites.push(a.site);
  sites.sort();
  const sel = $("arch-f-site");
  const v = sel.value;
  sel.innerHTML = '<option value="">Tous les sites</option>' + sites.map(s => '<option value="' + esc(s) + '">' + esc(s) + "</option>").join("");
  sel.value = sites.indexOf(v) !== -1 ? v : "";
}

/* Tri de l'Archive : par date d'archivage (à défaut, date de création),
   plus récentes ou plus anciennes, ou par titre ; le titre départage
   les dates égales. */
function triArchive(liste, tri) {
  return liste.slice().sort((a, b) => {
    if (tri === "titre") return a.titre.localeCompare(b.titre);
    const ca = a.dateArchive || a.cree || "", cb = b.dateArchive || b.cree || "";
    if (ca !== cb) return tri === "ancien" ? (ca < cb ? -1 : 1) : (ca < cb ? 1 : -1);
    return a.titre.localeCompare(b.titre);
  });
}

function renduArchives() {
  remplirFiltresArchive();
  const site = $("arch-f-site").value;
  const tri = $("arch-f-tri").value;
  const texte = $("arch-f-texte").value.trim().toLowerCase();
  const toutes = state.actions.filter(a => a.archivee);
  let liste = toutes.filter(a => {
    if (site && a.site !== site) return false;
    if (texte) {
      const global = (a.titre + " " + (a.site || "") + " " + (a.secteur || "") + " " + (a.resp || "") + " " + (a.notes || "")).toLowerCase();
      if (global.indexOf(texte) === -1) return false;
    }
    return true;
  });
  liste = triArchive(liste, tri);
  $("arch-liste").innerHTML = liste.length ? liste.map(a => carteAction(a, false, true)).join("") :
    (toutes.length
      ? '<div class="vue-vide"><b>Aucune action archivée ne correspond</b>Ajustez la recherche ou le filtre par site.</div>'
      : '<div class="vue-vide"><b>Aucune action archivée</b>Une action marquée « Fait » ou archivée depuis sa fiche quitte les vues actives et se conserve ici.</div>');
}

/* ---------- Rendu : vue Gantt (v1.0.5) ---------- */

/* Début effectif d'une action pour le Gantt : le champ facultatif
   « début » s'il est renseigné, sinon la date de création. */
function debutEffectif(a) {
  if (dateValide(a.debut)) return a.debut;
  return dateValide(a.cree) ? a.cree : todayISO();
}

/* Diagramme de Gantt : fenêtre du début effectif le plus tôt à
   l'échéance (ou au début) le plus tardif, aujourd'hui compris, arrondie
   aux semaines entières (lundi à dimanche) ; chaque action ouverte est
   une ligne, barre du début à l'échéance colorée par son statut, point
   si elle est sans échéance ; trait vertical à la date du jour. Le
   titre et les dates de chaque action sont affichés en clair au-dessus
   de sa barre ; un appui sur une ligne ouvre la fenêtre d'édition. */
/* v1.0.54 : la vue se COMPRESSE en hauteur (règles v1.0.54 en fin de
   style.css) pour maximiser le nombre d'actions visibles : marges
   internes des lignes réduites, en-tête resserré, piste et barres
   abaissées, libellés de dates ramenés à 11 px ; le rendu du script
   est INCHANGÉ (structure en-tête puis piste, largeurs et couleurs
   identiques). */
function rendreGantt() {
  const cont = $("gantt");
  /* v1.0.9 : les actions archivées ne se tracent pas sur le Gantt. */
  const ouvertes = state.actions.filter(a => estActive(a));
  if (!ouvertes.length) {
    cont.innerHTML = '<p class="aide">Aucune action ouverte à afficher sur le Gantt.</p>';
    cont.style.removeProperty("--semaines");
    cont.style.removeProperty("--auj");
    return;
  }
  const auj = todayISO();
  let min = auj, max = auj;
  const lignes = [];
  for (const a of ouvertes) {
    const d = debutEffectif(a);
    const e = dateValide(a.ech) ? a.ech : "";
    if (d < min) min = d;
    if (d > max) max = d;
    if (e > max) max = e;
    lignes.push({ a, debut: d, fin: e });
  }
  /* Chronologique : du début le plus tôt au plus tard, puis par
     échéance, puis par titre. */
  lignes.sort((x, y) => {
    if (x.debut !== y.debut) return x.debut < y.debut ? -1 : 1;
    if (x.fin !== y.fin) return x.fin < y.fin ? -1 : 1;
    return x.a.titre < y.a.titre ? -1 : 1;
  });
  /* Arrondi de la fenêtre aux semaines entières : lundi à dimanche. */
  const dl = new Date(min + "T12:00");
  dl.setDate(dl.getDate() - ((dl.getDay() + 6) % 7));
  const dh = new Date(max + "T12:00");
  dh.setDate(dh.getDate() + ((7 - dh.getDay()) % 7));
  const j0 = isoDe(dl), j1 = isoDe(dh);
  const jours = ecartJours(j0, j1) + 1;
  const semaines = jours / 7;
  const pct = iso => Math.round(ecartJours(j0, iso) / jours * 1000) / 10;
  const jjmm = iso => iso.slice(8, 10) + "/" + iso.slice(5, 7);
  let html = '<div class="gantt-semaines">';
  for (let s = 0; s < semaines; s++) {
    const lundi = new Date(dl.getTime() + s * 7 * 86400000);
    html += '<div class="gantt-semaine">' + lundi.getDate() + "/" + (lundi.getMonth() + 1 < 10 ? "0" : "") + (lundi.getMonth() + 1) + "</div>";
  }
  html += "</div>";
  for (const l of lignes) {
    const gauche = Math.max(0, Math.min(100, pct(l.debut)));
    const fin = l.fin && l.fin >= l.debut ? l.fin : "";
    const st = STATUTS[l.a.statut] ? l.a.statut : "a-faire";
    let barre;
    if (fin) {
      const largeur = Math.max(Math.round((ecartJours(j0, fin) + 1 - ecartJours(j0, l.debut)) / jours * 1000) / 10, 1);
      barre = '<div class="gantt-barre st-' + st + '" style="left:' + gauche + "%;width:" + largeur + '%"></div>';
    } else {
      barre = '<div class="gantt-barre gantt-point st-' + st + '" style="left:' + gauche + '%"></div>';
    }
    const dates = fin ? jjmm(l.debut) + " → " + jjmm(fin) : "dès le " + jjmm(l.debut);
    html +=
      '<div class="gantt-ligne" data-id="' + esc(l.a.id) + '" title="' +
        esc(l.a.titre) + (l.a.site ? " · " + esc(l.a.site) : "") + (fin ? " · du " + jjmm(l.debut) + " au " + jjmm(fin) : " · sans échéance") + '">' +
        '<div class="gantt-entete">' +
          '<span class="gantt-texte">' + (l.a.site ? puceSite(l.a.site) : "") + esc(l.a.titre) + "</span>" +
          '<span class="gantt-dates">' + dates + "</span>" +
        "</div>" +
        '<div class="gantt-piste">' + barre + "</div>" +
      "</div>";
  }
  cont.innerHTML = html;
  cont.style.setProperty("--semaines", String(semaines));
  cont.style.setProperty("--auj", (Math.round((ecartJours(j0, auj) + 0.5) / jours * 1000) / 10) + "%");
}

/* ---------- Rendu : vue Kanban (v1.0.5) ---------- */

let kanbanGlisse = null;
let kanbanBlocageClic = false;

/* v1.0.10 : filtres rapides du Kanban, calqués sur Gestion des tâches :
   priorité (la priorité du jour est un booléen dans Notion) et échéance ;
   ils survivent aux rendus et s'appliquent à toutes les colonnes. */
let kanbanFiltrePrio = "toutes";
let kanbanFiltreEch = "toutes";

/* Filtre d'échéance du Kanban : toutes, dépassée (avant aujourd'hui),
   aujourd'hui, sous 7 jours (aujourd'hui inclus), ou sans échéance
   valide ; une date invalide n'est vue ni dépassée ni à venir. */
function actionDansEcheance(a, filtre) {
  if (filtre === "toutes") return true;
  const e = a.ech || "";
  if (filtre === "aucune") return !dateValide(e);
  if (!dateValide(e)) return false;
  const auj = todayISO();
  if (filtre === "jour") return e === auj;
  if (filtre === "depassee") return e < auj;
  if (filtre === "semaine") {
    const fin = new Date();
    fin.setDate(fin.getDate() + 6);
    return e >= auj && e <= isoDe(fin);
  }
  return true;
}

function statutsKanban() {
  /* v1.0.18 : au standard de Gestion des tâches, « Fait » n'est plus une
     colonne de la planche : une action soldée rejoint l'Archive. */
  /* v1.0.31 : « En retard » ouvre la planche en tête : statut
     AUTOMATIQUE, une tâche non soldée dont l'échéance planifiée est
     passée s'y affiche, quel que soit son statut réel. */
  return [{ id: "retard", label: "En retard" }]
    .concat(Object.keys(STATUTS).filter(s => s !== "fait" && s !== "annule").map(id => ({ id: id, label: STATUTS[id] })));
}

function statutKanbanDe(a) {
  return a.statut && STATUTS[a.statut] ? a.statut : "a-faire";
}

/* v1.0.31 : statut AFFICHÉ sur le Kanban : le retard est automatique,
   une tâche non soldée (ni annulée, ni archivée) dont l'échéance
   planifiée est passée figure dans la colonne « En retard » ; il ne
   se retire qu'en soldant la tâche ou en replanifiant son échéance. */
function statutKanbanAffiche(a) {
  const t = todayISO();
  if (!a.archivee && a.statut !== "fait" && a.statut !== "annule" && a.ech && a.ech < t) return "retard";
  return statutKanbanDe(a);
}

/* Fiche du Kanban : titre (étoile des priorités), badges (secteur,
   échéance rouge si dépassée), ligne site et responsable. */
function carteKanban(a) {
  const t = todayISO();
  const retard = a.ech && a.ech < t && a.statut !== "fait" && a.statut !== "annule";
  let h = '<div class="kanban-carte" data-id="' + esc(a.id) + '">';
  h += '<div class="kanban-carte-titre">' + esc(a.titre) + (a.prio && a.statut !== "fait" && a.statut !== "annule" ? ' <span class="prio">★</span>' : "") + "</div>";
  h += '<div class="kanban-badges">';
  if (a.secteur) h += '<span class="badge">' + esc(a.secteur) + "</span>";
  /* v1.0.15 : progression des sous-tâches (faites/total) sur la fiche du
     Kanban, standard de Gestion des tâches. */
  const progression = progressionSousTaches(a);
  if (progression.total) h += '<span class="badge sous-taches-badge">' + progression.faites + "/" + progression.total + "</span>";
  if (a.ech) h += '<span class="badge' + (retard ? " ko" : "") + '">' + (retard ? "En retard : " : "Échéance : ") + esc(fmtDate(a.ech)) + "</span>";
  /* v1.0.19 : badge de récurrence après l'échéance, comme sur la fiche. */
  h += badgeRecurrence(a);
  h += "</div>";
  /* v1.0.6 : le site est précédé de sa pastille de couleur. */
  const morceaux = [];
  if (a.site) morceaux.push(puceSite(a.site) + esc(a.site));
  if (a.resp) morceaux.push(esc(a.resp));
  if (morceaux.length) h += '<div class="kanban-meta">' + morceaux.join(" · ") + "</div>";
  h += "</div>";
  return h;
}

function rendreKanban() {
  let html = "";
  for (const s of statutsKanban()) {
    /* v1.0.10 : les filtres rapides (priorité, échéance) s'appliquent à
       toutes les colonnes ; les compteurs suivent le filtrage. */
    const contenu = actionsTriees(state.actions.filter(a =>
      !a.archivee && statutKanbanAffiche(a) === s.id &&
      (kanbanFiltrePrio === "toutes" || (kanbanFiltrePrio === "prio" ? !!a.prio : !a.prio)) &&
      actionDansEcheance(a, kanbanFiltreEch)));
    html +=
      '<div class="kanban-colonne" data-statut="' + s.id + '">' +
        '<div class="kanban-entete"><span class="kanban-titre">' + esc(s.label) + "</span>" +
        '<span class="kanban-nombre">' + contenu.length + "</span></div>" +
        '<div class="kanban-cartes">' + contenu.map(carteKanban).join("") + "</div>" +
      "</div>";
  }
  $("kanban").innerHTML = html;
}

/* Colonne située sous le point (x, y) ; le fantôme porte
   pointer-events: none et ne masque donc jamais la colonne. */
function colonneKanban(x, y) {
  const sous = document.elementFromPoint(x, y);
  return (sous && sous.closest) ? sous.closest(".kanban-colonne") : null;
}

function deplacerKanban(id, statutCible) {
  const a = state.actions.find(x => x.id === id);
  if (!a || !STATUTS[statutCible] || a.statut === statutCible) return;
  /* v1.0.31 : la colonne « En retard » n'est pas une destination de
     glissement : son statut est automatique, le garde STATUTS[statutCible]
     la rejette (les fiches n'y sont de toute façon pas détachables). */
  /* v1.0.19 : mener une fiche récurrente à « Fait » crée l'occurrence
     suivante avant la soldation, au standard de Gestion des tâches. */
  const occurrence = statutCible === "fait" && a.recurrence ? creerOccurrenceSuivante(a) : null;
  a.statut = statutCible;
  /* v1.0.18 : par sécurité, une fiche menée à « Fait » serait soldée et
     archivée ; la colonne n'existe plus sur la planche. */
  if (statutCible === "fait") {
    a.archivee = true;
    a.dateArchive = todayISO();
  }
  sauvegarder();
  renduComplet();
  if (!occurrence) toast("Action déplacée vers « " + STATUTS[statutCible] + " ».");
}

function demarrerGlisseKanban(appui) {
  const carte = appui.carte;
  const rect = carte.getBoundingClientRect();
  kanbanGlisse = {
    id: appui.id,
    carte: carte,
    fantome: null,
    dx: appui.x - rect.left,
    dy: appui.y - rect.top,
    colonneMarquee: null
  };
  carte.classList.add("prise");
  const fantome = carte.cloneNode(true);
  fantome.classList.remove("prise");
  fantome.classList.add("fantome");
  fantome.style.width = rect.width + "px";
  document.body.appendChild(fantome);
  kanbanGlisse.fantome = fantome;
  animerFantomeKanban(appui.x, appui.y);
  /* Petit retour tactile au décollage de la fiche. */
  if (typeof navigator !== "undefined" && navigator.vibrate) {
    try { navigator.vibrate(12); } catch (e) { /* vibration indisponible */ }
  }
}

function animerFantomeKanban(x, y) {
  if (!kanbanGlisse || !kanbanGlisse.fantome) return;
  kanbanGlisse.fantome.style.left = (x - kanbanGlisse.dx) + "px";
  kanbanGlisse.fantome.style.top = (y - kanbanGlisse.dy) + "px";
}

function marquerColonneKanban(colonne) {
  if (!kanbanGlisse) return;
  if (kanbanGlisse.colonneMarquee && kanbanGlisse.colonneMarquee !== colonne) {
    kanbanGlisse.colonneMarquee.classList.remove("cible");
  }
  kanbanGlisse.colonneMarquee = colonne || null;
  if (colonne) colonne.classList.add("cible");
}

function arreterGlisseKanban() {
  if (!kanbanGlisse) return;
  if (kanbanGlisse.carte) kanbanGlisse.carte.classList.remove("prise");
  if (kanbanGlisse.fantome && kanbanGlisse.fantome.parentNode) {
    kanbanGlisse.fantome.parentNode.removeChild(kanbanGlisse.fantome);
  }
  if (kanbanGlisse.colonneMarquee) kanbanGlisse.colonneMarquee.classList.remove("cible");
  kanbanGlisse = null;
}

function brancherKanban() {
  const zone = $("kanban");
  let appui = null;
  let minuterie = 0;

  zone.addEventListener("pointerdown", e => {
    if (kanbanGlisse) return;
    if (e.button !== undefined && e.button !== 0) return;
    const carte = e.target.closest ? e.target.closest(".kanban-carte") : null;
    if (!carte) return;
    /* v1.0.31 : une fiche de la colonne « En retard » ne se détache pas :
       le retard est automatique, il ne se retire qu'en soldant la tâche
       ou en replanifiant son échéance (la fiche reste consultable et
       modifiable par un simple appui). */
    const colonneCarte = carte.closest ? carte.closest(".kanban-colonne") : null;
    if (colonneCarte && colonneCarte.getAttribute("data-statut") === "retard") return;
    appui = { carte: carte, id: carte.getAttribute("data-id"), x: e.clientX, y: e.clientY, bouge: false };
    /* Appui long : la fiche se détache et suit le doigt ; un déplacement
       avant l'échéance (défilement) annule le glissement. */
    minuterie = setTimeout(() => {
      if (appui && !appui.bouge) demarrerGlisseKanban(appui);
    }, 260);
  });

  zone.addEventListener("pointermove", e => {
    if (kanbanGlisse) {
      animerFantomeKanban(e.clientX, e.clientY);
      marquerColonneKanban(colonneKanban(e.clientX, e.clientY));
      e.preventDefault();
      return;
    }
    if (!appui) return;
    const dx = e.clientX - appui.x;
    const dy = e.clientY - appui.y;
    if (dx * dx + dy * dy > 100) {
      appui.bouge = true;
      clearTimeout(minuterie);
    }
  });

  document.addEventListener("pointerup", e => {
    clearTimeout(minuterie);
    if (!kanbanGlisse) { appui = null; return; }
    const colonne = colonneKanban(e.clientX, e.clientY);
    const id = kanbanGlisse.id;
    arreterGlisseKanban();
    appui = null;
    /* Le relâchement qui suit un glissement ne doit pas ouvrir la
       fenêtre d'édition : le prochain clic est neutralisé. */
    kanbanBlocageClic = true;
    setTimeout(() => { kanbanBlocageClic = false; }, 400);
    if (colonne) deplacerKanban(id, colonne.getAttribute("data-statut"));
  });

  document.addEventListener("pointercancel", () => {
    clearTimeout(minuterie);
    arreterGlisseKanban();
    appui = null;
  });

  /* Pendant le glissement, le défilement de la planche est suspendu. */
  zone.addEventListener("touchmove", e => {
    if (kanbanGlisse) e.preventDefault();
  }, { passive: false });

  zone.addEventListener("click", e => {
    if (kanbanBlocageClic) { kanbanBlocageClic = false; return; }
    const carte = e.target.closest ? e.target.closest(".kanban-carte") : null;
    if (carte) ouvrirAction(carte.getAttribute("data-id"));
  });
}

/* ---------- Rendu : vue Réunions ---------- */

function remplirFiltresReunions() {
  const sel = $("reu-f-site");
  if (!sel) return;
  const sites = listeSites();
  const precedent = sel.value;
  sel.innerHTML = '<option value="">Tous les sites</option>' + sites.map(s => '<option value="' + esc(s) + '">' + esc(s) + "</option>").join("");
  sel.value = sites.indexOf(precedent) !== -1 ? precedent : "";
}

function renduReunions() {
  remplirFiltresReunions();
  const site = $("reu-f-site") ? $("reu-f-site").value : "";
  const liste = state.reunions.filter(r => !site || (r.site || "") === site).slice().sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
  /* v1.0.26 : fiche de liste allégée par compte rendu : la date, le
     sujet, le site et les participants restent affichés ; le contenu du
     compte rendu et des décisions se lit dans la fenêtre ouverte par
     un appui sur la fiche (modification, suppression et création
     d'action y restent accessibles). */
  $("reu-liste").innerHTML = liste.length ? liste.map(r => {
    let h = '<div class="carte reu-carte cliquable" data-id="' + esc(r.id) + '" onclick="clicCarteReunion(event, this)">';
    h += '<div class="reu-entete"><b class="titre">' + esc(r.titre || "Compte rendu") + '</b><span class="ech">' + esc(fmtDate(r.date)) + "</span></div>";
    const participants = (r.participants || "").trim();
    const meta = [r.site || "Site non renseigné", participants].filter(Boolean);
    const liees = actionsLieesReunion(r.id).length;
    if (liees) meta.push(liees + " action(s) liée(s)");
    if (meta.length) h += '<div class="meta">' + esc(meta.join(" · ")) + "</div>";
    h += "</div>";
    return h;
  }).join("") : '<div class="vue-vide"><b>Aucun compte rendu</b>' + (site ? "Aucun compte rendu ne correspond à ce site." : "Consignez chaque réunion : points abordés et décisions prises.") + '</div>';
  /* v1.0.94 : l'attribut onclick de chaque fiche ouvre directement le compte
     rendu, y compris après un clonage du HTML. Le délégué de #reu-liste
     demeure le repli si les gestionnaires inline sont désactivés. */
}

/* ---------- Rendu : vue Indicateurs ---------- */

/* v1.0.50 : la vue Indicateurs montre UNE LIGNE par indicateur et
   UNE TUILE PAR MESURE (mesure mensuelle) : chaque tuile porte la date,
   la valeur, l'écart à la mesure précédente et le statut objectif ; un
   appui ouvre la fenêtre de l'indicateur avec la mesure préremplie
   (date et valeur), prête à être corrigée. La scorecard « une tuile par
   indicateur » (v1.0.11) et les fiches détaillées disparaissent : la
   dernière tuile de chaque ligne porte la même information. */
/* v1.0.51 : le bouton « Modifier » de chaque ligne devient
   « Ajouter valeur » : il ouvre la fenêtre de l'indicateur préremplie
   à la date du jour, valeur à saisir ; les champs de l'indicateur
   (nom, unité, objectif, sens) restent modifiables dans la même
   fenêtre, et l'édition d'une mesure existante passe par sa tuile. */
/* v1.0.52 : deux flèches en tête de la rangée d'actions font MONTER
   ou DESCENDRE une famille d'indicateurs d'un rang : l'ordre du
   tableau state.kpis est l'ordre d'affichage, la flèche vers le haut
   est désactivée sur la première famille, la flèche vers le bas sur la
   dernière, et l'échange est enregistré à chaque déplacement. */
/* v1.0.53 : chaque TUILE DE MESURE est COLORÉE selon l'objectif :
   bordure et fond verts quand la mesure atteint l'objectif (classe
   atteint), rouges quand elle ne l'atteint pas (classe manque) ; sans
   objectif la tuile reste neutre. Le statut d'une mesure suit le sens
   déclaré de l'indicateur (plus bas est mieux ou plus haut est mieux),
   exactement comme le badge de statut existant. */
function kpiObjectifAtteint(k, valeur) {
  const aObj = k.objectif !== null && k.objectif !== undefined && k.objectif !== "";
  if (!aObj) return null;
  return k.sens === "bas" ? Number(valeur) <= Number(k.objectif) : Number(valeur) >= Number(k.objectif);
}

/* Calcul pur des mesures et de leurs tendances, réutilisé par le rendu
   et par les tests de non-régression. Les dates sont triées sans modifier
   l'historique enregistré. */
function kpiMesuresCalculees(k) {
  const pts = (k.valeurs || []).slice().sort((a, b) => (a.date < b.date ? -1 : a.date > b.date ? 1 : 0));
  return pts.map((p, i) => {
    const precedent = pts[i - 1] || null;
    const delta = precedent ? Number(p.val) - Number(precedent.val) : null;
    return {
      point: p,
      precedent: precedent,
      delta: delta,
      bon: delta === null ? false : k.sens === "bas" ? delta < 0 : delta > 0,
      objectifAtteint: kpiObjectifAtteint(k, p.val)
    };
  });
}

function renduKpis() {
  $("kpi-liste").innerHTML = state.kpis.length ? state.kpis.map((k, idx) => {
    const pts = kpiMesuresCalculees(k);
    let h = '<div class="kpi-ligne">';
    h += '<div class="kpi-entete"><div><b class="titre">' + esc(k.nom) + "</b>";
    if (k.unite) h += ' <span class="ech">' + esc(k.unite) + "</span>";
    if (k.objectif !== null && k.objectif !== undefined && k.objectif !== "") {
      h += '<div class="ech">Objectif : ' + esc(fmtNombre(k.objectif)) + " " + esc(k.unite || "") + " · " + (k.sens === "bas" ? "plus bas est mieux" : "plus haut est mieux") + "</div>";
    } else h += '<div class="ech">sans objectif</div>';
    h += '</div><div class="actions-ligne">';
    h += '<button class="btn-sec" data-op="monter" data-id="' + esc(k.id) + '" title="Monter l\'indicateur" aria-label="Monter l\'indicateur"' + (idx === 0 ? " disabled" : "") + '>▲</button>';
    h += ' <button class="btn-sec" data-op="descendre" data-id="' + esc(k.id) + '" title="Descendre l\'indicateur" aria-label="Descendre l\'indicateur"' + (idx === state.kpis.length - 1 ? " disabled" : "") + '>▼</button>';
    h += ' <button class="btn-sec" data-op="valeur" data-id="' + esc(k.id) + '">Ajouter valeur</button>';
    h += ' <button class="btn-sec" data-op="suppr" data-id="' + esc(k.id) + '">Supprimer</button>';
    h += "</div></div>";
    if (!pts.length) {
      h += '<div class="ech kpi-aucune">Aucune mesure : appuyez sur Ajouter valeur pour saisir le premier point.</div>';
    } else {
      h += '<div class="kpi-mesures">';
      pts.forEach(m => {
        const p = m.point;
        const prec = m.precedent;
        /* v1.0.53 : le statut objectif est calculé AVANT la tuile pour
           colorer sa bordure et son fond (atteint = vert, manque =
           rouge) ; une indicateur sans objectif garde une tuile
           neutre. */
        const aObj = k.objectif !== null && k.objectif !== undefined && k.objectif !== "";
        const ok = m.objectifAtteint;
        h += '<button class="kpi-tuile' + (aObj ? (ok ? " atteint" : " manque") : "") + '" data-op="mesure" data-id="' + esc(k.id) + '" data-date="' + esc(p.date) + '" title="Modifier la mesure du ' + esc(fmtDate(p.date)) + '">';
        h += '<span class="kpi-tuile-date">' + esc(fmtDate(p.date)) + "</span>";
        h += '<span class="kpi-tuile-val">' + esc(fmtNombre(p.val)) + "</span>";
        if (prec) {
          const d = m.delta;
          const bon = m.bon;
          h += '<span class="kpi-tuile-delta ' + (d === 0 ? "" : bon ? "hausse" : "baisse") + '">' + (d > 0 ? "▲ +" : d < 0 ? "▼ " : "± ") + esc(fmtNombre(d)) + " " + esc(k.unite || "") + "</span>";
        } else h += '<span class="kpi-tuile-delta">première mesure</span>';
        if (aObj) {
          h += '<span class="kpi-tuile-objectif ' + (ok ? "ok" : "ko") + '">' + (ok ? "✓ Objectif atteint" : "✗ Sous l'objectif") + "</span>";
        }
        h += "</button>";
      });
      h += '</div></div>';
    }
    h += "</div>";
    return h;
  }).join("") : '<div class="vue-vide"><b>Aucun indicateur</b>Suivez vos indicateurs clés : saisie datée, objectif et tendance.</div>';
}

/* ---------- Rendu : vue Masterplan (v1.0.16) ---------- */

/* Intitulé court du mois d'une semaine du calendrier (sept-25, déc-26). */
function mpMoisEtiquette(lundi) {
  return lundi.toLocaleDateString("fr-FR", { month: "short" }).replace(".", "") + "-" + String(lundi.getFullYear()).slice(2);
}
/* v1.0.49 : étiquette de mois court, sans l'année (sept), pour un mois
   ne couvrant qu'une seule semaine du calendrier : l'étiquette complète
   « sept-26 » ne tient pas dans la largeur standard d'une colonne de
   semaine et élargissait cette seule colonne. */
function mpMoisCourt(lundi) {
  return lundi.toLocaleDateString("fr-FR", { month: "short" }).replace(".", "");
}

function remplirFiltresMasterplan() {
  const sel = $("mp-f-site");
  if (!sel) return;
  const sites = listeSites();
  const precedent = sel.value;
  sel.innerHTML = '<option value="">Tous les sites</option>' + sites.map(s => '<option value="' + esc(s) + '">' + esc(s) + "</option>").join("");
  sel.value = sites.indexOf(precedent) !== -1 ? precedent : "";
}

function renduMasterplan() {
  const cont = $("mp-tableau");
  remplirFiltresMasterplan();
  const site = $("mp-f-site") ? $("mp-f-site").value : "";
  const liste = state.masterplan.filter(p => !site || (p.site || "") === site).slice().sort((a, b) => (a.numero < b.numero ? -1 : a.numero > b.numero ? 1 : 0));
  if (!liste.length) {
    cont.innerHTML = '<div class="vue-vide"><b>Aucun projet dans le maître plan</b>' + (site ? "Aucun projet ne correspond à ce site." : "Ajoutez les projets d\'amélioration continue : économies suivies et calendrier hebdomadaire.") + '</div>';
    return;
  }
  /* Bornes du calendrier : lundi de la semaine du plus tôt début au dimanche
     de la semaine du plus tardif fin ; repli sur la semaine courante ;
     plafond de 104 semaines. */
  let minD = "", maxD = "";
  for (const p of liste) {
    const d = p.debut || p.fin, f = p.fin || p.debut;
    if (d && (!minD || d < minD)) minD = d;
    if (f && (!maxD || f > maxD)) maxD = f;
  }
  const depart = minD || todayISO();
  const lundiDep = lundiDe(new Date(depart + "T12:00"));
  const depIso = isoDe(lundiDep);
  const nbSem = Math.min(104, Math.max(1, Math.floor(ecartJours(depIso, maxD || depart) / 7) + 1));
  const lundiAuj = lundiDe(new Date(todayISO() + "T12:00"));
  const idxAuj = ecartJours(depIso, isoDe(lundiAuj)) / 7;
  const semaines = [];
  for (let i = 0; i < nbSem; i++) {
    const d = new Date(lundiDep.getFullYear(), lundiDep.getMonth(), lundiDep.getDate() + 7 * i, 12);
    semaines.push({ iso: isoDe(d), lundi: d, ns: numeroSemaine(d) });
  }
  /* En-tête à deux niveaux : champs du projet en colonnes figées, puis
     mois regroupant des semaines consécutives du même mois calendaire. */
  let h = '<table class="mp-table"><thead><tr>';
  h += '<th class="mp-n" rowspan="2">N°</th>';
  h += '<th class="mp-projet" rowspan="2">Projets</th>';
  h += '<th rowspan="2">Site</th>';
  h += '<th rowspan="2">Indicateurs</th>';
  /* v1.0.24 : l'unité est portée par chaque projet (plus de kg codés
     en dur dans les en-têtes). */
  h += '<th rowspan="2">Saving<br>potentiel</th>';
  h += '<th rowspan="2">Saving<br>réalisé<br>à date</th>';
  h += '<th rowspan="2">Saving<br>extrapolé</th>';
  h += '<th rowspan="2">Date de fin<br>de projet</th>';
  h += '<th rowspan="2">Remarques</th>';
  h += '<th rowspan="2">Pilote</th>';
  h += '<th rowspan="2">Sponsor</th>';
  /* v1.0.48 : la colonne « Actions » a disparu ; la ligne du projet
     est cliquable (attribut data-mp) et ouvre sa fenêtre, où le
     modifier ou le supprimer. */
  let i = 0;
  while (i < semaines.length) {
    let j = i;
    while (j + 1 < semaines.length && semaines[j + 1].lundi.getMonth() === semaines[i].lundi.getMonth() &&
      semaines[j + 1].lundi.getFullYear() === semaines[i].lundi.getFullYear()) j++;
    /* v1.0.49 : un mois isolé (une seule semaine) porte l'étiquette
       courte sans l'année, pour ne pas élargir sa colonne. */
    const nbSemMois = j - i + 1;
    h += '<th class="mp-mois" colspan="' + nbSemMois + '">' + esc(nbSemMois === 1 ? mpMoisCourt(semaines[i].lundi) : mpMoisEtiquette(semaines[i].lundi)) + "</th>";
    i = j + 1;
  }
  h += "</tr><tr>";
  for (const s of semaines) h += '<th class="mp-semaine' + (idxAuj >= 0 && s.iso === isoDe(lundiAuj) ? " mp-auj" : "") + '">S' + s.ns + "</th>";
  h += "</tr></thead><tbody>";
  for (const p of liste) {
    h += '<tr class="mp-ligne" data-mp="' + esc(p.id) + '">';
    h += '<td class="mp-n">' + esc(p.numero) + "</td>";
    h += '<td class="mp-projet">' + esc(p.titre) + "</td>";
    h += '<td>' + (p.site ? puceSite(p.site) + esc(p.site) : "") + "</td>";
    h += '<td class="mp-indicateur">' + esc(p.indicateur) + (p.unite ? " (" + esc(p.unite) + ")" : "") + "</td>";
    h += '<td class="mp-nb">' + esc(p.savingPot) + "</td>";
    h += '<td class="mp-nb">' + esc(p.savingReal) + "</td>";
    h += '<td class="mp-nb">' + esc(p.savingExt) + "</td>";
    h += "<td>" + esc(p.dateFin) + "</td>";
    h += '<td class="mp-remarques">' + esc(p.remarques) + "</td>";
    h += "<td>" + esc(p.pilote) + "</td>";
    h += "<td>" + esc(p.sponsor) + "</td>";
    /* Barre du projet : semaines couvertes de son début à sa fin (arrondi
       au lundi), teinte de la cellule à la semaine courante. */
    for (let k = 0; k < semaines.length; k++) {
      const couverte = p.debut && p.fin && p.debut <= p.fin &&
        k >= Math.round((lundiDe(new Date(p.debut + "T12:00")) - lundiDep) / 604800000) &&
        k <= Math.round((lundiDe(new Date(p.fin + "T12:00")) - lundiDep) / 604800000);
      h += '<td class="mp-cellule' + (k === idxAuj ? " mp-courante" : "") + '">' + (couverte ? '<span class="mp-barre st-' + p.statut + '"></span>' : "") + "</td>";
    }
    h += "</tr>";
  }
  h += "</tbody></table>";
  cont.innerHTML = h;
}

/* ---------- Listes de suggestion ---------- */

function remplirDatalists() {
  const sites = [], secteurs = [], resps = [];
  for (const a of state.actions) {
    if (a.site && sites.indexOf(a.site) === -1) sites.push(a.site);
    if (a.secteur && secteurs.indexOf(a.secteur) === -1) secteurs.push(a.secteur);
    if (a.resp && resps.indexOf(a.resp) === -1) resps.push(a.resp);
  }
  for (const r of state.reunions) if (r.site && sites.indexOf(r.site) === -1) sites.push(r.site);
  for (const p of state.masterplan) if (p.site && sites.indexOf(p.site) === -1) sites.push(p.site);
  $("dl-sites").innerHTML = sites.map(s => "<option value='" + esc(s) + "'></option>").join("");
  $("dl-secteurs").innerHTML = secteurs.map(s => "<option value='" + esc(s) + "'></option>").join("");
  $("dl-resps").innerHTML = resps.map(s => "<option value='" + esc(s) + "'></option>").join("");
}

/* ---------- Réglages : couleurs des sites (v1.0.6) ---------- */

function rendreSitesCouleurs() {
  const cont = $("sites-couleurs");
  if (!cont) return;
  const sites = listeSites();
  if (!sites.length) {
    cont.innerHTML = '<p class="aide" style="margin:0">Aucun site pour le moment : les sites apparaissent ici dès la première action ou le premier compte rendu.</p>';
    return;
  }
  cont.innerHTML = sites.map(s =>
    '<div class="site-couleur"><input type="color" data-site="' + esc(s) + '" value="' + couleurSite(s) + '" aria-label="Couleur du site ' + esc(s) + '" /><span>' + puceSite(s) + esc(s) + "</span></div>"
  ).join("");
}

/* Enregistre la couleur personnalisée d'un site (carte « Couleurs des
   sites ») : nouvelle entrée ou remplacement, jamais de doublon. */
function majCouleurSite(nom, couleur) {
  const n = (nom || "").trim();
  if (!n || !/^#[0-9a-fA-F]{6}$/.test(couleur || "")) return false;
  const c = String(couleur).toLowerCase();
  const persos = state.sites.filter(s => s.nom === n);
  if (persos.length) persos.forEach(s => { s.couleur = c; });
  else state.sites.push({ nom: n, couleur: c });
  sauvegarder();
  return true;
}

const RENDUS_VUES = {
  accueil: renduAccueil,
  actions: renduActions,
  archives: renduArchives,
  gantt: rendreGantt,
  kanban: rendreKanban,
  reunions: renduReunions,
  kpis: renduKpis,
  masterplan: renduMasterplan,
  ci: rendreCiActions
};

function rendreVue(v) {
  const rendu = RENDUS_VUES[v];
  if (rendu) rendu();
  if (typeof window.notionRendreVue === "function") window.notionRendreVue(v);
}

/* v1.0.82 : les cartes cliquables deviennent aussi utilisables au clavier. */
function ameliorerAccessibilite() {
  for (const el of document.querySelectorAll('.cliquable[data-id], .cliquable[data-mp], tr[data-mp]')) {
    if (!el.hasAttribute("tabindex")) el.setAttribute("tabindex", "0");
    if (!el.hasAttribute("role")) el.setAttribute("role", "button");
  }
}

function renduComplet() {
  /* Performance : seule la vue active est rendue immédiatement. Les autres
     vues sont rendues par showVue à leur ouverture. */
  rendreVue(vueActive || "accueil");
  remplirDatalists();
  rendreSitesCouleurs();
  majBadgeNotifications();
  ameliorerAccessibilite();
}

/* ---------- Fenêtres Action ---------- */

let actionId = null;
let actionSourceReunion = null;

/* v1.0.87 : une décision est identifiée par son rang dans le compte rendu.
   L'instantané conserve le libellé et la date même si le compte rendu est
   ensuite modifié ou supprimé. */
function decisionsReunion(texte) {
  return String(texte || "").split(/\r?\n/).map(l => l.trim()).filter(Boolean);
}
function sourceReunionDepuis(r, index) {
  const lignes = decisionsReunion(r && r.decisions);
  if (!r || !r.id || !lignes.length) return null;
  const brut = Number(index);
  const i = Math.max(0, Math.min(Number.isFinite(brut) ? Math.trunc(brut) : 0, lignes.length - 1));
  return { id: r.id, decisionIndex: i, decision: lignes[i], date: r.date || "", titre: r.titre || "" };
}
function notesDepuisReunion(r, index) {
  const lignes = decisionsReunion(r.decisions);
  const autres = lignes.filter((l, i) => i !== index);
  return "Issue du compte rendu du " + fmtDate(r.date) + (r.titre ? " (« " + r.titre + " »)" : "") + (autres.length ? "\n" + autres.join("\n") : "");
}
function normaliserSourceReunion(source) {
  if (!source || typeof source !== "object" || !source.id) return null;
  const index = Number(source.decisionIndex);
  return {
    id: String(source.id),
    decisionIndex: Number.isFinite(index) && index >= 0 ? Math.trunc(index) : 0,
    decision: String(source.decision || ""), date: String(source.date || ""), titre: String(source.titre || "")
  };
}
function actionsLieesReunion(id) {
  return (state.actions || []).filter(a => a && a.sourceReunion && a.sourceReunion.id === id);
}
function renduActionsLieesReunion(id) {
  const cont = $("f-r-actions-liees");
  if (!cont) return;
  const actions = id ? actionsLieesReunion(id) : [];
  cont.innerHTML = actions.length ? actions.map(a => {
    const source = a.sourceReunion;
    const decision = source.decision || "Décision " + (source.decisionIndex + 1);
    return '<div class="reunion-action-liee"><button type="button" class="btn-sec" data-action-liee="' + esc(a.id) + '">' + esc(a.titre || "Action sans titre") + '</button><span class="aide">Décision ' + (source.decisionIndex + 1) + ' · ' + esc(decision) + '</span></div>';
  }).join("") : '<p class="aide">Aucune action liée. Utilisez « Créer une action » depuis une décision.</p>';
}
function rendreSourceActionReunion() {
  const bloc = $("f-a-source-reunion-bloc"), select = $("f-a-source-decision");
  const titre = $("f-a-source-reunion-titre"), bouton = $("f-a-ouvrir-reunion");
  if (!bloc || !select) return;
  if (!actionSourceReunion) {
    bloc.classList.add("cachee");
    select.innerHTML = "";
    if (titre) titre.textContent = "";
    return;
  }
  bloc.classList.remove("cachee");
  const r = state.reunions.find(x => x.id === actionSourceReunion.id);
  const lignes = r ? decisionsReunion(r.decisions) : (actionSourceReunion.decision ? [actionSourceReunion.decision] : []);
  if (!lignes.length) lignes.push(actionSourceReunion.decision || "Décision d'origine");
  let index = actionSourceReunion.decisionIndex;
  if (index < 0 || index >= lignes.length) index = 0;
  select.innerHTML = lignes.map((l, i) => '<option value="' + i + '">' + esc((i + 1) + ". " + l) + '</option>').join("");
  select.value = String(index);
  if (titre) titre.textContent = r ? (r.titre || "Compte rendu du " + fmtDate(r.date)) : (actionSourceReunion.titre || "Compte rendu d'origine");
  if (bouton) bouton.disabled = !r;
}
function badgeSourceReunion(a) {
  if (!a || !a.sourceReunion) return "";
  const source = a.sourceReunion;
  const r = state.reunions.find(x => x.id === source.id);
  const origine = r ? (r.titre || fmtDate(r.date)) : source.titre;
  return '<span class="badge reunion-source" title="' + esc("Issue du compte rendu : " + origine) + '">CR · décision ' + (source.decisionIndex + 1) + '</span>';
}

function ouvrirAction(id) {
  actionId = id || null;
  const a = id ? state.actions.find(x => x.id === id) : null;
  actionSourceReunion = a ? normaliserSourceReunion(a.sourceReunion) : null;
  $("f-a-titre-fen").textContent = a ? "Modifier l'action" : "Nouvelle action";
  $("f-a-titre").value = a ? a.titre || "" : "";
  $("f-a-site").value = a ? a.site || "" : "";
  $("f-a-secteur").value = a ? a.secteur || "" : "";
  $("f-a-resp").value = a ? a.resp || "" : "";
  $("f-a-ech").value = a ? a.ech || "" : "";
  $("f-a-debut").value = a ? a.debut || "" : "";
  /* v1.0.19 : récurrence de l'action, au standard de Gestion des
     tâches ; vide par défaut pour une action nouvelle. */
  $("f-a-recurrence").value = a && RECURRENCES.some(r => r.id === a.recurrence) ? a.recurrence : "";
  $("f-a-statut").value = a && STATUTS[a.statut] ? a.statut : "a-faire";
  $("f-a-prio").checked = a ? !!a.prio : false;
  $("f-a-notes").value = a ? a.notes || "" : "";
  /* v1.0.15 : sous-tâches de l'action dans la fenêtre, une par ligne. */
  $("f-a-soustaches").value = a ? ecrireSousTaches(a.sousTaches) : "";
  $("f-a-supprimer").classList.toggle("cachee", !a);
  rendreSourceActionReunion();
  $("modal-action").classList.add("open");
}
function fermerAction() {
  $("modal-action").classList.remove("open");
  actionId = null;
  actionSourceReunion = null;
}

/* ---------- Centre de notifications ---------- */

/* v1.0.89 : alerte locale à J-7, J-1 et en retard. Les dates invalides
   restent ignorées et les actions archivées ou soldées sont exclues. */
function alerteEcheanceAction(a, t) {
  if (!a.ech || !dateValide(a.ech)) return { retard: false, j7: false, j1: false };
  const delai = ecartJours(t, a.ech);
  return { retard: delai < 0, j7: delai === 7, j1: delai === 1 };
}

/* Une notification par action active en retard, à J-7, à J-1 ou marquée
   priorité du jour. Une action portant plusieurs statuts reste une seule
   carte, avec tous les badges, pour éviter les doublons dans la centrale. */
function notificationsAction() {
  const t = todayISO();
  const actives = state.actions.filter(estActive);
  return actionsTriees(actives.filter(a => {
    const alerte = alerteEcheanceAction(a, t);
    return alerte.retard || alerte.j7 || alerte.j1 || a.prio;
  })).map(a => {
    const alerte = alerteEcheanceAction(a, t);
    return {
      action: a,
      retard: alerte.retard,
      j7: alerte.j7,
      j1: alerte.j1,
      priorite: !!a.prio
    };
  });
}

function majBadgeNotifications() {
  const nombre = notificationsAction().length;
  const badge = $("notif-badge");
  if (badge) {
    badge.textContent = nombre > 99 ? "99+" : String(nombre);
    badge.hidden = nombre === 0;
  }
  const bouton = $("btn-notifications");
  if (bouton) {
    const libelle = nombre ? "Notifications, " + nombre + " action" + (nombre > 1 ? "s" : "") + " à traiter" : "Notifications, aucune action à traiter";
    bouton.setAttribute("aria-label", libelle);
    bouton.title = libelle;
  }
}

function carteNotification(n) {
  const a = n.action;
  const metas = [];
  if (a.ech) metas.push("Échéance : " + fmtDate(a.ech));
  if (a.site) metas.push(a.site);
  if (a.resp) metas.push(a.resp);
  const badges = [];
  if (n.retard) badges.push('<span class="notification-badge retard">En retard</span>');
  if (n.j7) badges.push('<span class="notification-badge echeance">J-7</span>');
  if (n.j1) badges.push('<span class="notification-badge echeance">J-1</span>');
  if (n.priorite) badges.push('<span class="notification-badge priorite">Priorité du jour</span>');
  const classe = n.retard ? " retard" : (n.j7 || n.j1 ? " echeance" : " priorite");
  return '<button type="button" class="notification-item' + classe + '" data-id="' + esc(a.id) + '">' +
    '<span class="notification-badges">' + badges.join("") + "</span>" +
    '<span class="notification-titre">' + esc(a.titre || "Action sans titre") + "</span>" +
    (metas.length ? '<span class="notification-meta">' + esc(metas.join(" · ")) + "</span>" : "") +
    '<span class="notification-ouvrir">Ouvrir la fiche</span>' +
    "</button>";
}

function rendreNotifications() {
  const notifications = notificationsAction();
  const nombre = notifications.length;
  $("notifications-compteur").textContent = String(nombre);
  $("notifications-compteur").classList.toggle("zero", nombre === 0);
  $("notifications-sous-titre").textContent = nombre ?
    nombre + " action" + (nombre > 1 ? "s" : "") + " nécessite" + (nombre > 1 ? "nt" : "") + " votre attention" :
    "Retards, échéances à J-7/J-1 et priorités du jour";
  $("notifications-liste").innerHTML = nombre ? notifications.map(carteNotification).join("") :
    '<div class="notifications-vide"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9"/><path d="M10 21h4"/></svg><b>Aucune notification</b><span>Les retards, échéances à J-7 ou J-1 et priorités du jour apparaîtront ici.</span></div>';
}

function ouvrirNotifications() {
  rendreNotifications();
  $("modal-notifications").classList.add("open");
}
function fermerNotifications() {
  $("modal-notifications").classList.remove("open");
}
function enregistrerAction() {
  const titre = val("f-a-titre").trim();
  if (!titre) { toast("Renseignez le titre de l'action."); return; }
  let a;
  if (actionId) a = state.actions.find(x => x.id === actionId);
  else { a = { id: uid(), cree: todayISO() }; state.actions.push(a); }
  /* v1.0.19 : l'occurrence suivante n'est créée que si l'action passe à
     « Fait » à cet enregistrement ; une action déjà soldée en reste
     là, au standard de Gestion des tâches. */
  const etaitFait = a.statut === "fait";
  a.titre = titre;
  a.site = val("f-a-site").trim();
  a.secteur = val("f-a-secteur").trim();
  a.resp = val("f-a-resp").trim();
  a.ech = val("f-a-ech");
  a.debut = val("f-a-debut");
  /* v1.0.19 : récurrence choisie dans la fenêtre, normalisée ;
     identifiants au standard de Gestion des tâches. */
  a.recurrence = RECURRENCES.some(r => r.id === val("f-a-recurrence")) ? val("f-a-recurrence") : "";
  a.statut = STATUTS[val("f-a-statut")] ? val("f-a-statut") : "a-faire";
  /* v1.0.18 : une action enregistrée « Fait » est archivée, standard de
     Gestion des tâches ; la date d'archivage absente prend la date du
     jour, une action archivée reste archivée.
     v1.0.24 : le statut « Annulé » archive de la même façon, sans
     créer d'occurrence. */
  if (a.statut === "fait" || a.statut === "annule") {
    a.archivee = true;
    if (!a.dateArchive) a.dateArchive = todayISO();
  }
  a.prio = $("f-a-prio").checked;
  a.notes = val("f-a-notes");
  /* v1.0.15 : sous-tâches lues « une par ligne », standard de Gestion des
     tâches ; une liste vidée dans la fenêtre retire les sous-tâches. */
  a.sousTaches = lireSousTaches(val("f-a-soustaches"));
  /* v1.0.87 : le rang choisi dans la fenêtre fixe la décision d'origine.
     L'instantané reste lisible même si le compte rendu disparaît. */
  if (actionSourceReunion) {
    const r = state.reunions.find(x => x.id === actionSourceReunion.id);
    const source = r ? sourceReunionDepuis(r, Number(val("f-a-source-decision"))) : null;
    actionSourceReunion = source || normaliserSourceReunion(actionSourceReunion);
    a.sourceReunion = actionSourceReunion;
  } else if (a.sourceReunion) {
    a.sourceReunion = normaliserSourceReunion(a.sourceReunion);
  }
  /* v1.0.19 : solder une action récurrente crée l'occurrence suivante
     avant la sauvegarde et le rendu. */
  const occurrence = a.statut === "fait" && !etaitFait && a.recurrence ? creerOccurrenceSuivante(a) : null;
  fermerAction();
  sauvegarder();
  renduComplet();
  if (reunionId) renduActionsLieesReunion(reunionId);
  if (!occurrence) toast("Action enregistrée.");
}
async function supprimerAction(id) {
  const a = state.actions.find(x => x.id === id);
  if (!a) return;
  if (!(await confirmer("Supprimer l'action", "« " + a.titre + " » sera définitivement supprimée. Continuer ?"))) return;
  state.actions = state.actions.filter(x => x.id !== id);
  sauvegarder();
  renduComplet();
  if (reunionId) renduActionsLieesReunion(reunionId);
  toast("Action supprimée.");
}
/* v1.0.19 : occurrence suivante d'une action récurrente soldée, au
   standard de Gestion des tâches : la copie repart active et à faire
   avec l'échéance décalée de la période (sept jours, deux semaines ou
   un mois) à partir de l'échéance soldée ou, à défaut, du jour ; ses
   sous-tâches sont rendues à faire et la récurrence est propagée. */
function creerOccurrenceSuivante(a) {
  const r = RECURRENCES.find(x => x.id === a.recurrence);
  if (!r || !r.id) return null;
  const base = dateValide(a.ech) ? a.ech : todayISO();
  const d = new Date(base + "T00:00:00Z");
  let prochaine = "";
  if (r.id === "hebdo") d.setUTCDate(d.getUTCDate() + 7);
  else if (r.id === "2sem") d.setUTCDate(d.getUTCDate() + 14);
  else if (r.id === "mensuel") d.setUTCMonth(d.getUTCMonth() + 1);
  prochaine = d.toISOString().slice(0, 10);
  const occurrence = {
    id: uid(),
    titre: a.titre,
    site: a.site || "",
    secteur: a.secteur || "",
    resp: a.resp || "",
    ech: prochaine,
    debut: "",
    statut: "a-faire",
    prio: !!a.prio,
    recurrence: a.recurrence,
    notes: a.notes || "",
    cree: todayISO(),
    sousTaches: (Array.isArray(a.sousTaches) ? a.sousTaches : []).map(s => ({ t: s.t, f: false })),
    archivee: false,
    dateArchive: ""
  };
  state.actions.push(occurrence);
  toast("Action récurrente (" + r.label.toLowerCase() + ") : occurrence suivante créée, échéance le " + fmtDate(prochaine) + ".");
  return occurrence;
}
function basculerFait(id) {
  const a = state.actions.find(x => x.id === id);
  if (!a) return;
  /* v1.0.18 : au standard de Gestion des tâches, solder une action
     l'archive avec la date du jour ; la rouvrir la désarchive et la
     repasse à faire. v1.0.24 : une action annulée se rouvre de la même
     façon. */
  if (a.statut === "fait" || a.statut === "annule") {
    a.statut = "a-faire";
    a.archivee = false;
    a.dateArchive = "";
    sauvegarder();
    renduComplet();
    toast("Action rouverte.");
  } else {
    /* v1.0.19 : solder une action récurrente crée l'occurrence
       suivante avant la mutation, au standard de Gestion des tâches ;
       rouvrir n'engendre jamais d'occurrence. */
    const occurrence = a.recurrence ? creerOccurrenceSuivante(a) : null;
    a.statut = "fait";
    a.archivee = true;
    a.dateArchive = todayISO();
    sauvegarder();
    renduComplet();
    if (!occurrence) toast("Action soldée et archivée.");
  }
}
function basculerPrio(id) {
  const a = state.actions.find(x => x.id === id);
  if (!a) return;
  a.prio = !a.prio;
  sauvegarder();
  renduComplet();
  toast(a.prio ? "Priorité du jour définie." : "Priorité retirée.");
}
/* v1.0.14 : changement direct du statut depuis la fiche (sélecteur de
   la ligne d'actions), standard de Gestion des tâches. */
function changerStatut(id, statut) {
  const a = state.actions.find(x => x.id === id);
  if (!a || !STATUTS[statut] || a.statut === statut) return;
  /* v1.0.19 : passer une action récurrente à « Fait » crée l'occurrence
     suivante avant la mutation, au standard de Gestion des tâches. */
  const occurrence = statut === "fait" && a.recurrence ? creerOccurrenceSuivante(a) : null;
  a.statut = statut;
  /* v1.0.18 : passer une action à « Fait » depuis le sélecteur la
     solde et l'archive, standard de Gestion des tâches.
     v1.0.24 : le statut « Annulé » archive de la même façon, sans
     occurrence. */
  if (statut === "fait" || statut === "annule") {
    a.archivee = true;
    a.dateArchive = todayISO();
  }
  sauvegarder();
  renduComplet();
  if (!occurrence) toast(statut === "fait" ? "Action soldée et archivée." : statut === "annule" ? "Action annulée et archivée." : "Statut mis à jour : " + STATUTS[statut] + ".");
}

/* v1.0.9 : archivage au standard de Gestion des tâches : l'action quitte
   les vues actives, les compteurs, le contexte de l'assistant et le
   bilan, et rejoint l'Archive avec la date du jour ; son statut est
   conservé tel quel, la restauration le retrouve intact. */
function archiverAction(id) {
  const a = state.actions.find(x => x.id === id);
  if (!a) return;
  a.archivee = true;
  a.dateArchive = todayISO();
  sauvegarder();
  renduComplet();
  toast("Action archivée.");
}
function restaurerAction(id) {
  const a = state.actions.find(x => x.id === id);
  if (!a) return;
  a.archivee = false;
  a.dateArchive = "";
  sauvegarder();
  renduComplet();
  toast("Action restaurée.");
}

/* ---------- Fenêtres Réunion ---------- */

let reunionId = null;

/* v1.0.27 : hauteur d'un champ texte portée à son contenu : le texte
   enregistré se lit en entier, sans défilement interne ; la hauteur
   revient au minimum du champ (rows) si le texte est plus court. */
function adapterHauteurChamp(ta) {
  if (!ta) return;
  ta.style.height = "auto";
  ta.style.height = ta.scrollHeight + "px";
}

/* v1.0.94 : gestionnaire inline des fiches de comptes rendus. Les contrôles
   internes restent exclus pour être traités par le délégué de la liste. */
function clicCarteReunion(e, carte) {
  if (e.target && e.target.closest && e.target.closest("button, select, input, textarea, a, .case")) return;
  e.stopPropagation();
  ouvrirReunion(carte.getAttribute("data-id"));
}

function ouvrirReunion(id) {
  reunionId = id || null;
  const r = id ? state.reunions.find(x => x.id === id) : null;
  $("f-r-titre-fen").textContent = r ? "Modifier le compte rendu" : "Nouveau compte rendu";
  $("f-r-date").value = r ? r.date || todayISO() : todayISO();
  $("f-r-titre").value = r ? r.titre || "" : "";
  $("f-r-site").value = r ? r.site || "" : "";
  $("f-r-participants").value = r ? r.participants || "" : "";
  $("f-r-notes").value = r ? r.notes || "" : "";
  $("f-r-decisions").value = r ? r.decisions || "" : "";
  $("f-r-supprimer").classList.toggle("cachee", !r);
  rendreActionsLieesReunion(id || "");
  $("modal-reunion").classList.add("open");
  /* v1.0.27 : les champs prennent la hauteur de leur texte (la fenêtre
     étant ouverte, la mesure est possible). */
  adapterHauteurChamp($("f-r-notes"));
  adapterHauteurChamp($("f-r-decisions"));
}
function fermerReunion() {
  $("modal-reunion").classList.remove("open");
  reunionId = null;
}
/* Met à jour le compte rendu sans le refermer. Cette fonction est aussi
   utilisée avant de créer une action depuis les champs en cours : le lien
   vers une décision existe donc même pour un compte rendu nouvellement
   saisi, sans perdre la saisie en cours. */
function majReunionCourante(autoriserDefaut) {
  let r = reunionId ? state.reunions.find(x => x.id === reunionId) : null;
  const date = val("f-r-date") || todayISO();
  const titre = val("f-r-titre").trim() || (r && r.titre) || (autoriserDefaut ? "Compte rendu du " + fmtDate(date) : "");
  if (!titre) return null;
  if (!r) {
    r = { id: uid() };
    state.reunions.push(r);
    reunionId = r.id;
  }
  r.date = date;
  r.titre = titre;
  r.site = val("f-r-site").trim();
  /* v1.0.24 : participants de la réunion, texte libre. */
  r.participants = val("f-r-participants").trim();
  r.notes = val("f-r-notes");
  r.decisions = val("f-r-decisions");
  return r;
}
function enregistrerReunion() {
  const r = majReunionCourante(false);
  if (!r) { toast("Renseignez le titre du compte rendu."); return; }
  fermerReunion();
  sauvegarder();
  renduComplet();
  toast("Compte rendu enregistré.");
}
async function supprimerReunion(id) {
  const r = state.reunions.find(x => x.id === id);
  if (!r) return;
  if (!(await confirmer("Supprimer le compte rendu", "Le compte rendu du " + fmtDate(r.date) + " sera définitivement supprimé. Continuer ?"))) return;
  state.reunions = state.reunions.filter(x => x.id !== id);
  sauvegarder();
  renduComplet();
  toast("Compte rendu supprimé.");
}
/* v1.0.24 : retranscription automatique : l'IA configurée dans les
   Réglages restructure les notes brutes de la réunion en compte rendu
   propre, le résultat remplace le champ « Compte rendu ». */
async function retranscrireReunion() {
  const notes = val("f-r-notes").trim();
  if (!notes) { toast("Consignez d'abord les notes brutes de la réunion."); return; }
  if (!iaConfig().key) { toast("Renseignez d'abord la clé API dans les Réglages."); return; }
  const b = $("f-r-retranscrire");
  const libelle = b.textContent;
  b.disabled = true;
  b.textContent = "Retranscription…";
  try {
    const rep = await iaAppel("Voici les notes brutes prises pendant une réunion :\n\n" + notes +
      "\n\nRédige le compte rendu de cette réunion : un texte professionnel structuré, sans introduction ni commentaire, avec les points classés par thème, les informations clés et les décisions ou actions décidées mises en évidence. Réponds uniquement par le compte rendu.");
    $("f-r-notes").value = String(rep).trim();
    /* v1.0.27 : le champ réadapte sa hauteur au nouveau texte. */
    adapterHauteurChamp($("f-r-notes"));
    toast("Retranscription intégrée au compte rendu.");
  } catch (e) {
    toast("Retranscription impossible : vérifiez la clé API et la connexion.");
  } finally {
    b.disabled = false;
    b.textContent = libelle;
  }
}
/* v1.0.58 : corps du compte rendu en fichier PDF. Toute la mise en
   page tient en Latin-1 (un caractère = un octet WinAnsi), les
   décalages de la table xref suivent donc la longueur des chaînes ;
   le texte est converti en octets juste avant le Blob pour que les
   accents ne gonflent pas en UTF-8. */
function pdfReunion(d) {
  const latin = s => String(s ?? "").replace(/[^\u0000-\u00ff]/g, "?");
  const pdfEchappe = s => latin(s).replace(/\\/g, "\\\\").replace(/\(/g, "\\(").replace(/\)/g, "\\)");
  /* Couverture des mots : Helvetica 11 pt tient environ 92 caractères
     sur la largeur utile (595 - 2 × 50 pt). */
  const couper = (s, max) => {
    const hors = [];
    for (const paragraphe of latin(s).split(/\r?\n/)) {
      let ligne = "";
      for (const mot of paragraphe.split(/\s+/).filter(Boolean)) {
        const essai = ligne ? ligne + " " + mot : mot;
        if (essai.length > max && ligne) { hors.push(ligne); ligne = mot; }
        else ligne = essai;
      }
      hors.push(ligne);
    }
    return hors.length ? hors : [""];
  };
  const MARGE = 50, LARGEUR = 595, HAUTEUR = 842, MAXCAR = 92;
  const lignes = [];
  lignes.push({ t: d.titre, gras: true, taille: 16, ecart: 24 });
  lignes.push({ t: "", gras: false, taille: 11, ecart: 10 });
  const meta = ["Date : " + d.date];
  if (d.site) meta.push("Site : " + d.site);
  if (d.participants) meta.push("Participants : " + d.participants);
  for (const m of meta) for (const l of couper(m, MAXCAR)) lignes.push({ t: l, gras: false, taille: 11, ecart: 16 });
  lignes.push({ t: "", gras: false, taille: 11, ecart: 10 });
  if (d.notes) {
    lignes.push({ t: "Compte rendu", gras: true, taille: 12, ecart: 18 });
    for (const l of couper(d.notes, MAXCAR)) lignes.push({ t: l, gras: false, taille: 11, ecart: 16 });
    lignes.push({ t: "", gras: false, taille: 11, ecart: 10 });
  }
  if (d.decisions) {
    lignes.push({ t: "Décisions", gras: true, taille: 12, ecart: 18 });
    for (const l of couper(d.decisions, MAXCAR)) lignes.push({ t: l, gras: false, taille: 11, ecart: 16 });
  }
  /* Pagination : une page A4 neuve quand la marge basse est atteinte. */
  const pages = [];
  let flux = [];
  let y = HAUTEUR - MARGE;
  for (const l of lignes) {
    if (y - l.ecart < MARGE) { pages.push(flux); flux = []; y = HAUTEUR - MARGE; }
    y -= l.ecart;
    if (l.t) flux.push("BT 1 0 0 1 " + MARGE + " " + y + " Tm /F" + (l.gras ? "2" : "1") + " " + l.taille + " Tf (" + pdfEchappe(l.t) + ") Tj ET");
  }
  pages.push(flux);
  /* Assemblage : catalogue, pages, deux polices, puis une paire
     page/contenu par page effective. */
  const objets = [];
  objets.push("<< /Type /Catalog /Pages 2 0 R >>");
  objets.push("<< /Type /Pages /Kids [" + pages.map((_, i) => (5 + i * 2) + " 0 R").join(" ") + "] /Count " + pages.length + " >>");
  objets.push("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>");
  objets.push("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>");
  pages.forEach((p, i) => {
    objets.push("<< /Type /Page /Parent 2 0 R /MediaBox [0 0 " + LARGEUR + " " + HAUTEUR + "] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents " + (6 + i * 2) + " 0 R >>");
    const c = p.join("\n");
    objets.push("<< /Length " + c.length + " >>\nstream\n" + c + "\nendstream");
  });
  let pdf = "%PDF-1.4\n";
  const offsets = [];
  objets.forEach((o, i) => { offsets.push(pdf.length); pdf += (i + 1) + " 0 obj\n" + o + "\nendobj\n"; });
  const debutXref = pdf.length;
  pdf += "xref\n0 " + (objets.length + 1) + "\n0000000000 65535 f \n";
  for (const o of offsets) pdf += String(o).padStart(10, "0") + " 00000 n \n";
  pdf += "trailer\n<< /Size " + (objets.length + 1) + " /Root 1 0 R >>\nstartxref\n" + debutXref + "\n%%EOF";
  return pdf;
}
/* v1.0.58 : export du compte rendu affiché (champs en cours, enregistrés
   ou non) en fichier PDF téléchargé, garde sur feuille vide. */
function exporterReunionPdf() {
  const titre = val("f-r-titre").trim();
  const notes = val("f-r-notes");
  const decisions = val("f-r-decisions");
  if (!titre && !notes.trim() && !decisions.trim()) { toast("Rien à exporter : le compte rendu est vide."); return; }
  const pdf = pdfReunion({
    titre: titre || "Compte rendu de réunion",
    date: fmtDate(val("f-r-date") || todayISO()),
    site: val("f-r-site").trim(),
    participants: val("f-r-participants").trim(),
    notes: notes.trim(),
    decisions: decisions.trim()
  });
  const octets = new Uint8Array(pdf.length);
  for (let i = 0; i < pdf.length; i++) octets[i] = pdf.charCodeAt(i) & 0xff;
  const blob = new Blob([octets], { type: "application/pdf" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "compte-rendu-notion.pdf";
  a.click();
  URL.revokeObjectURL(a.href);
  toast("Compte rendu exporté (PDF).");
}
/* v1.0.59 : export PDF des dix feuilles des outils CI. Le moteur
   pdfGenerer généralise la mise en page du compte rendu (mêmes
   polices Helvetica WinAnsi, pages A4 paginées, table xref exacte,
   octets Latin-1 convertis avant le Blob) à un document générique
   {titre, meta, sections} ; le bloc v1.0.58 du compte rendu n'est
   pas retouché. docCiPdf construit le document d'une feuille à partir
   de ses champs EN COURS et renvoie null quand la feuille est vide
   (garde commune) ; les listes reprennent la convention des copies :
   puces pour les items, numérotation pour les plans d'actions. */
function pdfGenerer(doc) {
  /* WinAnsi prolonge Latin-1 par des glyphe aux positions 0x80-0x9F :
     les caractères typographiques courants y sont transposés à leur
     octet (le tiret cadratin devient 0x97, l'apostrophe typographique
     0x92, etc.), les autres caractères hors Latin-1 sont remplacés. */
  const WINANSI = { "€": "\u0080", "…": "\u0085", "Š": "\u008a", "Œ": "\u008c", "Ž": "\u008e", "‘": "\u0091", "’": "\u0092", "“": "\u0093", "”": "\u0094", "•": "\u0095", "–": "\u0096", "—": "\u0097", "™": "\u0099", "š": "\u009a", "œ": "\u009c", "ž": "\u009e", "Ÿ": "\u0178" };
  const latin = s => String(s ?? "").replace(/[^\u0000-\u00ff]/g, c => WINANSI[c] || "?");
  const pdfEchappe = s => latin(s).replace(/\\/g, "\\\\").replace(/\(/g, "\\(").replace(/\)/g, "\\)");
  const couper = (s, max) => {
    const hors = [];
    for (const paragraphe of latin(s).split(/\r?\n/)) {
      let ligne = "";
      for (const mot of paragraphe.split(/\s+/).filter(Boolean)) {
        const essai = ligne ? ligne + " " + mot : mot;
        if (essai.length > max && ligne) { hors.push(ligne); ligne = mot; }
        else ligne = essai;
      }
      hors.push(ligne);
    }
    return hors.length ? hors : [""];
  };
  const MARGE = 50, LARGEUR = 595, HAUTEUR = 842, MAXCAR = 92;
  const lignes = [];
  lignes.push({ t: doc.titre, gras: true, taille: 16, ecart: 24 });
  lignes.push({ t: "", gras: false, taille: 11, ecart: 10 });
  for (const m of doc.meta) for (const l of couper(m, MAXCAR)) lignes.push({ t: l, gras: false, taille: 11, ecart: 16 });
  lignes.push({ t: "", gras: false, taille: 11, ecart: 10 });
  const retenues = doc.sections.filter(s => s.texte && s.texte.trim());
  retenues.forEach((s, i) => {
    lignes.push({ t: s.titre, gras: true, taille: 12, ecart: 18 });
    for (const l of couper(s.texte, MAXCAR)) lignes.push({ t: l, gras: false, taille: 11, ecart: 16 });
    if (i < retenues.length - 1) lignes.push({ t: "", gras: false, taille: 11, ecart: 10 });
  });
  const pages = [];
  let flux = [];
  let y = HAUTEUR - MARGE;
  for (const l of lignes) {
    if (y - l.ecart < MARGE) { pages.push(flux); flux = []; y = HAUTEUR - MARGE; }
    y -= l.ecart;
    if (l.t) flux.push("BT 1 0 0 1 " + MARGE + " " + y + " Tm /F" + (l.gras ? "2" : "1") + " " + l.taille + " Tf (" + pdfEchappe(l.t) + ") Tj ET");
  }
  pages.push(flux);
  const objets = [];
  objets.push("<< /Type /Catalog /Pages 2 0 R >>");
  objets.push("<< /Type /Pages /Kids [" + pages.map((_, i) => (5 + i * 2) + " 0 R").join(" ") + "] /Count " + pages.length + " >>");
  objets.push("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>");
  objets.push("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>");
  pages.forEach((p, i) => {
    objets.push("<< /Type /Page /Parent 2 0 R /MediaBox [0 0 " + LARGEUR + " " + HAUTEUR + "] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents " + (6 + i * 2) + " 0 R >>");
    const c = p.join("\n");
    objets.push("<< /Length " + c.length + " >>\nstream\n" + c + "\nendstream");
  });
  let pdf = "%PDF-1.4\n";
  const offsets = [];
  objets.forEach((o, i) => { offsets.push(pdf.length); pdf += (i + 1) + " 0 obj\n" + o + "\nendobj\n"; });
  const debutXref = pdf.length;
  pdf += "xref\n0 " + (objets.length + 1) + "\n0000000000 65535 f \n";
  for (const o of offsets) pdf += String(o).padStart(10, "0") + " 00000 n \n";
  pdf += "trailer\n<< /Size " + (objets.length + 1) + " /Root 1 0 R >>\nstartxref\n" + debutXref + "\n%%EOF";
  return pdf;
}
function pdfLignesPuces(texte) {
  return texte.split("\n").map(s => s.trim()).filter(Boolean).map(l => "- " + l).join("\n");
}
function pdfLignesNumeros(texte) {
  return texte.split("\n").map(s => s.trim()).filter(Boolean).map((l, n) => (n + 1) + ". " + l).join("\n");
}
function docCiPdf(cle) {
  const sections = [];
  const meta = [];
  let titre = "";
  const ajoute = (t, texte) => { if (texte && texte.trim()) sections.push({ titre: t, texte: texte }); };
  if (cle === "5p") {
    titre = "5 pourquoi";
    ajoute("Problème constaté", val("f-5p-probleme").trim());
    for (let k = 1; k <= CI_5P_NIVEAUX; k++) ajoute("Pourquoi " + k, val("f-5p-q" + k).trim());
    ajoute("Action corrective", val("f-5p-action").trim());
    if (!sections.length) return null;
  } else if (cle === "swot") {
    const perimetre = val("f-sw-perimetre").trim();
    titre = perimetre ? "SWOT — " + perimetre : "SWOT";
    CI_SWOT_QUADRANTS.forEach(q => ajoute(q.en + "/" + q.fr, pdfLignesPuces(val("f-sw-" + q.id))));
    if (!sections.length && !perimetre) return null;
  } else if (cle === "gw") {
    const secteur = val("f-gw-secteur").trim();
    const d = val("f-gw-date");
    titre = "Gemba Walk" + (secteur ? " — " + secteur : "");
    if (d) meta.push("Date : " + fmtDate(d));
    const heure = val("f-gw-heure").trim();
    if (heure) meta.push("Heure : " + heure);
    const obs = val("f-gw-observateurs").trim();
    if (obs) meta.push("Observateur(s) : " + obs);
    const col = val("f-gw-collaborateurs").trim();
    if (col) meta.push("Collaborateur(s) rencontré(s) : " + col);
    let i = 0;
    CI_GW_AXES.forEach((a, ia) => {
      const grille = [];
      a.points.forEach(p => {
        i++;
        const st = val("f-gw-s" + i).trim();
        const cst = val("f-gw-c" + i).trim();
        if (st || cst) grille.push("- " + p + " : " + (st || "(non renseigné)") + (cst ? " — " + cst : ""));
      });
      if (grille.length) sections.push({ titre: (ia + 1) + ". " + a.nom, texte: grille.join("\n") });
    });
    ajoute("Plan d'actions et suivi des écarts", pdfLignesNumeros(val("f-gw-plan")));
    if (!sections.length && !meta.length && !secteur) return null;
  } else if (cle === "6m") {
    const effet = val("f-6m-effet").trim();
    titre = effet ? "6M — " + effet : "6M";
    CI_6M_BRANCHES.forEach(b => ajoute(b.nom, pdfLignesPuces(val("f-6m-" + b.id))));
    ajoute("Plan d'actions", pdfLignesNumeros(val("f-6m-plan")));
    if (!sections.length && !effet) return null;
  } else if (cle === "bs") {
    const theme = val("f-bs-theme").trim();
    titre = theme ? "Brainstorming — " + theme : "Brainstorming";
    ajoute("Idées émises", pdfLignesPuces(val("f-bs-idees")));
    ajoute("Idées retenues", pdfLignesPuces(val("f-bs-retenues")));
    ajoute("Plan d'actions", pdfLignesNumeros(val("f-bs-plan")));
    if (!sections.length && !theme) return null;
  } else if (cle === "qq") {
    const quoi = val("f-qq-quoi").trim();
    titre = quoi ? "QQOQCP — " + quoi : "QQOQCP";
    [["quoi", "Quoi"], ["ou", "Où"], ["quand", "Quand"], ["qui", "Qui"], ["comment", "Comment"], ["pourquoi", "Pourquoi"]]
      .forEach(p => ajoute(p[1], val("f-qq-" + p[0]).trim()));
    ajoute("Plan d'actions", pdfLignesNumeros(val("f-qq-plan")));
    if (!sections.length && !quoi) return null;
  } else if (cle === "a5s") {
    const zone = val("f-a5s-zone").trim();
    const d = val("f-a5s-date");
    titre = "Audit 5S" + (zone ? " — " + zone : "");
    if (d) meta.push("Date : " + fmtDate(d));
    const aud = val("f-a5s-auditeurs").trim();
    if (aud) meta.push("Auditeur(s) : " + aud);
    let i = 0, ok = 0, applicables = 0;
    CI_A5S_PILIERS.forEach((p, ip) => {
      const grille = [];
      p.points.forEach(pt => {
        i++;
        const st = val("f-a5s-s" + i).trim();
        const cst = val("f-a5s-c" + i).trim();
        if (st && st !== "N/A") { applicables++; if (st === "OK") ok++; }
        if (st || cst) grille.push("- " + pt + " : " + (st || "(non renseigné)") + (cst ? " — " + cst : ""));
      });
      if (grille.length) sections.push({ titre: (ip + 1) + ". " + p.nom, texte: grille.join("\n") });
    });
    if (applicables) sections.push({ titre: "Score global", texte: ok + "/" + applicables + " points conformes (" + Math.round(ok / applicables * 100) + " %)" });
    ajoute("Plan d'actions sur les écarts", pdfLignesNumeros(val("f-a5s-plan")));
    if (!sections.length && !meta.length && !zone) return null;
  } else if (cle === "qr") {
    const dommage = val("f-qr-dommage").trim();
    titre = dommage ? "QR/QC — " + dommage : "QR/QC";
    ajoute("Analyse des causes", pdfLignesPuces(val("f-qr-analyse")));
    ajoute("Contre-mesures", pdfLignesNumeros(val("f-qr-mesures")));
    ajoute("Suivi et vérification", val("f-qr-suivi").trim());
    if (!sections.length && !dommage) return null;
  } else if (cle === "pareto") {
    const theme = val("f-pa-theme").trim();
    titre = theme ? "Pareto — " + theme : "Diagramme de Pareto";
    const r = paretoCalcul();
    if (r.lignes.length) {
      const classement = r.lignes.map((x, n) => (n + 1) + ". " + x.lib + " — " + paretoNb(x.q) +
        " (" + paretoNb(x.part * 100) + " %, cumul " + paretoNb(x.cumul * 100) + " %)" + (x.a ? " · classe A" : ""));
      classement.push("Total : " + paretoNb(r.total));
      classement.push("Classe A : " + r.classeA + " cause" + (r.classeA > 1 ? "s" : "") +
        " (" + paretoNb(r.classeA / r.lignes.length * 100) + " % des causes, " +
        paretoNb(r.effetsA / r.total * 100) + " % des effets)");
      sections.push({ titre: "Classement des causes", texte: classement.join("\n") });
    }
    ajoute("Plan d'actions", pdfLignesNumeros(val("f-pa-plan")));
    if (!sections.length && !theme) return null;
  } else if (cle === "a3") {
    const theme = val("f-a3-theme").trim();
    titre = theme ? "A3 — " + theme : "Feuille A3";
    ajoute("Contexte", val("f-a3-contexte").trim());
    ajoute("Problème constaté", val("f-a3-probleme").trim());
    ajoute("Analyse des causes", pdfLignesPuces(val("f-a3-analyse")));
    ajoute("Objectif", val("f-a3-objectif").trim());
    ajoute("Plan d'actions", pdfLignesNumeros(val("f-a3-actions")));
    ajoute("Suivi et leçons retenues", val("f-a3-suivi").trim());
    if (!sections.length && !theme) return null;
  } else {
    return null;
  }
  return { titre: titre, meta: meta, sections: sections };
}
function exporterCiPdf(cle) {
  const doc = docCiPdf(cle);
  if (!doc) { toast("Rien à exporter : la feuille est vide."); return; }
  const pdf = pdfGenerer(doc);
  const octets = new Uint8Array(pdf.length);
  for (let i = 0; i < pdf.length; i++) octets[i] = pdf.charCodeAt(i) & 0xff;
  const blob = new Blob([octets], { type: "application/pdf" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "ci-" + cle + "-notion.pdf";
  a.click();
  URL.revokeObjectURL(a.href);
  toast("Feuille exportée (PDF).");
}
function actionDepuisReunion(id) {
  const r = state.reunions.find(x => x.id === id);
  if (!r) return;
  const lignes = decisionsReunion(r.decisions);
  if (!lignes.length) { toast("Le compte rendu ne porte aucune décision : consignez la décision puis créez l'action."); return; }
  ouvrirAction(null);
  actionSourceReunion = sourceReunionDesde(r, 0);
  rendreSourceActionReunion();
  $("f-a-titre").value = lignes[0].slice(0, 120);
  $("f-a-site").value = r.site || "";
  $("f-a-notes").value = notesDepuisReunion(r, 0);
  toast("Action préremplie et liée à la décision : complétez puis enregistrez.");
}
/* v1.0.47 : création d'action depuis la fenêtre du compte rendu OUVERTE
   (saisie ou modification) : contrairement à actionDepuisReunion, qui
   lit la réunion enregistrée, le préremplissage lit ici les champs EN
   COURS, non enregistrés compris ; ouvrirAction ouvre la fenêtre
   standard des vues Aujourd'hui et Actions, posée au-dessus de la
   fenêtre de réunion par le bloc css v1.0.47, la saisie du compte
   rendu reste dessous, intacte. */
function actionDepuisFenetreReunion() {
  const lignes = decisionsReunion(val("f-r-decisions"));
  if (!lignes.length) { toast("Le compte rendu ne porte aucune décision : consignez la décision puis créez l'action."); return; }
  /* Enregistrer les champs en cours permet de lier aussi un compte rendu
     nouveau ou encore non enregistré, sans refermer sa fenêtre. */
  const r = majReunionCourante(true);
  if (!r) { toast("Renseignez le titre du compte rendu avant de créer l'action."); return; }
  sauvegarder();
  rendreActionsLieesReunion(r.id);
  ouvrirAction(null);
  actionSourceReunion = sourceReunionDepuis(r, 0);
  rendreSourceActionReunion();
  $("f-a-titre").value = lignes[0].slice(0, 120);
  $("f-a-site").value = r.site || "";
  $("f-a-notes").value = notesDepuisReunion(r, 0);
  toast("Action préremplie et liée à la décision : complétez puis enregistrez.");
}

/* ---------- Fenêtres Indicateur ---------- */

let kpiId = null;
let kpiMesureOrig = null; /* v1.0.50 : date du point en édition (tuile cliquée). */

/* v1.0.50 : dateMesure (facultatif) ouvre la fenêtre sur une MESURE
   EXISTANTE : date et valeur préremplies, l'enregistrement remplace
   ce point, y compris si sa date a été corrigée.
   v1.0.51 : le titre suit l'origine de l'ouverture : « Ajouter une
   valeur » depuis le bouton de la ligne (date du jour, valeur vide),
   « Modifier l'indicateur » depuis la tuile d'une mesure. */
function ouvrirKpi(id, dateMesure) {
  kpiId = id || null;
  const k = id ? state.kpis.find(x => x.id === id) : null;
  $("f-k-titre-fen").textContent = !k ? "Nouvel indicateur" : dateMesure ? "Modifier l'indicateur" : "Ajouter une valeur";
  $("f-k-nom").value = k ? k.nom || "" : "";
  $("f-k-unite").value = k ? k.unite || "" : "";
  $("f-k-objectif").value = k && k.objectif !== null && k.objectif !== undefined ? String(k.objectif) : "";
  $("f-k-sens").value = k && k.sens === "bas" ? "bas" : "haut";
  const mesure = k && dateMesure ? k.valeurs.find(p => p.date === dateMesure) : null;
  kpiMesureOrig = mesure ? mesure.date : null;
  $("f-k-date").value = mesure ? mesure.date : todayISO();
  $("f-k-valeur").value = mesure ? String(mesure.val) : "";
  $("f-k-supprimer").classList.toggle("cachee", !k);
  $("modal-kpi").classList.add("open");
}
function fermerKpi() {
  $("modal-kpi").classList.remove("open");
  kpiId = null;
  kpiMesureOrig = null;
}
function enregistrerKpi() {
  const nom = val("f-k-nom").trim();
  if (!nom) { toast("Renseignez le nom de l'indicateur."); return; }
  const objTxt = val("f-k-objectif").trim();
  const valTxt = val("f-k-valeur").trim();
  let k;
  if (kpiId) k = state.kpis.find(x => x.id === kpiId);
  else { k = { id: uid(), valeurs: [] }; state.kpis.push(k); }
  k.nom = nom;
  k.unite = val("f-k-unite").trim();
  k.objectif = objTxt === "" ? null : parseFloat(objTxt.replace(",", "."));
  if (isNaN(k.objectif)) k.objectif = null;
  k.sens = val("f-k-sens") === "bas" ? "bas" : "haut";
  if (valTxt !== "") {
    const v = parseFloat(valTxt.replace(",", "."));
    if (!isNaN(v)) {
      const date = val("f-k-date") || todayISO();
      /* v1.0.50 : en édition d'une mesure (tuile cliquée), l'ancien
         point disparaît aussi, même si sa date a été corrigée. */
      k.valeurs = k.valeurs.filter(p => p.date !== date && (!kpiMesureOrig || p.date !== kpiMesureOrig));
      k.valeurs.push({ date: date, val: v });
      k.valeurs.sort((a, b) => (a.date < b.date ? -1 : a.date > b.date ? 1 : 0));
    }
  }
  fermerKpi();
  sauvegarder();
  renduComplet();
  toast("Indicateur enregistré.");
}
async function supprimerKpi(id) {
  const k = state.kpis.find(x => x.id === id);
  if (!k) return;
  if (!(await confirmer("Supprimer l'indicateur", "« " + k.nom + " » et son historique seront définitivement supprimés. Continuer ?"))) return;
  state.kpis = state.kpis.filter(x => x.id !== id);
  sauvegarder();
  renduComplet();
  toast("Indicateur supprimé.");
}
/* v1.0.52 : fait monter (sens = -1) ou descendre (sens = 1) une
   famille d'indicateurs d'un rang : l'ordre du tableau state.kpis est
   l'ordre d'affichage, l'échange est enregistré et la vue
   Indicateurs est seule à être rafraîchie ; les bornes sont ignorées
   silencieusement (les flèches y sont de toute façon désactivées). */
function deplacerKpi(id, sens) {
  const i = state.kpis.findIndex(k => k.id === id);
  const j = i + sens;
  if (i === -1 || j < 0 || j >= state.kpis.length) return;
  const echange = state.kpis[i];
  state.kpis[i] = state.kpis[j];
  state.kpis[j] = echange;
  sauvegarder();
  renduKpis();
}

/* ---------- Fenêtre Masterplan (v1.0.16) ---------- */

let mpId = null;

function ouvrirMp(id) {
  mpId = id || null;
  const p = id ? state.masterplan.find(x => x.id === id) : null;
  $("f-mp-titre-fen").textContent = p ? "Modifier le projet" : "Nouveau projet";
  $("f-mp-numero").value = p ? p.numero : "";
  $("f-mp-titre").value = p ? p.titre : "";
  $("f-mp-site").value = p ? p.site || "" : "";
  $("f-mp-indicateur").value = p ? p.indicateur : "";
  $("f-mp-unite").value = p ? p.unite || "" : "";
  $("f-mp-saving-pot").value = p ? p.savingPot : "";
  $("f-mp-saving-real").value = p ? p.savingReal : "";
  $("f-mp-saving-ext").value = p ? p.savingExt : "";
  $("f-mp-date-fin").value = p ? p.dateFin : "";
  $("f-mp-pilote").value = p ? p.pilote : "";
  $("f-mp-sponsor").value = p ? p.sponsor : "";
  $("f-mp-debut").value = p ? p.debut : "";
  $("f-mp-fin").value = p ? p.fin : "";
  $("f-mp-statut").value = p && STATUTS[p.statut] ? p.statut : "a-faire";
  $("f-mp-remarques").value = p ? p.remarques : "";
  $("f-mp-supprimer").classList.toggle("cachee", !p);
  $("modal-mp").classList.add("open");
}
function fermerMp() {
  $("modal-mp").classList.remove("open");
  mpId = null;
}
function enregistrerMp() {
  const titre = val("f-mp-titre").trim();
  if (!titre) { toast("Renseignez le nom du projet."); return; }
  let p;
  if (mpId) p = state.masterplan.find(x => x.id === mpId);
  else { p = { id: uid() }; state.masterplan.push(p); }
  p.numero = val("f-mp-numero").trim();
  p.titre = titre;
  p.site = val("f-mp-site").trim();
  p.indicateur = val("f-mp-indicateur").trim();
  /* v1.0.24 : unité du projet (€, kg, m²…) portée par la ligne et
     affichée avec l'indicateur et les économies. */
  p.unite = val("f-mp-unite");
  p.savingPot = val("f-mp-saving-pot").trim();
  p.savingReal = val("f-mp-saving-real").trim();
  p.savingExt = val("f-mp-saving-ext").trim();
  p.dateFin = val("f-mp-date-fin").trim();
  p.pilote = val("f-mp-pilote").trim();
  p.sponsor = val("f-mp-sponsor").trim();
  p.debut = dateValide(val("f-mp-debut")) ? val("f-mp-debut") : "";
  p.fin = dateValide(val("f-mp-fin")) ? val("f-mp-fin") : "";
  p.statut = STATUTS[val("f-mp-statut")] ? val("f-mp-statut") : "a-faire";
  p.remarques = val("f-mp-remarques").trim();
  fermerMp();
  sauvegarder();
  renduComplet();
  toast("Projet enregistré.");
}
async function supprimerMp(id) {
  const p = state.masterplan.find(x => x.id === id);
  if (!p) return;
  if (!(await confirmer("Supprimer le projet", "« " + p.titre + " » sera définitivement supprimé du maître plan. Continuer ?"))) return;
  state.masterplan = state.masterplan.filter(x => x.id !== id);
  sauvegarder();
  renduComplet();
  toast("Projet supprimé.");
}
/* v1.0.24 : export Excel du maître plan : fichier SpreadsheetML 2003
   (une feuille « Masterplan », en-têtes puis une ligne par projet
   triée par numéro), téléchargé comme exporterSauvegarde le fait pour
   la sauvegarde JSON. */
function exporterMasterplan() {
  const liste = state.masterplan.slice().sort((a, b) => (a.numero < b.numero ? -1 : a.numero > b.numero ? 1 : 0));
  if (!liste.length) { toast("Aucun projet à exporter dans le maître plan."); return; }
  const xml = s => String(s === undefined || s === null ? "" : s)
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;").replace(/'/g, "&apos;");
  const cellule = v => '<Cell><Data ss:Type="String">' + xml(v) + "</Data></Cell>";
  const entetes = ["N°", "Projet", "Site", "Indicateur", "Unité", "Saving potentiel", "Saving réalisé à date", "Saving extrapolé", "Date de fin", "Remarques", "Pilote", "Sponsor", "Statut", "Début", "Fin"];
  let t = '<?xml version="1.0"?>\n<?mso-application progid="Excel.Sheet"?>\n' +
    '<Workbook xmlns="urn:schemas-microsoft-com:office:spreadsheet" xmlns:ss="urn:schemas-microsoft-com:office:spreadsheet">\n' +
    '<Worksheet ss:Name="Masterplan">\n<Table>\n';
  t += "<Row>" + entetes.map(cellule).join("") + "</Row>\n";
  for (const p of liste) {
    t += "<Row>" + [
      p.numero, p.titre, p.site, p.indicateur, p.unite, p.savingPot, p.savingReal, p.savingExt,
      p.dateFin, p.remarques, p.pilote, p.sponsor, STATUTS[p.statut] || p.statut, p.debut, p.fin
    ].map(cellule).join("") + "</Row>\n";
  }
  t += "</Table>\n</Worksheet>\n</Workbook>";
  const blob = new Blob([t], { type: "application/vnd.ms-excel" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "masterplan-notion.xls";
  a.click();
  URL.revokeObjectURL(a.href);
  toast("Maître plan exporté (Excel).");
}


/* ---------- Outils CI : 5 pourquoi (v1.0.21) ---------- */

/* Feuille « 5 pourquoi » : décrire le problème constaté, remonter la
   chaîne des causes par cinq « pourquoi », puis poser l'action
   corrective sur la cause racine. La feuille se copie dans le
   presse-papiers (standard du bilan hebdomadaire) ; depuis la v1.0.23
   elle est SAUVEGARDÉE dans les données (clé ci) et restaurée à
   l'ouverture, chaque saisie enregistre aussitôt. */
const CI_5P_NIVEAUX = 5;

/* v1.0.23 : restauration de la feuille sauvegardée dans les champs. */
function ecrireCi5p() {
  CI_5P_CHAMPS.forEach(k => { $("f-5p-" + k).value = state.ci["5p"][k]; });
}
/* v1.0.23 : lecture des champs vers les données puis sauvegarde. */
function lireCi5p() {
  CI_5P_CHAMPS.forEach(k => { state.ci["5p"][k] = val("f-5p-" + k); });
  sauvegarder();
}

function ouvrirCi5p() {
  ecrireCi5p();
  /* v1.0.24 : les trames enregistrées de l'outil se listent sous les
     boutons de la fenêtre. */
  rendreTramesCi("5p");
  $("modal-ci-5p").classList.add("open");
  $("f-5p-probleme").focus();
}
function fermerCi5p() {
  $("modal-ci-5p").classList.remove("open");
}
function texteCi5p() {
  const L = ["5 pourquoi"];
  L.push("Problème : " + (val("f-5p-probleme").trim() || "(à renseigner)"));
  for (let k = 1; k <= CI_5P_NIVEAUX; k++) L.push("Pourquoi " + k + " : " + val("f-5p-q" + k).trim());
  L.push("Action corrective : " + val("f-5p-action").trim());
  return L.join("\n");
}
async function copierCi5p() {
  if (!val("f-5p-probleme").trim()) {
    toast("Renseignez d'abord le problème constaté.");
    $("f-5p-probleme").focus();
    return;
  }
  try {
    await navigator.clipboard.writeText(texteCi5p());
    toast("Feuille 5 pourquoi copiée dans le presse-papiers.");
  } catch (e) {
    toast("Copie automatique impossible sur cet appareil.");
  }
}

/* ---------- Outils CI : SWOT (v1.0.22) ---------- */

/* Matrice « SWOT » au format de la trame AIV : Strengths/Forces en
   haut à gauche, Weaknesses/Faiblesses en haut à droite,
   Opportunities/Opportunités en bas à gauche, Threats/Menaces en bas
   à droite ; en-têtes bilingues, liserés bleu, vert et orange,
   Faiblesses neutre. Un périmètre, un quadrant à renseigner par
   lignes ; la feuille se copie dans le presse-papiers et, depuis la
   v1.0.23, elle est SAUVEGARDÉE dans les données (clé ci) et
   restaurée à l'ouverture, chaque saisie enregistre aussitôt. */
const CI_SWOT_QUADRANTS = [
  { id: "forces", en: "Strengths", fr: "Forces" },
  { id: "faiblesses", en: "Weaknesses", fr: "Faiblesses" },
  { id: "opportunites", en: "Opportunities", fr: "Opportunités" },
  { id: "menaces", en: "Threats", fr: "Menaces" }
];

/* v1.0.23 : restauration de la feuille sauvegardée dans les champs. */
function ecrireCiSwot() {
  CI_SWOT_CHAMPS.forEach(k => { $("f-sw-" + k).value = state.ci.swot[k]; });
}
/* v1.0.23 : lecture des champs vers les données puis sauvegarde. */
function lireCiSwot() {
  CI_SWOT_CHAMPS.forEach(k => { state.ci.swot[k] = val("f-sw-" + k); });
  sauvegarder();
}

function ouvrirCiSwot() {
  ecrireCiSwot();
  rendreTramesCi("swot");
  $("modal-ci-swot").classList.add("open");
  $("f-sw-perimetre").focus();
}
function fermerCiSwot() {
  $("modal-ci-swot").classList.remove("open");
}
function texteCiSwot() {
  const perimetre = val("f-sw-perimetre").trim();
  const L = [perimetre ? "SWOT — " + perimetre : "SWOT"];
  CI_SWOT_QUADRANTS.forEach(q => {
    const lignes = val("f-sw-" + q.id).split("\n").map(s => s.trim()).filter(Boolean);
    L.push("");
    L.push(q.en + "/" + q.fr + " :");
    if (lignes.length) lignes.forEach(l => L.push("- " + l));
    else L.push("(non renseigné)");
  });
  return L.join("\n");
}
async function copierCiSwot() {
  if (CI_SWOT_QUADRANTS.every(q => !val("f-sw-" + q.id).trim())) {
    toast("Renseignez au moins un quadrant avant de la copier.");
    $("f-sw-forces").focus();
    return;
  }
  try {
    await navigator.clipboard.writeText(texteCiSwot());
    toast("Matrice SWOT copiée dans le presse-papiers.");
  } catch (e) {
    toast("Copie automatique impossible sur cet appareil.");
  }
}

/* ---------- Outils CI : Gemba Walk (v1.0.32) ---------- */

/* Relevé terrain au format de la trame : en-tête du constat (date,
   heure, secteur, observateurs, collaborateurs rencontrés), grille
   d'observation par axe (statut et constat pour chacun des seize
   points de contrôle) et plan d'actions de suivi des écarts (une ligne
   par écart). Même fonctionnement que les deux premiers outils :
   feuille sauvegardée à chaque saisie (clé ci), restaurée à
   l'ouverture, copie dans le presse-papiers, trames enregistrées. */

/* v1.0.32 : restauration de la feuille sauvegardée dans les champs. */
function ecrireCiGw() {
  CI_GW_CHAMPS.forEach(k => { $("f-gw-" + k).value = state.ci.gw[k]; });
}
/* v1.0.32 : lecture des champs vers les données puis sauvegarde. */
function lireCiGw() {
  CI_GW_CHAMPS.forEach(k => { state.ci.gw[k] = val("f-gw-" + k); });
  sauvegarder();
}

/* v1.0.32 : grille d'observation posée dans la fenêtre au démarrage :
   un bloc par axe, chaque point de contrôle sur une ligne (libellé,
   statut, constat terrain). */
function rendreGrilleGw() {
  let h = "";
  let i = 0;
  CI_GW_AXES.forEach((a, ia) => {
    h += '<div class="gw-axe"><div class="gw-axe-entete"><b>' + (ia + 1) + ". " + esc(a.nom) + '</b><span>' + a.points.length + (a.points.length > 1 ? " points" : " point") + "</span></div>";
    a.points.forEach(p => {
      i++;
      h += '<div class="gw-point"><div class="gw-point-libelle">' + esc(p) + "</div>" +
        '<select id="f-gw-s' + i + '" class="gw-statut">' +
        CI_GW_STATUTS.map(st => '<option value="' + st + '">' + (st || "—") + "</option>").join("") +
        "</select>" +
        '<input type="text" id="f-gw-c' + i + '" placeholder="Constat / observations terrain" spellcheck="false" autocomplete="off" /></div>';
    });
    h += "</div>";
  });
  $("gw-grille").innerHTML = h;
}

/* v1.0.32 : au moins un statut, un constat ou une ligne du plan
   renseigné (l'en-tête seul ne suffit pas : la feuille reste vide). */
function gwGrilleRenseignee() {
  return CI_GW_CHAMPS.some(k => (k[0] === "s" || k[0] === "c" || k === "plan") && val("f-gw-" + k).trim());
}

function ouvrirCiGw() {
  ecrireCiGw();
  rendreTramesCi("gw");
  $("modal-ci-gw").classList.add("open");
  $("f-gw-secteur").focus();
}
function fermerCiGw() {
  $("modal-ci-gw").classList.remove("open");
}
function texteCiGw() {
  const secteur = val("f-gw-secteur");
  const d = val("f-gw-date");
  const L = ["Gemba Walk" + (secteur ? " — " + secteur : "") + (d ? " (" + fmtDate(d) + ")" : "")];
  const heure = val("f-gw-heure").trim();
  if (heure) L.push("Heure : " + heure);
  const obs = val("f-gw-observateurs").trim();
  if (obs) L.push("Observateur(s) : " + obs);
  const col = val("f-gw-collaborateurs").trim();
  if (col) L.push("Collaborateur(s) rencontré(s) : " + col);
  L.push("");
  L.push("Grille d'observation par axe :");
  let i = 0;
  CI_GW_AXES.forEach((a, ia) => {
    L.push("");
    L.push((ia + 1) + ". " + a.nom);
    a.points.forEach(p => {
      i++;
      const st = val("f-gw-s" + i).trim();
      const cst = val("f-gw-c" + i).trim();
      L.push("- " + p + " : " + (st || "(non renseigné)") + (cst ? " — " + cst : ""));
    });
  });
  L.push("");
  L.push("Plan d'actions et suivi des écarts :");
  const lignes = val("f-gw-plan").split("\n").map(x => x.trim()).filter(Boolean);
  if (lignes.length) lignes.forEach((l, n) => L.push((n + 1) + ". " + l));
  else L.push("(aucun écart relevé)");
  return L.join("\n");
}
async function copierCiGw() {
  if (!gwGrilleRenseignee()) {
    toast("Renseignez au moins un point de la grille avant de la copier.");
    $("f-gw-secteur").focus();
    return;
  }
  try {
    await navigator.clipboard.writeText(texteCiGw());
    toast("Relevé Gemba Walk copié dans le presse-papiers.");
  } catch (e) {
    toast("Copie automatique impossible sur cet appareil.");
  }
}

/* ---------- Outils CI : 6M (v1.0.38) ---------- */

/* Diagramme des causes « 6M » : l'effet constaté en tête, six
   familles de causes (matière, machine, main-d'œuvre, méthode,
   milieu, mesure, une cause par ligne) et un plan d'actions (une
   ligne par action). Même fonctionnement que les trois premiers
   outils : feuille sauvegardée à chaque saisie (clé ci), restaurée
   à l'ouverture, copie dans le presse-papiers, trames enregistrées. */

/* v1.0.38 : restauration de la feuille sauvegardée dans les champs. */
function ecrireCi6m() {
  CI_6M_CHAMPS.forEach(k => { $("f-6m-" + k).value = state.ci["6m"][k]; });
}
/* v1.0.38 : lecture des champs vers les données puis sauvegarde. */
function lireCi6m() {
  CI_6M_CHAMPS.forEach(k => { state.ci["6m"][k] = val("f-6m-" + k); });
  sauvegarder();
}

/* v1.0.38 : au moins une famille de causes ou une ligne du plan
   renseignée (l'effet seul ne suffit pas : la feuille reste vide). */
function sixmRenseignee() {
  return CI_6M_CHAMPS.some(k => k !== "effet" && val("f-6m-" + k).trim());
}

function ouvrirCi6m() {
  ecrireCi6m();
  rendreTramesCi("6m");
  $("modal-ci-6m").classList.add("open");
  $("f-6m-effet").focus();
}
function fermerCi6m() {
  $("modal-ci-6m").classList.remove("open");
}
function texteCi6m() {
  const effet = val("f-6m-effet").trim();
  const L = [effet ? "6M — " + effet : "6M"];
  CI_6M_BRANCHES.forEach(b => {
    const lignes = val("f-6m-" + b.id).split("\n").map(s => s.trim()).filter(Boolean);
    L.push("");
    L.push(b.nom + " :");
    if (lignes.length) lignes.forEach(l => L.push("- " + l));
    else L.push("(non renseigné)");
  });
  L.push("");
  L.push("Plan d'actions :");
  const lignes = val("f-6m-plan").split("\n").map(x => x.trim()).filter(Boolean);
  if (lignes.length) lignes.forEach((l, n) => L.push((n + 1) + ". " + l));
  else L.push("(aucune action définie)");
  return L.join("\n");
}
async function copierCi6m() {
  if (!sixmRenseignee()) {
    toast("Renseignez au moins une famille de causes avant de la copier.");
    $("f-6m-effet").focus();
    return;
  }
  try {
    await navigator.clipboard.writeText(texteCi6m());
    toast("Diagramme 6M copié dans le presse-papiers.");
  } catch (e) {
    toast("Copie automatique impossible sur cet appareil.");
  }
}

/* ---------- Outils CI : brainstorming (v1.0.39) ---------- */

/* Production d'idées « brainstorming » : le thème ou la question en
   tête, les idées émises une par ligne, la sélection des idées
   retenues une par ligne et un plan d'actions (une ligne par
   action). Même fonctionnement que les quatre premiers outils :
   feuille sauvegardée à chaque saisie (clé ci), restaurée à
   l'ouverture, copie dans le presse-papiers, trames enregistrées. */

/* v1.0.39 : restauration de la feuille sauvegardée dans les champs. */
function ecrireCiBs() {
  CI_BS_CHAMPS.forEach(k => { $("f-bs-" + k).value = state.ci.bs[k]; });
}
/* v1.0.39 : lecture des champs vers les données puis sauvegarde. */
function lireCiBs() {
  CI_BS_CHAMPS.forEach(k => { state.ci.bs[k] = val("f-bs-" + k); });
  sauvegarder();
}

/* v1.0.39 : au moins une idée émise, une idée retenue ou une ligne du
   plan renseignée (le thème seul ne suffit pas : la feuille reste vide). */
function bsRenseignee() {
  return CI_BS_CHAMPS.some(k => k !== "theme" && val("f-bs-" + k).trim());
}

function ouvrirCiBs() {
  ecrireCiBs();
  rendreTramesCi("bs");
  $("modal-ci-bs").classList.add("open");
  $("f-bs-theme").focus();
}
function fermerCiBs() {
  $("modal-ci-bs").classList.remove("open");
}
function texteCiBs() {
  const theme = val("f-bs-theme").trim();
  const L = [theme ? "Brainstorming — " + theme : "Brainstorming"];
  L.push("");
  L.push("Idées émises :");
  const idees = val("f-bs-idees").split("\n").map(s => s.trim()).filter(Boolean);
  if (idees.length) idees.forEach(l => L.push("- " + l));
  else L.push("(aucune idée émise)");
  L.push("");
  L.push("Idées retenues :");
  const retenues = val("f-bs-retenues").split("\n").map(s => s.trim()).filter(Boolean);
  if (retenues.length) retenues.forEach(l => L.push("- " + l));
  else L.push("(aucune idée retenue)");
  L.push("");
  L.push("Plan d'actions :");
  const lignes = val("f-bs-plan").split("\n").map(x => x.trim()).filter(Boolean);
  if (lignes.length) lignes.forEach((l, n) => L.push((n + 1) + ". " + l));
  else L.push("(aucune action définie)");
  return L.join("\n");
}
async function copierCiBs() {
  if (!bsRenseignee()) {
    toast("Renseignez au moins une idée avant de la copier.");
    $("f-bs-theme").focus();
    return;
  }
  try {
    await navigator.clipboard.writeText(texteCiBs());
    toast("Brainstorming copié dans le presse-papiers.");
  } catch (e) {
    toast("Copie automatique impossible sur cet appareil.");
  }
}

/* ---------- Outils CI : QQOQCP (v1.0.43) ---------- */

/* Cadrage complet d'un problème « QQOQCP » : les six questions (quoi,
   où, quand, qui, comment, pourquoi) suivies d'un plan d'actions (une
   ligne par action). Même fonctionnement que les cinq premiers outils :
   feuille sauvegardée à chaque saisie (clé ci), restaurée à
   l'ouverture, copie dans le presse-papiers, trames enregistrées. */

/* v1.0.43 : restauration de la feuille sauvegardée dans les champs. */
function ecrireCiQq() {
  CI_QQ_CHAMPS.forEach(k => { $("f-qq-" + k).value = state.ci.qq[k]; });
}
/* v1.0.43 : lecture des champs vers les données puis sauvegarde. */
function lireCiQq() {
  CI_QQ_CHAMPS.forEach(k => { state.ci.qq[k] = val("f-qq-" + k); });
  sauvegarder();
}

/* v1.0.43 : au moins une des cinq autres questions ou une ligne du
   plan renseignée (le constat seul ne suffit pas : la feuille reste
   vide tant que le cadrage n'a pas commencé). */
function qqRenseignee() {
  return CI_QQ_CHAMPS.some(k => k !== "quoi" && val("f-qq-" + k).trim());
}

function ouvrirCiQq() {
  ecrireCiQq();
  rendreTramesCi("qq");
  $("modal-ci-qq").classList.add("open");
  $("f-qq-quoi").focus();
}
function fermerCiQq() {
  $("modal-ci-qq").classList.remove("open");
}
function texteCiQq() {
  const quoi = val("f-qq-quoi").trim();
  const L = [quoi ? "QQOQCP — " + quoi : "QQOQCP"];
  L.push("");
  [["quoi", "Quoi"], ["ou", "Où"], ["quand", "Quand"], ["qui", "Qui"], ["comment", "Comment"], ["pourquoi", "Pourquoi"]].forEach(p => {
    const r = val("f-qq-" + p[0]).trim();
    L.push(p[1] + " : " + (r ? r : "(non renseigné)"));
  });
  L.push("");
  L.push("Plan d'actions :");
  const lignes = val("f-qq-plan").split("\n").map(x => x.trim()).filter(Boolean);
  if (lignes.length) lignes.forEach((l, n) => L.push((n + 1) + ". " + l));
  else L.push("(aucune action définie)");
  return L.join("\n");
}
async function copierCiQq() {
  if (!qqRenseignee()) {
    toast("Renseignez au moins une réponse avant de la copier.");
    $("f-qq-quoi").focus();
    return;
  }
  try {
    await navigator.clipboard.writeText(texteCiQq());
    toast("QQOQCP copié dans le presse-papiers.");
  } catch (e) {
    toast("Copie automatique impossible sur cet appareil.");
  }
}

/* ---------- Outils CI : audit 5S (v1.0.44) ---------- */

/* Diagnostic d'une zone par les cinq piliers (trier, ranger,
   nettoyer, standardiser, pérenniser) : en-tête de l'audit (zone,
   date, auditeurs), grille d'évaluation par pilier (statut et
   constat pour chacun des quinze points de contrôle), score global
   (points conformes parmi les points applicables, hors sans objet)
   et plan d'actions de suivi des écarts. Même fonctionnement que les
   six premiers outils : feuille sauvegardée à chaque saisie (clé
   ci), restaurée à l'ouverture, copie dans le presse-papiers,
   trames enregistrées. */

/* v1.0.44 : restauration de la feuille sauvegardée dans les champs. */
function ecrireCiA5s() {
  CI_A5S_CHAMPS.forEach(k => { $("f-a5s-" + k).value = state.ci.a5s[k]; });
}
/* v1.0.44 : lecture des champs vers les données puis sauvegarde ;
   le score global est actualisé dans la foulée. */
function lireCiA5s() {
  CI_A5S_CHAMPS.forEach(k => { state.ci.a5s[k] = val("f-a5s-" + k); });
  majScoreA5s();
  sauvegarder();
}

/* v1.0.44 : grille d'évaluation posée dans la fenêtre au démarrage :
   un bloc par pilier, chaque point de contrôle sur une ligne
   (libellé, statut, constat terrain). */
function rendreGrilleA5s() {
  let h = "";
  let i = 0;
  CI_A5S_PILIERS.forEach((p, ip) => {
    h += '<div class="a5s-axe"><div class="a5s-axe-entete"><b>' + (ip + 1) + ". " + esc(p.nom) + '</b><span>' + p.points.length + (p.points.length > 1 ? " points" : " point") + "</span></div>";
    p.points.forEach(pt => {
      i++;
      h += '<div class="a5s-point"><div class="a5s-point-libelle">' + esc(pt) + "</div>" +
        '<select id="f-a5s-s' + i + '" class="a5s-statut">' +
        CI_A5S_STATUTS.map(st => '<option value="' + st + '">' + (st || "—") + "</option>").join("") +
        "</select>" +
        '<input type="text" id="f-a5s-c' + i + '" placeholder="Constat / observations terrain" spellcheck="false" autocomplete="off" /></div>';
    });
    h += "</div>";
  });
  $("a5s-grille").innerHTML = h;
}

/* v1.0.44 : au moins un statut, un constat ou une ligne du plan
   renseigné (l'en-tête seul ne suffit pas : la feuille reste vide). */
function a5sRenseignee() {
  return CI_A5S_CHAMPS.some(k => (k[0] === "s" || k[0] === "c" || k === "plan") && val("f-a5s-" + k).trim());
}

/* v1.0.44 : score global de l'audit affiché sous la grille : points
   conformes (OK) parmi les points applicables (statut renseigné,
   hors sans objet). */
function majScoreA5s() {
  let ok = 0, applicables = 0;
  for (let i = 1; i <= 15; i++) {
    const st = val("f-a5s-s" + i).trim();
    if (st && st !== "N/A") { applicables++; if (st === "OK") ok++; }
  }
  $("a5s-score").textContent = applicables ? "Score : " + ok + "/" + applicables + " points conformes (" + Math.round(ok / applicables * 100) + " %)" : "Score : aucun point évalué pour le moment";
}

function ouvrirCiA5s() {
  ecrireCiA5s();
  majScoreA5s();
  rendreTramesCi("a5s");
  $("modal-ci-a5s").classList.add("open");
  $("f-a5s-zone").focus();
}
function fermerCiA5s() {
  $("modal-ci-a5s").classList.remove("open");
}
function texteCiA5s() {
  const zone = val("f-a5s-zone").trim();
  const d = val("f-a5s-date");
  const L = ["Audit 5S" + (zone ? " — " + zone : "") + (d ? " (" + fmtDate(d) + ")" : "")];
  const aud = val("f-a5s-auditeurs").trim();
  if (aud) L.push("Auditeur(s) : " + aud);
  L.push("");
  L.push("Grille d'évaluation par pilier :");
  let i = 0;
  CI_A5S_PILIERS.forEach((p, ip) => {
    L.push("");
    L.push((ip + 1) + ". " + p.nom);
    p.points.forEach(pt => {
      i++;
      const st = val("f-a5s-s" + i).trim();
      const cst = val("f-a5s-c" + i).trim();
      L.push("- " + pt + " : " + (st || "(non renseigné)") + (cst ? " — " + cst : ""));
    });
  });
  let ok = 0, applicables = 0;
  for (let n = 1; n <= 15; n++) {
    const st = val("f-a5s-s" + n).trim();
    if (st && st !== "N/A") { applicables++; if (st === "OK") ok++; }
  }
  L.push("");
  L.push(applicables ? "Score : " + ok + "/" + applicables + " points conformes (" + Math.round(ok / applicables * 100) + " %)" : "Score : aucun point évalué");
  L.push("");
  L.push("Plan d'actions sur les écarts :");
  const lignes = val("f-a5s-plan").split("\n").map(x => x.trim()).filter(Boolean);
  if (lignes.length) lignes.forEach((l, n) => L.push((n + 1) + ". " + l));
  else L.push("(aucun écart relevé)");
  return L.join("\n");
}
async function copierCiA5s() {
  if (!a5sRenseignee()) {
    toast("Renseignez au moins un point de la grille avant de le copier.");
    $("f-a5s-zone").focus();
    return;
  }
  try {
    await navigator.clipboard.writeText(texteCiA5s());
    toast("Audit 5S copié dans le presse-papiers.");
  } catch (e) {
    toast("Copie automatique impossible sur cet appareil.");
  }
}

/* ---------- Outils CI : QR/QC (v1.0.44) ---------- */

/* Résolution rapide d'un problème qualité « QR/QC » en quatre
   étapes : le dommage constaté (ce qui ne va pas, où, quand,
   combien), l'analyse des causes remontées jusqu'à la cause racine,
   les contre-mesures immédiates et définitives, le suivi et la
   vérification d'efficacité. Même fonctionnement que les six
   premiers outils : feuille sauvegardée à chaque saisie (clé ci),
   restaurée à l'ouverture, copie dans le presse-papiers, trames
   enregistrées. */

/* v1.0.44 : restauration de la feuille sauvegardée dans les champs. */
function ecrireCiQr() {
  CI_QR_CHAMPS.forEach(k => { $("f-qr-" + k).value = state.ci.qr[k]; });
}
/* v1.0.44 : lecture des champs vers les données puis sauvegarde. */
function lireCiQr() {
  CI_QR_CHAMPS.forEach(k => { state.ci.qr[k] = val("f-qr-" + k); });
  sauvegarder();
}

/* v1.0.44 : au moins une des trois autres étapes renseignée (le
   dommage seul ne suffit pas : la feuille reste vide tant que la
   résolution n'a pas commencé). */
function qrRenseignee() {
  return CI_QR_CHAMPS.some(k => k !== "dommage" && val("f-qr-" + k).trim());
}

function ouvrirCiQr() {
  ecrireCiQr();
  rendreTramesCi("qr");
  $("modal-ci-qr").classList.add("open");
  $("f-qr-dommage").focus();
}
function fermerCiQr() {
  $("modal-ci-qr").classList.remove("open");
}
function texteCiQr() {
  const dommage = val("f-qr-dommage").trim();
  const L = [dommage ? "QR/QC — " + dommage : "QR/QC"];
  L.push("");
  L.push("Analyse des causes :");
  const causes = val("f-qr-analyse").split("\n").map(s => s.trim()).filter(Boolean);
  if (causes.length) causes.forEach(l => L.push("- " + l));
  else L.push("(aucune cause analysée)");
  L.push("");
  L.push("Contre-mesures :");
  const mesures = val("f-qr-mesures").split("\n").map(s => s.trim()).filter(Boolean);
  if (mesures.length) mesures.forEach((l, n) => L.push((n + 1) + ". " + l));
  else L.push("(aucune contre-mesure définie)");
  L.push("");
  L.push("Suivi et vérification :");
  const suivi = val("f-qr-suivi").trim();
  L.push(suivi || "(non renseigné)");
  return L.join("\n");
}
async function copierCiQr() {
  if (!qrRenseignee()) {
    toast("Renseignez au moins une étape avant de la copier.");
    $("f-qr-dommage").focus();
    return;
  }
  try {
    await navigator.clipboard.writeText(texteCiQr());
    toast("QR/QC copié dans le presse-papiers.");
  } catch (e) {
    toast("Copie automatique impossible sur cet appareil.");
  }
}

/* ---------- v1.0.55 : outil CI « Pareto » ---------- */

/* Classement des causes d'un problème par ordre décroissant : les
   données se saisissent une ligne par cause « libellé ; quantité »,
   le diagramme à barres se dessine à mesure de la saisie (tri
   décroissant, barres à l'échelle du maximum, part et cumul en
   pourcentages) et la classe A, les causes rassemblant 80 % des
   effets, porte l'accent pour signer le cœur du travail. Le plan
   d'actions suit le diagramme. Même fonctionnement que les huit
   autres outils : feuille sauvegardée à chaque saisie (clé ci),
   restaurée à l'ouverture, copie dans le presse-papiers, trames
   enregistrées. */

/* v1.0.55 : restauration de la feuille sauvegardée dans les champs. */
function ecrireCiPareto() {
  CI_PARETO_CHAMPS.forEach(k => { $("f-pa-" + k).value = state.ci.pareto[k]; });
}
/* v1.0.55 : lecture des champs vers les données puis sauvegarde. */
function lireCiPareto() {
  CI_PARETO_CHAMPS.forEach(k => { state.ci.pareto[k] = val("f-pa-" + k); });
  sauvegarder();
}

/* v1.0.55 : lecture des lignes de données « libellé ; quantité » ;
   les lignes vides, sans nombre ou à quantité nulle ou négative sont
   ignorées, les autres se classent par ordre décroissant. */
function paretoLignes() {
  return val("f-pa-items").split("\n").map(s => s.trim()).filter(Boolean).map(s => {
    const c = s.split(/[\u003B\uFF1B]/);
    const q = c.length > 1 ? parseFloat(c[1].trim().replace(",", ".")) : NaN;
    return { lib: c[0].trim(), q: isNaN(q) ? 0 : q };
  }).filter(x => x.lib && x.q > 0).sort((a, b) => b.q - a.q);
}
/* v1.0.55 : calcul du classement : total, part, cumul et classe A
   (les causes rassemblant 80 % des effets, celle qui franchit le
   seuil étant incluse). */
function paretoCalcul() {
  const lignes = paretoLignes();
  const total = lignes.reduce((t, x) => t + x.q, 0);
  let cumul = 0, seuil = false, classeA = 0, effetsA = 0;
  lignes.forEach(x => {
    const a = !seuil;
    cumul += x.q;
    if (a) { classeA += 1; effetsA += x.q; }
    if (a && cumul >= total * 0.8 - 1e-9) seuil = true;
    x.a = a;
    x.part = total ? x.q / total : 0;
    x.cumul = total ? cumul / total : 0;
  });
  return { lignes: lignes, total: total, classeA: classeA, effetsA: effetsA };
}
/* v1.0.55 : nombres affichés à la française (virgule, au dixième). */
function paretoNb(n) {
  return String(Math.round(n * 10) / 10).replace(".", ",");
}
/* v1.0.55 : au moins une ligne de données valide. */
function paretoRenseignee() {
  return paretoLignes().length > 0;
}
/* v1.0.55 : diagramme à barres sous la zone de saisie, rafraîchi à
   chaque frappe. */
function rendrePareto() {
  const cont = $("pareto-diagramme");
  const r = paretoCalcul();
  if (!r.lignes.length) {
    cont.innerHTML = '<p class="aide" style="margin:6px 0 0">Saisissez une ligne par cause « libellé ; quantité » : le diagramme se dessine à mesure de la saisie (tri décroissant, part et cumul en pourcentages, classe A des causes vitales).</p>';
    return;
  }
  const max = r.lignes[0].q;
  let h = "";
  r.lignes.forEach(x => {
    h += '<div class="pareto-ligne' + (x.a ? " pareto-a" : " pareto-b") + '">' +
      '<span class="pareto-lib">' + esc(x.lib) + '</span>' +
      '<span class="pareto-barre"><span class="pareto-remplie" style="width:' + (max ? Math.round(x.q / max * 1000) / 10 : 0) + '%"></span></span>' +
      '<span class="pareto-nb">' + paretoNb(x.q) + '</span>' +
      '<span class="pareto-pct">' + paretoNb(x.part * 100) + ' %</span>' +
      '<span class="pareto-cumul">' + paretoNb(x.cumul * 100) + ' %</span></div>';
  });
  h += '<p class="pareto-total">Total : ' + paretoNb(r.total) +
    ' · classe A : ' + r.classeA + ' cause' + (r.classeA > 1 ? "s" : "") +
    ' (' + paretoNb(r.classeA / r.lignes.length * 100) + ' % des causes · ' +
    paretoNb(r.effetsA / r.total * 100) + ' % des effets)</p>';
  cont.innerHTML = h;
}

function ouvrirCiPareto() {
  ecrireCiPareto();
  rendrePareto();
  rendreTramesCi("pareto");
  $("modal-ci-pareto").classList.add("open");
  $("f-pa-theme").focus();
}
function fermerCiPareto() {
  $("modal-ci-pareto").classList.remove("open");
}
function texteCiPareto() {
  const theme = val("f-pa-theme").trim();
  const r = paretoCalcul();
  const L = [theme ? "Pareto — " + theme : "Diagramme de Pareto"];
  L.push("");
  L.push("Classement des causes :");
  r.lignes.forEach((x, i) => {
    L.push((i + 1) + ". " + x.lib + " — " + paretoNb(x.q) +
      " (" + paretoNb(x.part * 100) + " %, cumul " + paretoNb(x.cumul * 100) + " %)" +
      (x.a ? " · classe A" : ""));
  });
  L.push("Total : " + paretoNb(r.total));
  L.push("Classe A : " + r.classeA + " cause" + (r.classeA > 1 ? "s" : "") +
    " (" + paretoNb(r.classeA / r.lignes.length * 100) + " % des causes, " +
    paretoNb(r.effetsA / r.total * 100) + " % des effets)");
  const plan = val("f-pa-plan").split("\n").map(s => s.trim()).filter(Boolean);
  if (plan.length) {
    L.push("");
    L.push("Plan d'actions :");
    plan.forEach((l, n) => L.push((n + 1) + ". " + l));
  }
  return L.join("\n");
}
async function copierCiPareto() {
  if (!paretoRenseignee()) {
    toast("Renseignez au moins une ligne « libellé ; quantité » avant de copier.");
    $("f-pa-items").focus();
    return;
  }
  try {
    await navigator.clipboard.writeText(texteCiPareto());
    toast("Pareto copié dans le presse-papiers.");
  } catch (e) {
    toast("Copie automatique impossible sur cet appareil.");
  }
}

/* ---------- v1.0.56 : outil CI « feuille A3 » ---------- */

/* Résolution de problème en une page, du contexte aux leçons
   retenues : le titre du sujet, la justification du traitement, le
   constat chiffré, l'analyse des causes (une par ligne, le fruit des
   autres outils CI : 5 pourquoi, Ishikawa, Pareto), l'objectif
   mesurable, le plan d'actions et le suivi qui standardise et garde
   l'acquis. Même fonctionnement que les neuf autres outils : feuille
   sauvegardée à chaque saisie (clé ci), restaurée à l'ouverture,
   copie dans le presse-papiers, trames enregistrées. */

/* v1.0.56 : restauration de la feuille sauvegardée dans les champs. */
function ecrireCiA3() {
  CI_A3_CHAMPS.forEach(k => { $("f-a3-" + k).value = state.ci.a3[k]; });
}
/* v1.0.56 : lecture des champs vers les données puis sauvegarde. */
function lireCiA3() {
  CI_A3_CHAMPS.forEach(k => { state.ci.a3[k] = val("f-a3-" + k); });
  sauvegarder();
}

/* v1.0.56 : au moins une des sept sections renseignée. */
function a3Renseignee() {
  return CI_A3_CHAMPS.some(k => val("f-a3-" + k).trim());
}

function ouvrirCiA3() {
  ecrireCiA3();
  rendreTramesCi("a3");
  $("modal-ci-a3").classList.add("open");
  $("f-a3-theme").focus();
}
function fermerCiA3() {
  $("modal-ci-a3").classList.remove("open");
}
function texteCiA3() {
  const theme = val("f-a3-theme").trim();
  const L = [theme ? "A3 — " + theme : "Feuille A3"];
  L.push("");
  L.push("Contexte :");
  const contexte = val("f-a3-contexte").trim();
  L.push(contexte || "(non renseigné)");
  L.push("");
  L.push("Problème constaté :");
  const probleme = val("f-a3-probleme").trim();
  L.push(probleme || "(non renseigné)");
  L.push("");
  L.push("Analyse des causes :");
  const causes = val("f-a3-analyse").split("\n").map(s => s.trim()).filter(Boolean);
  if (causes.length) causes.forEach(l => L.push("- " + l));
  else L.push("(aucune cause analysée)");
  L.push("");
  L.push("Objectif :");
  const objectif = val("f-a3-objectif").trim();
  L.push(objectif || "(non renseigné)");
  L.push("");
  L.push("Plan d'actions :");
  const actions = val("f-a3-actions").split("\n").map(s => s.trim()).filter(Boolean);
  if (actions.length) actions.forEach((l, n) => L.push((n + 1) + ". " + l));
  else L.push("(aucune action définie)");
  L.push("");
  L.push("Suivi et leçons retenues :");
  const suivi = val("f-a3-suivi").trim();
  L.push(suivi || "(non renseigné)");
  return L.join("\n");
}
async function copierCiA3() {
  if (!a3Renseignee()) {
    toast("Renseignez au moins une section avant de la copier.");
    $("f-a3-theme").focus();
    return;
  }
  try {
    await navigator.clipboard.writeText(texteCiA3());
    toast("Feuille A3 copiée dans le presse-papiers.");
  } catch (e) {
    toast("Copie automatique impossible sur cet appareil.");
  }
}

/* ---------- v1.0.24 : trames enregistrées des outils CI ---------- */

/* Une trame enregistrée conserve l'outil, un titre, sa date et les champs
   saisis ; le titre reprend le problème (5 pourquoi) ou le périmètre
   (SWOT), à défaut du nom de l'outil, avec la date du jour. Les trames
   vivent dans les données (clé ci.enregistrees) et survivent donc au
   rechargement, à l'export JSON et à la synchronisation GitHub. */
/* v1.0.32 : le Gemba Walk rejoint les deux premiers outils (préfixe
   et champs propres, la clé du titre reprend le secteur).
   v1.0.38 : le 6M rejoint les trois outils (préfixe f-6m-, la clé
   du titre reprend l'effet constaté) ; v1.0.39 : le brainstorming
   rejoint les quatre outils (préfixe f-bs-, la clé du titre
   reprend le thème) ; v1.0.43 : le QQOQCP rejoint les cinq outils
   (préfixe f-qq-, la clé du titre reprend le constat) ;
   v1.0.44 : l'audit 5S et le QR/QC rejoignent les six outils
   (préfixes f-a5s- et f-qr-, les clés du titre reprennent la zone
   auditée et le dommage constaté). */
function prefixeCi(outil) { return outil === "swot" ? "f-sw-" : outil === "gw" ? "f-gw-" : outil === "6m" ? "f-6m-" : outil === "bs" ? "f-bs-" : outil === "qq" ? "f-qq-" : outil === "a5s" ? "f-a5s-" : outil === "qr" ? "f-qr-" : outil === "pareto" ? "f-pa-" : outil === "a3" ? "f-a3-" : "f-5p-"; }
function champsCi(outil) { return outil === "swot" ? CI_SWOT_CHAMPS : outil === "gw" ? CI_GW_CHAMPS : outil === "6m" ? CI_6M_CHAMPS : outil === "bs" ? CI_BS_CHAMPS : outil === "qq" ? CI_QQ_CHAMPS : outil === "a5s" ? CI_A5S_CHAMPS : outil === "qr" ? CI_QR_CHAMPS : outil === "pareto" ? CI_PARETO_CHAMPS : outil === "a3" ? CI_A3_CHAMPS : CI_5P_CHAMPS; }

function enregistrerTrameCi(outil) {
  const champs = champsCi(outil);
  const pre = prefixeCi(outil);
  const vide = outil === "gw" ? !gwGrilleRenseignee() : outil === "a5s" ? !a5sRenseignee() : outil === "6m" ? !sixmRenseignee() : outil === "bs" ? !bsRenseignee() : outil === "qq" ? !qqRenseignee() : outil === "qr" ? !qrRenseignee() : outil === "pareto" ? !paretoRenseignee() : outil === "a3" ? !a3Renseignee() : champs.every(k => !val(pre + k).trim());
  if (vide) {
    toast(outil === "swot" ? "Renseignez au moins un quadrant avant d'enregistrer." : outil === "gw" ? "Renseignez au moins un point de la grille avant d'enregistrer." : outil === "a5s" ? "Renseignez au moins un point de la grille avant d'enregistrer." : outil === "6m" ? "Renseignez au moins une famille de causes avant d'enregistrer." : outil === "bs" ? "Renseignez au moins une idée avant d'enregistrer." : outil === "qq" ? "Renseignez au moins une réponse avant d'enregistrer." : outil === "qr" ? "Renseignez au moins une étape avant d'enregistrer." : outil === "pareto" ? "Renseignez au moins une ligne de données avant d'enregistrer." : outil === "a3" ? "Renseignez au moins une section avant d'enregistrer." : "Renseignez d'abord le problème constaté.");
    return;
  }
  const nom = outil === "swot" ? "SWOT" : outil === "gw" ? "Gemba Walk" : outil === "a5s" ? "Audit 5S" : outil === "6m" ? "6M" : outil === "bs" ? "Brainstorming" : outil === "qq" ? "QQOQCP" : outil === "qr" ? "QR/QC" : outil === "pareto" ? "Pareto" : outil === "a3" ? "A3" : "5 pourquoi";
  const cle = outil === "swot" ? "perimetre" : outil === "gw" ? "secteur" : outil === "a5s" ? "zone" : outil === "6m" ? "effet" : outil === "bs" ? "theme" : outil === "qq" ? "quoi" : outil === "qr" ? "dommage" : outil === "pareto" ? "theme" : outil === "a3" ? "theme" : "probleme";
  const titreBrut = val(pre + cle).trim();
  const t = {
    id: uid(),
    outil: outil,
    titre: (titreBrut ? titreBrut : nom) + " — " + fmtDate(todayISO()),
    date: todayISO(),
    donnees: {}
  };
  champs.forEach(k => { t.donnees[k] = val(pre + k); });
  state.ci.enregistrees.unshift(t);
  sauvegarder();
  rendreTramesCi(outil);
  toast("Trame enregistrée.");
}

function chargerTrameCi(outil, id) {
  const t = state.ci.enregistrees.find(x => x.outil === outil && x.id === id);
  if (!t) return;
  const pre = prefixeCi(outil);
  champsCi(outil).forEach(k => { $(pre + k).value = t.donnees[k] || ""; });
  /* La trame chargée devient la feuille courante (clé ci) aussitôt. */
  if (outil === "swot") lireCiSwot(); else if (outil === "gw") lireCiGw(); else if (outil === "a5s") lireCiA5s(); else if (outil === "6m") lireCi6m(); else if (outil === "bs") lireCiBs(); else if (outil === "qq") lireCiQq(); else if (outil === "qr") lireCiQr(); else if (outil === "pareto") lireCiPareto(); else if (outil === "a3") lireCiA3(); else lireCi5p();
  toast("Trame chargée.");
}

function supprimerTrameCi(outil, id) {
  state.ci.enregistrees = state.ci.enregistrees.filter(t => !(t.outil === outil && t.id === id));
  sauvegarder();
  rendreTramesCi(outil);
  toast("Trame supprimée.");
}

/* Liste des trames enregistrées d'un outil sous les boutons de sa
   fenêtre : une ligne par trame (titre et date), un appui charge la
   trame dans les champs, le bouton la supprime. */
function rendreTramesCi(outil) {
  const cont = $(outil === "swot" ? "sw-trames" : outil === "gw" ? "gw-trames" : outil === "a5s" ? "a5s-trames" : outil === "6m" ? "sixm-trames" : outil === "bs" ? "bs-trames" : outil === "qq" ? "qq-trames" : outil === "qr" ? "qr-trames" : outil === "pareto" ? "pa-trames" : outil === "a3" ? "a3-trames" : "c5-trames");
  const liste = state.ci.enregistrees.filter(t => t.outil === outil);
  if (!liste.length) { cont.innerHTML = ""; return; }
  let h = '<p class="aide" style="margin:10px 0 6px">Trames enregistrées (un appui charge la trame) :</p>';
  for (const t of liste) {
    h += '<div class="ci-trame" data-id="' + esc(t.id) + '">' +
      '<span class="ci-trame-texte"><b>' + esc(t.titre) + "</b> <span class='ech'> · " + esc(fmtDate(t.date)) + "</span></span>" +
      '<button class="btn-sec" data-op="suppr" data-id="' + esc(t.id) + '">Supprimer</button></div>';
  }
  cont.innerHTML = h;
}

/* v1.0.33 : bouton « Effacer » de chaque feuille CI (5 pourquoi, SWOT,
   Gemba Walk, 6M depuis la v1.0.38, brainstorming depuis la v1.0.39,
   QQOQCP depuis la v1.0.43, audit 5S et QR/QC depuis la v1.0.44). Une
   confirmation interne s'affiche dès l'appui ; au bouton « Confirmer », tous les champs se vident (les
   selects retombent sur leur option vide) et le vidage est aussitôt
   relu par la fonction lire* de l'outil, donc sauvegardé : la feuille
   reste vierge à la réouverture. Les trames enregistrées de l'outil ne
   sont pas touchées. */
async function effacerCi(outil) {
  if (!(await confirmer("Effacer le formulaire", "Voulez-vous effacer le formulaire ?"))) return;
  const pre = prefixeCi(outil);
  champsCi(outil).forEach(k => { $(pre + k).value = ""; });
  if (outil === "swot") lireCiSwot(); else if (outil === "gw") lireCiGw(); else if (outil === "a5s") lireCiA5s(); else if (outil === "6m") lireCi6m(); else if (outil === "bs") lireCiBs(); else if (outil === "qq") lireCiQq(); else if (outil === "qr") lireCiQr(); else if (outil === "pareto") lireCiPareto(); else if (outil === "a3") lireCiA3(); else lireCi5p();
  toast("Formulaire effacé.");
}

/* ---------- Actions issues des outils CI (v1.0.84) ---------- */

/* Seules les feuilles portant un plan d'actions structuré sont converties.
   Le SWOT reste une matrice de réflexion et ne crée aucune action implicite. */
const CI_ACTIONS_OUTILS = [
  { id: "5p", nom: "5 pourquoi", champ: "action", titre: "probleme" },
  { id: "gw", nom: "Gemba Walk", champ: "plan", titre: "secteur" },
  { id: "6m", nom: "6M", champ: "plan", titre: "effet" },
  { id: "bs", nom: "Brainstorming", champ: "plan", titre: "theme" },
  { id: "qq", nom: "QQOQCP", champ: "plan", titre: "quoi" },
  { id: "a5s", nom: "Audit 5S", champ: "plan", titre: "zone" },
  { id: "qr", nom: "QR/QC", champ: "mesures", titre: "dommage" },
  { id: "pareto", nom: "Pareto", champ: "plan", titre: "theme" },
  { id: "a3", nom: "Feuille A3", champ: "actions", titre: "theme" }
];

function ciActionsLignes(texte) {
  return String(texte || "").split(/\r?\n/).map(l => l.trim()
    .replace(/^[-*•]\s+/, "")
    .replace(/^\d+[.)]\s+/, "")).filter(Boolean);
}

function ciActionsDate(texte) {
  const t = String(texte || "").trim();
  if (dateValide(t)) return t;
  const iso = /\b(\d{4}-\d{2}-\d{2})\b/.exec(t);
  if (iso && dateValide(iso[1])) return iso[1];
  const fr = /\b(\d{1,2})[\/\-.](\d{1,2})[\/\-.](\d{4})\b/.exec(t);
  if (!fr) return "";
  const candidate = fr[3] + "-" + fr[2].padStart(2, "0") + "-" + fr[1].padStart(2, "0");
  return dateValide(candidate) ? candidate : "";
}

function ciActionsHash(texte) {
  let h = 0x811c9dc5;
  const s = String(texte || "");
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 0x01000193);
  return (h >>> 0).toString(16).padStart(8, "0");
}

function ciActionsSourceTitre(def, donnees, trame) {
  if (trame && trame.titre) return String(trame.titre);
  const brut = String((donnees && donnees[def.titre]) || "").trim();
  return brut || def.nom;
}

/* Les feuilles vivantes et les trames enregistrées sont des sources
   distinctes. Une empreinte commune évite de recréer deux fois une même
   ligne lorsque le contenu est dupliqué entre les deux. */
function ciActionsSources() {
  const sources = [];
  const enregistrees = state.ci && Array.isArray(state.ci.enregistrees) ? state.ci.enregistrees : [];
  for (const def of CI_ACTIONS_OUTILS) {
    const donnees = state.ci && state.ci[def.id] ? state.ci[def.id] : {};
    const lignes = ciActionsLignes(donnees[def.champ]);
    if (lignes.length) sources.push({
      cle: def.id + ":courante", outil: def.id, nom: def.nom,
      titre: ciActionsSourceTitre(def, donnees, null), date: donnees.date || "",
      secteur: donnees.secteur || "", trameId: "", lignes: lignes
    });
    for (const t of enregistrees) {
      if (!t || t.outil !== def.id) continue;
      const d = t.donnees || {};
      const lignesTrame = ciActionsLignes(d[def.champ]);
      if (!lignesTrame.length) continue;
      sources.push({
        cle: def.id + ":" + t.id, outil: def.id, nom: def.nom,
        titre: ciActionsSourceTitre(def, d, t), date: t.date || "",
        secteur: d.secteur || "", trameId: t.id || "", lignes: lignesTrame
      });
    }
  }
  return sources;
}

function ciActionsEmpreinte(source, ligne) {
  return ciActionsHash(source.outil + "|" + source.titre + "|" + String(ligne).trim().toLowerCase());
}

function ciActionsExistante(source, index, empreinte) {
  return state.actions.find(a => a.sourceCi && (
    (a.sourceCi.cle === source.cle && Number(a.sourceCi.ligne) === index) ||
    a.sourceCi.empreinte === empreinte
  )) || null;
}

/* Lecture des formats documentés dans les feuilles CI. Les informations
   non convertibles restent dans les notes de l'action pour ne rien perdre. */
function ciActionsParser(ligne) {
  const nettoyee = String(ligne || "").trim();
  const parties = nettoyee.split(/[;\uFF1B]/).map(p => p.trim());
  let titre = nettoyee, resp = "", dateTexte = "", detail = "";
  if (parties.length >= 4) {
    detail = parties[0];
    titre = parties[1];
    resp = parties[2];
    dateTexte = parties.slice(3).join(" ");
  } else if (parties.length === 3) {
    titre = parties[0];
    resp = parties[1];
    dateTexte = parties[2];
  } else if (parties.length === 2) {
    titre = parties[0];
    if (ciActionsDate(parties[1])) dateTexte = parties[1];
    else resp = parties[1];
  }
  titre = String(titre || nettoyee).trim().slice(0, 120) || nettoyee.slice(0, 120);
  return { titre: titre, resp: String(resp || "").trim(), ech: ciActionsDate(dateTexte), dateTexte: String(dateTexte || "").trim(), detail: detail, ligne: nettoyee };
}

function ciActionsDuSource(source) {
  return source.lignes.map((ligne, i) => {
    const parse = ciActionsParser(ligne);
    const empreinte = ciActionsEmpreinte(source, ligne);
    return Object.assign(parse, {
      index: i + 1,
      empreinte: empreinte,
      existante: ciActionsExistante(source, i + 1, empreinte)
    });
  });
}

async function creerActionsDepuisCi(cle) {
  const source = ciActionsSources().find(s => s.cle === cle);
  if (!source) { toast("Source CI introuvable."); return; }
  const aCreer = ciActionsDuSource(source).filter(d => !d.existante);
  if (!aCreer.length) { toast("Toutes les actions de cette source sont déjà créées."); return; }
  const siteDefaut = val("ci-actions-site").trim();
  const projet = state.masterplan.find(p => p.id === val("ci-actions-projet")) || null;
  const ok = await confirmer("Créer les actions CI", aCreer.length + " action(s) sera(ont) créée(s) depuis « " + source.nom + " · " + source.titre + " ». Le site et le projet choisis seront appliqués. Continuer ?");
  if (!ok) return;
  let nombre = 0;
  for (const d of aCreer) {
    const notes = [
      "Source CI : " + source.nom + " (" + source.titre + ")" + (source.date ? " du " + fmtDate(source.date) : ""),
      "Ligne " + d.index + " : " + d.ligne
    ];
    if (d.detail) notes.push("Détail : " + d.detail);
    if (d.dateTexte && !d.ech) notes.push("Échéance CI à vérifier : " + d.dateTexte);
    if (projet) notes.push("Projet Masterplan : " + (projet.numero ? projet.numero + " " : "") + projet.titre);
    state.actions.push({
      id: uid(), titre: d.titre,
      site: siteDefaut || (projet && projet.site) || "",
      secteur: source.secteur || (projet ? projet.titre : ""),
      resp: d.resp, ech: d.ech, debut: "", statut: "a-faire", prio: false,
      notes: notes.join("\n"), cree: todayISO(), sousTaches: [], recurrence: "",
      archivee: false, dateArchive: "",
      sourceCi: {
        cle: source.cle, empreinte: d.empreinte, outil: source.outil, outilNom: source.nom,
        trameId: source.trameId, trameTitre: source.titre, date: source.date || "",
        ligne: d.index, projetId: projet ? projet.id : "", projet: projet ? projet.titre : ""
      }
    });
    nombre++;
  }
  sauvegarder();
  renduComplet();
  toast(nombre + " action(s) CI créée(s).");
}

function badgeSourceCi(a) {
  if (!a || !a.sourceCi || !a.sourceCi.outilNom) return "";
  const projet = a.sourceCi.projet ? " · Projet : " + a.sourceCi.projet : "";
  return '<span class="badge ci-source" title="' + esc("Issue de " + a.sourceCi.outilNom + projet) + '">CI · ' + esc(a.sourceCi.outilNom) + "</span>";
}

function rendreCiActions() {
  const cont = $("ci-actions-liste");
  if (!cont) return;
  const select = $("ci-actions-projet");
  if (select) {
    const precedent = select.value;
    select.innerHTML = '<option value="">Aucun projet</option>' + state.masterplan.map(p => '<option value="' + esc(p.id) + '">' + esc((p.numero ? p.numero + " · " : "") + p.titre) + "</option>").join("");
    select.value = state.masterplan.some(p => p.id === precedent) ? precedent : "";
  }
  const sources = ciActionsSources();
  const liees = state.actions.filter(a => a.sourceCi);
  let h = "";
  for (const source of sources) {
    const lignes = ciActionsDuSource(source);
    const restantes = lignes.filter(d => !d.existante).length;
    const deja = lignes.length - restantes;
    h += '<div class="ci-source" data-source-ci="' + esc(source.cle) + '">';
    h += '<div class="ci-source-titre"><b>' + esc(source.nom + " · " + source.titre) + '</b><span class="aide">' + lignes.length + " ligne(s) · " + deja + " déjà liée(s)</span></div>";
    h += '<button class="btn-sec" data-op="creer-actions-ci" data-cle="' + esc(source.cle) + '"' + (restantes ? "" : " disabled") + '>' + (restantes ? "Créer " + restantes + " action" + (restantes > 1 ? "s" : "") : "Actions déjà créées") + "</button></div>";
  }
  if (liees.length) {
    h += '<h4 class="ci-actions-suivi-titre">Suivi des actions CI</h4>';
    h += liees.map(a => {
      const statut = a.statut === "fait" || a.statut === "annule" ? "Archivée" : STATUTS[a.statut] || a.statut || "À faire";
      return '<div class="ci-action-liee" data-action-ci="' + esc(a.id) + '"><span><b>' + esc(a.titre) + '</b><span class="aide">' + esc(a.sourceCi.outilNom || "CI") + (a.sourceCi.projet ? " · " + esc(a.sourceCi.projet) : "") + '</span></span><span class="badge ' + esc(a.statut || "a-faire") + '">' + esc(statut) + '</span><button class="btn-sec" data-op="ouvrir-action-ci" data-id="' + esc(a.id) + '">Ouvrir</button></div>';
    }).join("");
  }
  cont.innerHTML = h || '<div class="vue-vide"><b>Aucun plan d\'actions CI à convertir</b>Renseignez une ligne de plan dans une feuille CI pour créer une action suivie.</div>';
}

/* ---------- Fenêtre Réglages ---------- */

function ouvrirReglages() {
  remplirChampsGh();
  remplirChampsIa();
  rendreSitesCouleurs();
  $("apropos").textContent = APP + " · version " + APPV + " · application web progressive.";
  $("modal-reglages").classList.add("open");
}
function fermerReglages() {
  lireChampsGh();
  lireChampsIa();
  majNavIa();
  majIaMsg();
  initialiserConseilIa();
  $("modal-reglages").classList.remove("open");
}

/* ---------- Carte « Mise à jour effectuée » ---------- */

async function majCarte() {
  let cible = "nouvelle version";
  let notes = "Rechargez l'application pour appliquer la mise à jour.";
  try {
    const r = await fetch("sw.js?v=" + Date.now());
    const t = await r.text();
    const cache = /CACHE\s*=\s*"([^"]+)"/.exec(t);
    if (cache) { const v = /([0-9]+\.[0-9]+\.[0-9]+)/.exec(cache[1]); if (v) cible = v[1]; }
    const nt = /NOTES\s*=\s*"([^"]*)"/.exec(t);
    if (nt) notes = nt[1];
  } catch (e) { /* hors ligne : texte de repli */ }
  $("upFrom").textContent = APPV;
  $("upTo").textContent = cible;
  $("upNotes").textContent = notes;
  $("upCard").style.display = "flex";
}

/* ---------- Branchement des événements ---------- */

function boutonListe(e) {
  const b = e.target.closest ? e.target.closest("button[data-op]") : null;
  return b;
}

/* v1.0.15 : case de sous-tâche cliquée sur une fiche (délégation), sinon
   null ; la case porte l'identifiant de l'action et le rang de l'étape. */
function sousTacheCliquee(e) {
  return e.target.closest ? e.target.closest("[data-soustache]") : null;
}

/* v1.0.24 : appui sur une fiche cliquable (vues Aujourd'hui, Actions et
   Réunions) hors bouton, sélecteur et case de sous-tâche : la fiche
   concernée est renvoyée, sinon null. */
function carteCliquee(e) {
  if (!e.target || !e.target.closest) return null;
  if (e.target.closest("button, select, .case")) return null;
  return e.target.closest(".carte.cliquable");
}

function brancherEvenements() {
  $("btn-reglages").onclick = ouvrirReglages;
  $("btn-fermer-reglages").onclick = fermerReglages;
  $("modal-reglages").addEventListener("click", e => { if (e.target.id === "modal-reglages") fermerReglages(); });

  /* v1.0.6 : carte « Couleurs des sites » : la pastille suit en direct le
     color-picker (les vues sont rafraîichies sans toucher à la carte en
     cours d'utilisation), la validation (change) referme le cycle :
     normalisation de la carte, enregistrement déjà fait, toast. */
  $("sites-couleurs").addEventListener("input", e => {
    const inp = e.target;
    if (!inp || inp.type !== "color" || !inp.dataset.site) return;
    if (!majCouleurSite(inp.dataset.site, inp.value)) return;
    renduAccueil();
    renduActions();
    rendreGantt();
    rendreKanban();
    renduReunions();
  });
  $("sites-couleurs").addEventListener("change", e => {
    const inp = e.target;
    if (!inp || inp.type !== "color" || !inp.dataset.site) return;
    if (!majCouleurSite(inp.dataset.site, inp.value)) return;
    rendreSitesCouleurs();
    toast("Couleur du site « " + inp.dataset.site + " » enregistrée.");
  });

  document.addEventListener("keydown", e => {
    if (e.key !== "Escape") return;
    if (confirmReso) { cloturerConfirm(false); return; }
    if ($("modal-notifications").classList.contains("open")) { fermerNotifications(); return; }
    for (const id of ["modal-action", "modal-reunion", "modal-kpi", "modal-mp", "modal-ci-5p", "modal-ci-swot", "modal-ci-gw", "modal-ci-6m", "modal-ci-bs", "modal-ci-qq", "modal-ci-a5s", "modal-ci-qr", "modal-ci-pareto", "modal-ci-a3"]) {
      const m = $(id);
      if (m.classList.contains("open")) { if (id === "modal-action") { actionId = null; actionSourceReunion = null; } if (id === "modal-reunion") reunionId = null; if (id === "modal-kpi") { kpiId = null; kpiMesureOrig = null; } if (id === "modal-mp") mpId = null; m.classList.remove("open"); return; }
    }
    if ($("modal-reglages").classList.contains("open")) fermerReglages();
  });

  for (const b of document.querySelectorAll("#choix-theme button")) {
    b.onclick = () => { themeMode = b.dataset.themePref; localStorage.setItem(THEME_KEY, themeMode); appliquerTheme(); };
  }
  const mq = window.matchMedia("(prefers-color-scheme: light)");
  mq.addEventListener("change", () => { if (themeMode === "system") appliquerTheme(); });

  /* v1.0.65 : sélecteur rapide de thème de la barre supérieure. */
  $("btn-theme-rapid").onclick = () => {
    const clair = document.documentElement.getAttribute("data-theme") === "light";
    themeMode = clair ? "dark" : "light";
    localStorage.setItem(THEME_KEY, themeMode);
    appliquerTheme();
  };
  /* v1.0.76 : la cloche ouvre la centrale de notifications au lieu
     d'un message temporaire. */
  $("btn-notifications").onclick = ouvrirNotifications;
  $("btn-fermer-notifications").onclick = fermerNotifications;
  $("btn-fermer-notifications-haut").onclick = fermerNotifications;
  $("modal-notifications").addEventListener("click", e => { if (e.target.id === "modal-notifications") fermerNotifications(); });
  $("notifications-liste").addEventListener("click", e => {
    const bouton = e.target.closest ? e.target.closest(".notification-item") : null;
    if (!bouton) return;
    const id = bouton.getAttribute("data-id");
    fermerNotifications();
    ouvrirAction(id);
  });

  $("btn-ia-tester").onclick = iaTester;
  $("ia-fournisseur").addEventListener("change", lireChampsIa);
  $("ia-cle").addEventListener("change", lireChampsIa);

  $("btn-export").onclick = exporterSauvegarde;
  $("btn-import-btn").onclick = () => $("btn-import").click();
  $("btn-import").addEventListener("change", ev => {
    const f = ev.target.files && ev.target.files[0];
    if (!f) return;
    const rd = new FileReader();
    rd.onload = () => { try { importerSauvegarde(String(rd.result)); } catch (e) { toast("Lecture du fichier impossible."); } ev.target.value = ""; };
    rd.readAsText(f);
  });

  $("btn-gh-envoyer").onclick = () => ghEnvoyer(false);
  $("btn-gh-recuperer").onclick = () => ghRecuperer(false);
  $("btn-sync-backup").onclick = sauvegarderSecuriteManuelle;
  $("btn-sync-restore").onclick = restaurerSauvegardeSecurite;
  for (const id of ["gh-proprio", "gh-depot", "gh-fichier", "gh-jeton", "gh-auto", "gh-sauvegarde-auto"]) {
    $(id).addEventListener("change", lireChampsGh);
  }

  $("btn-raz").onclick = async () => {
    if (!(await confirmer("Effacer toutes les données", "Toutes les données et réglages de cet appareil seront définitivement effacés. Continuer ?"))) return;
    localStorage.removeItem(DATA_KEY);
    localStorage.removeItem(NAV_KEY);
    localStorage.removeItem(GH_KEY);
    localStorage.removeItem(CONSEIL_IA_KEY);
    localStorage.removeItem(SYNC_BACKUP_KEY);
    etatDepuis(null);
    sauvegarder();
    renduComplet();
    toast("Données effacées.");
  };

  $("confirm-ok").onclick = () => cloturerConfirm(true);
  $("confirm-annuler").onclick = () => cloturerConfirm(false);
  $("modal-confirm").addEventListener("click", e => { if (e.target.id === "modal-confirm") cloturerConfirm(false); });

  for (const b of document.querySelectorAll("nav button")) {
    if (!b.title) b.title = b.getAttribute("aria-label") || "";
    b.onclick = () => showVue(b.dataset.vue);
  }

  /* v1.0.82 : activation clavier des cartes et lignes cliquables. */
  document.addEventListener("keydown", e => {
    if (e.key !== "Enter" && e.key !== " ") return;
    const cible = e.target && e.target.closest ? e.target.closest('[role="button"][tabindex="0"]') : null;
    if (!cible || (e.target.closest && e.target.closest("button, select, input, textarea, a"))) return;
    e.preventDefault();
    cible.click();
  });

  /* v1.0.65 : recherche globale ; la saisie reste synchronisée avec le
     filtre de la vue Actions et la touche Entrée ouvre cette vue. */
  $("global-search").addEventListener("input", e => { $("act-f-texte").value = e.target.value; });
  $("global-search").addEventListener("keydown", e => {
    if (e.key !== "Enter") return;
    e.preventDefault();
    $("act-f-texte").value = e.target.value;
    renduActions();
    showVue("actions", { restaurer: false });
  });

  $("acc-ajout").onclick = () => ouvrirAction(null);
  $("act-ajout").onclick = () => ouvrirAction(null);
  $("gantt-ajout").onclick = () => ouvrirAction(null);
  $("kanban-ajout").onclick = () => ouvrirAction(null);
  $("reu-ajout").onclick = () => ouvrirReunion(null);
  $("kpi-ajout").onclick = () => ouvrirKpi(null);
  /* v1.0.16 : vue Masterplan : projets du maître plan CI. */
  $("mp-ajout").onclick = () => ouvrirMp(null);
  /* v1.0.24 : export Excel du maître plan. */
  $("mp-export").onclick = exporterMasterplan;

  /* v1.0.24 : appui sur une fiche hors boutons, sélecteurs et cases : la
     fenêtre de modification s'ouvre (vues Aujourd'hui et Actions). */
  $("acc-prios").addEventListener("click", async e => {
    const st = sousTacheCliquee(e);
    if (st) { basculerSousTache(st.dataset.id, Number(st.dataset.soustache)); return; }
    const b = boutonListe(e);
    if (!b) { const c = carteCliquee(e); if (c) ouvrirAction(c.getAttribute("data-id")); return; }
    if (b.dataset.op === "edit") ouvrirAction(b.dataset.id);
    else if (b.dataset.op === "fait") basculerFait(b.dataset.id);
    else if (b.dataset.op === "prio") basculerPrio(b.dataset.id);
    else if (b.dataset.op === "archiver") archiverAction(b.dataset.id);
    else if (b.dataset.op === "suppr") supprimerAction(b.dataset.id);
  });
  $("acc-echs").addEventListener("click", async e => {
    const st = sousTacheCliquee(e);
    if (st) { basculerSousTache(st.dataset.id, Number(st.dataset.soustache)); return; }
    const b = boutonListe(e);
    if (!b) { const c = carteCliquee(e); if (c) ouvrirAction(c.getAttribute("data-id")); return; }
    if (b.dataset.op === "edit") ouvrirAction(b.dataset.id);
    else if (b.dataset.op === "fait") basculerFait(b.dataset.id);
    else if (b.dataset.op === "prio") basculerPrio(b.dataset.id);
    else if (b.dataset.op === "archiver") archiverAction(b.dataset.id);
    else if (b.dataset.op === "suppr") supprimerAction(b.dataset.id);
  });
  $("act-liste").addEventListener("click", async e => {
    const st = sousTacheCliquee(e);
    if (st) { basculerSousTache(st.dataset.id, Number(st.dataset.soustache)); return; }
    const b = boutonListe(e);
    if (!b) { const c = carteCliquee(e); if (c) ouvrirAction(c.getAttribute("data-id")); return; }
    if (b.dataset.op === "edit") ouvrirAction(b.dataset.id);
    else if (b.dataset.op === "fait") basculerFait(b.dataset.id);
    else if (b.dataset.op === "prio") basculerPrio(b.dataset.id);
    else if (b.dataset.op === "archiver") archiverAction(b.dataset.id);
    else if (b.dataset.op === "suppr") supprimerAction(b.dataset.id);
  });
  /* v1.0.60 : la section Prochaines échéances suit exactement les
     interactions des fiches des vues Aujourd'hui (ouverture de la
     fiche, soldation, priorité, archivage, suppression). */
  $("acc-a-venir").addEventListener("click", async e => {
    const st = sousTacheCliquee(e);
    if (st) { basculerSousTache(st.dataset.id, Number(st.dataset.soustache)); return; }
    const b = boutonListe(e);
    if (!b) { const c = carteCliquee(e); if (c) ouvrirAction(c.getAttribute("data-id")); return; }
    if (b.dataset.op === "edit") ouvrirAction(b.dataset.id);
    else if (b.dataset.op === "fait") basculerFait(b.dataset.id);
    else if (b.dataset.op === "prio") basculerPrio(b.dataset.id);
    else if (b.dataset.op === "archiver") archiverAction(b.dataset.id);
    else if (b.dataset.op === "suppr") supprimerAction(b.dataset.id);
  });
  /* v1.0.89 : une ligne de charge par responsable ouvre les actions
     ouvertes de cette personne, sans conserver les anciens filtres. */
  $("acc-responsables").addEventListener("click", e => {
    const bouton = e.target.closest ? e.target.closest("button[data-resp]") : null;
    if (!bouton) return;
    const resp = bouton.getAttribute("data-resp");
    $("act-f-statut").value = "ouvertes";
    $("act-f-site").value = "";
    $("act-f-resp").value = resp;
    $("act-f-texte").value = "";
    renduActions();
    memoriserFiltresVue("actions");
    showVue("actions", { restaurer: false });
  });
  /* v1.0.14 : le sélecteur de statut des fiches actives est délégué aux
     conteneurs qui les rendent (v1.0.60 : prochaines échéances ajoutée). */
  for (const id of ["acc-prios", "acc-echs", "acc-a-venir", "act-liste"]) {
    $(id).addEventListener("change", e => {
      if (!e.target.matches || !e.target.matches('select[data-op="statut"]')) return;
      changerStatut(e.target.dataset.id, e.target.value);
    });
  }
  /* v1.0.9 : vue Archive : fiche consultable, modifiable, restaurable ou
     supprimable ; recherche, tri et filtre par site en direct. */
  $("arch-liste").addEventListener("click", async e => {
    const st = sousTacheCliquee(e);
    if (st) { basculerSousTache(st.dataset.id, Number(st.dataset.soustache)); return; }
    const b = boutonListe(e);
    if (!b) return;
    if (b.dataset.op === "edit") ouvrirAction(b.dataset.id);
    /* v1.0.18 : « Rouvrir » d'une action soldée archivée. */
    else if (b.dataset.op === "fait") basculerFait(b.dataset.id);
    else if (b.dataset.op === "restaurer") restaurerAction(b.dataset.id);
    else if (b.dataset.op === "suppr") supprimerAction(b.dataset.id);
  });
  for (const id of ["arch-f-tri", "arch-f-site"]) $(id).addEventListener("change", renduArchives);
  $("arch-f-texte").addEventListener("input", renduArchives);
  /* v1.0.5 : un appui sur une ligne du Gantt ouvre la modification. */
  $("gantt").addEventListener("click", e => {
    const ligne = e.target.closest ? e.target.closest(".gantt-ligne") : null;
    if (ligne) ouvrirAction(ligne.getAttribute("data-id"));
  });
  /* v1.0.5 : planche du Kanban (appui bref, glissement, appui long). */
  brancherKanban();
  /* v1.0.24 : la liste des comptes rendus est compressée : un appui sur
     une ligne ouvre la fenêtre (modifier, supprimer, créer une action). */
  $("reu-liste").addEventListener("click", async e => {
    const b = boutonListe(e);
    if (!b) { const c = carteCliquee(e); if (c) ouvrirReunion(c.getAttribute("data-id")); return; }
    if (b.dataset.op === "action") actionDepuisReunion(b.dataset.id);
    else if (b.dataset.op === "edit") ouvrirReunion(b.dataset.id);
    else if (b.dataset.op === "suppr") supprimerReunion(b.dataset.id);
  });
  /* v1.0.50 : la tuile d'une mesure (data-op="mesure") ouvre la
     fenêtre de l'indicateur avec cette mesure préremplie.
     v1.0.51 : le bouton « Ajouter valeur » (data-op="valeur") ouvre
     la fenêtre préremplie à la date du jour, valeur vide.
     v1.0.52 : les flèches (data-op="monter" / "descendre") échangent
     la famille d'indicateurs avec sa voisine, l'ordre est enregistré. */
  $("kpi-liste").addEventListener("click", async e => {
    const b = boutonListe(e);
    if (!b) return;
    if (b.dataset.op === "monter") deplacerKpi(b.dataset.id, -1);
    else if (b.dataset.op === "descendre") deplacerKpi(b.dataset.id, 1);
    else if (b.dataset.op === "valeur") ouvrirKpi(b.dataset.id);
    else if (b.dataset.op === "suppr") supprimerKpi(b.dataset.id);
    else if (b.dataset.op === "mesure") ouvrirKpi(b.dataset.id, b.dataset.date);
  });
  /* v1.0.48 : la ligne du projet est cliquable (la colonne Actions a
     disparu) : un appui ouvre la fenêtre du projet, où le modifier ou
     le supprimer ; les boutons éventuels restent exclus. */
  $("mp-tableau").addEventListener("click", e => {
    if (!e.target || !e.target.closest) return;
    if (e.target.closest("button, select, input, a")) return;
    const tr = e.target.closest("tr[data-mp]");
    if (tr) ouvrirMp(tr.dataset.mp);
  });

  $("f-a-enregistrer").onclick = enregistrerAction;
  $("f-a-annuler").onclick = fermerAction;
  $("f-a-supprimer").onclick = () => { const id = actionId; fermerAction(); supprimerAction(id); };
  /* v1.0.87 : choix de la décision d'origine et lien inverse dans le
     compte rendu. */
  $("f-a-source-decision").addEventListener("change", e => {
    if (!actionSourceReunion) return;
    const r = state.reunions.find(x => x.id === actionSourceReunion.id);
    if (!r) return;
    const source = sourceReunionDepuis(r, Number(e.target.value));
    if (!source) return;
    actionSourceReunion = source;
    $("f-a-titre").value = (source.decision || "").slice(0, 120);
    $("f-a-notes").value = notesDepuisReunion(r, source.decisionIndex);
  });
  $("f-a-ouvrir-reunion").onclick = () => {
    const id = actionSourceReunion && actionSourceReunion.id;
    if (!id) return;
    if (!state.reunions.some(r => r.id === id)) { toast("Le compte rendu d'origine n'est plus disponible."); return; }
    fermerAction();
    ouvrirReunion(id);
  };
  $("f-r-actions-liees").addEventListener("click", e => {
    const b = e.target.closest ? e.target.closest("[data-action-liee]") : null;
    if (b) ouvrirAction(b.getAttribute("data-action-liee"));
  });
  $("f-r-enregistrer").onclick = enregistrerReunion;
  $("f-r-annuler").onclick = fermerReunion;
  $("f-r-supprimer").onclick = () => { const id = reunionId; fermerReunion(); supprimerReunion(id); };
  /* v1.0.24 : retranscription IA du compte rendu et création d'action
     depuis la fenêtre de réunion ; depuis la v1.0.47, le bouton lit les
     champs en cours et ouvre la fenêtre d'action par-dessus. */
  $("f-r-retranscrire").onclick = retranscrireReunion;
  $("f-r-pdf").onclick = exporterReunionPdf;
  $("f-r-action").onclick = actionDepuisFenetreReunion;
  $("f-k-enregistrer").onclick = enregistrerKpi;
  $("f-k-annuler").onclick = fermerKpi;
  $("f-k-supprimer").onclick = () => { const id = kpiId; fermerKpi(); supprimerKpi(id); };
  $("f-mp-enregistrer").onclick = enregistrerMp;
  $("f-mp-annuler").onclick = fermerMp;
  $("f-mp-supprimer").onclick = () => { const id = mpId; fermerMp(); supprimerMp(id); };
  /* v1.0.21 : outil CI « 5 pourquoi » : la tuile ouvre la feuille, la
     copie reprend les champs renseignés, clic hors contenu et Échap
     referment sans rien effacer. */
  $("ci-5p").onclick = ouvrirCi5p;
  $("f-5p-copier").onclick = copierCi5p;
  $("f-5p-fermer").onclick = fermerCi5p;
  $("modal-ci-5p").addEventListener("click", e => { if (e.target.id === "modal-ci-5p") fermerCi5p(); });
  /* v1.0.22 : outil CI « SWOT » : la tuile ouvre la matrice, la copie
     reprend le périmètre et les quadrants renseignés, clic hors
     contenu et Échap referment sans rien effacer. */
  $("ci-swot").onclick = ouvrirCiSwot;
  $("f-sw-copier").onclick = copierCiSwot;
  $("f-sw-fermer").onclick = fermerCiSwot;
  $("modal-ci-swot").addEventListener("click", e => { if (e.target.id === "modal-ci-swot") fermerCiSwot(); });
  /* v1.0.23 : les feuilles des outils CI sont sauvegardées à chaque
     saisie (clé ci des données) et restaurées à l'ouverture de
     l'outil. */
  for (const k of CI_5P_CHAMPS) $("f-5p-" + k).addEventListener("input", lireCi5p);
  for (const k of CI_SWOT_CHAMPS) $("f-sw-" + k).addEventListener("input", lireCiSwot);
  /* v1.0.24 : trames enregistrées : bouton d'enregistrement, appui sur
     une ligne pour la charger, bouton de suppression par ligne. */
  $("f-5p-enregistrer").onclick = () => enregistrerTrameCi("5p");
  $("f-sw-enregistrer").onclick = () => enregistrerTrameCi("swot");
  $("c5-trames").addEventListener("click", e => {
    const b = boutonListe(e);
    if (b && b.dataset.op === "suppr") { supprimerTrameCi("5p", b.dataset.id); return; }
    const ligne = e.target.closest ? e.target.closest(".ci-trame") : null;
    if (ligne) chargerTrameCi("5p", ligne.getAttribute("data-id"));
  });
  $("sw-trames").addEventListener("click", e => {
    const b = boutonListe(e);
    if (b && b.dataset.op === "suppr") { supprimerTrameCi("swot", b.dataset.id); return; }
    const ligne = e.target.closest ? e.target.closest(".ci-trame") : null;
    if (ligne) chargerTrameCi("swot", ligne.getAttribute("data-id"));
  });
  /* v1.0.32 : outil CI « Gemba Walk » : la grille est posée dans la
     fenêtre, la tuile l'ouvre, la copie reprend les champs renseignés,
     clic hors contenu et Échap referment sans rien effacer. */
  rendreGrilleGw();
  $("ci-gw").onclick = ouvrirCiGw;
  $("f-gw-copier").onclick = copierCiGw;
  $("f-gw-fermer").onclick = fermerCiGw;
  $("modal-ci-gw").addEventListener("click", e => { if (e.target.id === "modal-ci-gw") fermerCiGw(); });
  for (const k of CI_GW_CHAMPS) $("f-gw-" + k).addEventListener("input", lireCiGw);
  $("f-gw-enregistrer").onclick = () => enregistrerTrameCi("gw");
  $("gw-trames").addEventListener("click", e => {
    const b = boutonListe(e);
    if (b && b.dataset.op === "suppr") { supprimerTrameCi("gw", b.dataset.id); return; }
    const ligne = e.target.closest ? e.target.closest(".ci-trame") : null;
    if (ligne) chargerTrameCi("gw", ligne.getAttribute("data-id"));
  });
  /* v1.0.33 : bouton « Effacer » des trois feuilles CI, avec
     confirmation interne avant le vidage. */
  $("f-5p-effacer").onclick = () => effacerCi("5p");
  $("f-sw-effacer").onclick = () => effacerCi("swot");
  $("f-gw-effacer").onclick = () => effacerCi("gw");
  /* v1.0.38 : outil CI « 6M » : la tuile ouvre le diagramme des
     causes, la copie reprend l'effet, les familles renseignées et
     le plan d'actions, clic hors contenu et Échap referment sans
     rien effacer. */
  $("ci-6m").onclick = ouvrirCi6m;
  $("f-6m-copier").onclick = copierCi6m;
  $("f-6m-fermer").onclick = fermerCi6m;
  $("modal-ci-6m").addEventListener("click", e => { if (e.target.id === "modal-ci-6m") fermerCi6m(); });
  for (const k of CI_6M_CHAMPS) $("f-6m-" + k).addEventListener("input", lireCi6m);
  $("f-6m-enregistrer").onclick = () => enregistrerTrameCi("6m");
  $("sixm-trames").addEventListener("click", e => {
    const b = boutonListe(e);
    if (b && b.dataset.op === "suppr") { supprimerTrameCi("6m", b.dataset.id); return; }
    const ligne = e.target.closest ? e.target.closest(".ci-trame") : null;
    if (ligne) chargerTrameCi("6m", ligne.getAttribute("data-id"));
  });
  $("f-6m-effacer").onclick = () => effacerCi("6m");

  /* v1.0.39 : outil CI « brainstorming » : la tuile ouvre la production
     d'idées, la copie reprend le thème, les idées émises et retenues
     et le plan d'actions, clic hors contenu et Échap referment sans
     rien effacer. */
  $("ci-bs").onclick = ouvrirCiBs;
  $("f-bs-copier").onclick = copierCiBs;
  $("f-bs-fermer").onclick = fermerCiBs;
  $("modal-ci-bs").addEventListener("click", e => { if (e.target.id === "modal-ci-bs") fermerCiBs(); });
  for (const k of CI_BS_CHAMPS) $("f-bs-" + k).addEventListener("input", lireCiBs);
  $("f-bs-enregistrer").onclick = () => enregistrerTrameCi("bs");
  $("bs-trames").addEventListener("click", e => {
    const b = boutonListe(e);
    if (b && b.dataset.op === "suppr") { supprimerTrameCi("bs", b.dataset.id); return; }
    const ligne = e.target.closest ? e.target.closest(".ci-trame") : null;
    if (ligne) chargerTrameCi("bs", ligne.getAttribute("data-id"));
  });
  $("f-bs-effacer").onclick = () => effacerCi("bs");

  /* v1.0.43 : outil CI « QQOQCP » : la tuile ouvre le cadrage du
     problème, la copie reprend les six questions et le plan
     d'actions, clic hors contenu et Échap referment sans
     rien effacer. */
  $("ci-qq").onclick = ouvrirCiQq;
  $("f-qq-copier").onclick = copierCiQq;
  $("f-qq-fermer").onclick = fermerCiQq;
  $("modal-ci-qq").addEventListener("click", e => { if (e.target.id === "modal-ci-qq") fermerCiQq(); });
  for (const k of CI_QQ_CHAMPS) $("f-qq-" + k).addEventListener("input", lireCiQq);
  $("f-qq-enregistrer").onclick = () => enregistrerTrameCi("qq");
  $("qq-trames").addEventListener("click", e => {
    const b = boutonListe(e);
    if (b && b.dataset.op === "suppr") { supprimerTrameCi("qq", b.dataset.id); return; }
    const ligne = e.target.closest ? e.target.closest(".ci-trame") : null;
    if (ligne) chargerTrameCi("qq", ligne.getAttribute("data-id"));
  });
  $("f-qq-effacer").onclick = () => effacerCi("qq");

  /* v1.0.44 : outil CI « audit 5S » : la grille est posée dans la
     fenêtre, le score global suit chaque évaluation, la copie
     reprend l'en-tête, la grille, le score et le plan d'actions,
     clic hors contenu et Échap referment sans rien effacer. */
  rendreGrilleA5s();
  $("ci-a5s").onclick = ouvrirCiA5s;
  $("f-a5s-copier").onclick = copierCiA5s;
  $("f-a5s-fermer").onclick = fermerCiA5s;
  $("modal-ci-a5s").addEventListener("click", e => { if (e.target.id === "modal-ci-a5s") fermerCiA5s(); });
  for (const k of CI_A5S_CHAMPS) $("f-a5s-" + k).addEventListener("input", lireCiA5s);
  $("f-a5s-enregistrer").onclick = () => enregistrerTrameCi("a5s");
  $("a5s-trames").addEventListener("click", e => {
    const b = boutonListe(e);
    if (b && b.dataset.op === "suppr") { supprimerTrameCi("a5s", b.dataset.id); return; }
    const ligne = e.target.closest ? e.target.closest(".ci-trame") : null;
    if (ligne) chargerTrameCi("a5s", ligne.getAttribute("data-id"));
  });
  $("f-a5s-effacer").onclick = () => effacerCi("a5s");

  /* v1.0.44 : outil CI « QR/QC » : la tuile ouvre la résolution en
     quatre étapes, la copie reprend le dommage, les causes, les
     contre-mesures et le suivi, clic hors contenu et Échap
     referment sans rien effacer. */
  $("ci-qr").onclick = ouvrirCiQr;
  $("f-qr-copier").onclick = copierCiQr;
  $("f-qr-fermer").onclick = fermerCiQr;
  $("modal-ci-qr").addEventListener("click", e => { if (e.target.id === "modal-ci-qr") fermerCiQr(); });
  for (const k of CI_QR_CHAMPS) $("f-qr-" + k).addEventListener("input", lireCiQr);
  $("f-qr-enregistrer").onclick = () => enregistrerTrameCi("qr");
  $("qr-trames").addEventListener("click", e => {
    const b = boutonListe(e);
    if (b && b.dataset.op === "suppr") { supprimerTrameCi("qr", b.dataset.id); return; }
    const ligne = e.target.closest ? e.target.closest(".ci-trame") : null;
    if (ligne) chargerTrameCi("qr", ligne.getAttribute("data-id"));
  });
  $("f-qr-effacer").onclick = () => effacerCi("qr");

  /* v1.0.55 : outil CI « Pareto » : la tuile ouvre le classement des
     causes, le diagramme se rafraîchit à chaque frappe, la copie
     reprend le classement et la classe A, le chargement d'une trame
     rafraîchit aussi le diagramme, l'effacement le vide après
     confirmation, clic hors contenu et Échap referment sans rien
     effacer. */
  $("ci-pareto").onclick = ouvrirCiPareto;
  $("f-pa-copier").onclick = copierCiPareto;
  $("f-pa-fermer").onclick = fermerCiPareto;
  $("modal-ci-pareto").addEventListener("click", e => { if (e.target.id === "modal-ci-pareto") fermerCiPareto(); });
  for (const k of CI_PARETO_CHAMPS) $("f-pa-" + k).addEventListener("input", () => { lireCiPareto(); rendrePareto(); });
  $("f-pa-enregistrer").onclick = () => enregistrerTrameCi("pareto");
  $("pa-trames").addEventListener("click", e => {
    const b = boutonListe(e);
    if (b && b.dataset.op === "suppr") { supprimerTrameCi("pareto", b.dataset.id); return; }
    const ligne = e.target.closest ? e.target.closest(".ci-trame") : null;
    if (ligne) { chargerTrameCi("pareto", ligne.getAttribute("data-id")); rendrePareto(); }
  });
  $("f-pa-effacer").onclick = async () => { await effacerCi("pareto"); rendrePareto(); };

  /* v1.0.56 : outil CI « feuille A3 » : la tuile ouvre la résolution
     de problème en une page, la copie reprend les sept sections,
     clic hors contenu et Échap referment sans rien effacer. */
  $("ci-a3").onclick = ouvrirCiA3;
  $("f-a3-copier").onclick = copierCiA3;
  $("f-a3-fermer").onclick = fermerCiA3;
  $("modal-ci-a3").addEventListener("click", e => { if (e.target.id === "modal-ci-a3") fermerCiA3(); });
  for (const k of CI_A3_CHAMPS) $("f-a3-" + k).addEventListener("input", lireCiA3);
  $("f-a3-enregistrer").onclick = () => enregistrerTrameCi("a3");
  $("a3-trames").addEventListener("click", e => {
    const b = boutonListe(e);
    if (b && b.dataset.op === "suppr") { supprimerTrameCi("a3", b.dataset.id); return; }
    const ligne = e.target.closest ? e.target.closest(".ci-trame") : null;
    if (ligne) chargerTrameCi("a3", ligne.getAttribute("data-id"));
  });
  $("f-a3-effacer").onclick = () => effacerCi("a3");
  /* v1.0.59 : export PDF des dix feuilles des outils CI : le bouton
     « PDF » de chaque fenêtre (entre Copier et Enregistrer) exporte
     les champs en cours, enregistrés ou non, en fichier PDF généré
     par l'application ; garde sur feuille vide. */
  $("f-5p-pdf").onclick = () => exporterCiPdf("5p");
  $("f-sw-pdf").onclick = () => exporterCiPdf("swot");
  $("f-gw-pdf").onclick = () => exporterCiPdf("gw");
  $("f-6m-pdf").onclick = () => exporterCiPdf("6m");
  $("f-bs-pdf").onclick = () => exporterCiPdf("bs");
  $("f-qq-pdf").onclick = () => exporterCiPdf("qq");
  $("f-a5s-pdf").onclick = () => exporterCiPdf("a5s");
  $("f-qr-pdf").onclick = () => exporterCiPdf("qr");
  $("f-pa-pdf").onclick = () => exporterCiPdf("pareto");
  $("f-a3-pdf").onclick = () => exporterCiPdf("a3");
  $("modal-mp").addEventListener("click", e => { if (e.target.id === "modal-mp") fermerMp(); });

  /* v1.0.84 : conversion et suivi des actions issues des feuilles CI. */
  $("ci-actions-liste").addEventListener("click", async e => {
    const b = boutonListe(e);
    if (!b) return;
    if (b.dataset.op === "creer-actions-ci") await creerActionsDepuisCi(b.dataset.cle);
    else if (b.dataset.op === "ouvrir-action-ci") ouvrirAction(b.dataset.id);
  });

  for (const id of ["act-f-statut", "act-f-site", "act-f-resp"]) $(id).addEventListener("change", () => {
    renduActions();
    memoriserFiltresVue("actions");
  });
  $("act-f-texte").addEventListener("input", () => {
    renduActions();
    memoriserFiltresVue("actions");
  });
  $("reu-f-site").addEventListener("change", () => {
    renduReunions();
    memoriserFiltresVue("reunions");
  });
  $("mp-f-site").addEventListener("change", () => {
    rendreVue("masterplan");
    memoriserFiltresVue("masterplan");
  });

  /* v1.0.10 : filtres rapides du Kanban, à la manière de Gestion des tâches. */
  $("kanban-f-prio").addEventListener("change", e => { kanbanFiltrePrio = e.target.value; rendreKanban(); });
  $("kanban-f-ech").addEventListener("change", e => { kanbanFiltreEch = e.target.value; rendreKanban(); });

  $("ia-envoyer").onclick = iaEnvoyer;
  $("conseil-ia-generer").onclick = () => genererConseilIa({ forcer: true });
  $("ia-input").addEventListener("keydown", e => { if (e.key === "Enter") iaEnvoyer(); });
  $("ia-sugg").innerHTML = IA_SUGGESTIONS.map(s => "<button>" + esc(s) + "</button>").join("");
  for (const b of document.querySelectorAll("#ia-sugg button")) b.onclick = () => { $("ia-input").value = b.textContent; iaEnvoyer(); };

  $("upLater").onclick = () => { $("upCard").style.display = "none"; };
  /* v1.0.81 : une mise à jour attendante est activée uniquement sur
     action utilisateur, puis la page recharge après controllerchange. */
  $("upBtn").onclick = async () => {
    if (!("serviceWorker" in navigator)) { location.reload(); return; }
    const reg = await navigator.serviceWorker.getRegistration();
    const worker = reg && reg.waiting;
    if (!worker) { location.reload(); return; }
    let recharge = false;
    navigator.serviceWorker.addEventListener("controllerchange", () => {
      if (recharge) return;
      recharge = true;
      location.reload();
    }, { once: true });
    try { worker.postMessage({ type: "SKIP_WAITING" }); }
    catch (e) { location.reload(); }
  };

  window.addEventListener("online", () => { majEtatConnexion(); toast("Connexion rétablie."); });
  window.addEventListener("offline", () => { majEtatConnexion(); toast("Connexion perdue. Les saisies restent enregistrées sur cet appareil."); });
  /* v1.0.89 : au retour dans l'onglet, le cache du jour est vérifié ;
     l'indicateur de tentative limite les appels après minuit comme au chargement. */
  document.addEventListener("visibilitychange", () => { if (!document.hidden) initialiserConseilIa(); });
}

/* ---------- Amorçage ---------- */

chargerDonnees();
appliquerTheme();
brancherEvenements();
renduComplet();
majIaMsg();
majNavIa();
majEtatConnexion();
$("pied").innerHTML = APP + " · version " + APPV + '<span id="pied-connexion" style="display:' + (navigator.onLine ? "none" : "inline") + '"> · hors ligne</span>';

const paramsVue = new URLSearchParams(location.search).get("vue");
/* v1.0.71 : appliquer aussi la classe de pleine largeur à la vue
   aujourd'hui affichée sans paramètre d'URL au chargement initial. */
showVue(paramsVue || "accueil");

/* v1.0.89 : un seul essai automatique par jour, avec cache local. */
initialiserConseilIa();

/* Récupération automatique à l'ouverture si l'option est cochée. */
(async () => {
  try {
    const c = ghConfig();
    if (c.pullOpen && c.token) await ghRecuperer(true);
  } catch (e) { /* silencieux */ }
})();

/* Service worker et carte de mise à jour. */
if ("serviceWorker" in navigator && location.protocol === "https:") {
  navigator.serviceWorker.register("sw.js?v=" + APPV).then(reg => {
    /* v1.0.81 : si une mise à jour est déjà en attente, la carte est
       réaffichée au prochain chargement même après « Plus tard ». */
    if (reg.waiting && navigator.serviceWorker.controller) majCarte();
    reg.addEventListener("updatefound", () => {
      const n = reg.installing;
      if (!n) return;
      n.addEventListener("statechange", () => {
        if (n.state === "installed" && navigator.serviceWorker.controller) majCarte();
      });
    });
  }).catch(() => {});
}
