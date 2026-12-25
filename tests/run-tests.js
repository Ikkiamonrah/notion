const fs = require("fs");
const path = require("path");
const vm = require("vm");
const assert = require("assert");

const root = path.resolve(__dirname, "..");
const app = fs.readFileSync(path.join(root, "js/app.js"), "utf8");
const sw = fs.readFileSync(path.join(root, "sw.js"), "utf8");
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
const readme = fs.readFileSync(path.join(root, "README.md"), "utf8");
const pilotage = fs.readFileSync(path.join(root, "js/pilotage.js"), "utf8");

const tests = [];
function test(name, fn) { tests.push({ name, fn }); }
function entre(source, debut, fin) {
  const i = source.indexOf(debut);
  assert(i >= 0, "Début introuvable : " + debut);
  const j = source.indexOf(fin, i);
  assert(j >= 0, "Fin introuvable : " + fin);
  return source.slice(i, j);
}
function base64(texte) { return Buffer.from(texte, "utf8").toString("base64"); }
function depuisBase64(texte) { return Buffer.from(texte, "base64").toString("utf8"); }

/* Contrôles statiques */
test("versions 1.0.95 alignées", () => {
  assert(app.includes('const APPV = "1.0.95";'));
  assert(sw.includes('const CACHE = "notion-1.0.95";'));
  assert(html.includes("Notion · version 1.0.95"));
  assert(html.includes('id="upFrom">1.0.94<'));
  assert(html.includes('id="upTo">1.0.95<'));
  assert(html.includes('<script src="js/pilotage.js?v=1.0.95"></script>'));
  assert(html.includes('<script src="js/app.js?v=1.0.95"></script>'));
  assert(html.includes('href="css/style.css?v=1.0.95"'));
  assert(sw.includes('"./js/pilotage.js?v=1.0.95"'));
  assert(sw.includes('"./js/app.js?v=1.0.95"'));
  assert(sw.includes('"./css/style.css?v=1.0.95"'));
  assert(app.includes('function rendreActionsLieesReunion(id)'));
  assert(!app.includes('renduActionsLieesReunion'), "Ancien orthographe du nom de fonction encore présente");
});
test("README limité aux deux dernières versions", () => {
  const versions = Array.from(readme.matchAll(/^- (\d+\.\d+\.\d+) :/gm)).map(m => m[1]);
  assert.deepStrictEqual(versions, ["1.0.95", "1.0.94"]);
});
test("carte de mise à jour non bloquante pour les fiches", () => {
  const css = fs.readFileSync(path.join(root, "css/style.css"), "utf8");
  const bloc = entre(css, ".upCard {", "\n.upHead");
  assert(bloc.includes("pointer-events: none;"), "La carte ne doit pas intercepter les clics");
  assert(css.includes(".upCard .btn { padding: 8px 14px; font-size: 13.5px; border-radius: 12px; border: none; pointer-events: auto; }"), "Les boutons de la carte doivent rester cliquables");
});
test("identifiants HTML uniques et boutons de sécurité présents", () => {
  const ids = Array.from(html.matchAll(/\bid="([^"]+)"/g)).map(m => m[1]);
  assert.strictEqual(new Set(ids).size, ids.length, "Identifiant HTML dupliqué");
  for (const id of ["btn-sync-backup", "btn-sync-restore", "sync-backup-info", "gh-statut"]) {
    assert(ids.includes(id), "Identifiant absent : " + id);
  }
});
test("références JS : identifiants présents dans le HTML", () => {
  const ids = new Set(Array.from(html.matchAll(/\bid="([^"]+)"/g)).map(m => m[1]));
  const sources = app + "\n" + pilotage;
  const refs = new Set();
  for (const m of sources.matchAll(/\$\("([A-Za-z0-9_-]+)"\)/g)) refs.add(m[1]);
  for (const m of sources.matchAll(/getElementById\("([A-Za-z0-9_-]+)"\)/g)) refs.add(m[1]);
  const manquants = Array.from(refs).filter(id => !ids.has(id));
  assert.deepStrictEqual(manquants, [], "Identifiants JS absents du HTML : " + manquants.join(", "));
});
test("tuiles CI, Masterplan et conseil IA présentes", () => {
  assert(html.includes('class="ci-actions-corps"'));
  assert(html.includes('id="conseil-ia-generer"'));
  assert(html.includes('id="conseil-ia-sortie"'));
  assert(pilotage.includes('class="acc-tete"><div class="stats-mini"'));
  assert(pilotage.includes('carteKpiSite("Projets"'));
  assert(app.includes("function conseilIaPrompt"));
  assert(app.includes("function genererConseilIa"));
  assert(html.includes('id="acc-responsables"'));
  assert(app.includes("function chargeParResponsable"));
  assert(app.includes("function alerteEcheanceAction"));
  assert(app.includes("initialiserConseilIa();"));
});
test("conseil IA : consigne et contexte transmis", () => {
  const source = entre(app, "function conseilIaPrompt()", "\nasync function genererConseilIa") +
    "\n;globalThis.__test = { conseilIaPrompt };";
  const context = { iaContexte: () => "Contexte test" };
  vm.createContext(context);
  vm.runInContext(source, context);
  const prompt = context.__test.conseilIaPrompt();
  assert(prompt.includes("trois conseils"));
  assert(prompt.includes("amélioration continue"));
  assert(prompt.includes("gestion industrielle"));
  assert(prompt.includes("management"));
  assert(prompt.includes("Contexte test"));
});
test("conseil IA : cache quotidien et actualisation manuelle", async () => {
  const source = entre(app, "function conseilIaPrompt()", "\n\n/* ---------- Navigation") +
    "\n;globalThis.__test = { genererConseilIa, initialiserConseilIa };";
  const elements = {
    "conseil-ia-generer": { disabled: false, textContent: "" },
    "conseil-ia-sortie": { textContent: "", innerHTML: "" }
  };
  const store = new Map();
  let appels = 0;
  const context = {
    CONSEIL_IA_KEY: "notion-conseil-ia",
    CONSEIL_IA_VERSION: 2,
    todayISO: () => "2026-12-23",
    localStorage: {
      getItem: k => store.has(k) ? store.get(k) : null,
      setItem: (k, v) => store.set(k, String(v))
    },
    $: id => elements[id] || null,
    iaConfig: () => ({ key: "cle" }),
    iaContexte: () => "Contexte test",
    iaAppel: async () => { appels += 1; return "Conseil test " + appels; },
    toast: () => {}
  };
  vm.createContext(context);
  vm.runInContext(source, context);
  await context.__test.genererConseilIa({ automatique: true });
  await context.__test.genererConseilIa({ automatique: true });
  assert.strictEqual(appels, 1, "Le cache du jour doit éviter un second appel");
  assert.strictEqual(elements["conseil-ia-sortie"].textContent, "Conseil test 1");
  await context.__test.genererConseilIa({ forcer: true });
  assert.strictEqual(appels, 2, "L'actualisation manuelle doit forcer un nouvel appel");
  assert.strictEqual(elements["conseil-ia-sortie"].textContent, "Conseil test 2");
  assert.strictEqual(elements["conseil-ia-generer"].textContent, "Actualiser les conseils");
  assert.strictEqual(elements["conseil-ia-generer"].disabled, false);
  const cache = JSON.parse(store.get("notion-conseil-ia"));
  assert.strictEqual(cache.date, "2026-12-23");
  assert.strictEqual(cache.version, 2);
  assert.strictEqual(cache.texte, "Conseil test 2");
});
test("clés localStorage existantes conservées", () => {
  for (const cle of ['const DATA_KEY = "notion-v1";', 'const THEME_KEY = "notion-theme";', 'const GH_KEY = "notion-gh";', 'const IA_KEY = "notion-ia";', 'const CONSEIL_IA_KEY = "notion-conseil-ia";', 'const SYNC_BACKUP_KEY = "notion-sync-backup";']) {
    assert(app.includes(cle), "Clé absente : " + cle);
  }
  assert(app.includes("localStorage.removeItem(SYNC_BACKUP_KEY)"));
});
test("aucune boîte native alert, confirm ou prompt", () => {
  assert(!/\b(?:alert|confirm|prompt)\s*\(/.test(app), "Boîte native détectée");
});
test("service worker : icônes pré-cachées et activation manuelle", () => {
  assert(sw.includes('"./icon-192.png"') && sw.includes('"./icon-512.png"'));
  const install = entre(sw, 'self.addEventListener("install"', 'self.addEventListener("activate"');
  assert(!install.includes("skipWaiting"), "skipWaiting automatique dans install");
  assert(sw.includes('e.data.type === "SKIP_WAITING"'));
});

/* Normalisation des données */
function contexteNormalisation() {
  const source = entre(app, "function etatDepuis(donnees) {", "\nfunction chargerDonnees()") +
    "\n;globalThis.__test = { etatDepuis, getState: () => state };";
  let sequence = 0;
  const context = {
    state: null,
    normaliserCi: () => ({}),
    dateValide: v => typeof v === "string" && /^\d{4}-\d{2}-\d{2}$/.test(v),
    todayISO: () => "2026-12-22",
    uid: () => "id-" + (++sequence),
    STATUTS: { "a-faire": "À faire", "en-cours": "En cours", "attente": "En attente", "fait": "Fait", "annule": "Annulé" },
    FAITS_SECTIONS: [{ id: "qualite" }, { id: "securite" }]
  };
  vm.createContext(context);
  vm.runInContext(source, context);
  return context;
}
test("normalisation : archivage fait et annulé", () => {
  const c = contexteNormalisation();
  c.etatDepuis({ actions: [
    { titre: "fait", statut: "fait", archivee: false, dateArchive: "" },
    { titre: "annulé", statut: "annule", archivee: false, dateArchive: "2026-01-02" },
    { titre: "ouverte", statut: "a-faire", archivee: false, dateArchive: "invalide" }
  ] });
  const actions = c.__test.getState().actions;
  assert.strictEqual(actions[0].archivee, true);
  assert.strictEqual(actions[0].dateArchive, "2026-12-22");
  assert.strictEqual(actions[1].archivee, true);
  assert.strictEqual(actions[1].dateArchive, "2026-01-02");
  assert.strictEqual(actions[2].archivee, false);
  assert.strictEqual(actions[2].dateArchive, "");
});
test("normalisation : sous-tâches, récurrence et réunions", () => {
  const c = contexteNormalisation();
  c.etatDepuis({
    actions: [{ titre: "a", recurrence: "hebdo", sousTaches: [{ t: " un ", f: 1 }, { t: "  " }, null] }],
    reunions: [{ titre: "r", participants: ["a", "b"] }]
  });
  const s = c.__test.getState();
  assert.strictEqual(JSON.stringify(s.actions[0].sousTaches), JSON.stringify([{ t: "un", f: true }]));
  assert.strictEqual(s.actions[0].recurrence, "hebdo");
  assert.strictEqual(s.reunions[0].participants, "a,b");
});
test("normalisation : KPI, Masterplan, sites et faits", () => {
  const c = contexteNormalisation();
  c.etatDepuis({
    kpis: [{ nom: "k", valeurs: "invalide" }],
    masterplan: [{ titre: " p ", site: " Site A ", debut: "invalide", statut: "inconnu" }],
    sites: [{ nom: " site ", couleur: "#A1B2C3" }, { nom: "", couleur: "#A1B2C3" }],
    faits: [{ texte: " fait ", date: "2026-12-01", section: "inconnue" }, { texte: " " }]
  });
  const s = c.__test.getState();
  assert.strictEqual(Array.isArray(s.kpis[0].valeurs), true);
  assert.strictEqual(s.kpis[0].valeurs.length, 0);
  assert.strictEqual(s.masterplan[0].titre, "p");
  assert.strictEqual(s.masterplan[0].site, "Site A");
  assert.strictEqual(s.masterplan[0].debut, "");
  assert.strictEqual(s.masterplan[0].statut, "a-faire");
  assert.strictEqual(JSON.stringify(s.sites), JSON.stringify([{ nom: "site", couleur: "#a1b2c3" }]));
  assert.strictEqual(s.faits.length, 1);
  assert.strictEqual(s.faits[0].texte, "fait");
  assert.strictEqual(s.faits[0].section, "");
});

/* Module de synchronisation GitHub */
const syncSource = entre(app, "/* ---------- Synchronisation GitHub (module commun) ---------- */", "\nsetInterval(() => ghEnvoyer(true), 300000);") +
  "\n;globalThis.__sync = { ghEnvoyer, ghRecuperer, creerSauvegardeSecurite, lireSauvegardeSecurite, majInfoSauvegardeSecurite, sauvegarderSecuriteManuelle, restaurerSauvegardeSecurite, contenuSauvegarde, b64e, b64d, setState(v) { state = v; }, getState() { return state; }, setConfirm(fn) { confirmer = fn; } };";
function contexteSync() {
  const store = new Map();
  const elements = {};
  const calls = { toasts: [], normalisees: [], sauvegardes: 0, rendus: 0 };
  const localStorage = {
    getItem: k => store.has(k) ? store.get(k) : null,
    setItem: (k, v) => store.set(k, String(v)),
    removeItem: k => store.delete(k)
  };
  function element(id) {
    if (!elements[id]) elements[id] = { value: "", checked: false, textContent: "", classList: { add() {}, remove() {} } };
    return elements[id];
  }
  const context = {
    console, localStorage, TextEncoder, TextDecoder, btoa, atob,
    APP: "Notion", APPV: "1.0.87", GH_KEY: "notion-gh", SYNC_BACKUP_KEY: "notion-sync-backup",
    state: { actions: [{ titre: "local" }] },
    $: element,
    fetch: async () => { throw new Error("fetch non configuré"); },
    toast: msg => calls.toasts.push(msg),
    confirmer: async () => true,
    etatDepuis: d => calls.normalisees.push(d),
    sauvegarder: () => { calls.sauvegardes += 1; },
    renduComplet: () => { calls.rendus += 1; }
  };
  vm.createContext(context);
  vm.runInContext(syncSource, context);
  function configurer() {
    localStorage.setItem("notion-gh", JSON.stringify({ owner: "owner", repo: "repo", file: "notion.json", token: "token", saveAuto: true, pullOpen: false, lastSha: null, lastContent: null }));
    element("gh-proprio").value = "owner";
    element("gh-depot").value = "repo";
    element("gh-fichier").value = "notion.json";
    element("gh-jeton").value = "token";
    element("gh-auto").checked = false;
    element("gh-sauvegarde-auto").checked = true;
  }
  configurer();
  return { context, store, elements, calls, configurer };
}
test("envoi manuel : confirmation, copie distante et PUT", async () => {
  const { context, store, calls } = contexteSync();
  const distant = { app: "Notion", version: "1.0.80", date: "2026-01-01T00:00:00.000Z", donnees: { actions: [{ titre: "distant" }] } };
  const requetes = [];
  context.fetch = async (url, opts = {}) => {
    requetes.push({ url, opts });
    if (!opts.method) return { ok: true, status: 200, json: async () => ({ sha: "sha-distant", content: base64(JSON.stringify(distant)) }) };
    if (opts.method === "PUT") return { ok: true, status: 200, json: async () => ({}) };
    throw new Error("méthode inattendue");
  };
  let confirmations = 0;
  context.__sync.setConfirm(async () => { confirmations += 1; return true; });
  await context.__sync.ghEnvoyer(false);
  assert.strictEqual(confirmations, 1);
  assert.strictEqual(requetes.filter(r => r.opts.method === "PUT").length, 1);
  const copie = JSON.parse(store.get("notion-sync-backup"));
  assert.strictEqual(copie.source, "distant");
  assert.strictEqual(copie.donnees.actions[0].titre, "distant");
  const put = requetes.find(r => r.opts.method === "PUT");
  const envoye = JSON.parse(depuisBase64(JSON.parse(put.opts.body).content));
  assert.strictEqual(envoye.donnees.actions[0].titre, "local");
  assert.strictEqual(calls.sauvegardes, 0);
});
test("envoi manuel annulé : aucun PUT", async () => {
  const { context } = contexteSync();
  const requetes = [];
  context.fetch = async (url, opts = {}) => {
    requetes.push({ url, opts });
    return { ok: true, status: 200, json: async () => ({ sha: "sha", content: base64(JSON.stringify({ donnees: {} })) }) };
  };
  context.__sync.setConfirm(async () => false);
  await context.__sync.ghEnvoyer(false);
  assert.strictEqual(requetes.filter(r => r.opts.method === "PUT").length, 0);
});
test("récupération manuelle : copie locale avant remplacement", async () => {
  const { context, store, calls, configurer } = contexteSync();
  configurer();
  context.__sync.setState({ actions: [{ titre: "local" }] });
  const distant = { app: "Notion", version: "1.0.80", date: "2026-02-02T00:00:00.000Z", donnees: { actions: [{ titre: "distant" }] } };
  context.fetch = async () => ({ ok: true, status: 200, json: async () => ({ sha: "nouveau-sha", content: base64(JSON.stringify(distant)) }) });
  context.__sync.setConfirm(async () => true);
  await context.__sync.ghRecuperer(false);
  const copie = JSON.parse(store.get("notion-sync-backup"));
  assert.strictEqual(copie.source, "local");
  assert.strictEqual(copie.donnees.actions[0].titre, "local");
  assert.strictEqual(calls.normalisees.length, 1);
  assert.strictEqual(calls.normalisees[0].actions[0].titre, "distant");
  assert.strictEqual(calls.sauvegardes, 1);
  assert.strictEqual(calls.rendus, 1);
});
test("récupération distante invalide refusée", async () => {
  const { context, calls } = contexteSync();
  context.fetch = async () => ({ ok: true, status: 200, json: async () => ({ sha: "nouveau-sha", content: base64(JSON.stringify({ donnees: null })) }) });
  context.__sync.setConfirm(async () => true);
  await context.__sync.ghRecuperer(false);
  assert.strictEqual(calls.normalisees.length, 0);
  assert.strictEqual(calls.sauvegardes, 0);
});
test("restauration de la copie avec confirmation", async () => {
  const { context, calls } = contexteSync();
  context.__sync.creerSauvegardeSecurite("local", { actions: [{ titre: "copie" }] }, "2026-03-03T00:00:00.000Z", "1.0.81");
  context.__sync.setState({ actions: [{ titre: "actuel" }] });
  context.__sync.setConfirm(async () => true);
  await context.__sync.restaurerSauvegardeSecurite();
  assert.strictEqual(calls.normalisees.length, 1);
  assert.strictEqual(calls.normalisees[0].actions[0].titre, "copie");
});

test("envoi auto : version distante non confirmée non remplacée", async () => {
  const { context } = contexteSync();
  const distant = { app: "Notion", version: "1.0.83", date: "2026-01-01T00:00:00.000Z", donnees: { actions: [{ titre: "distant" }] } };
  const requetes = [];
  context.fetch = async (url, opts = {}) => {
    requetes.push({ url, opts });
    if (!opts.method) return { ok: true, status: 200, json: async () => ({ sha: "sha-nouveau", content: base64(JSON.stringify(distant)) }) };
    return { ok: true, status: 200, json: async () => ({}) };
  };
  let confirmations = 0;
  context.__sync.setConfirm(async () => { confirmations += 1; return true; });
  await context.__sync.ghEnvoyer(true);
  assert.strictEqual(requetes.filter(r => r.opts.method === "PUT").length, 0);
  assert.strictEqual(confirmations, 0);
});
test("envoi auto : réponse distante vide suspendue sans envoi", async () => {
  const { context } = contexteSync();
  const requetes = [];
  context.fetch = async (url, opts = {}) => {
    requetes.push({ url, opts });
    if (!opts.method) return { ok: true, status: 200, json: async () => null };
    return { ok: true, status: 200, json: async () => ({}) };
  };
  await context.__sync.ghEnvoyer(true);
  assert.strictEqual(requetes.filter(r => r.opts.method === "PUT").length, 0);
});
test("envoi auto : version de référence autorisée remplacée", async () => {
  const { context, store } = contexteSync();
  const configuration = JSON.parse(store.get("notion-gh"));
  configuration.lastSha = "sha-connu";
  store.set("notion-gh", JSON.stringify(configuration));
  const requetes = [];
  context.fetch = async (url, opts = {}) => {
    requetes.push({ url, opts });
    if (!opts.method) return { ok: true, status: 200, json: async () => ({ sha: "sha-connu", content: base64(JSON.stringify({ donnees: { actions: [] } })) }) };
    return { ok: true, status: 200, json: async () => ({ content: { sha: "sha-nouveau" } }) };
  };
  await context.__sync.ghEnvoyer(true);
  assert.strictEqual(requetes.filter(r => r.opts.method === "PUT").length, 1);
  assert.strictEqual(JSON.parse(store.get("notion-gh")).lastSha, "sha-nouveau");
});

/* Service worker avec mocks */
function contexteServiceWorker() {
  const listeners = {};
  const entrees = new Map();
  const cache = {
    add: async req => entrees.set(typeof req === "string" ? req : req.url, new Response("cache")),
    put: async (req, res) => entrees.set(typeof req === "string" ? req : req.url, res)
  };
  const caches = {
    open: async () => cache,
    match: async req => entrees.get(typeof req === "string" ? req : req.url),
    keys: async () => [],
    delete: async () => true
  };
  class Request {
    constructor(url, opts = {}) { this.url = String(url); this.method = opts.method || "GET"; this.mode = opts.mode || "same-origin"; }
    clone() { return this; }
  }
  class Response {
    constructor(body, opts = {}) { this.body = body; this.status = opts.status || 200; this.headers = opts.headers || {}; this.ok = this.status >= 200 && this.status < 300; this.type = "basic"; }
    clone() { return new Response(this.body, { status: this.status, headers: this.headers }); }
  }
  const self = {
    location: { origin: "https://ikkiamonrah.github.io" },
    clients: { claim: async () => {} },
    skipWaitingCalled: false,
    skipWaiting() { this.skipWaitingCalled = true; },
    addEventListener: (type, fn) => { listeners[type] = fn; }
  };
  const context = { self, caches, Request, Response, URL, Promise, console, fetch: async () => { throw new Error("hors ligne"); } };
  vm.createContext(context);
  vm.runInContext(sw, context);
  return { context, listeners, entrees, self, Request, Response };
}
test("service worker : installation sans skipWaiting automatique", async () => {
  const { listeners, entrees, self } = contexteServiceWorker();
  let promise;
  listeners.install({ waitUntil(p) { promise = p; } });
  await promise;
  assert(entrees.has("./icon-192.png") && entrees.has("./icon-512.png"));
  assert.strictEqual(self.skipWaitingCalled, false);
});
test("service worker : message SKIP_WAITING", () => {
  const { listeners, self } = contexteServiceWorker();
  listeners.message({ data: { type: "SKIP_WAITING" } });
  assert.strictEqual(self.skipWaitingCalled, true);
});
test("service worker : navigation hors ligne retombe sur index", async () => {
  const { context, listeners, entrees, Response } = contexteServiceWorker();
  entrees.set("./index.html", new Response("index"));
  const event = { request: { method: "GET", mode: "navigate", url: "https://ikkiamonrah.github.io/notion/" }, respondWith(p) { this.response = p; } };
  listeners.fetch(event);
  const response = await event.response;
  assert.strictEqual(response.body, "index");
});
test("service worker : ressource absente hors ligne renvoie 503", async () => {
  const { listeners } = contexteServiceWorker();
  const event = { request: { method: "GET", mode: "same-origin", url: "https://ikkiamonrah.github.io/notion/js/app.js" }, respondWith(p) { this.response = p; } };
  listeners.fetch(event);
  const response = await event.response;
  assert.strictEqual(response.status, 503);
  assert.notStrictEqual(response.body, "index");
});
test("service worker : ressource cachée servie sans réseau", async () => {
  const { context, listeners, entrees, Response } = contexteServiceWorker();
  const url = "https://ikkiamonrah.github.io/notion/js/app.js";
  entrees.set(url, new Response("cache js"));
  context.fetch = async () => { throw new Error("réseau ne doit pas être appelé"); };
  const event = { request: { method: "GET", mode: "same-origin", url }, respondWith(p) { this.response = p; } };
  listeners.fetch(event);
  const response = await event.response;
  assert.strictEqual(response.body, "cache js");
});

/* Contrôles statiques des améliorations 1.0.82 */
test("vues Multi-sites et Revue hebdomadaire présentes", () => {
  for (const id of ["vue-sites", "vue-revue", "sites-f-site", "sites-kpis", "revue-generer", "revue-sortie", "mp-synthese", "f-mp-site"]) {
    assert(html.includes('id="' + id + '"'), "Identifiant absent : " + id);
  }
  assert(app.includes('"masterplan", "sites", "ci", "archives", "revue", "ia"'));
  assert(html.indexOf('js/pilotage.js') < html.indexOf('js/app.js'));
});
test("Multi-sites : composants visuels communs", () => {
  const bloc = entre(html, '<section class="vue cachee" id="vue-sites">', "    <!-- Vue Archive -->");
  assert(bloc.includes('class="sites-filtre"'));
  assert(bloc.includes('id="sites-kpis" class="stats-mini"'));
  assert(bloc.includes('class="dashboard-modern sites-dashboard"'));
  assert(bloc.includes('id="sites-liste" class="liste-modern"'));
  assert(bloc.includes('id="sites-actions" class="liste-modern"'));
  assert(pilotage.includes("function carteKpiSite"));
  assert(pilotage.includes('class="carte cliquable pilotage-action-carte"'));
  const css = fs.readFileSync(path.join(root, "css/style.css"), "utf8");
  assert(css.includes("#vue-sites .pilotage-site"));
  assert(css.includes("background: var(--card-hover)"));
  assert(!css.includes(".pilotage-action {"));
});
test("Multi-sites : halos décoratifs des tuiles KPI supprimés", () => {
  const css = fs.readFileSync(path.join(root, "css/style.css"), "utf8");
  assert(css.includes("#sites-kpis .kpi-modern::after { content: none; }"));
});
test("Multi-sites : raccourcis et filtres de destination présents", () => {
  for (const id of ["sites-reunions", "sites-projets", "sites-detail-titre", "reu-f-site", "mp-f-site"]) {
    assert(html.includes('id="' + id + '"'), "Identifiant absent : " + id);
  }
  assert(html.includes('<option value="retards">En retard</option>'));
  assert(html.includes('<option value="priorites">Priorités du jour</option>'));
  assert(pilotage.includes('data-site-kpi='));
  assert(pilotage.includes('data-site-reunions='));
  assert(pilotage.includes('data-site-projets='));
  assert(pilotage.includes('data-reunion-id='));
  assert(pilotage.includes('data-projet-id='));
  const css = fs.readFileSync(path.join(root, "css/style.css"), "utf8");
  assert(css.includes(".sites-dashboard"));
  assert(css.includes(".sites-carte-reunions"));
  assert(css.includes(".pilotage-metrique"));
});
test("Multi-sites : quatre panneaux dans deux colonnes indépendantes", () => {
  const bloc = entre(html, '<div class="dashboard-modern sites-dashboard">', "    <!-- Vue Archive -->");
  const synthese = bloc.indexOf("sites-carte-synthese");
  const reunions = bloc.indexOf("sites-carte-reunions");
  const actions = bloc.indexOf("sites-carte-actions");
  const projets = bloc.indexOf("sites-carte-projets");
  assert(synthese >= 0 && reunions > synthese, "Synthèse et comptes rendus doivent être dans la colonne principale");
  assert(actions > reunions && projets > actions, "Actions et projets doivent être dans la colonne latérale");
  assert(!bloc.includes("sites-detail-grille"), "Ancienne rangée de détail encore présente");
  const css = fs.readFileSync(path.join(root, "css/style.css"), "utf8");
  assert(css.includes(".sites-dashboard {\n  grid-template-columns: repeat(2, minmax(0, 1fr));"));
  assert(css.includes("display: contents"));
});
test("accessibilité : évitement, clavier, aria-current et zones dynamiques", () => {
  assert(html.includes('class="lien-evitement"'));
  assert(html.includes('id="contenu-principal"'));
  assert(html.includes('id="toast" role="status" aria-live="polite"'));
  assert(app.includes('aria-current'));
  assert(app.includes('ameliorerAccessibilite'));
  assert(app.includes('e.key !== "Enter" && e.key !== " "'));
  assert(cssincludes());
});
function cssincludes() {
  const css = fs.readFileSync(path.join(root, "css/style.css"), "utf8");
  return css.includes("prefers-reduced-motion") && css.includes(".pilotage-kpis") && css.includes(".revue-sortie");
}
test("performance : rendu à la demande de la vue active", () => {
  const bloc = entre(app, "function renduComplet() {", "\n}\n\n/* ---------- Fenêtres Action");
  assert(bloc.includes("rendreVue(vueActive || \"accueil\")"));
  assert(!bloc.includes("rendreGantt();"));
  assert(!bloc.includes("rendreKanban();"));
  assert(app.includes("function rendreVue(v)"));
});

/* Tests fonctionnels du module de pilotage, sans dépendance DOM. */
function contextePilotage() {
  const context = {
    window: {},
    document: { readyState: "loading", addEventListener() {} },
    state: { actions: [], reunions: [], masterplan: [] },
    todayISO: () => "2026-12-22",
    fmtNombre: v => String(v).replace(".", ","),
    esc: v => String(v),
    lundiDe: d => new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate() - ((d.getUTCDay() + 6) % 7), 12)),
    isoDe: d => d.toISOString().slice(0, 10),
    dateISOPlusJours: (iso, jours) => {
      const d = new Date(iso + "T12:00:00Z");
      d.setUTCDate(d.getUTCDate() + jours);
      return d.toISOString().slice(0, 10);
    },
    numeroSemaine: () => 52,
    fmtDate: iso => iso,
    iaContexte: () => "Contexte IA existant"
  };
  vm.createContext(context);
  vm.runInContext(pilotage, context);
  return context;
}
test("pilotage : rendu Multi-sites avec les composants communs", () => {
  const c = contextePilotage();
  const elements = {};
  for (const id of ["sites-f-site", "sites-kpis", "sites-liste", "sites-actions"]) {
    elements[id] = { value: "", innerHTML: "", addEventListener() {} };
  }
  c.document.getElementById = id => elements[id] || null;
  c.listeSites = () => ["Site A"];
  c.puceSite = () => "";
  c.state.actions = [
    { id: "a1", titre: "Action active", site: "Site A", statut: "a-faire", ech: "2026-12-23", prio: true },
    { id: "a2", titre: "Action archivée", site: "Site A", statut: "fait", archivee: true }
  ];
  c.state.reunions = [{ id: "r1", site: "Site A" }];
  c.state.masterplan = [{ id: "p1", site: "Site A", statut: "a-faire" }];
  c.window.notionRendreVue("sites");
  assert(elements["sites-kpis"].innerHTML.includes("kpi-modern"));
  assert(elements["sites-liste"].innerHTML.includes('data-site-actions="Site A"'));
  assert(elements["sites-actions"].innerHTML.includes("pilotage-action-carte"));
  assert(elements["sites-actions"].innerHTML.includes('data-action-id="a1"'));
  assert(!elements["sites-actions"].innerHTML.includes("Action archivée"));
});
test("pilotage : Multi-sites filtre les détails et expose les raccourcis", () => {
  const c = contextePilotage();
  const elements = {};
  for (const id of ["sites-f-site", "sites-kpis", "sites-liste", "sites-actions", "sites-reunions", "sites-projets", "sites-detail-titre"]) {
    elements[id] = { value: "", innerHTML: "", textContent: "", addEventListener() {} };
  }
  c.document.getElementById = id => elements[id] || null;
  c.listeSites = () => ["Site A", "Site B"];
  c.puceSite = () => "";
  c.state.actions = [
    { id: "a1", titre: "Action A", site: "Site A", statut: "a-faire", ech: "2026-12-21", prio: true },
    { id: "a2", titre: "Action B", site: "Site B", statut: "a-faire", ech: "2026-12-23" }
  ];
  c.state.reunions = [
    { id: "r1", titre: "Compte rendu A", site: "Site A", date: "2026-12-20" },
    { id: "r2", titre: "Compte rendu B", site: "Site B", date: "2026-12-21" }
  ];
  c.state.masterplan = [
    { id: "p1", numero: "CI-01", titre: "Projet A", site: "Site A" },
    { id: "p2", numero: "CI-02", titre: "Projet B", site: "Site B" }
  ];
  c.window.notionRendreVue("sites");
  assert(elements["sites-kpis"].innerHTML.includes('data-site-kpi="retards"'));
  assert(elements["sites-liste"].innerHTML.includes('data-site-focus="retards"'));
  assert(elements["sites-liste"].innerHTML.includes('data-site-reunions="Site A"'));
  assert(elements["sites-reunions"].innerHTML.includes('data-reunion-id="r1"'));
  assert(elements["sites-projets"].innerHTML.includes('data-projet-id="p1"'));
  elements["sites-f-site"].value = "Site A";
  c.window.notionRendreVue("sites");
  assert(elements["sites-reunions"].innerHTML.includes("Compte rendu A"));
  assert(!elements["sites-reunions"].innerHTML.includes("Compte rendu B"));
  assert(elements["sites-projets"].innerHTML.includes("Projet A"));
  assert(!elements["sites-projets"].innerHTML.includes("Projet B"));
  assert(elements["sites-detail-titre"].textContent.includes("Site A"));
});
test("pilotage : agrégation multi-sites sans perdre les données non rattachées", () => {
  const c = contextePilotage();
  const rows = c.window.notionPilotage.agregationSites([
    { site: "Site A", statut: "a-faire", ech: "2026-12-21", prio: true },
    { site: "Site A", statut: "fait" },
    { site: "", statut: "a-faire" }
  ], [{ site: "Site A" }], [{ site: "Site A", statut: "a-faire" }, { statut: "fait" }], "2026-12-22", ["Site A", "Site B"]);
  const a = rows.find(r => r.nom === "Site A");
  const b = rows.find(r => r.nom === "Site B");
  const nonRenseigne = rows.find(r => r.nom === "Non renseigné");
  assert.strictEqual(a.actions, 1);
  assert.strictEqual(a.retards, 1);
  assert.strictEqual(a.priorites, 1);
  assert.strictEqual(a.reunions, 1);
  assert.strictEqual(a.projets, 1);
  assert.strictEqual(b.actions, 0);
  assert.strictEqual(nonRenseigne.actions, 1);
  assert.strictEqual(nonRenseigne.projets, 1);
});
test("pilotage : synthèse Masterplan totalisée par unité", () => {
  const c = contextePilotage();
  const synth = c.window.notionPilotage.syntheseMasterplan([
    { unite: "€", savingPot: "100", savingReal: "40", statut: "a-faire" },
    { unite: "€", savingPot: "50,5", savingReal: "10", statut: "fait" },
    { unite: "kg", savingPot: "2", statut: "encours" }
  ]);
  assert.strictEqual(synth.total, 3);
  assert.strictEqual(synth.ouverts, 2);
  assert.strictEqual(synth.realises, 1);
  const euros = synth.groupes.find(g => g.unite === "€");
  const kilos = synth.groupes.find(g => g.unite === "kg");
  assert.strictEqual(euros.potentiel, 150.5);
  assert.strictEqual(euros.realise, 50);
  assert.strictEqual(kilos.potentiel, 2);
});
test("pilotage : Masterplan utilise les KPI compacts d'Aujourd'hui", () => {
  const c = contextePilotage();
  const elements = {
    "mp-synthese": { innerHTML: "" },
    "mp-f-site": { value: "" }
  };
  c.document.getElementById = id => elements[id] || null;
  c.state.masterplan = [
    { id: "p1", site: "Site A", statut: "a-faire", unite: "€", savingPot: "100" },
    { id: "p2", site: "Site A", statut: "fait", unite: "€", savingReal: "40" }
  ];
  c.window.notionRendreVue("masterplan");
  const h = elements["mp-synthese"].innerHTML;
  assert(h.includes('class="acc-tete"'));
  assert(h.includes("stats-mini"));
  assert(h.includes("kpi-modern"));
  assert(h.includes("Taux de réalisation"));
  assert(!h.includes("pilotage-kpis"));
});
test("pilotage : contexte de revue hebdomadaire calculé localement", () => {
  const c = contextePilotage();
  c.state.actions = [
    { titre: "en retard", site: "Site A", statut: "a-faire", ech: "2026-12-20" },
    { titre: "cette semaine", site: "Site A", statut: "encours", ech: "2026-12-23" }
  ];
  c.state.masterplan = [{ titre: "Projet", site: "Site A", statut: "a-faire", unite: "€", savingPot: "100" }];
  const texte = c.window.notionPilotage.contexteRevueHebdomadaire("2026-12-22");
  assert(texte.includes("Revue hebdomadaire S52"));
  assert(texte.includes("Actions en retard : 1"));
  assert(texte.includes("Échéances de la semaine : 1"));
  assert(texte.includes("Masterplan"));
  assert(texte.includes("Contexte IA existant"));
});
test("pilotage : revue hebdomadaire enregistrée directement comme compte rendu", () => {
  const source = entre(pilotage, "function enregistrerRevueCommeCompteRendu()", "\n\n  /* Points d'extension") +
    "\n;globalThis.__test = { enregistrerRevueCommeCompteRendu };";
  const elements = { "revue-sortie": { textContent: "Synthèse de la semaine" } };
  const context = {
    state: { reunions: [] },
    $: id => elements[id] || null,
    todayISO: () => "2026-12-23",
    lundiDe: () => new Date("2026-12-21T12:00:00Z"),
    numeroSemaine: () => 52,
    uid: () => "r-revue",
    sauvegarder: () => { context.sauvegardes += 1; },
    renduComplet: () => { context.rendus += 1; },
    toast: message => { context.message = message; },
    sauvegardes: 0,
    rendus: 0,
    message: ""
  };
  vm.createContext(context);
  vm.runInContext(source, context);
  context.__test.enregistrerRevueCommeCompteRendu();
  assert.strictEqual(context.state.reunions.length, 1);
  assert.strictEqual(context.state.reunions[0].titre, "Revue hebdomadaire S52");
  assert.strictEqual(context.state.reunions[0].notes, "Synthèse de la semaine");
  assert.strictEqual(context.sauvegardes, 1);
  assert.strictEqual(context.rendus, 1);
  elements["revue-sortie"].textContent = "Synthèse actualisée";
  context.__test.enregistrerRevueCommeCompteRendu();
  assert.strictEqual(context.state.reunions.length, 1, "Une deuxième enveloppe ne doit pas dupliquer le compte rendu");
  assert.strictEqual(context.state.reunions[0].notes, "Synthèse actualisée");
  assert(context.message.includes("mise à jour"));
});


/* Tests fonctionnels des chantiers 1.0.84 */
function contexteRecurrence() {
  const source = entre(app, "function creerOccurrenceSuivante(a) {", "\nfunction basculerFait") +
    "\n;globalThis.__test = { creerOccurrenceSuivante };";
  let sequence = 0;
  const context = {
    RECURRENCES: [
      { id: "hebdo", label: "Chaque semaine" },
      { id: "2sem", label: "Toutes les deux semaines" },
      { id: "mensuel", label: "Chaque mois" }
    ],
    state: { actions: [] },
    dateValide: v => /^\d{4}-\d{2}-\d{2}$/.test(String(v || "")),
    todayISO: () => "2026-12-22",
    fmtDate: iso => iso,
    uid: () => "occurrence-" + (++sequence),
    toast: () => {}
  };
  vm.createContext(context);
  vm.runInContext(source, context);
  return context;
}
test("récurrence : création effective de l'occurrence suivante", () => {
  const c = contexteRecurrence();
  const original = { titre: "Contrôle", site: "Site A", secteur: "Production", resp: "Alice", ech: "2026-12-22", recurrence: "hebdo", prio: true, notes: "note", sousTaches: [{ t: "Étape", f: true }] };
  const occurrence = c.__test.creerOccurrenceSuivante(original);
  assert.strictEqual(occurrence.ech, "2026-12-29");
  assert.strictEqual(occurrence.statut, "a-faire");
  assert.strictEqual(occurrence.archivee, false);
  assert.strictEqual(occurrence.recurrence, "hebdo");
  assert.strictEqual(occurrence.sousTaches[0].f, false);
  assert.strictEqual(original.sousTaches[0].f, true);
  assert.strictEqual(c.state.actions.length, 1);
});
test("récurrence : mensuelle et absence de récurrence", () => {
  const c = contexteRecurrence();
  const occurrence = c.__test.creerOccurrenceSuivante({ titre: "Mensuelle", ech: "2026-01-15", recurrence: "mensuel", sousTaches: [] });
  assert.strictEqual(occurrence.ech, "2026-02-15");
  assert.strictEqual(c.__test.creerOccurrenceSuivante({ titre: "Unique", recurrence: "" }), null);
});

function contexteKpiCalcul() {
  const source = entre(app, "function kpiObjectifAtteint", "\nfunction renduKpis") +
    "\n;globalThis.__test = { kpiMesuresCalculees, kpiObjectifAtteint };";
  const context = {};
  vm.createContext(context);
  vm.runInContext(source, context);
  return context;
}
test("KPI : tri, écarts, sens de tendance et objectif", () => {
  const c = contexteKpiCalcul();
  const haut = c.__test.kpiMesuresCalculees({ sens: "haut", objectif: 10, valeurs: [{ date: "2026-02-01", val: 12 }, { date: "2026-01-01", val: 8 }] });
  assert.strictEqual(haut[0].point.date, "2026-01-01");
  assert.strictEqual(haut[0].delta, null);
  assert.strictEqual(haut[0].objectifAtteint, false);
  assert.strictEqual(haut[1].delta, 4);
  assert.strictEqual(haut[1].bon, true);
  assert.strictEqual(haut[1].objectifAtteint, true);
  const bas = c.__test.kpiMesuresCalculees({ sens: "bas", objectif: 10, valeurs: [{ date: "2026-01-01", val: 12 }, { date: "2026-02-01", val: 8 }] });
  assert.strictEqual(bas[1].delta, -4);
  assert.strictEqual(bas[1].bon, true);
  assert.strictEqual(bas[1].objectifAtteint, true);
  assert.strictEqual(c.__test.kpiObjectifAtteint({ objectif: null }, 8), null);
});

function contexteImportExport() {
  const source = entre(app, "/* ---------- Export et import ---------- */", "\n/* ---------- Indicateur hors ligne ---------- */") +
    "\n;globalThis.__test = { exporterSauvegarde, importerSauvegarde, setConfirm(fn) { confirmer = fn; } };";
  const calls = { blobs: [], clicks: 0, normalisees: 0, sauvegardes: 0, rendus: 0, toasts: [] };
  const context = {
    APP: "Notion", APPV: "1.0.87", state: { actions: [{ titre: "local" }] },
    Blob: class { constructor(parts, options) { this.parts = parts; this.options = options; calls.blobs.push(this); } },
    URL: { createObjectURL: () => "blob:test", revokeObjectURL: () => {} },
    document: { createElement: () => ({ click() { calls.clicks += 1; } }) },
    etatDepuis: d => { calls.normalisees += 1; context.state = d; },
    sauvegarder: () => { calls.sauvegardes += 1; },
    renduComplet: () => { calls.rendus += 1; },
    confirmer: async () => true,
    toast: m => calls.toasts.push(m)
  };
  vm.createContext(context);
  vm.runInContext(source, context);
  return { context, calls };
}
test("import/export JSON : enveloppe, restauration et confirmation", async () => {
  const { context, calls } = contexteImportExport();
  context.__test.exporterSauvegarde();
  assert.strictEqual(calls.clicks, 1);
  const exporte = JSON.parse(calls.blobs[0].parts[0]);
  assert.strictEqual(exporte.app, "Notion");
  assert.strictEqual(exporte.version, "1.0.87");
  assert.strictEqual(exporte.donnees.actions[0].titre, "local");
  context.__test.setConfirm(async () => true);
  await context.__test.importerSauvegarde(JSON.stringify({ donnees: { actions: [{ titre: "import" }] } }));
  assert.strictEqual(calls.normalisees, 1);
  assert.strictEqual(calls.sauvegardes, 1);
  assert.strictEqual(calls.rendus, 1);
  context.__test.setConfirm(async () => false);
  await context.__test.importerSauvegarde(JSON.stringify({ donnees: { actions: [{ titre: "annule" }] } }));
  assert.strictEqual(calls.normalisees, 1);
});

function contexteCiActions() {
  const source = entre(app, "/* ---------- Actions issues des outils CI (v1.0.84) ---------- */", "\n/* ---------- Fenêtre Réglages ---------- */") +
    "\n;globalThis.__test = { ciActionsParser, ciActionsDate, ciActionsSources, creerActionsDepuisCi, rendreCiActions };";
  const elements = {
    "ci-actions-site": { value: "Site B" },
    "ci-actions-projet": { value: "p1", innerHTML: "" },
    "ci-actions-liste": { innerHTML: "" }
  };
  const calls = { sauvegardes: 0, rendus: 0, toasts: [] };
  let sequence = 0;
  const context = {
    state: {
      actions: [],
      masterplan: [{ id: "p1", numero: "CI-01", titre: "Projet CI", site: "Site A" }],
      ci: { a3: { theme: "Sujet A3", actions: "Action un ; Alice ; 22/12/2026\nAction deux ; Bob ; 2026-12-23" }, enregistrees: [] }
    },
    dateValide: v => /^\d{4}-\d{2}-\d{2}$/.test(String(v || "")),
    todayISO: () => "2026-12-22",
    fmtDate: iso => iso,
    uid: () => "ci-" + (++sequence),
    val: id => elements[id] ? String(elements[id].value || "") : "",
    confirmer: async () => true,
    toast: m => calls.toasts.push(m),
    sauvegarder: () => { calls.sauvegardes += 1; },
    renduComplet: () => { calls.rendus += 1; },
    $: id => elements[id] || null,
    esc: v => String(v),
    STATUTS: { "a-faire": "À faire", "encours": "En cours", "attente": "En attente", "fait": "Fait", "annule": "Annulé" }
  };
  vm.createContext(context);
  vm.runInContext(source, context);
  return { context, elements, calls };
}
test("CI : parsing des lignes et conversion sans doublon", async () => {
  const { context, elements, calls } = contexteCiActions();
  const complet = context.__test.ciActionsParser("Constat ; Action corrective ; Alice ; 22/12/2026");
  assert.strictEqual(complet.titre, "Action corrective");
  assert.strictEqual(complet.resp, "Alice");
  assert.strictEqual(complet.ech, "2026-12-22");
  assert.strictEqual(complet.detail, "Constat");
  const simple = context.__test.ciActionsParser("Action simple ; Bob ; 2026-12-23");
  assert.strictEqual(simple.titre, "Action simple");
  assert.strictEqual(simple.ech, "2026-12-23");
  await context.__test.creerActionsDepuisCi("a3:courante");
  assert.strictEqual(context.state.actions.length, 2);
  assert.strictEqual(context.state.actions[0].site, "Site B");
  assert.strictEqual(context.state.actions[0].sourceCi.projetId, "p1");
  assert.strictEqual(context.state.actions[0].ech, "2026-12-22");
  assert.strictEqual(calls.sauvegardes, 1);
  await context.__test.creerActionsDepuisCi("a3:courante");
  assert.strictEqual(context.state.actions.length, 2);
  context.__test.rendreCiActions();
  assert(elements["ci-actions-liste"].innerHTML.includes("Suivi des actions CI"));
  assert(elements["ci-actions-liste"].innerHTML.includes('data-action-ci="ci-1"'));
});

/* Contrôles spécifiques à la version 1.0.87 */
test("navigation : filtres mémorisés puis restaurés", () => {
  const source = entre(app, "function lireContexteNavigation()", "\nfunction showVue") +
    "\n;globalThis.__nav = { memoriserFiltresVue, restaurerFiltresVue };";
  const store = new Map();
  const elements = {};
  for (const id of ["act-f-statut", "act-f-site", "act-f-resp", "act-f-texte", "reu-f-site", "sites-f-site"]) elements[id] = { value: "" };
  const context = {
    NAV_KEY: "notion-navigation",
    localStorage: {
      getItem: k => store.has(k) ? store.get(k) : null,
      setItem: (k, v) => store.set(k, String(v))
    },
    $: id => elements[id] || null,
    val: id => elements[id] ? String(elements[id].value || "") : ""
  };
  vm.createContext(context);
  vm.runInContext(source, context);
  elements["act-f-statut"].value = "echeances7";
  elements["act-f-site"].value = "Site A";
  elements["act-f-resp"].value = "Responsable A";
  elements["act-f-texte"].value = "recherche";
  context.__nav.memoriserFiltresVue("actions");
  elements["act-f-statut"].value = "tous";
  elements["act-f-site"].value = "";
  elements["act-f-resp"].value = "";
  elements["act-f-texte"].value = "";
  context.__nav.restaurerFiltresVue("actions");
  assert.strictEqual(elements["act-f-statut"].value, "echeances7");
  assert.strictEqual(elements["act-f-site"].value, "Site A");
  assert.strictEqual(elements["act-f-resp"].value, "Responsable A");
  assert.strictEqual(elements["act-f-texte"].value, "recherche");
  elements["reu-f-site"].value = "Site B";
  context.__nav.memoriserFiltresVue("reunions");
  elements["reu-f-site"].value = "";
  context.__nav.restaurerFiltresVue("reunions");
  assert.strictEqual(elements["reu-f-site"].value, "Site B");
  assert(pilotage.includes('showVue("actions", { restaurer: false })'));
});

test("actions : filtres d'échéances à 7 et 30 jours", () => {
  const source = entre(app, "function renduActions() {", "\n/* ---------- Rendu : vue Archive") +
    "\n;globalThis.__test = { renduActions };";
  const elements = {};
  for (const id of ["act-f-statut", "act-f-site", "act-f-resp", "act-f-texte", "act-liste"]) elements[id] = { value: "", innerHTML: "" };
  const datePlus = (iso, jours) => {
    const d = new Date(iso + "T12:00:00Z");
    d.setUTCDate(d.getUTCDate() + jours);
    return d.toISOString().slice(0, 10);
  };
  const context = {
    state: { actions: [
      { titre: "today", ech: "2026-12-22", statut: "a-faire", archivee: false },
      { titre: "day7", ech: "2026-12-29", statut: "a-faire", archivee: false },
      { titre: "day8", ech: "2026-12-30", statut: "a-faire", archivee: false },
      { titre: "day30", ech: "2027-01-21", statut: "a-faire", archivee: false },
      { titre: "day31", ech: "2027-01-22", statut: "a-faire", archivee: false },
      { titre: "retard", ech: "2026-12-21", statut: "a-faire", archivee: false }
    ] },
    $: id => elements[id] || null,
    remplirFiltres: () => {},
    actionsTriees: liste => liste,
    carteAction: a => a.titre,
    todayISO: () => "2026-12-22",
    dateISOPlusJours: datePlus
  };
  vm.createContext(context);
  vm.runInContext(source, context);
  elements["act-f-statut"].value = "echeances7";
  context.__test.renduActions();
  assert(elements["act-liste"].innerHTML.includes("today"));
  assert(elements["act-liste"].innerHTML.includes("day7"));
  assert(!elements["act-liste"].innerHTML.includes("day8"));
  assert(!elements["act-liste"].innerHTML.includes("retard"));
  elements["act-f-statut"].value = "echeances30";
  context.__test.renduActions();
  for (const titre of ["today", "day7", "day8", "day30"]) assert(elements["act-liste"].innerHTML.includes(titre));
  assert(!elements["act-liste"].innerHTML.includes("day31"));
});

test("pilotage : charge à 7 et 30 jours par site", () => {
  const c = contextePilotage();
  const rows = c.window.notionPilotage.agregationSites([
    { site: "Site A", statut: "a-faire", ech: "2026-12-22" },
    { site: "Site A", statut: "a-faire", ech: "2026-12-29" },
    { site: "Site A", statut: "a-faire", ech: "2026-12-30" },
    { site: "Site A", statut: "a-faire", ech: "2027-01-21" },
    { site: "Site A", statut: "a-faire", ech: "2027-01-22" },
    { site: "Site A", statut: "a-faire", ech: "2026-12-21" },
    { site: "Site A", statut: "a-faire", ech: "" },
    { site: "Site A", statut: "fait", ech: "2026-12-22" }
  ], [], [], "2026-12-22", ["Site A"]);
  const a = rows.find(r => r.nom === "Site A");
  assert.strictEqual(a.echeances7, 2);
  assert.strictEqual(a.echeances30, 4);
  assert.strictEqual(a.retards, 1);
});

test("traçabilité : décision d'origine et lien inverse", () => {
  const source = entre(app, "let actionId = null;", "\nfunction ouvrirAction") +
    "\n;globalThis.__test = { decisionsReunion, sourceReunionDepuis, normaliserSourceReunion, actionsLieesReunion, rendreActionsLieesReunion, rendreSourceActionReunion, badgeSourceReunion, setSource(s) { actionSourceReunion = s; } };";
  const elements = {};
  function element(id) {
    if (!elements[id]) elements[id] = {
      value: "", innerHTML: "", textContent: "", disabled: false,
      classList: { add() {}, remove() {}, toggle() {} }
    };
    return elements[id];
  }
  const context = {
    state: {
      actions: [],
      reunions: [{ id: "r1", date: "2026-12-20", titre: "Revue", decisions: "Décision un\nDécision deux" }]
    },
    $: element,
    esc: v => String(v),
    fmtDate: iso => iso
  };
  vm.createContext(context);
  vm.runInContext(source, context);
  const r = context.state.reunions[0];
  const src = context.__test.sourceReunionDepuis(r, 1);
  assert.strictEqual(src.id, "r1");
  assert.strictEqual(src.decisionIndex, 1);
  assert.strictEqual(src.decision, "Décision deux");
  context.state.actions = [{ id: "a1", titre: "Action liée", sourceReunion: src }];
  context.__test.rendreActionsLieesReunion("r1");
  assert(element("f-r-actions-liees").innerHTML.includes('data-action-liee="a1"'));
  assert(element("f-r-actions-liees").innerHTML.includes("Décision 2"));
  context.__test.setSource(src);
  context.__test.rendreSourceActionReunion();
  assert(element("f-a-source-decision").innerHTML.includes("Décision un"));
  assert(element("f-a-source-decision").innerHTML.includes("Décision deux"));
  assert.strictEqual(element("f-a-source-decision").value, "1");
  assert(context.__test.badgeSourceReunion({ sourceReunion: src }).includes("décision 2"));
});

test("traçabilité : les champs en cours sont enregistrés avant le lien", () => {
  const source = entre(app, "function majReunionCourante", "\nfunction enregistrerReunion") +
    "\n;globalThis.__test = { majReunionCourante };";
  const valeurs = {
    "f-r-date": "2026-12-22", "f-r-titre": "", "f-r-site": "Site A",
    "f-r-participants": "", "f-r-notes": "Notes", "f-r-decisions": "Décision un"
  };
  const context = {
    reunionId: null,
    state: { reunions: [] },
    val: id => valeurs[id] || "",
    uid: () => "r-nouveau",
    todayISO: () => "2026-12-22",
    fmtDate: iso => iso
  };
  vm.createContext(context);
  vm.runInContext(source, context);
  const r = context.__test.majReunionCourante(true);
  assert.strictEqual(r.id, "r-nouveau");
  assert.strictEqual(r.titre, "Compte rendu du 2026-12-22");
  assert.strictEqual(context.state.reunions.length, 1);
  assert.strictEqual(context.reunionId, "r-nouveau");
});

/* Contrôles spécifiques à la version 1.0.89 */
test("notifications : alertes J-7, J-1, retards et priorités", () => {
  const source = entre(app, "function alerteEcheanceAction", "\nfunction majBadgeNotifications") +
    "\n;globalThis.__test = { notificationsAction };";
  const context = {
    state: { actions: [
      { id: "retard", titre: "Retard", ech: "2026-12-21", statut: "a-faire", archivee: false },
      { id: "j7", titre: "J-7", ech: "2026-12-30", statut: "a-faire", archivee: false },
      { id: "j1", titre: "J-1", ech: "2026-12-24", statut: "a-faire", archivee: false },
      { id: "autre", titre: "Hors alerte", ech: "2026-12-25", statut: "a-faire", archivee: false },
      { id: "archive", titre: "Archivée", ech: "2026-12-21", statut: "a-faire", archivee: true },
      { id: "fait", titre: "Soldée", ech: "2026-12-21", statut: "fait", archivee: true },
      { id: "prio", titre: "Priorité", statut: "a-faire", archivee: false, prio: true }
    ] },
    todayISO: () => "2026-12-23",
    dateValide: v => /^\d{4}-\d{2}-\d{2}$/.test(String(v || "")),
    ecartJours: (a, b) => Math.round((new Date(b + "T12:00:00Z") - new Date(a + "T12:00:00Z")) / 86400000),
    estActive: a => a.statut !== "fait" && a.statut !== "annule" && !a.archivee,
    actionsTriees: liste => liste
  };
  vm.createContext(context);
  vm.runInContext(source, context);
  const notes = context.__test.notificationsAction();
  assert.strictEqual(notes.length, 4);
  assert.strictEqual(notes.find(n => n.action.id === "retard").retard, true);
  assert.strictEqual(notes.find(n => n.action.id === "j7").j7, true);
  assert.strictEqual(notes.find(n => n.action.id === "j1").j1, true);
  assert.strictEqual(notes.find(n => n.action.id === "prio").priorite, true);
  assert(!notes.some(n => n.action.id === "autre" || n.action.id === "archive" || n.action.id === "fait"));
});

test("charge par responsable : ouverts, retards et priorités", () => {
  const source = entre(app, "function chargeParResponsable", "\nfunction renduChargeResponsables") +
    "\n;globalThis.__test = { chargeParResponsable };";
  const context = { todayISO: () => "2026-12-23" };
  vm.createContext(context);
  vm.runInContext(source, context);
  const rows = context.__test.chargeParResponsable([
    { resp: "Alice", ech: "2026-12-21", prio: true },
    { resp: "Alice", ech: "2026-12-30", prio: false },
    { resp: "Alice", ech: "", prio: false },
    { resp: "Bob", ech: "2026-12-24", prio: false },
    { resp: "", ech: "2026-12-20", prio: false }
  ], "2026-12-23");
  const alice = rows.find(r => r.nom === "Alice");
  const bob = rows.find(r => r.nom === "Bob");
  const sans = rows.find(r => r.nom === "Non renseigné");
  assert.strictEqual(alice.ouvertes, 3);
  assert.strictEqual(alice.retards, 1);
  assert.strictEqual(alice.priorites, 1);
  assert.strictEqual(bob.ouvertes, 1);
  assert.strictEqual(bob.retards, 0);
  assert.strictEqual(sans.sansResponsable, true);
  assert.strictEqual(rows[0].nom, "Alice");
});

test("réunions : chaque fiche porte un gestionnaire inline d'ouverture", () => {
  const source = entre(app, "function renduReunions()", "\n/* ---------- Rendu : vue Indicateurs ---------- */") +
    "\n;globalThis.__test = { renduReunions };";
  const sourceClic = entre(app, "function clicCarteReunion(e, carte)", "\nfunction ouvrirReunion(id)") +
    "\n;globalThis.__test.clicCarteReunion = clicCarteReunion;";
  const elements = {
    "reu-liste": { innerHTML: "" },
    "reu-f-site": { value: "" }
  };
  const ouvertures = [];
  const context = {
    state: {
      actions: [],
      reunions: [{ id: "r1", date: "2026-12-20", titre: "Revue", site: "Site A", participants: "Alice", notes: "", decisions: "" }]
    },
    $: id => elements[id] || null,
    remplirFiltresReunions: () => {},
    actionsLieesReunion: () => [],
    esc: v => String(v),
    fmtDate: iso => iso,
    ouvrirReunion: id => ouvertures.push(id),
    document: { querySelectorAll: () => [] }
  };
  vm.createContext(context);
  vm.runInContext(source, context);
  vm.runInContext(sourceClic, context);
  context.__test.renduReunions();
  const htmlCartes = elements["reu-liste"].innerHTML;
  assert(htmlCartes.includes('data-id="r1"'));
  assert(htmlCartes.includes('onclick="clicCarteReunion(event, this)"'), "La fiche doit porter son gestionnaire inline");
  const carte = { getAttribute(name) { return name === "data-id" ? "r1" : null; } };
  let propagationArrete = false;
  context.__test.clicCarteReunion({ target: { closest: () => null }, stopPropagation: () => { propagationArrete = true; } }, carte);
  assert.deepStrictEqual(ouvertures, ["r1"]);
  assert.strictEqual(propagationArrete, true, "La propagation doit éviter un double traitement par la liste");
  context.__test.clicCarteReunion({ target: { closest: () => ({}) }, stopPropagation: () => { throw new Error("Un bouton ne doit pas être intercepté"); } }, carte);
  assert.deepStrictEqual(ouvertures, ["r1"], "Les boutons de la fiche doivent rester délégués");
});

test("réunions : la fenêtre s'ouvre en création et en modification", () => {
  const sourceLiens = entre(app, "function actionsLieesReunion(id)", "\nfunction rendreSourceActionReunion()");
  const sourceOuverture = entre(app, "function adapterHauteurChamp(ta)", "\nfunction fermerReunion()") +
    "\n;globalThis.__test = { ouvrirReunion };";
  const ids = ["f-r-titre-fen", "f-r-date", "f-r-titre", "f-r-site", "f-r-participants", "f-r-notes", "f-r-decisions", "f-r-supprimer", "f-r-actions-liees", "modal-reunion"];
  const elements = {};
  for (const id of ids) {
    elements[id] = {
      value: "", textContent: "", innerHTML: "", scrollHeight: 100, style: {},
      classList: {
        add(c) { this.added = c; },
        toggle(c, force) { this.toggled = [c, force]; },
        remove() {}
      }
    };
  }
  const context = {
    state: {
      actions: [],
      reunions: [{ id: "r1", date: "2026-12-20", titre: "Revue", site: "Site A", participants: "Alice", notes: "Notes", decisions: "Décision" }]
    },
    $: id => elements[id] || null,
    todayISO: () => "2026-12-25",
    esc: v => String(v)
  };
  vm.createContext(context);
  vm.runInContext(sourceLiens + "\n" + sourceOuverture, context);
  context.__test.ouvrirReunion(null);
  assert.strictEqual(elements["modal-reunion"].classList.added, "open");
  assert.strictEqual(elements["f-r-titre-fen"].textContent, "Nouveau compte rendu");
  context.__test.ouvrirReunion("r1");
  assert.strictEqual(elements["f-r-titre-fen"].textContent, "Modifier le compte rendu");
  assert.strictEqual(elements["f-r-titre"].value, "Revue");
});

(async () => {
  let reussis = 0;
  let echoues = 0;
  for (const t of tests) {
    try {
      await t.fn();
      reussis += 1;
      console.log("ok - " + t.name);
    } catch (e) {
      echoues += 1;
      console.error("not ok - " + t.name);
      console.error("  " + (e && e.message ? e.message : e));
    }
  }
  console.log("\n" + reussis + " réussis, " + echoues + " échoués");
  if (echoues) process.exit(1);
})();
