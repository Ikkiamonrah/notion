/* v1.0.82 : pilotage multi-sites, synthèse du Masterplan et revue hebdomadaire IA.
   Ce module est chargé avant app.js. Les fonctions ne sont exécutées qu'après
   l'initialisation des données et de l'interface par app.js. */
(function () {
  "use strict";

  function $(id) { return document.getElementById(id); }
  function texte(v) { return String(v === undefined || v === null ? "" : v); }
  function nombre(v) {
    const n = parseFloat(texte(v).replace(",", "."));
    return isNaN(n) ? null : n;
  }
  function nombreLisible(v) {
    return typeof fmtNombre === "function" ? fmtNombre(v) : String(v);
  }
  function active(a) {
    return a && a.statut !== "fait" && a.statut !== "annule" && !a.archivee;
  }
  function cleSite(nom) { return texte(nom).trim() || "Non renseigné"; }
  function borneJours(iso, jours) {
    if (typeof dateISOPlusJours === "function") return dateISOPlusJours(iso, jours);
    const d = new Date(iso + "T12:00:00");
    d.setDate(d.getDate() + jours);
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }

  /* Agrégation pure des données par site. Les projets sans site sont regroupés
     dans « Non renseigné » plutôt que d'être perdus dans la vue globale. */
  function agregationSites(actions, reunions, masterplan, jour, sitesConnus) {
    const t = jour || todayISO();
    const borne7 = borneJours(t, 7), borne30 = borneJours(t, 30);
    const rows = new Map();
    function row(nom) {
      const cle = cleSite(nom);
      if (!rows.has(cle)) rows.set(cle, {
        nom: cle, actions: 0, retards: 0, priorites: 0,
        echeances7: 0, echeances30: 0,
        reunions: 0, projets: 0, prochaineEcheance: ""
      });
      return rows.get(cle);
    }
    for (const nom of (sitesConnus || [])) row(nom);
    for (const a of (actions || [])) {
      if (!active(a)) continue;
      const r = row(a.site);
      r.actions += 1;
      if (a.prio) r.priorites += 1;
      if (a.ech && a.ech < t) r.retards += 1;
      if (a.ech && a.ech >= t && a.ech <= borne7) r.echeances7 += 1;
      if (a.ech && a.ech >= t && a.ech <= borne30) r.echeances30 += 1;
      if (a.ech && a.ech >= t && (!r.prochaineEcheance || a.ech < r.prochaineEcheance)) r.prochaineEcheance = a.ech;
    }
    for (const r of (reunions || [])) row(r.site).reunions += 1;
    for (const p of (masterplan || [])) row(p.site).projets += 1;
    return Array.from(rows.values()).sort((a, b) => {
      if (a.nom === "Non renseigné") return 1;
      if (b.nom === "Non renseigné") return -1;
      return a.nom.localeCompare(b.nom, "fr");
    });
  }

  /* Synthèse chiffrée sans mélanger les unités : les économies sont totalisées
     séparément pour chaque unité du projet. */
  function syntheseMasterplan(liste) {
    const projets = Array.isArray(liste) ? liste : [];
    const groups = new Map();
    for (const p of projets) {
      const unite = texte(p.unite).trim() || "non renseignée";
      if (!groups.has(unite)) groups.set(unite, { unite: unite, potentiel: 0, realise: 0, extrapole: 0, present: false });
      const g = groups.get(unite);
      const pot = nombre(p.savingPot), real = nombre(p.savingReal), ext = nombre(p.savingExt);
      if (pot !== null) { g.potentiel += pot; g.present = true; }
      if (real !== null) { g.realise += real; g.present = true; }
      if (ext !== null) { g.extrapole += ext; g.present = true; }
    }
    return {
      total: projets.length,
      ouverts: projets.filter(p => p.statut !== "fait" && p.statut !== "annule").length,
      realises: projets.filter(p => p.statut === "fait").length,
      groupes: Array.from(groups.values()).filter(g => g.present).sort((a, b) => a.unite.localeCompare(b.unite, "fr"))
    };
  }

  function syntheseMasterplanTexte(synth) {
    if (!synth.total) return "Masterplan : aucun projet renseigné.";
    const lignes = ["Masterplan : " + synth.ouverts + " projet(s) ouvert(s) sur " + synth.total + ", " + synth.realises + " réalisé(s)."];
    for (const g of synth.groupes) {
      lignes.push("Économies " + g.unite + " : potentiel " + nombreLisible(g.potentiel) + ", réalisé " + nombreLisible(g.realise) + ", extrapolé " + nombreLisible(g.extrapole) + ".");
    }
    return lignes.join(" ");
  }

  function carteKpi(label, value, color) {
    return '<div class="pilotage-kpi" style="--kpi-color:' + esc(color) + '"><span>' + esc(label) + '</span><b>' + esc(value) + '</b></div>';
  }

  /* La vue Multi-sites reprend les cartes KPI compactes d'Aujourd'hui.
     Les autres vues de pilotage conservent leur rendu historique. */
  const iconesKpiSites = {
    actions: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="9 11 12 14 22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>',
    retards: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    priorites: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22c4 0 7-2.8 7-6.5 0-3-2-5.5-4.5-7.5.2 2-1 3.5-2.5 4.5.5-3.5-1.5-6.5-4-8 .5 4-3 6.5-3 11C5 19.2 8 22 12 22Z"/></svg>',
    projets: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m3 17 6-6 4 4 8-8"/><path d="M15 7h6v6"/></svg>',
    echeances: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 11h18"/></svg>'
  };

  /* v1.0.88 : icônes propres à la synthèse Masterplan, sans modifier
     celles de la vue Multi-sites. */
  const iconesKpiMasterplan = {
    projets: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/></svg>',
    ouverts: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    realises: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/></svg>',
    taux: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m3 17 6-6 4 4 8-8"/><path d="M15 7h6v6"/></svg>'
  };

  function carteKpiSite(label, value, color, icone, tendance, cible) {
    const interactif = !!cible;
    const attributs = interactif ? ' role="button" tabindex="0" data-site-kpi="' + esc(cible) + '" aria-label="' + esc(label + " : " + value + ". Ouvrir la vue correspondante.") + '"' : "";
    return '<div class="kpi-modern' + (interactif ? ' pilotage-kpi-clic' : '') + '" style="--kpi-color:' + esc(color) + '"' + attributs + '>' +
      '<div class="kpi-top-modern"><span class="kpi-icon-modern">' + icone + '</span><span class="kpi-trend-modern">' + esc(tendance) + '</span></div>' +
      '<b>' + esc(value) + '</b><span class="kpi-label-modern">' + esc(label) + '</span></div>';
  }

  function renduDetailsSites(site) {
    const titre = $("sites-detail-titre");
    if (titre) titre.textContent = site ? "Sélection : " + site : "Les plus récents de tous les sites";
    const contReunions = $("sites-reunions");
    if (contReunions) {
      const reunions = (state.reunions || []).filter(r => !site || cleSite(r.site) === site)
        .slice().sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0)).slice(0, 5);
      const cartes = reunions.map(r =>
        '<div class="carte cliquable pilotage-detail-carte" data-reunion-id="' + esc(r.id) + '" tabindex="0" role="button">' +
        '<b class="titre">' + esc(r.titre || "Compte rendu") + '</b>' +
        '<div class="meta">' + esc(fmtDate(r.date)) + (r.site ? " · " + esc(r.site) : "") + '</div></div>'
      ).join("");
      contReunions.innerHTML = (cartes || '<div class="vue-vide"><b>Aucun compte rendu</b>Aucun compte rendu ne correspond à cette sélection.</div>') +
        '<button type="button" class="btn-sec pilotage-detail-tout" data-site-reunions="' + esc(site) + '">Voir tous les comptes rendus</button>';
    }
    const contProjets = $("sites-projets");
    if (contProjets) {
      const projets = (state.masterplan || []).filter(p => !site || cleSite(p.site) === site)
        .slice().sort((a, b) => texte(a.numero).localeCompare(texte(b.numero), "fr")).slice(0, 5);
      const cartes = projets.map(p =>
        '<div class="carte cliquable pilotage-detail-carte" data-projet-id="' + esc(p.id) + '" tabindex="0" role="button">' +
        '<b class="titre">' + esc((p.numero ? p.numero + " · " : "") + (p.titre || "Projet CI")) + '</b>' +
        '<div class="meta">' + esc(p.site || "Site non renseigné") + '</div></div>'
      ).join("");
      contProjets.innerHTML = (cartes || '<div class="vue-vide"><b>Aucun projet CI</b>Aucun projet ne correspond à cette sélection.</div>') +
        '<button type="button" class="btn-sec pilotage-detail-tout" data-site-projets="' + esc(site) + '">Voir tous les projets</button>';
    }
  }

  function renduSites() {
    const select = $("sites-f-site");
    if (!select) return;
    const connus = listeSites();
    const precedent = select.value;
    select.innerHTML = '<option value="">Tous les sites</option>' + connus.map(s => '<option value="' + esc(s) + '">' + esc(s) + '</option>').join("");
    select.value = connus.indexOf(precedent) !== -1 ? precedent : "";
    const site = select.value;
    const rows = agregationSites(state.actions, state.reunions, state.masterplan, todayISO(), connus);
    const selection = site ? rows.filter(r => r.nom === site) : rows;
    const total = selection.reduce((n, r) => n + r.actions, 0);
    const retards = selection.reduce((n, r) => n + r.retards, 0);
    const priorites = selection.reduce((n, r) => n + r.priorites, 0);
    const echeances7 = selection.reduce((n, r) => n + r.echeances7, 0);
    const echeances30 = selection.reduce((n, r) => n + r.echeances30, 0);
    const projets = selection.reduce((n, r) => n + r.projets, 0);
    $("sites-kpis").innerHTML = [
      carteKpiSite("Actions actives", total, "#8b5cf6", iconesKpiSites.actions, "Portefeuille actif", "actions"),
      carteKpiSite("En retard", retards, "#fb7185", iconesKpiSites.retards, "À résorber", "retards"),
      carteKpiSite("Priorités", priorites, "#fbbf24", iconesKpiSites.priorites, "Focus du jour", "priorites"),
      carteKpiSite("Échéances 7 j", echeances7, "#60a5fa", iconesKpiSites.echeances, "À anticiper", "echeances7"),
      carteKpiSite("Échéances 30 j", echeances30, "#a78bfa", iconesKpiSites.echeances, "Charge à venir", "echeances30"),
      carteKpiSite("Projets CI", projets, "#34d399", iconesKpiSites.projets, "Masterplan", "projets")
    ].join("");
    $("sites-liste").innerHTML = selection.length ? selection.map(r => {
      const interactif = r.nom !== "Non renseigné";
      const puce = interactif ? puceSite(r.nom) : "";
      const nomHtml = puce + '<b class="titre">' + esc(r.nom) + '</b>';
      const nomElement = interactif
        ? '<button type="button" class="pilotage-site-nom pilotage-site-select" data-site-select="' + esc(r.nom) + '" title="Filtrer Multi-sites sur ' + esc(r.nom) + '">' + nomHtml + '</button>'
        : '<span class="pilotage-site-nom">' + nomHtml + '</span>';
      const metrique = (attribut, label, focus) => {
        if (!interactif) return '<span class="pilotage-metrique">' + esc(label) + '</span>';
        const focusAttr = focus ? ' data-site-focus="' + esc(focus) + '"' : "";
        return '<button type="button" class="pilotage-metrique" ' + attribut + focusAttr + '>' + esc(label) + '</button>';
      };
      const actions = [
        metrique('data-site-actions="' + esc(r.nom) + '"', r.actions + ' action(s)', "ouvertes"),
        metrique('data-site-actions="' + esc(r.nom) + '"', r.retards + ' retard(s)', "retards"),
        metrique('data-site-actions="' + esc(r.nom) + '"', r.priorites + ' priorité(s)', "priorites")
      ].join("");
      const autres = [
        metrique('data-site-reunions="' + esc(r.nom) + '"', r.reunions + ' compte(s) rendu(s)'),
        metrique('data-site-projets="' + esc(r.nom) + '"', r.projets + ' projet(s)')
      ];
      autres.push(metrique('data-site-actions="' + esc(r.nom) + '"', r.echeances7 + ' échéance(s) à 7 j', "echeances7"));
      autres.push(metrique('data-site-actions="' + esc(r.nom) + '"', r.echeances30 + ' échéance(s) à 30 j', "echeances30"));
      if (r.prochaineEcheance) {
        const label = "échéance " + fmtDate(r.prochaineEcheance);
        autres.push(interactif
          ? '<button type="button" class="pilotage-metrique pilotage-echeance" data-site-echeance="' + esc(r.prochaineEcheance) + '" data-site-actions="' + esc(r.nom) + '">' + esc(label) + '</button>'
          : '<span class="pilotage-metrique">' + esc(label) + '</span>');
      }
      return '<div class="carte pilotage-site' + (interactif ? '' : ' pilotage-site-statique') + '">' + nomElement +
        '<span class="pilotage-site-metriques pilotage-site-actions">' + actions + '</span>' +
        '<span class="pilotage-site-metriques pilotage-site-autres">' + autres.join("") + '</span></div>';
    }).join("") : '<div class="vue-vide"><b>Aucun site renseigné</b>Ajoutez un site à une action ou à un compte rendu pour alimenter cette vue.</div>';
    const actions = state.actions.filter(a => active(a) && (!site || cleSite(a.site) === site))
      .slice().sort((a, b) => {
        if (a.ech && b.ech && a.ech !== b.ech) return a.ech < b.ech ? -1 : 1;
        if (a.ech && !b.ech) return -1;
        if (!a.ech && b.ech) return 1;
        return texte(a.titre).localeCompare(texte(b.titre), "fr");
      }).slice(0, 8);
    $("sites-actions").innerHTML = actions.length ? actions.map(a => {
      const meta = [cleSite(a.site), a.ech ? "échéance " + fmtDate(a.ech) : "sans échéance"].join(" · ");
      return '<div class="carte cliquable pilotage-action-carte" data-id="' + esc(a.id) + '" data-action-id="' + esc(a.id) + '" tabindex="0" role="button">' +
        '<div class="carte-corps"><b class="titre">' + esc(a.titre) + '</b><div class="meta">' + esc(meta) + '</div></div></div>';
    }).join("") : '<div class="vue-vide"><b>Aucune action active</b>Aucune action ne correspond à cette sélection.</div>';
    renduDetailsSites(site);
  }

  function renduSyntheseMasterplan() {
    const cont = $("mp-synthese");
    if (!cont) return;
    const select = $("mp-f-site");
    const site = select ? select.value : "";
    const synth = syntheseMasterplan((state.masterplan || []).filter(p => !site || cleSite(p.site) === site));
    if (!synth.total) { cont.innerHTML = ""; return; }
    const taux = synth.total ? Math.round(synth.realises / synth.total * 100) : 0;
    const economies = synth.groupes.length ? synth.groupes.map(g =>
      '<div class="mp-synthese-saving"><b>' + esc(g.unite) + '</b><span>Potentiel ' + esc(nombreLisible(g.potentiel)) + ' · réalisé ' + esc(nombreLisible(g.realise)) + ' · extrapolé ' + esc(nombreLisible(g.extrapole)) + '</span></div>'
    ).join("") : '<p class="aide">Aucune économie chiffrée renseignée.</p>';
    /* v1.0.88 : la synthèse reprend les composants compacts du haut
       d'Aujourd'hui, avec icônes, valeurs et libellés identiques. */
    cont.innerHTML = '<div class="acc-tete"><div class="stats-mini">' +
      carteKpiSite("Projets", synth.total, "#8b5cf6", iconesKpiMasterplan.projets, "Portefeuille CI") +
      carteKpiSite("Ouverts", synth.ouverts, "#fbbf24", iconesKpiMasterplan.ouverts, "À piloter") +
      carteKpiSite("Réalisés", synth.realises, "#34d399", iconesKpiMasterplan.realises, "Projets soldés") +
      carteKpiSite("Taux de réalisation", taux + " %", "#60a5fa", iconesKpiMasterplan.taux, "Avancement") +
      '</div></div><div class="mp-synthese-saving-list">' + economies + '</div>';
  }

  /* Contexte semanal destiné à l'IA : les chiffres de la semaine sont calculés
     localement, puis le contexte existant complète les actions, KPI et projets. */
  function contexteRevueHebdomadaire(jour) {
    const t = jour || todayISO();
    const lundi = lundiDe(new Date(t + "T12:00"));
    const debut = isoDe(lundi);
    const fin = dateISOPlusJours(debut, 6);
    const semaine = "S" + numeroSemaine(lundi);
    const actives = state.actions.filter(active);
    const retards = actives.filter(a => a.ech && a.ech < t);
    const echeances = actives.filter(a => a.ech && a.ech >= debut && a.ech <= fin);
    const priorites = actives.filter(a => a.prio);
    const synth = syntheseMasterplan(state.masterplan);
    const lignes = [
      "Revue hebdomadaire " + semaine + " du " + fmtDate(debut) + " au " + fmtDate(fin) + ".",
      "Actions actives : " + actives.length + ". Actions en retard : " + retards.length + ". Priorités du jour : " + priorites.length + ".",
      "Échéances de la semaine : " + echeances.length + ".",
      syntheseMasterplanTexte(synth),
      "",
      iaContexte(),
      "",
      "Produis en français une revue hebdomadaire structurée avec les rubriques : Synthèse, Points d'attention, Décisions proposées et Actions à lancer. Appuie-toi uniquement sur les données fournies et signale explicitement les informations manquantes."
    ];
    return lignes.join("\n");
  }

  function renduRevue() {
    const t = todayISO();
    const lundi = lundiDe(new Date(t + "T12:00"));
    const debut = isoDe(lundi), fin = dateISOPlusJours(debut, 6);
    const actives = state.actions.filter(active);
    const retards = actives.filter(a => a.ech && a.ech < t).length;
    const echeances = actives.filter(a => a.ech && a.ech >= debut && a.ech <= fin).length;
    const synth = syntheseMasterplan(state.masterplan);
    const periode = $("revue-periode");
    if (periode) periode.textContent = "Semaine S" + numeroSemaine(lundi) + " · du " + fmtDate(debut) + " au " + fmtDate(fin);
    const kpis = $("revue-kpis");
    if (kpis) kpis.innerHTML = [
      carteKpi("Actions actives", actives.length, "#8b5cf6"),
      carteKpi("En retard", retards, "#fb7185"),
      carteKpi("Échéances cette semaine", echeances, "#fbbf24"),
      carteKpi("Projets CI ouverts", synth.ouverts, "#34d399")
    ].join("");
  }

  async function genererRevue() {
    const c = iaConfig();
    const bouton = $("revue-generer");
    const sortie = $("revue-sortie");
    if (!c.key) {
      toast("Renseignez la clé API dans les Réglages pour générer la revue.");
      ouvrirReglages();
      return;
    }
    bouton.disabled = true;
    bouton.textContent = "Génération…";
    $("revue-copier").disabled = true;
    $("revue-enregistrer").disabled = true;
    sortie.textContent = "Analyse des actions, des échéances, des indicateurs et du Masterplan…";
    try {
      const rep = await iaAppel(contexteRevueHebdomadaire(todayISO()));
      sortie.textContent = rep;
      $("revue-copier").disabled = false;
      $("revue-enregistrer").disabled = false;
    } catch (e) {
      sortie.textContent = "Échec de la génération : " + (e && e.message ? e.message : "connexion impossible") + ".";
      $("revue-copier").disabled = true;
      $("revue-enregistrer").disabled = true;
    } finally {
      bouton.disabled = false;
      bouton.textContent = "Générer avec l'IA";
    }
  }

  async function copierRevue() {
    const contenu = $("revue-sortie").textContent.trim();
    if (!contenu) return;
    try {
      await navigator.clipboard.writeText(contenu);
      toast("Revue copiée dans le presse-papiers.");
    } catch (e) { toast("Copie automatique impossible sur cet appareil."); }
  }

  /* v1.0.91 : l'enregistrement crée ou met à jour directement le compte
     rendu, sans passer par la fenêtre de réunion. */
  function enregistrerRevueCommeCompteRendu() {
    const contenu = $("revue-sortie").textContent.trim();
    if (!contenu) { toast("Générez d'abord la revue hebdomadaire."); return; }
    const date = todayISO();
    const lundi = lundiDe(new Date(date + "T12:00"));
    const titre = "Revue hebdomadaire S" + numeroSemaine(lundi);
    const reunions = Array.isArray(state.reunions) ? state.reunions : (state.reunions = []);
    const existant = reunions.find(r => r && r.date === date && r.titre === titre);
    if (existant) {
      existant.notes = contenu;
      toast("Revue hebdomadaire mise à jour dans les comptes rendus.");
    } else {
      reunions.push({ id: uid(), date, titre, site: "", participants: "", notes: contenu, decisions: "" });
      toast("Revue hebdomadaire enregistrée comme compte rendu.");
    }
    sauvegarder();
    renduComplet();
  }

  /* Points d'extension utilisés par app.js : rendu à la demande de chaque vue. */
  window.notionRendreVue = function (v) {
    if (v === "masterplan") renduSyntheseMasterplan();
    if (v === "sites") renduSites();
    if (v === "revue") renduRevue();
  };

  /* Fonctions pures exposées pour les tests Node sans dépendance. */
  window.notionPilotage = { agregationSites: agregationSites, syntheseMasterplan: syntheseMasterplan, syntheseMasterplanTexte: syntheseMasterplanTexte, contexteRevueHebdomadaire: contexteRevueHebdomadaire };

  function siteCourant() {
    const select = $("sites-f-site");
    return select ? select.value : "";
  }

  function ouvrirActionsSite(nom, focus) {
    const site = $("act-f-site");
    const statut = $("act-f-statut");
    const resp = $("act-f-resp");
    const texte = $("act-f-texte");
    if (site) site.value = nom || "";
    if (statut) statut.value = focus || "ouvertes";
    if (resp) resp.value = "";
    if (texte) texte.value = "";
    showVue("actions", { restaurer: false });
  }

  function ouvrirReunionsSite(nom) {
    const filtre = $("reu-f-site");
    if (filtre) filtre.value = nom || "";
    showVue("reunions", { restaurer: false });
  }

  function ouvrirProjetsSite(nom) {
    const filtre = $("mp-f-site");
    if (filtre) filtre.value = nom || "";
    showVue("masterplan", { restaurer: false });
  }

  function ouvrirEcheanceSite(nom, date) {
    const candidates = (state.actions || []).filter(a => active(a) && (!nom || cleSite(a.site) === cleSite(nom)) && a.ech === date)
      .sort((a, b) => texte(a.titre).localeCompare(texte(b.titre), "fr"));
    if (candidates.length) { ouvrirAction(candidates[0].id); return; }
    ouvrirActionsSite(nom, "ouvertes");
  }

  function naviguerKpiSite(cible) {
    const nom = siteCourant();
    if (cible === "projets") { ouvrirProjetsSite(nom); return; }
    if (cible === "echeances7" || cible === "echeances30") { ouvrirActionsSite(nom, cible); return; }
    ouvrirActionsSite(nom, cible === "retards" ? "retards" : cible === "priorites" ? "priorites" : "ouvertes");
  }

  function brancherPilotage() {
    const select = $("sites-f-site");
    if (select) select.addEventListener("change", () => {
      renduSites();
      if (typeof memoriserFiltresVue === "function") memoriserFiltresVue("sites");
    });
    const kpis = $("sites-kpis");
    if (kpis) kpis.addEventListener("click", e => {
      const b = e.target.closest ? e.target.closest("[data-site-kpi]") : null;
      if (b) naviguerKpiSite(b.getAttribute("data-site-kpi"));
    });
    const liste = $("sites-liste");
    if (liste) liste.addEventListener("click", e => {
      const selection = e.target.closest ? e.target.closest("[data-site-select]") : null;
      if (selection) {
        const filtre = $("sites-f-site");
        if (filtre) {
          filtre.value = selection.getAttribute("data-site-select");
          renduSites();
          if (typeof memoriserFiltresVue === "function") memoriserFiltresVue("sites");
        }
        return;
      }
      const reunions = e.target.closest ? e.target.closest("[data-site-reunions]") : null;
      if (reunions) { ouvrirReunionsSite(reunions.getAttribute("data-site-reunions")); return; }
      const projets = e.target.closest ? e.target.closest("[data-site-projets]") : null;
      if (projets) { ouvrirProjetsSite(projets.getAttribute("data-site-projets")); return; }
      const echeance = e.target.closest ? e.target.closest("[data-site-echeance]") : null;
      if (echeance) { ouvrirEcheanceSite(echeance.getAttribute("data-site-actions"), echeance.getAttribute("data-site-echeance")); return; }
      const actions = e.target.closest ? e.target.closest("[data-site-actions]") : null;
      if (actions) ouvrirActionsSite(actions.getAttribute("data-site-actions"), actions.getAttribute("data-site-focus") || "ouvertes");
    });
    const actions = $("sites-actions");
    if (actions) actions.addEventListener("click", e => {
      const b = e.target.closest ? e.target.closest("[data-action-id]") : null;
      if (b) ouvrirAction(b.getAttribute("data-action-id"));
    });
    const reunions = $("sites-reunions");
    if (reunions) reunions.addEventListener("click", e => {
      const carte = e.target.closest ? e.target.closest("[data-reunion-id]") : null;
      if (carte) { ouvrirReunion(carte.getAttribute("data-reunion-id")); return; }
      const toutes = e.target.closest ? e.target.closest("[data-site-reunions]") : null;
      if (toutes) ouvrirReunionsSite(toutes.getAttribute("data-site-reunions"));
    });
    const projets = $("sites-projets");
    if (projets) projets.addEventListener("click", e => {
      const carte = e.target.closest ? e.target.closest("[data-projet-id]") : null;
      if (carte) { ouvrirMp(carte.getAttribute("data-projet-id")); return; }
      const tous = e.target.closest ? e.target.closest("[data-site-projets]") : null;
      if (tous) ouvrirProjetsSite(tous.getAttribute("data-site-projets"));
    });
    if ($("revue-generer")) $("revue-generer").onclick = genererRevue;
    if ($("revue-copier")) $("revue-copier").onclick = copierRevue;
    if ($("revue-enregistrer")) $("revue-enregistrer").onclick = enregistrerRevueCommeCompteRendu;
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", brancherPilotage);
  else brancherPilotage();
})();
