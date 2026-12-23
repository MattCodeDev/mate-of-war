// Mate of War — portage exact de la version Muse.
// Client compilé Muse servi tel quel depuis public/ ; logique de jeu portée
// telle quelle depuis server/src/actions.ts (actions.mjs). Seul le transport
// change : POST /actions {action,args} -> {data} | {error}, salons en mémoire.
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { Actions } from "./actions.mjs";

const root = path.dirname(fileURLToPath(import.meta.url));
const pub = path.join(root, "public");
const rooms = new Map(); // code -> {code,state,updatedAt}

// Contexte compatible avec actions.ts (ctx.db + ctx.invalidateQueries)
const ctx = {
  invalidateQueries() {},
  db() {
    return {
      select: () => ({ from: () => ({ where: (cond) => ({ limit: async () => {
        const row = rooms.get(cond.val); return row ? [row] : [];
      } }) }) }),
      insert: () => ({ values: async (v) => { rooms.set(v.code, v); } }),
      update: () => ({ set: (v) => ({ where: async (cond) => {
        const row = rooms.get(cond.val); if (row) Object.assign(row, v);
      } }) }),
      delete: () => ({ where: async (cond) => { rooms.delete(cond.val); } }),
    };
  },
};

const MIME = { ".html":"text/html; charset=utf-8", ".js":"text/javascript; charset=utf-8",
  ".css":"text/css; charset=utf-8", ".png":"image/png", ".webp":"image/webp",
  ".jpg":"image/jpeg", ".svg":"image/svg+xml", ".json":"application/json" };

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
server.listen(port, () => console.log("Mate of War exact sur le port " + port));
