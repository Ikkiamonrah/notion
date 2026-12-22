const fs = require("fs");
const path = require("path");
const vm = require("vm");
const assert = require("assert");

const root = path.resolve(__dirname, "..");
const app = fs.readFileSync(path.join(root, "js/app.js"), "utf8");
const sw = fs.readFileSync(path.join(root, "sw.js"), "utf8");
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
const readme = fs.readFileSync(path.join(root, "README.md"), "utf8");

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
test("versions 1.0.81 alignées", () => {
  assert(app.includes('const APPV = "1.0.81";'));
  assert(sw.includes('const CACHE = "notion-1.0.81";'));
  assert(html.includes("Notion · version 1.0.81"));
  assert(html.includes('id="upFrom">1.0.80<'));
  assert(html.includes('id="upTo">1.0.81<'));
});
test("README limité aux deux dernières versions", () => {
  const versions = Array.from(readme.matchAll(/^- (\d+\.\d+\.\d+) :/gm)).map(m => m[1]);
  assert.deepStrictEqual(versions, ["1.0.81", "1.0.80"]);
});
test("identifiants HTML uniques et boutons de sécurité présents", () => {
  const ids = Array.from(html.matchAll(/\bid="([^"]+)"/g)).map(m => m[1]);
  assert.strictEqual(new Set(ids).size, ids.length, "Identifiant HTML dupliqué");
  for (const id of ["btn-sync-backup", "btn-sync-restore", "sync-backup-info", "gh-statut"]) {
    assert(ids.includes(id), "Identifiant absent : " + id);
  }
});
test("clés localStorage existantes conservées", () => {
  for (const cle of ['const DATA_KEY = "notion-v1";', 'const THEME_KEY = "notion-theme";', 'const GH_KEY = "notion-gh";', 'const IA_KEY = "notion-ia";', 'const SYNC_BACKUP_KEY = "notion-sync-backup";']) {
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
    masterplan: [{ titre: " p ", debut: "invalide", statut: "inconnu" }],
    sites: [{ nom: " site ", couleur: "#A1B2C3" }, { nom: "", couleur: "#A1B2C3" }],
    faits: [{ texte: " fait ", date: "2026-12-01", section: "inconnue" }, { texte: " " }]
  });
  const s = c.__test.getState();
  assert.strictEqual(Array.isArray(s.kpis[0].valeurs), true);
  assert.strictEqual(s.kpis[0].valeurs.length, 0);
  assert.strictEqual(s.masterplan[0].titre, "p");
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
    APP: "Notion", APPV: "1.0.81", GH_KEY: "notion-gh", SYNC_BACKUP_KEY: "notion-sync-backup",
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
