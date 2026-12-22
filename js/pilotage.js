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

  /* Agrégation pure des données par site. Les projets sans site sont regroupés
     dans « Non renseigné » plutôt que d'être perdus dans la vue globale. */
  function agregationSites(actions, reunions, masterplan, jour, sitesConnus) {
    const t = jour || todayISO();
    const rows = new Map();
    function row(nom) {
      const cle = cleSite(nom);
      if (!rows.has(cle)) rows.set(cle, {
        nom: cle, actions: 0, retards: 0, priorites: 0,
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
    projets: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m3 17 6-6 4 4 8-8"/><path d="M15 7h6v6"/></svg>'
  };

  function carteKpiSite(label, value, color, icone, tendance) {
    return '<div class="kpi-modern" style="--kpi-color:' + esc(color) + '">' +
      '<div class="kpi-top-modern"><span class="kpi-icon-modern">' + icone + '</span><span class="kpi-trend-modern">' + esc(tendance) + '</span></div>' +
      '<b>' + esc(value) + '</b><span class="kpi-label-modern">' + esc(label) + '</span></div>';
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
    const projets = selection.reduce((n, r) => n + r.projets, 0);
    $("sites-kpis").innerHTML = [
      carteKpiSite("Actions actives", total, "#8b5cf6", iconesKpiSites.actions, "Portefeuille actif"),
      carteKpiSite("En retard", retards, "#fb7185", iconesKpiSites.retards, "À résorber"),
      carteKpiSite("Priorités", priorites, "#fbbf24", iconesKpiSites.priorites, "Focus du jour"),
      carteKpiSite("Projets CI", projets, "#34d399", iconesKpiSites.projets, "Masterplan")
    ].join("");
    $("sites-liste").innerHTML = selection.length ? selection.map(r => {
      const puce = r.nom === "Non renseigné" ? "" : puceSite(r.nom);
      const echeance = r.prochaineEcheance ? " · prochaine échéance " + fmtDate(r.prochaineEcheance) : "";
      const tag = r.nom === "Non renseigné" ? "div" : "button";
      const attribut = tag === "button" ? ' type="button" data-site-actions="' + esc(r.nom) + '"' : "";
      const classe = tag === "div" ? "carte pilotage-site pilotage-site-statique" : "carte pilotage-site";
      return '<' + tag + ' class="' + classe + '"' + attribut + '>' +
        '<span class="pilotage-site-nom">' + puce + '<b class="titre">' + esc(r.nom) + '</b></span>' +
        '<span class="meta pilotage-site-actions">' + r.actions + ' action(s) · ' + r.retards + ' retard(s) · ' + r.priorites + ' priorité(s)</span>' +
        '<span class="meta pilotage-site-autres">' + r.reunions + ' compte(s) rendu(s) · ' + r.projets + ' projet(s)' + esc(echeance) + '</span>' +
        '</' + tag + '>';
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
  }

  function renduSyntheseMasterplan() {
    const cont = $("mp-synthese");
    if (!cont) return;
    const synth = syntheseMasterplan(state.masterplan);
    if (!synth.total) { cont.innerHTML = ""; return; }
    const taux = synth.total ? Math.round(synth.realises / synth.total * 100) : 0;
    const economies = synth.groupes.length ? synth.groupes.map(g =>
      '<div class="mp-synthese-saving"><b>' + esc(g.unite) + '</b><span>Potentiel ' + esc(nombreLisible(g.potentiel)) + ' · réalisé ' + esc(nombreLisible(g.realise)) + ' · extrapolé ' + esc(nombreLisible(g.extrapole)) + '</span></div>'
    ).join("") : '<p class="aide">Aucune économie chiffrée renseignée.</p>';
    cont.innerHTML = '<div class="pilotage-kpis">' +
      carteKpi("Projets", synth.total, "#8b5cf6") +
      carteKpi("Ouverts", synth.ouverts, "#fbbf24") +
      carteKpi("Réalisés", synth.realises, "#34d399") +
      carteKpi("Taux de réalisation", taux + " %", "#60a5fa") +
      '</div><div class="mp-synthese-saving-list">' + economies + '</div>';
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

  function enregistrerRevueCommeCompteRendu() {
    const contenu = $("revue-sortie").textContent.trim();
    if (!contenu) { toast("Générez d'abord la revue hebdomadaire."); return; }
    const lundi = lundiDe(new Date(todayISO() + "T12:00"));
    ouvrirReunion(null);
    $("f-r-date").value = todayISO();
    $("f-r-titre").value = "Revue hebdomadaire S" + numeroSemaine(lundi);
    $("f-r-site").value = "";
    $("f-r-participants").value = "";
    $("f-r-notes").value = contenu;
    $("f-r-decisions").value = "";
    adapterHauteurChamp($("f-r-notes"));
    adapterHauteurChamp($("f-r-decisions"));
  }

  /* Points d'extension utilisés par app.js : rendu à la demande de chaque vue. */
  window.notionRendreVue = function (v) {
    if (v === "masterplan") renduSyntheseMasterplan();
    if (v === "sites") renduSites();
    if (v === "revue") renduRevue();
  };

  /* Fonctions pures exposées pour les tests Node sans dépendance. */
  window.notionPilotage = { agregationSites: agregationSites, syntheseMasterplan: syntheseMasterplan, syntheseMasterplanTexte: syntheseMasterplanTexte, contexteRevueHebdomadaire: contexteRevueHebdomadaire };

  function brancherPilotage() {
    const select = $("sites-f-site");
    if (select) select.addEventListener("change", renduSites);
    const liste = $("sites-liste");
    if (liste) liste.addEventListener("click", e => {
      const b = e.target.closest ? e.target.closest("[data-site-actions]") : null;
      if (!b) return;
      const nom = b.getAttribute("data-site-actions");
      $("act-f-site").value = nom === "Non renseigné" ? "" : nom;
      renduActions();
      showVue("actions");
    });
    const actions = $("sites-actions");
    if (actions) actions.addEventListener("click", e => {
      const b = e.target.closest ? e.target.closest("[data-action-id]") : null;
      if (b) ouvrirAction(b.getAttribute("data-action-id"));
    });
    if ($("revue-generer")) $("revue-generer").onclick = genererRevue;
    if ($("revue-copier")) $("revue-copier").onclick = copierRevue;
    if ($("revue-enregistrer")) $("revue-enregistrer").onclick = enregistrerRevueCommeCompteRendu;
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", brancherPilotage);
  else brancherPilotage();
})();
