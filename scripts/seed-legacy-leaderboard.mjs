// Semis unique des anciennes stats publiques dans Neon, avant la
// bascule du classement durable. Usage :
//   MATE_OF_WAR_LEADERBOARD_DATABASE_URL=postgresql://… \
//     node scripts/seed-legacy-leaderboard.mjs legacy.json
//   node scripts/seed-legacy-leaderboard.mjs legacy.json --dry-run
// legacy.json : tableau d'entrées, ou {"entries":[…]}, ou la réponse
// complète de getLeaderboard ({"leaderboard":{"entries":[…]}}).
// Chaque entrée : name, soloW, soloL, soloD, multiW, multiL, multiD,
// streak, bestStreak (compteurs manquants = 0). Les pseudos en double
// (insensible à la casse) sont fusionnés : compteurs additionnés,
// séries au maximum. Ligne semée sous
// device_hash = SHA-256 hex de "mate-of-war-legacy:<pseudo minuscules>",
// exactement le hash que privileged.mjs réclame au retour du joueur.
// Réexécuter le semis remplace les lignes legacy (idempotent tant
// qu'elles n'ont pas été réclamées).
import fs from "node:fs";
import crypto from "node:crypto";

const args = process.argv.slice(2).filter((a) => a !== "--dry-run");
const dryRun = process.argv.includes("--dry-run");
if (args.length !== 1) {
  console.error("Usage : node scripts/seed-legacy-leaderboard.mjs <legacy.json> [--dry-run]");
  process.exit(2);
}
const raw = JSON.parse(fs.readFileSync(args[0], "utf8"));
const entries = Array.isArray(raw) ? raw : raw.entries ?? raw.leaderboard?.entries;
if (!Array.isArray(entries)) {
  console.error("Format attendu : tableau d'entrées ou {\"entries\":[…]}.");
  process.exit(2);
}
const FIELDS = ["soloW", "soloL", "soloD", "multiW", "multiL", "multiD"];
const merged = new Map();
for (const e of entries) {
  const name = String(e?.name ?? "").trim().slice(0, 20);
  if (!name) continue;
  const key = name.toLowerCase();
  const row = merged.get(key) ?? {
    name, soloW: 0, soloL: 0, soloD: 0, multiW: 0, multiL: 0, multiD: 0,
    streak: 0, bestStreak: 0,
  };
  for (const f of FIELDS) row[f] += Math.max(0, Math.trunc(Number(e[f]) || 0));
  row.streak = Math.max(row.streak, Math.max(0, Math.trunc(Number(e.streak) || 0)));
  row.bestStreak = Math.max(row.bestStreak, row.streak,
    Math.max(0, Math.trunc(Number(e.bestStreak) || 0)));
  merged.set(key, row);
}
const rows = [...merged.values()]
  .filter((r) => FIELDS.some((f) => r[f] > 0))
  .map((r) => ({
    ...r,
    deviceHash: crypto.createHash("sha256")
      .update(`mate-of-war-legacy:${r.name.trim().toLowerCase()}`).digest("hex"),
  }));
console.log(`${rows.length} ligne(s) legacy à semer :`);
for (const r of rows)
  console.log(`  ${r.name} — solo ${r.soloW}V/${r.soloL}D/${r.soloD}N, ` +
    `multi ${r.multiW}V/${r.multiL}D/${r.multiD}N, série ${r.streak} (max ${r.bestStreak})`);
if (dryRun) { console.log("--dry-run : rien écrit."); process.exit(0); }

const url = process.env.MATE_OF_WAR_LEADERBOARD_DATABASE_URL?.trim();
if (!url) {
  console.error("MATE_OF_WAR_LEADERBOARD_DATABASE_URL manquante (chaîne Neon, jamais commitée).");
  process.exit(2);
}
const { neon } = await import("@neondatabase/serverless");
const sql = neon(url);
const now = Date.now();
await sql.transaction([
  sql`CREATE TABLE IF NOT EXISTS mate_of_war_leaderboard_players (
    device_hash TEXT PRIMARY KEY, name TEXT NOT NULL,
    solo_w INTEGER NOT NULL DEFAULT 0 CHECK (solo_w >= 0),
    solo_l INTEGER NOT NULL DEFAULT 0 CHECK (solo_l >= 0),
    solo_d INTEGER NOT NULL DEFAULT 0 CHECK (solo_d >= 0),
    multi_w INTEGER NOT NULL DEFAULT 0 CHECK (multi_w >= 0),
    multi_l INTEGER NOT NULL DEFAULT 0 CHECK (multi_l >= 0),
    multi_d INTEGER NOT NULL DEFAULT 0 CHECK (multi_d >= 0),
    streak INTEGER NOT NULL DEFAULT 0 CHECK (streak >= 0),
    best_streak INTEGER NOT NULL DEFAULT 0 CHECK (best_streak >= 0),
    created_at DOUBLE PRECISION NOT NULL, updated_at DOUBLE PRECISION NOT NULL)`,
  sql`CREATE TABLE IF NOT EXISTS mate_of_war_leaderboard_games (
    game_key TEXT PRIMARY KEY, device_hash TEXT NOT NULL,
    recorded_at DOUBLE PRECISION NOT NULL)`,
  ...rows.map((r) => sql`
    INSERT INTO mate_of_war_leaderboard_players
      (device_hash, name, solo_w, solo_l, solo_d, multi_w, multi_l, multi_d,
       streak, best_streak, created_at, updated_at)
    VALUES (${r.deviceHash}, ${r.name}, ${r.soloW}, ${r.soloL}, ${r.soloD},
            ${r.multiW}, ${r.multiL}, ${r.multiD}, ${r.streak}, ${r.bestStreak},
            ${now}, ${now})
    ON CONFLICT (device_hash) DO UPDATE SET
      name = EXCLUDED.name, solo_w = EXCLUDED.solo_w, solo_l = EXCLUDED.solo_l,
      solo_d = EXCLUDED.solo_d, multi_w = EXCLUDED.multi_w,
      multi_l = EXCLUDED.multi_l, multi_d = EXCLUDED.multi_d,
      streak = EXCLUDED.streak, best_streak = EXCLUDED.best_streak,
      updated_at = EXCLUDED.updated_at`),
]);
console.log("Semis terminé dans Neon.");
