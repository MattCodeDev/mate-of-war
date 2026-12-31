// ../../tmp/mow-v172-build/privileged-stubbed.ts
import { neon } from "@neondatabase/serverless";
var definePrivilegedContracts = (x) => x;
var definePrivilegedHandlers = (_contracts, handlers) => handlers;
var _chain = new Proxy(function() {}, { get: () => _chain, apply: () => _chain });
var z = new Proxy({}, { get: () => _chain });
var privileged = definePrivilegedContracts({
  externalLeaderboard: {
    request: z.discriminatedUnion("operation", [
      z.object({
        operation: z.literal("ensure"),
        deviceHash: z.string().min(1).max(128),
        name: z.string().min(1).max(20)
      }),
      z.object({
        operation: z.literal("payload"),
        myHash: z.string().min(1).max(128).nullable()
      }),
      z.object({
        operation: z.literal("devAccess"),
        deviceHash: z.string().min(1).max(128).nullable()
      }),
      z.object({
        operation: z.literal("record"),
        results: z.array(z.object({
          deviceHash: z.string().min(1).max(128),
          name: z.string().min(1).max(20),
          solo: z.boolean(),
          win: z.boolean(),
          draw: z.boolean(),
          gameKey: z.string().min(1).max(64)
        })).max(2)
      })
    ]),
    response: z.discriminatedUnion("operation", [
      z.object({
        operation: z.literal("ensure"),
        configured: z.boolean(),
        error: z.string().nullable()
      }),
      z.object({
        operation: z.literal("payload"),
        configured: z.boolean(),
        error: z.string().nullable(),
        leaderboard: z.object({
          entries: z.array(z.object({
            rank: z.number(),
            name: z.string(),
            isMe: z.boolean(),
            points: z.number(),
            games: z.number(),
            wins: z.number(),
            rate: z.number(),
            soloW: z.number(),
            soloL: z.number(),
            soloD: z.number(),
            multiW: z.number(),
            multiL: z.number(),
            multiD: z.number(),
            streak: z.number(),
            bestStreak: z.number()
          })),
          me: z.object({
            rank: z.number(),
            name: z.string(),
            isMe: z.boolean(),
            points: z.number(),
            games: z.number(),
            wins: z.number(),
            rate: z.number(),
            soloW: z.number(),
            soloL: z.number(),
            soloD: z.number(),
            multiW: z.number(),
            multiL: z.number(),
            multiD: z.number(),
            streak: z.number(),
            bestStreak: z.number()
          }).nullable(),
          totalPlayers: z.number()
        }).nullable()
      }),
      z.object({
        operation: z.literal("devAccess"),
        configured: z.boolean(),
        error: z.string().nullable(),
        devMode: z.boolean()
      }),
      z.object({
        operation: z.literal("record"),
        configured: z.boolean(),
        error: z.string().nullable()
      })
    ]),
    timeoutMs: 15000
  }
});
var EXTERNAL_LEADERBOARD_ENV = "MATE_OF_WAR_LEADERBOARD_DATABASE_URL";
var UNAVAILABLE_MESSAGE = "Classement global injoignable pour le moment — réessaie dans un instant. Tes parties terminées restent comptées côté serveur.";
var schemaReady = null;
function externalUrl() {
  const url = process.env[EXTERNAL_LEADERBOARD_ENV]?.trim();
  return url || null;
}
function externalSql(url, timeoutMs = 8000) {
  return neon(url, { fetchOptions: { signal: AbortSignal.timeout(timeoutMs) } });
}
function unavailable(error) {
  const raw = error instanceof Error ? error.message : String(error);
  console.error("Classement externe injoignable :", raw.replace(/postgres(?:ql)?:\/\/[^\s]+/gi, "[base masquée]"));
  return UNAVAILABLE_MESSAGE;
}
async function ensureSchema(url) {
  if (schemaReady?.url === url)
    return schemaReady.promise;
  const promise = (async () => {
    const sql = externalSql(url, 1e4);
    await sql.transaction([
      sql`CREATE TABLE IF NOT EXISTS mate_of_war_leaderboard_players (
        device_hash TEXT PRIMARY KEY,
        name TEXT NOT NULL,
        solo_w INTEGER NOT NULL DEFAULT 0 CHECK (solo_w >= 0),
        solo_l INTEGER NOT NULL DEFAULT 0 CHECK (solo_l >= 0),
        solo_d INTEGER NOT NULL DEFAULT 0 CHECK (solo_d >= 0),
        multi_w INTEGER NOT NULL DEFAULT 0 CHECK (multi_w >= 0),
        multi_l INTEGER NOT NULL DEFAULT 0 CHECK (multi_l >= 0),
        multi_d INTEGER NOT NULL DEFAULT 0 CHECK (multi_d >= 0),
        streak INTEGER NOT NULL DEFAULT 0 CHECK (streak >= 0),
        best_streak INTEGER NOT NULL DEFAULT 0 CHECK (best_streak >= 0),
        created_at DOUBLE PRECISION NOT NULL,
        updated_at DOUBLE PRECISION NOT NULL
      )`,
      sql`CREATE TABLE IF NOT EXISTS mate_of_war_leaderboard_games (
        game_key TEXT PRIMARY KEY,
        device_hash TEXT NOT NULL,
        recorded_at DOUBLE PRECISION NOT NULL
      )`,
      sql`CREATE TABLE IF NOT EXISTS mate_of_war_dev_devices (
        label TEXT PRIMARY KEY,
        device_hash TEXT NOT NULL,
        pinned_at DOUBLE PRECISION NOT NULL
      )`
    ]);
  })().catch((error) => {
    if (schemaReady?.promise === promise)
      schemaReady = null;
    throw error;
  });
  schemaReady = { url, promise };
  return promise;
}
async function external(timeoutMs = 8000) {
  const url = externalUrl();
  if (!url)
    return null;
  await ensureSchema(url);
  return externalSql(url, timeoutMs);
}
function playerRow(row) {
  const num = (value) => {
    const n = Number(value);
    return Number.isFinite(n) ? n : 0;
  };
  return {
    deviceHash: String(row.deviceHash ?? ""),
    name: String(row.name ?? "Joueur"),
    soloW: num(row.soloW),
    soloL: num(row.soloL),
    soloD: num(row.soloD),
    multiW: num(row.multiW),
    multiL: num(row.multiL),
    multiD: num(row.multiD),
    streak: num(row.streak),
    bestStreak: num(row.bestStreak)
  };
}
function leaderboardEntry(r, rank, myHash) {
  const games = r.soloW + r.soloL + r.soloD + r.multiW + r.multiL + r.multiD;
  const wins = r.soloW + r.multiW;
  return {
    rank,
    name: r.name,
    isMe: !!myHash && r.deviceHash === myHash,
    points: wins * 3 + r.soloD + r.multiD,
    games,
    wins,
    rate: games > 0 ? Math.round(wins / games * 100) : 0,
    soloW: r.soloW,
    soloL: r.soloL,
    soloD: r.soloD,
    multiW: r.multiW,
    multiL: r.multiL,
    multiD: r.multiD,
    streak: r.streak,
    bestStreak: r.bestStreak
  };
}
var privilegedHandlers = definePrivilegedHandlers(privileged, {
  async externalLeaderboard(args) {
    if (args.operation === "ensure") {
      try {
        const sql = await external(6000);
        if (!sql)
          return { operation: "ensure", configured: false, error: null };
        const now = Date.now();
        await sql`
          INSERT INTO mate_of_war_leaderboard_players (device_hash, name, created_at, updated_at)
          VALUES (${args.deviceHash}, ${args.name}, ${now}, ${now})
          ON CONFLICT (device_hash) DO UPDATE SET name = EXCLUDED.name, updated_at = EXCLUDED.updated_at`;
        return { operation: "ensure", configured: true, error: null };
      } catch (error) {
        return { operation: "ensure", configured: true, error: unavailable(error) };
      }
    }
    if (args.operation === "payload") {
      try {
        const sql = await external();
        if (!sql) {
          return { operation: "payload", configured: false, error: null, leaderboard: null };
        }
        const columns = `device_hash AS "deviceHash", name,
          solo_w AS "soloW", solo_l AS "soloL", solo_d AS "soloD",
          multi_w AS "multiW", multi_l AS "multiL", multi_d AS "multiD",
          streak, best_streak AS "bestStreak"`;
        const gamesExpr = "solo_w + solo_l + solo_d + multi_w + multi_l + multi_d";
        const pointsExpr = "(solo_w + multi_w) * 3 + solo_d + multi_d";
        const winsExpr = "solo_w + multi_w";
        const [entryRows, totalRows, meRows] = await Promise.all([
          sql.query(`SELECT ${columns} FROM mate_of_war_leaderboard_players
             WHERE ${gamesExpr} > 0
             ORDER BY ${pointsExpr} DESC, ${winsExpr} DESC, ${gamesExpr} DESC, updated_at ASC
             LIMIT 50`),
          sql.query(`SELECT COUNT(*)::int AS total FROM mate_of_war_leaderboard_players WHERE ${gamesExpr} > 0`),
          args.myHash ? sql.query(`SELECT ${columns},
                   CASE WHEN ${gamesExpr} = 0 THEN 0 ELSE 1 + (
                     SELECT COUNT(*)::int FROM mate_of_war_leaderboard_players AS other
                     WHERE other.solo_w + other.solo_l + other.solo_d
                         + other.multi_w + other.multi_l + other.multi_d > 0
                       AND (
                         (other.solo_w + other.multi_w) * 3 + other.solo_d + other.multi_d
                           > (mate_of_war_leaderboard_players.solo_w + mate_of_war_leaderboard_players.multi_w) * 3
                             + mate_of_war_leaderboard_players.solo_d + mate_of_war_leaderboard_players.multi_d
                         OR ((other.solo_w + other.multi_w) * 3 + other.solo_d + other.multi_d
                           = (mate_of_war_leaderboard_players.solo_w + mate_of_war_leaderboard_players.multi_w) * 3
                             + mate_of_war_leaderboard_players.solo_d + mate_of_war_leaderboard_players.multi_d
                           AND (other.solo_w + other.multi_w
                             > mate_of_war_leaderboard_players.solo_w + mate_of_war_leaderboard_players.multi_w
                             OR (other.solo_w + other.multi_w
                               = mate_of_war_leaderboard_players.solo_w + mate_of_war_leaderboard_players.multi_w
                               AND (other.solo_w + other.solo_l + other.solo_d
                                   + other.multi_w + other.multi_l + other.multi_d
                                 > mate_of_war_leaderboard_players.solo_w + mate_of_war_leaderboard_players.solo_l
                                   + mate_of_war_leaderboard_players.solo_d + mate_of_war_leaderboard_players.multi_w
                                   + mate_of_war_leaderboard_players.multi_l + mate_of_war_leaderboard_players.multi_d
                                 OR (other.solo_w + other.solo_l + other.solo_d
                                     + other.multi_w + other.multi_l + other.multi_d
                                   = mate_of_war_leaderboard_players.solo_w + mate_of_war_leaderboard_players.solo_l
                                     + mate_of_war_leaderboard_players.solo_d + mate_of_war_leaderboard_players.multi_w
                                     + mate_of_war_leaderboard_players.multi_l + mate_of_war_leaderboard_players.multi_d
                                   AND other.updated_at < mate_of_war_leaderboard_players.updated_at)))))
                   )) END AS rank
                 FROM mate_of_war_leaderboard_players
                 WHERE device_hash = $1`, [args.myHash]) : Promise.resolve([])
        ]);
        const entries = entryRows.map((row, i) => leaderboardEntry(playerRow(row), i + 1, args.myHash));
        const meRow = meRows[0];
        const me = meRow ? leaderboardEntry(playerRow(meRow), Number(meRow.rank) || 0, args.myHash) : null;
        const totalPlayers = Number(totalRows[0]?.total) || 0;
        return {
          operation: "payload",
          configured: true,
          error: null,
          leaderboard: { entries, me, totalPlayers }
        };
      } catch (error) {
        return {
          operation: "payload",
          configured: true,
          error: unavailable(error),
          leaderboard: null
        };
      }
    }
    if (args.operation === "devAccess") {
      try {
        const sql = await external(6000);
        if (!sql)
          return { operation: "devAccess", configured: false, error: null, devMode: false };
        const now = Date.now();
        const pinCutoff = Date.UTC(2026, 11, 28);
        for (const label of ["warrake", "bitofion"]) {
          await sql.query(`INSERT INTO mate_of_war_dev_devices (label, device_hash, pinned_at)
             SELECT $1, device_hash, $2 FROM mate_of_war_leaderboard_players
             WHERE lower(name) = $1
               AND created_at < $3
               AND solo_w + solo_l + solo_d + multi_w + multi_l + multi_d > 0
             ORDER BY solo_w + solo_l + solo_d + multi_w + multi_l + multi_d DESC,
                      solo_w + multi_w DESC, created_at ASC
             LIMIT 1
             ON CONFLICT (label) DO NOTHING`, [label, now, pinCutoff]);
        }
        if (!args.deviceHash)
          return { operation: "devAccess", configured: true, error: null, devMode: false };
        const rows = await sql.query(`SELECT 1 AS ok FROM mate_of_war_dev_devices WHERE device_hash = $1 LIMIT 1`, [args.deviceHash]);
        return {
          operation: "devAccess",
          configured: true,
          error: null,
          devMode: rows.length > 0
        };
      } catch (error) {
        return { operation: "devAccess", configured: true, error: unavailable(error), devMode: false };
      }
    }
    try {
      const sql = await external(6000);
      if (!sql)
        return { operation: "record", configured: false, error: null };
      await Promise.all(args.results.map(async (result) => {
        const now = Date.now();
        await sql`INSERT INTO mate_of_war_leaderboard_players (device_hash, name, created_at, updated_at)
          VALUES (${result.deviceHash}, ${result.name}, ${now}, ${now})
          ON CONFLICT (device_hash) DO NOTHING`;
        await sql.query(`WITH inserted AS (
             INSERT INTO mate_of_war_leaderboard_games (game_key, device_hash, recorded_at)
             VALUES ($1, $2, $3)
             ON CONFLICT (game_key) DO NOTHING
             RETURNING game_key
           )
           UPDATE mate_of_war_leaderboard_players SET
             solo_w = solo_w + $4,
             solo_l = solo_l + $5,
             solo_d = solo_d + $6,
             multi_w = multi_w + $7,
             multi_l = multi_l + $8,
             multi_d = multi_d + $9,
             streak = CASE WHEN $10 = 1 THEN streak + 1 ELSE 0 END,
             best_streak = CASE WHEN $10 = 1 THEN GREATEST(best_streak, streak + 1) ELSE best_streak END,
             updated_at = $3
           WHERE device_hash = $2
             AND EXISTS (SELECT 1 FROM inserted)`, [
          result.gameKey,
          result.deviceHash,
          now,
          result.solo && result.win ? 1 : 0,
          result.solo && !result.win && !result.draw ? 1 : 0,
          result.solo && result.draw ? 1 : 0,
          !result.solo && result.win ? 1 : 0,
          !result.solo && !result.win && !result.draw ? 1 : 0,
          !result.solo && result.draw ? 1 : 0,
          result.win ? 1 : 0
        ]);
      }));
      return { operation: "record", configured: true, error: null };
    } catch (error) {
      return { operation: "record", configured: true, error: unavailable(error) };
    }
  }
});
export {
  privileged,
  privilegedHandlers
};
