// Mate of War v1.72 — portage exact de la version Muse.
// Client compilé Muse v1.72 servi tel quel depuis public/ (HTML/CSS/JS,
// images et musiques MP3 en .b64 texte décodés à la volée, octets
// identiques) ; logique de jeu portée telle quelle depuis
// server/src/actions.ts (actions.mjs). Seul le transport change :
// POST /actions {action,args} -> {data} | {error}.
// Base de données : salons en mémoire (comme avant). Classement global :
// si MATE_OF_WAR_LEADERBOARD_DATABASE_URL est défini (Neon Postgres,
// variable d'environnement Render uniquement, jamais commitée), toutes
// ses opérations passent par privileged.mjs (porté tel quel depuis
// server/src/privileged.ts) et survivent aux updates/redéploiements.
// Sans cette variable, repli local JSON sur disque (éphémère sur Render
// gratuit : le classement repart alors à zéro à chaque redéploiement).
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { Actions } from "./actions.mjs";
import { privilegedHandlers } from "./privileged.mjs";

const root = path.dirname(fileURLToPath(import.meta.url));
const pub = path.join(root, "public");
const dataFile = process.env.MATE_OF_WAR_DATA_FILE || path.join(root, ".mate-of-war-data.json");

/* ------------------------------------------------------------------ */
/* Mini couche base de données compatible avec les descripteurs       */
/* eq/and/desc/sql produits par actions.mjs (voir le stub en tête).    */
/* Tables : rooms (mémoire), leaderboardPlayers et leaderboardGames   */
/* (persistées). Clés primaires : code / deviceHash / gameKey.        */
/* ------------------------------------------------------------------ */
const PRIMARY_KEY = { rooms: "code", leaderboardPlayers: "deviceHash", leaderboardGames: "gameKey" };
const DEFAULTS = {
  leaderboardPlayers: { soloW: 0, soloL: 0, soloD: 0, multiW: 0, multiL: 0, multiD: 0, streak: 0, bestStreak: 0 },
};
const tables = { rooms: new Map(), leaderboardPlayers: new Map(), leaderboardGames: new Map() };

function loadPersisted() {
  try {
    const raw = JSON.parse(fs.readFileSync(dataFile, "utf8"));
    for (const name of ["leaderboardPlayers", "leaderboardGames"]) {
      const rows = Array.isArray(raw?.[name]) ? raw[name] : [];
      for (const row of rows) {
        const key = row?.[PRIMARY_KEY[name]];
        if (typeof key === "string") tables[name].set(key, row);
      }
    }
    console.log(`Classement chargé : ${tables.leaderboardPlayers.size} joueur(s), ${tables.leaderboardGames.size} partie(s) comptée(s).`);
  } catch (e) {
    if (e.code !== "ENOENT") console.warn("Classement illisible, départ à zéro :", e.message);
  }
}
let persistWarned = false;
function persist() {
  try {
    const payload = JSON.stringify({
      leaderboardPlayers: [...tables.leaderboardPlayers.values()],
      leaderboardGames: [...tables.leaderboardGames.values()],
    });
    const tmp = dataFile + ".tmp";
    fs.writeFileSync(tmp, payload);
    fs.renameSync(tmp, dataFile); // remplacement atomique
  } catch (e) {
    if (!persistWarned) { persistWarned = true; console.warn("Persistance du classement impossible (disque en lecture seule ?) :", e.message); }
  }
}
loadPersisted();

/** Évalue une expression sql`` arithmétique sur une ligne : colonnes,
 *  nombres, + - * / parenthèses, MAX(a,b), comparaisons > <. */
function evalSql(expr, row) {
  let out = "";
  expr.strings.forEach((part, i) => {
    out += part;
    if (i < expr.values.length) {
      const v = expr.values[i];
      if (v && v.__col) out += `(${Number(row?.[v.column] ?? 0)})`;
      else if (v && v.__sql) out += `(${evalSql(v, row)})`;
      else if (typeof v === "number") out += `(${v})`;
      else throw new Error("Valeur sql non gérée par le portage exact.");
    }
  });
  const js = out.replace(/\bMAX\s*\(/g, "Math.max(");
  if (!/^[0-9+\-*/().,<>=\sA-Za-z]*$/.test(js) || /\b(?!Math|max\b)[A-Za-z]/.test(js.replace(/Math\.max/g, "")))
    throw new Error("Expression sql refusée par le portage exact : " + out);
  return Function(`"use strict"; return (${js});`)();
}
function matchWhere(cond, row) {
  if (!cond) return true;
  if (cond.__eq) return row[cond.col.column] === cond.val;
  if (cond.__and) return cond.conds.every((c) => matchWhere(c, row));
  if (cond.__sql) {
    const text = cond.strings.join("?");
    if (/NOT EXISTS/i.test(text)) return !tables.leaderboardGames.has(cond.values[cond.values.length - 1]);
    return !!evalSql(cond, row);
  }
  throw new Error("Condition non gérée par le portage exact.");
}
const orderValue = (expr, row) =>
  expr && expr.__col ? row[expr.column] : expr && expr.__sql ? evalSql(expr, row) : expr;

/** Requête paresseuse et "thenable" : rien ne s'exécute avant l'await
 *  (indispensable pour db.batch : la mise à jour conditionnelle doit
 *  partir avant l'insertion anti-doublon, dans le même lot). */
class Query {
  constructor(run) { this.run = run; this.done = false; this.result = undefined; }
  exec() { if (!this.done) { this.done = true; this.result = this.run(); } return this.result; }
  then(onOk, onErr) { return Promise.resolve().then(() => this.exec()).then(onOk, onErr); }
}

function makeDb() {
  return {
    select() {
      let table = null, cond = null, orders = [], limitN = null;
      const q = new Query(() => {
        let rows = [...tables[table.__table].values()].filter((r) => matchWhere(cond, r));
        if (orders.length) rows.sort((a, b) => {
          for (const o of orders) {
            const isDesc = !!(o && o.__desc);
            const va = orderValue(isDesc ? o.expr : o, a);
            const vb = orderValue(isDesc ? o.expr : o, b);
            if (va !== vb) return (va < vb ? -1 : 1) * (isDesc ? -1 : 1);
          }
          return 0;
        });
        if (limitN !== null) rows = rows.slice(0, limitN);
        return rows.map((r) => ({ ...r }));
      });
      q.from = (t) => { table = t; return q; };
      q.where = (c) => { cond = c; return q; };
      q.orderBy = (...o) => { orders = o; return q; };
      q.limit = (n) => { limitN = n; return q; };
      return q;
    },
    insert(table) {
      let values = null, conflictNothing = false;
      const q = new Query(() => {
        const name = table.__table;
        const row = { ...(DEFAULTS[name] ?? {}), ...values };
        const key = row[PRIMARY_KEY[name]];
        if (tables[name].has(key)) {
          if (conflictNothing) return;
          throw new Error(`Clé déjà présente dans ${name}.`);
        }
        tables[name].set(key, row);
        if (name !== "rooms") persist();
      });
      q.values = (v) => { values = v; return q; };
      q.onConflictDoNothing = () => { conflictNothing = true; return q; };
      return q;
    },
    update(table) {
      let set = null, cond = null;
      const q = new Query(() => {
        const name = table.__table;
        let changed = false;
        for (const row of tables[name].values()) {
          if (!matchWhere(cond, row)) continue;
          const next = {};
          for (const [k, v] of Object.entries(set))
            next[k] = v && v.__sql ? evalSql(v, row) : v; // évalué sur l'ancienne ligne
          Object.assign(row, next);
          changed = true;
        }
        if (changed && name !== "rooms") persist();
      });
      q.set = (v) => { set = v; return q; };
      q.where = (c) => { cond = c; return q; };
      return q;
    },
    delete(table) {
      let cond = null;
      const q = new Query(() => {
        const name = table.__table;
        for (const [key, row] of [...tables[name].entries()])
          if (matchWhere(cond, row)) tables[name].delete(key);
        if (name !== "rooms") persist();
      });
      q.where = (c) => { cond = c; return q; };
      return q;
    },
    // Lot transactionnel du classement : exécution synchrone, dans l'ordre,
    // donc atomique vis-à-vis des autres requêtes du processus.
    async batch(queries) { for (const q of queries) q.exec(); },
  };
}

// Contexte compatible avec actions.ts (ctx.db + ctx.invalidateQueries
// + ctx.executePrivileged branché sur les handlers privilégiés Neon).
//
// BUILD PUBLIC (v1.72) — verrouillage fail-closed : dans Muse, l'absence
// de base externe signifie « prototype » (mode développeur Histoire ouvert,
// tout débloqué). Ce serveur-ci est le build public : il ne doit JAMAIS
// hériter de ce comportement. Si Neon n'est pas configuré (variable
// absente, staging local), devAccess répond donc « configuré, devMode
// false » : chapitres Histoire verrouillés, pas de « Passer la mission »,
// déblocages campagne normaux, pour tout le monde. Quand Neon est
// configuré (Render), la réponse vient telle quelle de privileged.mjs :
// seuls les appareils épinglés de Warrake et Bitofion (table
// mate_of_war_dev_devices, liés à l'appareil, pas au pseudo) ont le mode
// développeur, et allUnlocked reste false pour tous (actions.mjs).
// Le classement sans Neon retombe sur le fichier JSON local, comme avant.
const ctx = {
  invalidateQueries() {},
  db: () => makeDb(),
  async executePrivileged(descriptor, args) {
    const name = descriptor?.__privileged;
    const handler = name && privilegedHandlers[name];
    if (typeof handler !== "function")
      throw new Error("Fonction privilégiée inconnue : " + String(name));
    const result = await handler(args);
    if (args?.operation === "devAccess" && result && result.configured === false)
      return { operation: "devAccess", configured: true, error: null, devMode: false };
    return result;
  },
};

const MIME = { ".html":"text/html; charset=utf-8", ".js":"text/javascript; charset=utf-8",
  ".css":"text/css; charset=utf-8", ".png":"image/png", ".webp":"image/webp",
  ".jpg":"image/jpeg", ".jpeg":"image/jpeg", ".gif":"image/gif",
  ".svg":"image/svg+xml", ".json":"application/json",
  ".mp3":"audio/mpeg", ".wav":"audio/wav", ".ogg":"audio/ogg" };

const b64Cache = new Map();
const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, "http://x");
  if (url.pathname === "/actions" && req.method === "POST") {
    let body = "";
    req.on("data", (c) => { body += c; if (body.length > 1e6) req.destroy(); });
    req.on("end", async () => {
      res.setHeader("content-type", "application/json; charset=utf-8");
      try {
        const { action, args } = JSON.parse(body || "{}");
        const def = Actions[action];
        if (!def || typeof def.handler !== "function") throw new Error("Action inconnue.");
        const data = await def.handler(ctx, args ?? {});
        res.end(JSON.stringify({ data }));
      } catch (e) {
        res.statusCode = 200; // le client lit {error} dans le corps
        res.end(JSON.stringify({ error: e instanceof Error ? e.message : String(e) }));
      }
    });
    return;
  }
  let file = url.pathname === "/" ? "/index.html" : decodeURIComponent(url.pathname);
  const full = path.normalize(path.join(pub, file));
  // Assets binaires livrés en base64 texte (.b64) : décodés à la volée, octets identiques.
  if (full.startsWith(pub) && !fs.existsSync(full) && fs.existsSync(full + ".b64")) {
    if (!b64Cache.has(full)) b64Cache.set(full, Buffer.from(fs.readFileSync(full + ".b64", "utf8"), "base64"));
    res.setHeader("content-type", MIME[path.extname(full)] || "application/octet-stream");
    return res.end(b64Cache.get(full));
  }
  if (!full.startsWith(pub) || !fs.existsSync(full) || fs.statSync(full).isDirectory()) {
    // SPA fallback
    const index = path.join(pub, "index.html");
    res.setHeader("content-type", MIME[".html"]);
    return res.end(fs.readFileSync(index));
  }
  res.setHeader("content-type", MIME[path.extname(full)] || "application/octet-stream");
  res.end(fs.readFileSync(full));
});
const port = process.env.PORT || 3000;
server.listen(port, () => console.log("Mate of War v1.72 exact sur le port " + port));
