// ../../tmp/mow-build/actions-stubbed.ts
var defineAction = (x) => x;
var chain = new Proxy(function() {}, { get: () => chain, apply: () => chain });
var z = new Proxy({}, { get: () => chain });
var privileged = { externalLeaderboard: { __privileged: "externalLeaderboard" } };
var col = (table, column) => ({ __col: true, table, column });
var eq = (column, val) => ({ __eq: true, col: column, val });
var and = (...conds) => ({ __and: true, conds });
var desc = (expr) => ({ __desc: true, expr });
var sql = (strings, ...values) => ({ __sql: true, strings: [...strings], values });
var schema = {
  rooms: { __table: "rooms", code: col("rooms", "code"), state: col("rooms", "state"), updatedAt: col("rooms", "updatedAt") },
  leaderboardPlayers: {
    __table: "leaderboardPlayers",
    deviceHash: col("leaderboardPlayers", "deviceHash"),
    name: col("leaderboardPlayers", "name"),
    soloW: col("leaderboardPlayers", "soloW"),
    soloL: col("leaderboardPlayers", "soloL"),
    soloD: col("leaderboardPlayers", "soloD"),
    multiW: col("leaderboardPlayers", "multiW"),
    multiL: col("leaderboardPlayers", "multiL"),
    multiD: col("leaderboardPlayers", "multiD"),
    streak: col("leaderboardPlayers", "streak"),
    bestStreak: col("leaderboardPlayers", "bestStreak"),
    createdAt: col("leaderboardPlayers", "createdAt"),
    updatedAt: col("leaderboardPlayers", "updatedAt")
  },
  leaderboardGames: {
    __table: "leaderboardGames",
    gameKey: col("leaderboardGames", "gameKey"),
    deviceHash: col("leaderboardGames", "deviceHash"),
    recordedAt: col("leaderboardGames", "recordedAt")
  }
};
var CATALOG = [
  {
    id: "soldat-premier-regiment",
    name: "Soldat de premier r\xE9giment",
    kind: "troupe",
    hp: 3,
    move: 2,
    range: 2,
    vision: 2,
    cost: 55,
    damage2: [1, 2, 3],
    abilityDamage2: null,
    secondDamage2: null,
    heal2: null,
    maxCopies: 2,
    explosive: false,
    explosiveAbility: false,
    blastRadius: 0,
    produces: 0,
    art: "soldat",
    desc: "Le soldat \xE9quilibr\xE9 : ni fragile, ni lent, d\xE9g\xE2ts corrects.",
    ability: "Si une grenade est lanc\xE9e sur lui, lance un d\xE9 : si le r\xE9sultat est [5-6], le soldat plonge de 2 cases en arri\xE8re pour \xE9viter la grenade."
  },
  {
    id: "eclaireur",
    name: "\xC9claireur",
    kind: "troupe",
    hp: 2,
    move: 3,
    range: 1,
    vision: 4,
    cost: 45,
    damage2: [1, 1, 2],
    abilityDamage2: null,
    secondDamage2: null,
    heal2: null,
    maxCopies: 2,
    explosive: false,
    explosiveAbility: false,
    blastRadius: 0,
    produces: 0,
    art: "eclaireur",
    desc: "L'\u0153il de l'arm\xE9e : \xE9clairage \xE9norme, mais tir de pr\xE8s seulement et fragile.",
    ability: "Reconnaissance \uD83D\uDD264 : r\xE9v\xE8le les ennemis \xE0 4 cases pour ton sniper, y compris les troupes cach\xE9es dans les for\xEAts \uD83C\uDF32. Port\xE9e de tir \uD83C\uDFAF1 seulement."
  },
  {
    id: "sniper",
    name: "Sniper",
    kind: "troupe",
    hp: 2,
    move: 1,
    range: 5,
    vision: 1,
    cost: 85,
    damage2: [2, 3, 4],
    abilityDamage2: null,
    secondDamage2: null,
    heal2: null,
    maxCopies: 2,
    explosive: false,
    explosiveAbility: false,
    blastRadius: 0,
    produces: 0,
    art: "sniper",
    desc: "Tir de tr\xE8s loin \uD83C\uDFAF5, d\xE9g\xE2ts 1 / 1,5 / 2 c\u0153urs, mais presque aveugle : il lui faut un \xE9claireur.",
    ability: "Tir embusqu\xE9 \uD83C\uDFAF5, \xE9clairage \uD83D\uDD261, d\xE9g\xE2ts 1 / 1,5 / 2 c\u0153urs selon le d\xE9 : ne peut tirer que sur une cible r\xE9v\xE9l\xE9e par un alli\xE9, un \xE9claireur ou ta base."
  },
  {
    id: "mitrailleur",
    name: "Mitrailleuse",
    kind: "troupe",
    hp: 4,
    move: 1,
    range: 3,
    vision: 2,
    cost: 70,
    damage2: [1, 2, 4],
    abilityDamage2: null,
    secondDamage2: null,
    heal2: null,
    maxCopies: 2,
    explosive: false,
    explosiveAbility: false,
    blastRadius: 0,
    produces: 0,
    art: "mitrailleur",
    desc: "Tir soutenu \xE0 \uD83C\uDFAF3 : d\xE9g\xE2ts moyens mais r\xE9guliers, vie correcte, tr\xE8s lente \xE0 d\xE9placer.",
    ability: "Rafale \uD83C\uDFAF3, \xE9clairage \uD83D\uDD262 : pose-la sur une ligne de tir et elle arrose tout ce qui avance. D\xE9placement \uD83D\uDC631 seulement : choisis bien sa position."
  },
  {
    id: "soldat-elite",
    name: "Soldat d'\xE9lite",
    kind: "troupe",
    hp: 4,
    move: 2,
    range: 2,
    vision: 2,
    cost: 110,
    damage2: [2, 3, 4],
    abilityDamage2: null,
    secondDamage2: [0, 1, 2],
    heal2: null,
    maxCopies: 2,
    explosive: false,
    explosiveAbility: false,
    blastRadius: 0,
    produces: 0,
    art: "elite",
    desc: "Le meilleur soldat : \u2764\uFE0F4, mobile, et il attaque DEUX fois par tour. Au prix fort.",
    ability: "\u2764\uFE0F4 c\u0153urs. \u2694\uFE0F\u2694\uFE0F Double attaque : 1) arme principale (gros d\xE9g\xE2ts \uD83C\uDFAF2), 2) pistolet \uD83D\uDD2B : d\xE9 1 = 0, d\xE9s 2-5 = 0,5 c\u0153ur, d\xE9 6 = 1 c\u0153ur. Un d\xE9 par attaque, cibles s\xE9par\xE9es ou m\xEAme cible, puis \xE9puis\xE9."
  },
  {
    id: "grenadier",
    name: "Grenadier",
    kind: "troupe",
    hp: 3,
    move: 2,
    range: 3,
    vision: 2,
    cost: 65,
    damage2: [1, 2, 3],
    abilityDamage2: [2, 3, 4],
    abilityRange: 2,
    secondDamage2: null,
    heal2: null,
    maxCopies: 2,
    explosive: false,
    explosiveAbility: true,
    blastRadius: 1,
    produces: 0,
    art: "grenadier",
    desc: "D\xE9placement \uD83D\uDC632, tir normal \uD83C\uDFAF3 (\xBD / 1 / 1,5 c\u0153ur au d\xE9), et sa grenade \uD83C\uDFAF2 fait de gros d\xE9g\xE2ts en zone.",
    ability: "Capacit\xE9 Grenade \u2605 \uD83C\uDFAF2 (au choix, recharge 3 tours) : 1 / 1,5 / 2 c\u0153urs en zone, +1 c\u0153ur contre les blind\xE9s, +\xBD c\u0153ur contre les bases. Elle vise une case \xE0 2 cases max, m\xEAme vide ou cach\xE9e dans le brouillard/en for\xEAt (attention au tir ami) ; entre deux grenades, tir normal \uD83C\uDFAF3 : d\xE9s 1-2 = \xBD c\u0153ur, d\xE9s 3-5 = 1 c\u0153ur, d\xE9 6 = 1,5 c\u0153ur."
  },
  {
    id: "medecin",
    name: "M\xE9decin",
    kind: "troupe",
    hp: 2,
    move: 2,
    range: 2,
    vision: 2,
    cost: 50,
    damage2: [0, 1, 1],
    abilityDamage2: null,
    secondDamage2: null,
    heal2: [2, 2, 2],
    maxCopies: 2,
    explosive: false,
    explosiveAbility: false,
    blastRadius: 0,
    produces: 0,
    art: "medecin",
    desc: "Presque aucun d\xE9g\xE2t, \xE9clairage \uD83D\uDD262 : reste derri\xE8re et soigne les soldats \xE0 \uD83C\uDFAF2.",
    ability: "\uD83E\uDE79 Capacit\xE9 Soin (recharge 2 tours) : +1 c\u0153ur \xE0 un soldat alli\xE9 bless\xE9 \xE0 \uD83C\uDFAF2 (pas les v\xE9hicules, pas lui-m\xEAme). Au choix : attaquer faiblement ou soigner."
  },
  {
    id: "ingenieur",
    name: "Ing\xE9nieur",
    kind: "troupe",
    hp: 2,
    move: 2,
    range: 2,
    vision: 2,
    cost: 55,
    damage2: [0, 1, 1],
    abilityDamage2: null,
    secondDamage2: null,
    heal2: [2, 2, 2],
    maxCopies: 2,
    explosive: false,
    explosiveAbility: false,
    blastRadius: 0,
    produces: 0,
    art: "ingenieur",
    desc: "Le m\xE9cano du front : fragile comme le M\xE9decin (\u2764\uFE0F2, d\xE9g\xE2ts tr\xE8s faibles, \xBD c\u0153ur max), mais il remet les v\xE9hicules sur pied.",
    ability: "\uD83D\uDD27 Capacit\xE9 R\xE9paration (recharge 2 tours) : +1 c\u0153ur \xE0 un v\xE9hicule alli\xE9 bless\xE9 \xE0 \uD83C\uDFAF2 (pas les soldats). Au choix : attaquer faiblement ou r\xE9parer."
  },
  {
    id: "poseur-mines",
    name: "Poseur de mines",
    kind: "troupe",
    hp: 3,
    move: 2,
    range: 2,
    vision: 2,
    cost: 60,
    damage2: [1, 1, 2],
    abilityDamage2: null,
    secondDamage2: null,
    heal2: null,
    maxCopies: 2,
    explosive: false,
    explosiveAbility: false,
    blastRadius: 0,
    produces: 0,
    art: "poseur-mines",
    desc: "Tir faible \uD83C\uDFAF2, mais il enterre des mines invisibles pour l'ennemi sur les cases voisines.",
    ability: "\uD83D\uDCA3 Capacit\xE9 Mine (\uD83E\uDE9920 pi\xE8ces \xE0 chaque pose, recharge 2 tours) : pose une mine invisible pour l'ennemi sur une case libre voisine (pas sur un obstacle, une unit\xE9 ou une base). La premi\xE8re unit\xE9 ennemie au sol qui entre sur la case la d\xE9clenche : explosion 1 / 1,5 / 2 c\u0153urs au d\xE9, +1 c\u0153ur contre les blind\xE9s (couvert \u2212\xBD\u2764\uFE0F comme d'habitude). H\xE9licopt\xE8re et drone en vol ne la d\xE9clenchent pas. Tes propres unit\xE9s ne la d\xE9clenchent jamais. Tu vois tes mines sur la map, l'ennemi non."
  },
  {
    id: "officier",
    name: "Officier",
    kind: "troupe",
    hp: 3,
    move: 2,
    range: 2,
    vision: 3,
    cost: 75,
    damage2: [1, 2, 2],
    abilityDamage2: null,
    secondDamage2: null,
    heal2: null,
    maxCopies: 1,
    explosive: false,
    explosiveAbility: false,
    blastRadius: 0,
    produces: 0,
    art: "officier",
    desc: "\xC9clairage \uD83D\uDD263 et ordre de tir : il booste un soldat ou un v\xE9hicule arm\xE9 alli\xE9 proche avant son attaque.",
    ability: "\u2B50 Capacit\xE9 Ordre de tir (recharge 2 tours) : un soldat ou un v\xE9hicule arm\xE9 alli\xE9 \xE0 \uD83C\uDFAF2 qui n'a pas encore attaqu\xE9 gagne +\xBD c\u0153ur de d\xE9g\xE2ts sur ses attaques de ce tour (tir direct et grenade). Au choix : attaquer lui-m\xEAme ou booster un alli\xE9. 1 seul officier par deck."
  },
  {
    id: "medkit",
    name: "Medkit",
    kind: "soin",
    hp: 1,
    move: 0,
    range: 0,
    vision: 0,
    cost: 30,
    damage2: [0, 0, 0],
    abilityDamage2: null,
    secondDamage2: null,
    heal2: [4, 4, 4],
    maxCopies: 2,
    explosive: false,
    explosiveAbility: false,
    blastRadius: 0,
    produces: 0,
    art: "medkit",
    desc: "Carte consommable : ne se d\xE9ploie pas, se joue depuis la main pour soigner +2 c\u0153urs \xE0 un soldat alli\xE9 bless\xE9.",
    ability: "\uD83E\uDE79 Joue-la depuis ta main (30 pi\xE8ces) : +2 c\u0153urs imm\xE9diats \xE0 un soldat alli\xE9 bless\xE9, n'importe o\xF9 sur la map (soldats seulement, pas les v\xE9hicules). Carte consomm\xE9e apr\xE8s usage."
  },
  {
    id: "lance-roquettes",
    name: "Lance-roquettes",
    kind: "explosif",
    hp: 2,
    move: 2,
    range: 3,
    vision: 2,
    cost: 80,
    damage2: [2, 2, 4],
    abilityDamage2: null,
    secondDamage2: null,
    heal2: null,
    maxCopies: 2,
    explosive: true,
    explosiveAbility: false,
    blastRadius: 1,
    produces: 0,
    art: "roquette",
    desc: "D\xE9placement \uD83D\uDC632, explosion en zone \xE0 chaque tir : centre fort, bords plus faibles, tr\xE8s fragile.",
    ability: "Carte explosive : l'attaque explose en zone (\xE9toile) et peut endommager les bases. \uD83C\uDFAF Case vis\xE9e : d\xE9g\xE2ts pleins (1 / 1 / 2 c\u0153urs) ; cases voisines : \u2212\xBD c\u0153ur. \uD83D\uDCA5 Anti-blind\xE9 : +\xBD c\u0153ur contre les blind\xE9s. Attention au tir ami !"
  },
  {
    id: "kamikaze",
    name: "Soldat kamikaze",
    kind: "explosif",
    hp: 1,
    move: 3,
    range: 1,
    vision: 2,
    cost: 55,
    damage2: [3, 4, 5],
    abilityDamage2: null,
    secondDamage2: null,
    heal2: null,
    maxCopies: 2,
    explosive: true,
    explosiveAbility: false,
    blastRadius: 1,
    produces: 0,
    art: "kamikaze",
    desc: "Rapide et d\xE9vastateur une seule fois : il meurt dans son explosion.",
    ability: "Carte explosive : l'attaque explose en zone (\xE9toile), le kamikaze est d\xE9truit dans l'explosion. \uD83D\uDCA5 Anti-blind\xE9 : +1 c\u0153ur contre les v\xE9hicules."
  },
  {
    id: "mortier",
    name: "Mortier",
    kind: "explosif",
    hp: 2,
    move: 1,
    range: 5,
    vision: 1,
    cost: 85,
    damage2: [1, 2, 3],
    abilityDamage2: null,
    secondDamage2: null,
    heal2: null,
    maxCopies: 2,
    explosive: true,
    explosiveAbility: false,
    blastRadius: 1,
    produces: 0,
    art: "mortier",
    desc: "Artillerie \uD83C\uDFAF5, \xE9clairage \uD83D\uDD261 : tire sur n'importe quelle case \xE0 port\xE9e, m\xEAme vide ou dans le brouillard, sans \xE9claireur. Aucun d\xE9g\xE2t \xE0 l'h\xE9licopt\xE8re ni au drone, en vol.",
    ability: "\uD83D\uDCA3 Tir indirect : vise une case \xE0 \uD83C\uDFAF5, m\xEAme non \xE9clair\xE9e ou vide \u2014 pas besoin d'\xE9claireur. L'obus explose en zone \u2605 et peut endommager les bases (8 c\u0153urs, +\xBD c\u0153ur d'explosif contre elles) : \uD83C\uDFAF case vis\xE9e d\xE9g\xE2ts pleins (\xBD / 1 / 1,5 c\u0153ur, +\xBD sur la base), cases voisines \u2212\xBD c\u0153ur (la base voisine prend donc quand m\xEAme des d\xE9g\xE2ts) (attention au tir ami ; dans le brouillard, tu ne sauras pas ce que tu as touch\xE9). \uD83D\uDCA5 Anti-blind\xE9 : +\xBD c\u0153ur contre les blind\xE9s au sol. \u2708\uFE0F H\xE9licopt\xE8re et drone en vol : aucun d\xE9g\xE2t du mortier, ni au centre ni sur les cases voisines."
  },
  {
    id: "jeep",
    name: "Jeep",
    kind: "vehicule",
    hp: 3,
    move: 4,
    range: 1,
    vision: 3,
    cost: 90,
    damage2: [1, 2, 3],
    abilityDamage2: null,
    secondDamage2: null,
    heal2: null,
    maxCopies: 2,
    explosive: false,
    explosiveAbility: false,
    blastRadius: 0,
    produces: 0,
    art: "jeep",
    desc: "Reconnaissance rapide \uD83D\uDD263, tir de pr\xE8s \uD83C\uDFAF1 \u2014 et transport : elle embarque 1 soldat alli\xE9 et le d\xE9pose plus loin.",
    ability: "\uD83D\uDE99 Transport : 1 soldat alli\xE9 sur une case voisine peut monter dedans (puis descendre sur une case libre voisine). \u26A0\uFE0F 1 seule fois par tour et par joueur : monter OU descendre, pas les deux le m\xEAme tour. Le passager est cach\xE9 et prot\xE9g\xE9, mais il ne peut pas agir \u2014 et si la Jeep est d\xE9truite avec lui dedans, il meurt aussi ! \uD83D\uDEE1\uFE0F Blindage : infanterie \u22121 c\u0153ur (\uD83C\uDFB26 : \xBD c\u0153ur minimum) ; seuls les tanks (+\xBD c\u0153ur) et les explosions \u2605 (+\xBD artillerie, +1 grenade/kamikaze) percent le blindage. \uD83D\uDE99 Bonus anti-blind\xE9 Jeep : contre un v\xE9hicule blind\xE9, 50 % de chance de +\xBD c\u0153ur (pile ou face serveur \xE0 chaque tir, annonc\xE9 dans le journal) ; sinon d\xE9g\xE2ts normaux."
  },
  {
    id: "tank-leger",
    name: "Tank l\xE9ger",
    kind: "vehicule",
    hp: 6,
    move: 2,
    range: 2,
    vision: 2,
    cost: 130,
    damage2: [2, 3, 4],
    abilityDamage2: null,
    secondDamage2: null,
    heal2: null,
    maxCopies: 2,
    explosive: false,
    explosiveAbility: false,
    blastRadius: 0,
    produces: 0,
    art: "tank",
    desc: "Blind\xE9, mobile et bon canon : un vrai char, cher mais fiable.",
    ability: "\uD83D\uDE99 Canon anti-blind\xE9 : +\xBD c\u0153ur contre les blind\xE9s, \xE0 tous les coups (la Jeep n'a que 50 % de chance de l'avoir). \uD83D\uDEE1\uFE0F Blindage : infanterie \u22121 c\u0153ur (\uD83C\uDFB26 : \xBD c\u0153ur minimum) ; seuls les tanks (+\xBD c\u0153ur) et les explosions \u2605 (+\xBD artillerie, +1 grenade/kamikaze) percent le blindage."
  },
  {
    id: "tank-lourd",
    name: "Tank lourd",
    kind: "vehicule",
    hp: 9,
    move: 1,
    range: 2,
    vision: 2,
    cost: 180,
    damage2: [3, 4, 6],
    abilityDamage2: null,
    secondDamage2: null,
    heal2: null,
    maxCopies: 2,
    explosive: false,
    explosiveAbility: false,
    blastRadius: 0,
    produces: 0,
    art: "tank-lourd",
    desc: "\xC9norme vie et gros canon, mais port\xE9e courte \uD83C\uDFAF2, optique faible \uD83D\uDD262, tr\xE8s lent et tr\xE8s cher.",
    ability: "\uD83D\uDE99 Canon \xE9norme mais court \uD83C\uDFAF2, anti-blind\xE9 : +\xBD c\u0153ur contre les blind\xE9s, \xE0 tous les coups (la Jeep n'a que 50 % de chance de l'avoir). \uD83D\uDEE1\uFE0F Blindage : infanterie \u22121 c\u0153ur (\uD83C\uDFB26 : \xBD c\u0153ur minimum) ; seuls les tanks (+\xBD c\u0153ur) et les explosions \u2605 (+\xBD artillerie, +1 grenade/kamikaze) percent le blindage."
  },
  {
    id: "helicoptere",
    name: "H\xE9licopt\xE8re",
    kind: "vehicule",
    hp: 3,
    move: 4,
    range: 3,
    vision: 4,
    cost: 150,
    damage2: [1, 3, 4],
    abilityDamage2: null,
    secondDamage2: null,
    heal2: null,
    maxCopies: 2,
    explosive: false,
    explosiveAbility: false,
    blastRadius: 0,
    produces: 0,
    art: "helico",
    desc: "Reconnaissance a\xE9rienne \uD83D\uDD264, tir \uD83C\uDFAF3 : survole les obstacles, mais fragile et cher.",
    ability: "\uD83C\uDFAF3 port\xE9e d'attaque, \uD83D\uDD264 \xE9clairage. Vol : peut traverser les obstacles pendant son d\xE9placement. R\xE9v\xE8le les cibles pour le sniper et les troupes cach\xE9es dans les for\xEAts \uD83C\uDF32 dans son \xE9clairage \uD83D\uDD264. Pas de bonus anti-blind\xE9 pour l'h\xE9licopt\xE8re : d\xE9g\xE2ts normaux contre les blind\xE9s. \u2708\uFE0F En vol : le mortier ne lui fait aucun d\xE9g\xE2t, ni au centre ni en bord de zone. \uD83D\uDEE1\uFE0F Blindage : infanterie \u22121 c\u0153ur, tanks +\xBD, Jeep +\xBD \xE0 50 % de chance, explosions \u2605 +\xBD artillerie / +1 grenade-kamikaze."
  },
  {
    id: "drone",
    name: "Drone",
    kind: "vehicule",
    hp: 1,
    move: 4,
    range: 0,
    vision: 5,
    cost: 60,
    damage2: [0, 0, 0],
    abilityDamage2: null,
    secondDamage2: null,
    heal2: null,
    maxCopies: 2,
    explosive: false,
    explosiveAbility: false,
    blastRadius: 0,
    produces: 0,
    art: "drone",
    desc: "\u0152il volant \uD83D\uDD265 sans arme \uD83C\uDFAF0 : r\xE9v\xE8le les ennemis et leur vie exacte, mais 1 seul c\u0153ur.",
    ability: "Surveillance \uD83D\uDEF8 : vole au-dessus des obstacles, de la rivi\xE8re et des unit\xE9s. Les ennemis dans son \xE9clairage \uD83D\uDD265 montrent leur vie pr\xE9cise, y compris les troupes cach\xE9es dans les for\xEAts \uD83C\uDF32. N'attaque pas. \u2708\uFE0F En vol : le mortier ne lui fait aucun d\xE9g\xE2t, ni au centre ni en bord de zone. \u26A0\uFE0F V\xE9hicule l\xE9ger SANS blindage : fragile, l'infanterie le descend normalement."
  },
  {
    id: "camion-ravitaillement",
    name: "Camion de ravitaillement",
    kind: "vehicule",
    hp: 3,
    move: 2,
    range: 1,
    vision: 2,
    cost: 60,
    damage2: [0, 1, 2],
    abilityDamage2: null,
    secondDamage2: null,
    heal2: null,
    maxCopies: 2,
    explosive: false,
    explosiveAbility: false,
    blastRadius: 0,
    produces: 10,
    art: "camion",
    desc: "\xC9conomie mobile : peu de d\xE9g\xE2ts, mais +10 pi\xE8ces \xE0 chacun de tes tours.",
    ability: "Production : +10 pi\xE8ces au d\xE9but de chacun de tes tours tant qu'il est en jeu. Pas de bonus anti-blind\xE9 pour le camion : d\xE9g\xE2ts normaux contre les blind\xE9s. \uD83D\uDEE1\uFE0F Blindage : infanterie \u22121 c\u0153ur, tanks +\xBD, Jeep +\xBD \xE0 50 % de chance, explosions \u2605 +\xBD artillerie / +1 grenade-kamikaze."
  },
  {
    id: "usine",
    name: "Usine",
    kind: "batiment",
    hp: 5,
    move: 0,
    range: 0,
    vision: 2,
    cost: 80,
    damage2: [0, 0, 0],
    abilityDamage2: null,
    secondDamage2: null,
    heal2: null,
    maxCopies: 1,
    explosive: false,
    explosiveAbility: false,
    blastRadius: 0,
    produces: 20,
    art: "usine",
    desc: "\xC9conomie (+20 pi\xE8ces/tour), blind\xE9e, mais immobile et sans arme. D\xE9ployable \xE0 partir du round 4 seulement.",
    ability: "\uD83D\uDD12 D\xE9ploiement \xE0 partir du round 4 (pas avant). Production : +20 pi\xE8ces au d\xE9but de chacun de tes tours. \uD83D\uDEE1\uFE0F Usine blind\xE9e : les tirs d'infanterie font \u22121 c\u0153ur (\uD83C\uDFB26 : \xBD c\u0153ur minimum) ; tanks +\xBD c\u0153ur, Jeep +\xBD \xE0 50 % de chance, explosions \u2605 +\xBD artillerie / +1 grenade-kamikaze. Ne bouge pas, n'attaque pas. 1 seule par deck."
  }
];
var cardById = (id) => CATALOG.find((c) => c.id === id);
var BLOCKING = ["rocher", "ruines", "riviere"];
var COVER = ["foret", "tranchee", "caisses", "cratere"];
function buildMap(cols, rows, spawnCols, bridges, left) {
  const elements = [];
  const seen = new Set;
  const add = (type, c, r) => {
    const k = `${c},${r}`;
    if (seen.has(k) || c < 0 || c >= cols || r < 0 || r >= rows)
      return;
    seen.add(k);
    elements.push({ col: c, row: r, type, blocks: BLOCKING.includes(type), cover: COVER.includes(type) });
  };
  const mid = Math.floor(cols / 2);
  for (let r = 0;r < rows; r++)
    add(bridges.includes(r) ? "pont" : "riviere", mid, r);
  for (const [type, c, r] of left) {
    add(type, c, r);
    add(type, cols - 1 - c, r);
  }
  const midRow = Math.floor(rows / 2);
  return { cols, rows, spawnCols, elements, bases: [[0, midRow], [cols - 1, midRow]] };
}
var MAPS = {
  petit: buildMap(9, 7, 2, [3], [
    ["foret", 2, 1],
    ["foret", 2, 5],
    ["caisses", 3, 0],
    ["caisses", 3, 6],
    ["tranchee", 3, 3],
    ["rocher", 2, 3],
    ["cratere", 2, 2],
    ["cratere", 2, 4],
    ["barbeles", 3, 1],
    ["barbeles", 3, 5]
  ]),
  moyen: buildMap(13, 9, 2, [4], [
    ["foret", 3, 1],
    ["foret", 3, 7],
    ["foret", 5, 2],
    ["foret", 5, 6],
    ["caisses", 4, 0],
    ["caisses", 4, 8],
    ["caisses", 2, 4],
    ["rocher", 4, 3],
    ["rocher", 4, 5],
    ["ruines", 3, 4],
    ["tranchee", 5, 4],
    ["cratere", 2, 2],
    ["cratere", 2, 6],
    ["barbeles", 5, 0],
    ["barbeles", 5, 8],
    ["barbeles", 4, 4]
  ]),
  grand: buildMap(17, 11, 2, [2, 5, 8], [
    ["foret", 3, 1],
    ["foret", 3, 9],
    ["foret", 5, 3],
    ["foret", 5, 7],
    ["foret", 6, 5],
    ["tranchee", 7, 2],
    ["tranchee", 7, 5],
    ["tranchee", 7, 8],
    ["rocher", 6, 1],
    ["rocher", 6, 9],
    ["rocher", 4, 2],
    ["rocher", 4, 8],
    ["ruines", 5, 5],
    ["ruines", 3, 4],
    ["ruines", 3, 6],
    ["caisses", 2, 3],
    ["caisses", 2, 7],
    ["caisses", 7, 0],
    ["caisses", 7, 10],
    ["cratere", 2, 5],
    ["cratere", 6, 4],
    ["cratere", 6, 6],
    ["barbeles", 6, 2],
    ["barbeles", 6, 8],
    ["barbeles", 5, 0],
    ["barbeles", 5, 10]
  ]),
  bataille: buildMap(23, 13, 3, [3, 6, 9], [
    ["foret", 4, 1],
    ["foret", 4, 11],
    ["foret", 6, 4],
    ["foret", 6, 8],
    ["foret", 8, 2],
    ["foret", 8, 10],
    ["foret", 9, 6],
    ["foret", 5, 6],
    ["tranchee", 10, 3],
    ["tranchee", 10, 6],
    ["tranchee", 10, 9],
    ["rocher", 7, 1],
    ["rocher", 7, 11],
    ["rocher", 5, 3],
    ["rocher", 5, 9],
    ["rocher", 8, 6],
    ["ruines", 7, 6],
    ["ruines", 4, 5],
    ["ruines", 4, 7],
    ["caisses", 3, 3],
    ["caisses", 3, 9],
    ["caisses", 10, 0],
    ["caisses", 10, 12],
    ["caisses", 8, 4],
    ["caisses", 8, 8],
    ["cratere", 4, 4],
    ["cratere", 4, 8],
    ["cratere", 7, 3],
    ["cratere", 7, 9],
    ["cratere", 9, 0],
    ["cratere", 9, 12],
    ["barbeles", 9, 1],
    ["barbeles", 9, 11],
    ["barbeles", 6, 0],
    ["barbeles", 6, 12],
    ["barbeles", 10, 5],
    ["barbeles", 10, 7]
  ])
};
var ORIENTATION_LABEL = {
  verticale: "rivi\xE8re verticale",
  diagonale: "rivi\xE8re en diagonale",
  horizontale: "rivi\xE8re horizontale"
};
var ELEMENT_PAIRS = {
  petit: { foret: 2, caisses: 2, tranchee: 1, rocher: 1, cratere: 2, barbeles: 2 },
  moyen: { foret: 4, caisses: 3, rocher: 2, ruines: 1, tranchee: 1, cratere: 2, barbeles: 3 },
  grand: { foret: 5, tranchee: 3, rocher: 4, ruines: 3, caisses: 4, cratere: 3, barbeles: 4 },
  bataille: { foret: 6, tranchee: 3, rocher: 5, ruines: 3, caisses: 6, cratere: 6, barbeles: 6 }
};
var BRIDGE_TARGET = { petit: 1, moyen: 2, grand: 3, bataille: 3 };
function hexNeighborsRaw(cols, rows, c, r) {
  const dirs = r % 2 === 0 ? [[1, 0], [0, -1], [-1, -1], [-1, 0], [-1, 1], [0, 1]] : [[1, 0], [1, -1], [0, -1], [-1, 0], [0, 1], [1, 1]];
  return dirs.map(([dc, dr]) => [c + (dc ?? 0), r + (dr ?? 0)]).filter(([nc, nr]) => nc >= 0 && nc < cols && nr >= 0 && nr < rows);
}
function validateGeneratedMap(map) {
  const { cols, rows, spawnCols, elements, bases } = map;
  const blocked = new Set(elements.filter((e) => e.blocks).map((e) => key(e.col, e.row)));
  const bridges = elements.filter((e) => e.type === "pont");
  if (bridges.length < 1)
    return false;
  for (const b of bridges) {
    const open = hexNeighborsRaw(cols, rows, b.col, b.row).filter(([c, r]) => !blocked.has(key(c, r)));
    if (open.length < 2)
      return false;
  }
  const baseKeys = new Set(bases.map(([c, r]) => key(c, r)));
  const free = (c, r) => !blocked.has(key(c, r)) && !baseKeys.has(key(c, r));
  let totalFree = 0;
  for (let c = 0;c < cols; c++)
    for (let r = 0;r < rows; r++)
      if (free(c, r))
        totalFree++;
  const start = [0, 0];
  if (!free(start[0], start[1]))
    return false;
  const seen = new Set([key(start[0], start[1])]);
  const queue = [start];
  while (queue.length) {
    const [c, r] = queue.pop() ?? start;
    for (const [nc, nr] of hexNeighborsRaw(cols, rows, c, r)) {
      const k = key(nc, nr);
      if (!seen.has(k) && free(nc, nr)) {
        seen.add(k);
        queue.push([nc, nr]);
      }
    }
  }
  if (seen.size !== totalFree)
    return false;
  for (let p = 0;p < 2; p++) {
    for (let i = 0;i < spawnCols; i++) {
      const c = p === 0 ? i : cols - 1 - i;
      for (let r = 0;r < rows; r++) {
        if (baseKeys.has(key(c, r)))
          continue;
        if (!free(c, r) || !seen.has(key(c, r)))
          return false;
      }
    }
    const base = bases[p];
    if (!base)
      return false;
    if (!hexNeighborsRaw(cols, rows, base[0], base[1]).some(([c, r]) => seen.has(key(c, r))))
      return false;
  }
  if (elements.filter((e) => e.type === "foret").length < 4)
    return false;
  return true;
}
function generateRandomMap(size) {
  const base = MAPS[size];
  const { cols, rows, spawnCols } = base;
  const mid = Math.floor(cols / 2);
  const midRow = Math.floor(rows / 2);
  const rot = (c, r) => [cols - 1 - c, rows - 1 - r];
  const rand = (n) => Math.floor(Math.random() * n);
  const pick = (arr) => arr[rand(arr.length)];
  for (let attempt = 0;attempt < 300; attempt++) {
    const roll = Math.random();
    const orientation = roll < 0.4 ? "verticale" : roll < 0.75 ? "diagonale" : "horizontale";
    const river = new Set;
    const addRiver = (c, r) => {
      river.add(key(c, r));
      const [rc, rr] = rot(c, r);
      river.add(key(rc, rr));
    };
    if (orientation === "horizontale") {
      const maxOff = size === "petit" ? 1 : size === "moyen" ? 2 : size === "grand" ? 3 : 4;
      let off = rand(2 * maxOff + 1) - maxOff;
      for (let c = spawnCols;c <= cols - 1 - spawnCols; c++) {
        const r = midRow + off;
        addRiver(c, r);
        const steps = [0, r % 2 === 0 ? 1 : -1].filter((d) => Math.abs(off + d) <= maxOff);
        off += pick(steps) ?? 0;
      }
    } else {
      const maxOff = size === "petit" ? 1 : size === "moyen" ? 2 : size === "grand" ? 3 : 4;
      const drift = orientation === "diagonale" ? (size === "petit" ? 1 : size === "moyen" ? 2 : size === "grand" ? 3 : 4) * (Math.random() < 0.5 ? 1 : -1) : 0;
      let off = orientation === "diagonale" ? -drift : rand(2 * maxOff + 1) - maxOff;
      for (let r = 0;r < rows; r++) {
        addRiver(mid + off, r);
        const target = orientation === "diagonale" ? Math.round(-drift + 2 * drift * (r + 1) / Math.max(1, rows - 1)) : 0;
        const steps = [0, r % 2 === 0 ? -1 : 1].filter((d) => Math.abs(off + d) <= maxOff);
        steps.sort((a, b) => Math.abs(off + a - target) - Math.abs(off + b - target));
        off += (Math.random() < 0.72 ? steps[0] : pick(steps)) ?? 0;
      }
    }
    const bridgeCells = new Set;
    const axisLen = orientation === "horizontale" ? cols : rows;
    const spacing = size === "bataille" ? 4 : 3;
    const candidates = [];
    for (let i = 1;i < axisLen - 1; i++)
      candidates.push(i);
    for (let i = candidates.length - 1;i > 0; i--) {
      const j = rand(i + 1);
      [candidates[i], candidates[j]] = [candidates[j] ?? 0, candidates[i] ?? 0];
    }
    const chosen = [];
    for (const pos of candidates) {
      const count = chosen.reduce((n, p) => n + (p === axisLen - 1 - p ? 1 : 2), 0);
      if (count >= BRIDGE_TARGET[size])
        break;
      if (chosen.some((p) => Math.abs(p - pos) < spacing || Math.abs(axisLen - 1 - p - pos) < spacing))
        continue;
      const hasRiver = [...river].some((k) => {
        const [c, r] = k.split(",").map(Number);
        return orientation === "horizontale" ? c === pos : r === pos;
      });
      if (hasRiver)
        chosen.push(pos);
    }
    if (!chosen.length)
      continue;
    for (const k of river) {
      const [c, r] = k.split(",").map(Number);
      const pos = orientation === "horizontale" ? c : r;
      if (pos !== undefined && chosen.some((p) => p === pos || axisLen - 1 - p === pos))
        bridgeCells.add(k);
    }
    const occupied = new Set([...river]);
    for (const [c, r] of base.bases)
      occupied.add(key(c, r));
    const elements = [];
    const addElement = (type, c, r) => {
      elements.push({ col: c, row: r, type, blocks: BLOCKING.includes(type), cover: COVER.includes(type) });
      occupied.add(key(c, r));
    };
    for (const k of river) {
      const [c, r] = k.split(",").map(Number);
      if (c === undefined || r === undefined)
        continue;
      addElement(bridgeCells.has(k) ? "pont" : "riviere", c, r);
    }
    const nearBridge = (c, r) => hexNeighborsRaw(cols, rows, c, r).some(([nc, nr]) => bridgeCells.has(key(nc, nr)));
    let placementOk = true;
    for (const [type, pairs] of Object.entries(ELEMENT_PAIRS[size])) {
      const wanted = Math.max(1, pairs + rand(3) - 1);
      for (let i = 0;i < wanted; i++) {
        let placed = false;
        for (let t = 0;t < 80 && !placed; t++) {
          let c = spawnCols + rand(cols - 2 * spawnCols);
          let r = rand(rows);
          if (type === "foret" && Math.random() < 0.4) {
            const forests = elements.filter((e) => e.type === "foret");
            const anchor = pick(forests);
            if (anchor) {
              const n = pick(hexNeighborsRaw(cols, rows, anchor.col, anchor.row));
              if (n)
                [c, r] = n;
            }
          }
          const [rc, rr] = rot(c, r);
          if (c === rc && r === rr)
            continue;
          if (c < spawnCols || c > cols - 1 - spawnCols)
            continue;
          if (occupied.has(key(c, r)) || occupied.has(key(rc, rr)))
            continue;
          if (BLOCKING.includes(type) && (nearBridge(c, r) || nearBridge(rc, rr)))
            continue;
          addElement(type, c, r);
          addElement(type, rc, rr);
          placed = true;
        }
        if (!placed)
          placementOk = false;
      }
    }
    if (!placementOk)
      continue;
    const map = { cols, rows, spawnCols, elements, bases: base.bases };
    if (validateGeneratedMap(map))
      return { map, orientation, bridges: elements.filter((e) => e.type === "pont").length };
  }
  return { map: base, orientation: "verticale", bridges: base.elements.filter((e) => e.type === "pont").length };
}
var BASE_HP2 = 16;
var BASE_EXPLOSIVE_BONUS2 = 1;
var SIMPLE_VEHICLE_UNLOCK_ROUND = 4;
var FACTORY_UNLOCK_ROUND = 4;
var HEAVY_VEHICLE_UNLOCK_ROUND = 7;
var baseIncomeForRound = (round) => Math.min(45, 25 + 5 * Math.floor(Math.max(0, round - 1) / 2));
var DEATHMATCH_EMPTY_TURN_LIMIT = 3;
var MINE_COST = 20;
var SIMPLE_VEHICLES = new Set(["jeep", "camion-ravitaillement", "tank-leger"]);
var vehicleUnlockRound = (def) => SIMPLE_VEHICLES.has(def.id) ? SIMPLE_VEHICLE_UNLOCK_ROUND : HEAVY_VEHICLE_UNLOCK_ROUND;
var deployUnlockRound = (def) => def.id === "usine" ? FACTORY_UNLOCK_ROUND : def.kind === "vehicule" ? vehicleUnlockRound(def) : null;
var isDeployLocked = (def, round) => {
  const unlock = deployUnlockRound(def);
  return unlock !== null && round < unlock;
};
var WEATHER_INFO = {
  clair: { label: "\u2600\uFE0F Temps clair", desc: "Aucun effet : d\xE9placement, \xE9clairage et tir normaux." },
  pluie: { label: "\uD83C\uDF27\uFE0F Pluie", desc: "D\xE9placement au sol \u22121 case (minimum 1). H\xE9licopt\xE8re et drone en vol ne sont pas g\xEAn\xE9s." },
  nuit: { label: "\uD83C\uDF19 Nuit", desc: "\xC9clairage \uD83D\uDD26 \u22121 case pour tout le monde (minimum 1) : le sniper a encore plus besoin d'un \xE9claireur." },
  brouillard: { label: "\uD83C\uDF2B\uFE0F Brouillard", desc: "Port\xE9e de tir direct \uD83C\uDFAF \u22121 case (minimum 1, grenade comprise). Le mortier en tir indirect garde sa port\xE9e \uD83C\uDFAF5." }
};
var WEATHER_KINDS = ["pluie", "nuit", "brouillard"];
var key = (c, r) => `${c},${r}`;
var mapOf = (room) => room.map ?? MAPS[room.mapSize ?? "moyen"];
var inMap = (room, c, r) => {
  const m = mapOf(room);
  return c >= 0 && c < m.cols && r >= 0 && r < m.rows;
};
var elementAt = (room, c, r) => mapOf(room).elements.find((e) => e.col === c && e.row === r);
var isBlocking = (room, c, r) => !!elementAt(room, c, r)?.blocks;
var isCover = (room, c, r) => !!elementAt(room, c, r)?.cover;
var isWire = (room, c, r) => elementAt(room, c, r)?.type === "barbeles";
function toCube(c, r) {
  const x = c - (r - (r & 1)) / 2;
  const z = r;
  return { x, y: -x - z, z };
}
function hexDist(a, b) {
  const A = toCube(a[0], a[1]);
  const B = toCube(b[0], b[1]);
  return Math.max(Math.abs(A.x - B.x), Math.abs(A.y - B.y), Math.abs(A.z - B.z));
}
function neighbors(room, c, r) {
  const dirs = r % 2 === 0 ? [[1, 0], [0, -1], [-1, -1], [-1, 0], [-1, 1], [0, 1]] : [[1, 0], [1, -1], [0, -1], [-1, 0], [0, 1], [1, 1]];
  return dirs.map(([dc, dr]) => [c + (dc ?? 0), r + (dr ?? 0)]).filter(([nc, nr]) => inMap(room, nc, nr));
}
function spawnCells(room, player) {
  const m = mapOf(room);
  const cols = player === 0 ? Array.from({ length: m.spawnCols }, (_, i) => i) : Array.from({ length: m.spawnCols }, (_, i) => m.cols - 1 - i);
  const cells = [];
  for (const c of cols)
    for (let r = 0;r < m.rows; r++)
      if (!isBlocking(room, c, r) && !(m.bases[player]?.[0] === c && m.bases[player]?.[1] === r))
        cells.push([c, r]);
  return cells;
}
var weatherOf = (room) => room.weatherKind ?? "clair";
var effectiveVision = (room, def) => {
  const base = def?.vision ?? 2;
  return weatherOf(room) === "nuit" ? Math.max(1, base - 1) : base;
};
var visionRadius = (room, cardId) => effectiveVision(room, cardById(cardId));
var effectiveMove = (room, def) => {
  const base = def?.move ?? 1;
  if (weatherOf(room) !== "pluie" || base === 0)
    return base;
  if (def && (def.id === "helicoptere" || def.id === "drone"))
    return base;
  return Math.max(1, base - 1);
};
var effectiveRange = (room, def, kind) => {
  const base = kind === "grenade" ? def.abilityRange ?? def.range : kind === "mine" ? 1 : def.range;
  if (weatherOf(room) !== "brouillard")
    return base;
  if (def.id === "mortier" && kind === "normale")
    return base;
  if (kind === "soin" || kind === "mine" || kind === "boost")
    return base;
  return base === 0 ? 0 : Math.max(1, base - 1);
};
var isSoldierDef = (def) => !!def && (def.kind === "troupe" || def.kind === "explosif");
var canReceiveOfficerBoost = (def) => !!def && def.range > 0 && (isSoldierDef(def) || def.kind === "vehicule");
var jeepTransportTurnKey = (room, idx) => `${room.turnNumber}-${idx}`;
var jeepTransportUsedThisTurn = (room, idx) => {
  const turnKey = jeepTransportTurnKey(room, idx);
  return room.jeepTransportUsedTurn === turnKey || room.units.some((u) => u.owner === idx && u.transportTurn === turnKey);
};
function requireJeepTransportAvailable(room, idx) {
  if (jeepTransportUsedThisTurn(room, idx))
    throw new Error("\uD83D\uDE99 Tu as d\xE9j\xE0 fait monter ou descendre un soldat de la Jeep ce tour : une seule fois par tour (monter OU descendre, pas les deux). R\xE9essaie au prochain tour.");
}
function markJeepTransportUsed(room, idx, soldier) {
  const turnKey = jeepTransportTurnKey(room, idx);
  room.jeepTransportUsedTurn = turnKey;
  soldier.transportTurn = turnKey;
}
var isEmbarked = (u) => u.inJeepUid !== null && u.inJeepUid !== undefined;
var passengerOf = (room, jeep) => jeep.passengerUid ? room.units.find((u) => u.uid === jeep.passengerUid && u.inJeepUid === jeep.uid) : undefined;
function normalizeTransport(room) {
  for (const u of room.units) {
    if (isEmbarked(u)) {
      const jeep = room.units.find((j) => j.uid === u.inJeepUid);
      if (!jeep || jeep.cardId !== "jeep" || jeep.owner !== u.owner || jeep.passengerUid !== u.uid || !isSoldierDef(cardById(u.cardId))) {
        u.inJeepUid = null;
      } else {
        u.col = jeep.col;
        u.row = jeep.row;
      }
    }
    if (u.passengerUid) {
      const passenger = room.units.find((x) => x.uid === u.passengerUid);
      if (u.cardId !== "jeep" || !passenger || passenger.inJeepUid !== u.uid)
        u.passengerUid = null;
    }
  }
}
function newPlayer(name, tokenHash, deviceHash = null) {
  return { name, tokenHash, deviceHash, deck: [], ready: false, coins: 100, hand: [], drawPile: [], drawRefillUsed: false, turnsStarted: 0, emptyTurns: 0 };
}
async function hashToken(token) {
  const data = new TextEncoder().encode(token);
  const digest = await crypto.subtle.digest("SHA-256", data);
  return [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, "0")).join("");
}
var deviceIdArg = z.string().trim().min(16).max(128).regex(/^[A-Za-z0-9_-]+$/).optional();
async function hashDeviceId(deviceId) {
  if (!deviceId)
    return null;
  return hashToken(`mate-of-war-device:${deviceId}`);
}
var leaderboardPoints = (r) => (r.soloW + r.multiW) * 3 + r.soloD + r.multiD;
var leaderboardGames = (r) => r.soloW + r.soloL + r.soloD + r.multiW + r.multiL + r.multiD;
var leaderboardWins = (r) => r.soloW + r.multiW;
function leaderboardEntry(r, rank, myHash) {
  const games = leaderboardGames(r);
  return {
    rank,
    name: r.name,
    isMe: !!myHash && r.deviceHash === myHash,
    points: leaderboardPoints(r),
    games,
    wins: leaderboardWins(r),
    rate: games > 0 ? Math.round(leaderboardWins(r) / games * 100) : 0,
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
var leaderboardEntrySchema = z.object({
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
});
var leaderboardSchema = z.object({
  entries: z.array(leaderboardEntrySchema),
  me: leaderboardEntrySchema.nullable(),
  totalPlayers: z.number()
});
async function ensureLeaderboardPlayer(ctx, deviceHash, rawName) {
  const name = rawName.trim().slice(0, 20) || "Joueur";
  const external = await ctx.executePrivileged(privileged.externalLeaderboard, {
    operation: "ensure",
    deviceHash,
    name
  });
  if (external.error)
    throw new Error(external.error);
  if (external.configured)
    return;
  const db = ctx.db();
  const now = Date.now();
  await db.insert(schema.leaderboardPlayers).values({ deviceHash, name, createdAt: now, updatedAt: now }).onConflictDoNothing();
  await db.update(schema.leaderboardPlayers).set({ name, updatedAt: now }).where(eq(schema.leaderboardPlayers.deviceHash, deviceHash));
}
async function ensureLeaderboardPlayerBestEffort(ctx, deviceHash, rawName) {
  try {
    await ensureLeaderboardPlayer(ctx, deviceHash, rawName);
  } catch {}
}
async function leaderboardPayload(ctx, myHash) {
  const external = await ctx.executePrivileged(privileged.externalLeaderboard, {
    operation: "payload",
    myHash
  });
  if (external.error)
    throw new Error(external.error);
  if (external.operation === "payload" && external.configured && external.leaderboard)
    return external.leaderboard;
  const db = ctx.db();
  const p = schema.leaderboardPlayers;
  const points = sql`(${p.soloW} + ${p.multiW}) * 3 + ${p.soloD} + ${p.multiD}`;
  const wins = sql`${p.soloW} + ${p.multiW}`;
  const games = sql`${p.soloW} + ${p.soloL} + ${p.soloD} + ${p.multiW} + ${p.multiL} + ${p.multiD}`;
  const ranked = await db.select().from(p).where(sql`${games} > 0`).orderBy(desc(points), desc(wins), desc(games), p.updatedAt);
  const entries = ranked.slice(0, 50).map((r, i) => leaderboardEntry(r, i + 1, myHash));
  let me = null;
  if (myHash) {
    const idx = ranked.findIndex((r) => r.deviceHash === myHash);
    const row = idx >= 0 ? ranked[idx] : undefined;
    if (row)
      me = leaderboardEntry(row, idx + 1, myHash);
    else {
      const mine = await db.select().from(p).where(eq(p.deviceHash, myHash)).limit(1);
      if (mine[0])
        me = leaderboardEntry(mine[0], 0, myHash);
    }
  }
  return { entries, me, totalPlayers: ranked.length };
}
async function recordFinishedRoom(ctx, room) {
  if (room.phase !== "fini" || room.winner === null || !(room.gameNumber && room.gameNumber > 0))
    return;
  const results = room.players.flatMap((player, idx) => player.isAI || !player.deviceHash ? [] : [{
    deviceHash: player.deviceHash,
    name: player.name.trim().slice(0, 20) || "Joueur",
    solo: !!room.solo,
    win: room.winner === idx,
    draw: room.winner === -1,
    gameKey: `${room.code}:${room.gameNumber}:${idx}`
  }]);
  const external = await ctx.executePrivileged(privileged.externalLeaderboard, {
    operation: "record",
    results
  });
  if (external.error)
    throw new Error(external.error);
  if (external.configured)
    return;
  const db = ctx.db();
  for (const [idx, player] of room.players.entries()) {
    if (player.isAI || !player.deviceHash)
      continue;
    const now = Date.now();
    await db.insert(schema.leaderboardPlayers).values({ deviceHash: player.deviceHash, name: player.name, createdAt: now, updatedAt: now }).onConflictDoNothing();
    const solo = !!room.solo;
    const win = room.winner === idx;
    const draw = room.winner === -1;
    const gameKey = `${room.code}:${room.gameNumber}:${idx}`;
    const p = schema.leaderboardPlayers;
    await db.batch([
      db.update(p).set({
        soloW: sql`${p.soloW} + ${solo && win ? 1 : 0}`,
        soloL: sql`${p.soloL} + ${solo && !win && !draw ? 1 : 0}`,
        soloD: sql`${p.soloD} + ${solo && draw ? 1 : 0}`,
        multiW: sql`${p.multiW} + ${!solo && win ? 1 : 0}`,
        multiL: sql`${p.multiL} + ${!solo && !win && !draw ? 1 : 0}`,
        multiD: sql`${p.multiD} + ${!solo && draw ? 1 : 0}`,
        streak: win ? sql`${p.streak} + 1` : 0,
        bestStreak: win ? sql`MAX(${p.bestStreak}, ${p.streak} + 1)` : sql`${p.bestStreak}`,
        updatedAt: now
      }).where(and(eq(p.deviceHash, player.deviceHash), sql`NOT EXISTS (SELECT 1 FROM leaderboard_games WHERE game_key = ${gameKey})`)),
      db.insert(schema.leaderboardGames).values({ gameKey, deviceHash: player.deviceHash, recordedAt: now }).onConflictDoNothing()
    ]);
  }
}
function randomToken() {
  const bytes = new Uint8Array(24);
  crypto.getRandomValues(bytes);
  return [...bytes].map((b) => b.toString(16).padStart(2, "0")).join("");
}
function randomCode() {
  const letters = "ABCDEFGHJKLMNPQRSTUVWXYZ";
  const bytes = new Uint8Array(6);
  crypto.getRandomValues(bytes);
  return [...bytes].map((b) => letters[b % letters.length]).join("");
}
var rollDie = () => 1 + Math.floor(Math.random() * 6);
var profileAmount2 = (profile, dice) => dice <= 2 ? profile[0] : dice <= 5 ? profile[1] : profile[2];
var expectedAmount2 = (profile, weights = [2, 3, 1]) => ((weights[0] ?? 0) * profile[0] + (weights[1] ?? 0) * profile[1] + (weights[2] ?? 0) * profile[2]) / 6;
var attackRange = (room, def, kind) => effectiveRange(room, def, kind);
var damageProfile = (def, kind, attacksUsed = 0) => kind === "grenade" && def.abilityDamage2 ? def.abilityDamage2 : attacksUsed >= 1 && def.secondDamage2 ? def.secondDamage2 : def.damage2;
var isPistolAttack = (def, kind, attacksUsed = 0) => kind === "normale" && attacksUsed >= 1 && !!def.secondDamage2;
var profileWeights = (def, kind, attacksUsed = 0) => isPistolAttack(def, kind, attacksUsed) ? [1, 4, 1] : [2, 3, 1];
var attackAmount2 = (def, kind, attacksUsed, dice) => isPistolAttack(def, kind, attacksUsed) ? dice === 1 ? 0 : dice <= 5 ? 1 : 2 : profileAmount2(damageProfile(def, kind, attacksUsed), dice);
var maxAttacks = (def) => def?.secondDamage2 ? 2 : 1;
var coveredDamage2 = (room, col, row, dmg2) => dmg2 <= 0 ? 0 : isCover(room, col, row) ? Math.max(1, dmg2 - 1) : dmg2;
var isArmored = (def) => !!def && (def.kind === "vehicule" && def.id !== "drone" || def.id === "usine");
var hasAntiArmorBonus = (def) => !!def && (def.id === "tank-leger" || def.id === "tank-lourd");
var isFlying = (def) => !!def && (def.id === "helicoptere" || def.id === "drone");
var mortarImmune = (attacker, target) => attacker?.id === "mortier" && isFlying(target);
var hasSplashFalloff = (def) => !!def && (def.id === "lance-roquettes" || def.id === "mortier");
var explosiveAmount2 = (def, dmg2, isCenter) => hasSplashFalloff(def) && !isCenter ? Math.max(0, dmg2 - 1) : dmg2;
function armorDamage2(attacker, target, dmg2, explosive, dice, rollJeepBonus = false) {
  if (!isArmored(target) || dmg2 <= 0)
    return { dmg2, armor: null, armorDelta2: 0, jeepBonus: null };
  if (explosive) {
    const bonus2 = hasSplashFalloff(attacker) ? 1 : 2;
    return { dmg2: dmg2 + bonus2, armor: "explosion", armorDelta2: bonus2, jeepBonus: null };
  }
  if (hasAntiArmorBonus(attacker))
    return { dmg2: dmg2 + 1, armor: "anti-blind\xE9", armorDelta2: 1, jeepBonus: null };
  if (attacker.id === "jeep" && rollJeepBonus) {
    const won = Math.random() < 0.5;
    return won ? { dmg2: dmg2 + 1, armor: "anti-blind\xE9", armorDelta2: 1, jeepBonus: true } : { dmg2, armor: null, armorDelta2: 0, jeepBonus: false };
  }
  if (attacker.kind === "vehicule")
    return { dmg2, armor: null, armorDelta2: 0, jeepBonus: null };
  const after2 = Math.max(dice === 6 ? 1 : 0, dmg2 - 2);
  const armorDelta2 = dmg2 === 1 ? -1 : after2 - dmg2;
  return { dmg2: after2, armor: "blindage", armorDelta2, jeepBonus: null };
}
var armorHearts = (delta2) => Math.abs(delta2) === 1 ? "\xBD" : hearts(Math.abs(delta2));
var hearts = (hp2) => (hp2 / 2).toString().replace(".", ",");
async function loadRoom(ctx, code) {
  const db = ctx.db();
  const rows = await db.select().from(schema.rooms).where(eq(schema.rooms.code, code)).limit(1);
  const row = rows[0];
  if (!row)
    return null;
  try {
    const room = JSON.parse(row.state);
    room.mapSize ??= "moyen";
    room.version ??= 0;
    room.appliedActions ??= [];
    if (room.lastEvent) {
      room.lastEvent.actor ??= null;
      room.lastEvent.dmg2 ??= null;
    }
    room.lastFx ??= null;
    room.fxHistory ??= room.lastFx ? [room.lastFx] : [];
    room.nextFxId ??= 1;
    room.players.forEach((p, i) => {
      p.emptyTurns ??= 0;
      p.drawRefillUsed ??= false;
      p.turnsStarted ??= room.phase === "lobby" ? 0 : i === 0 ? room.turnNumber : room.turn === 1 ? room.turnNumber : Math.max(0, room.turnNumber - 1);
    });
    for (const u of room.units) {
      u.grenadeCooldown ??= 0;
      u.healCooldown ??= 0;
      u.attacksUsed ??= u.attacked ? 2 : 0;
      u.passengerUid ??= null;
      u.inJeepUid ??= null;
      u.transportTurn ??= null;
      if (u.cardId === "soldat-elite")
        u.hp2 = Math.min(u.hp2, 8);
      u.forestRevealedUntilSeq ??= null;
      u.abilityCooldown ??= 0;
      u.boostedUntilSeq ??= null;
    }
    room.baseHp2 = [Math.min(room.baseHp2[0] ?? BASE_HP2, BASE_HP2), Math.min(room.baseHp2[1] ?? BASE_HP2, BASE_HP2)];
    room.mines ??= [];
    room.nextMineId ??= 1;
    room.weatherKind ??= "clair";
    room.weatherUntilRound ??= 2;
    delete room.mission;
    room.rematchVotes ??= [];
    room.gameNumber ??= 0;
    room.jeepTransportUsedTurn ??= room.units.some((u) => u.owner === room.turn && u.transportTurn === jeepTransportTurnKey(room, room.turn)) ? jeepTransportTurnKey(room, room.turn) : null;
    normalizeTransport(room);
    return room;
  } catch {
    return null;
  }
}
async function saveRoom(ctx, room, notify = true, bumpVersion = true) {
  const db = ctx.db();
  if (bumpVersion)
    room.version = (room.version ?? 0) + 1;
  const state = JSON.stringify(room);
  const existing = await db.select().from(schema.rooms).where(eq(schema.rooms.code, room.code)).limit(1);
  if (existing[0]) {
    await db.update(schema.rooms).set({ state, updatedAt: Date.now() }).where(eq(schema.rooms.code, room.code));
  } else {
    await db.insert(schema.rooms).values({ code: room.code, state, updatedAt: Date.now() });
  }
  if (notify)
    ctx.invalidateQueries();
  if (room.phase === "fini") {
    try {
      await recordFinishedRoom(ctx, room);
    } catch {}
  }
}
var SOLO_PAUSE_GAP_MS = 45000;
var SOLO_SEEN_SAVE_MS = 20000;
function soloPauseAt(room, at, log = true) {
  if (!room.solo || room.phase !== "jeu" || room.soloPausedAt)
    return false;
  room.soloPausedAt = at;
  if (log)
    pushLog(room, "\u23F8\uFE0F Partie solo en pause : l'IA attend ton retour. Ta session est conserv\xE9e, aucune limite de temps.");
  return true;
}
function soloResume(room, now, log = true) {
  if (!room.solo || !room.soloPausedAt)
    return false;
  const pausedFor = Math.max(0, now - room.soloPausedAt);
  room.soloPausedAt = null;
  if (log && pausedFor >= 1000)
    pushLog(room, `\u25B6\uFE0F Partie reprise apr\xE8s ${Math.round(pausedFor / 1000)} s d'absence : rien n'est perdu, aucune limite de temps.`);
  return true;
}
function soloPresence(room, idx, now) {
  if (!room.solo || idx !== 0)
    return { changed: false, visible: false };
  let visible = false;
  if (room.phase === "jeu" && !room.soloPausedAt && room.soloLastSeenAt && now - room.soloLastSeenAt > SOLO_PAUSE_GAP_MS)
    visible = soloPauseAt(room, room.soloLastSeenAt, false) || visible;
  if (room.soloPausedAt)
    visible = soloResume(room, now) || visible;
  let changed = visible;
  if (!room.soloLastSeenAt || now - room.soloLastSeenAt >= SOLO_SEEN_SAVE_MS) {
    room.soloLastSeenAt = now;
    changed = true;
  }
  return { changed, visible };
}
var HEARTBEAT_SAVE_MS = 20000;
function touchHeartbeat(room, idx, now) {
  const p = room.players[idx];
  if (!p || p.isAI)
    return false;
  if (p.lastSeenAt && now - p.lastSeenAt < HEARTBEAT_SAVE_MS)
    return false;
  p.lastSeenAt = now;
  return true;
}
async function authPlayer(ctx, code, token, presence = "present") {
  const room = await loadRoom(ctx, code.toUpperCase());
  if (!room)
    throw new Error("Salon introuvable. V\xE9rifie le code.");
  const hash = await hashToken(token);
  const idx = room.players.findIndex((p) => p.tokenHash === hash);
  if (idx < 0)
    throw new Error("Tu n'es pas dans ce salon.");
  const now = Date.now();
  const solo = presence === "present" ? soloPresence(room, idx, now) : { changed: false, visible: false };
  let changed = solo.changed;
  if (touchHeartbeat(room, idx, now))
    changed = true;
  if (changed)
    await saveRoom(ctx, room, false, solo.visible);
  return { room, idx };
}
function pushLog(room, text, meta) {
  const entry = meta ? { text, actor: meta.actor, col: meta.col ?? null, row: meta.row ?? null, hideFrom: meta.hideFrom ?? null, privateTo: meta.privateTo ?? null, revealed: meta.revealed ?? false, victim: meta.victim ?? null } : { text, actor: null, col: null, row: null, hideFrom: null, privateTo: null, revealed: false, victim: null };
  room.log = [...room.log.slice(-59), entry];
}
function pushEvent(room, kind, text, dice, cell, actor = null, dmg2 = null, victim = null) {
  room.lastEvent = {
    id: room.nextEventId++,
    actor,
    kind,
    dice,
    dmg2,
    col: cell ? cell[0] : null,
    row: cell ? cell[1] : null,
    text,
    victim
  };
}
function pushFx(room, fx) {
  room.nextFxId ??= 1;
  const event = { ...fx, id: room.nextFxId++ };
  room.lastFx = event;
  room.fxHistory = [...(room.fxHistory ?? []).slice(-23), event];
}
var FOREST_SPOTTERS = new Set(["drone", "helicoptere", "eclaireur"]);
var isForestCell = (room, c, r) => elementAt(room, c, r)?.type === "foret";
function forestRevealedTo(room, c, r, viewer) {
  return room.units.some((u) => {
    if (u.owner !== viewer || isEmbarked(u))
      return false;
    const d = hexDist([u.col, u.row], [c, r]);
    return d <= 1 || FOREST_SPOTTERS.has(u.cardId) && d <= visionRadius(room, u.cardId);
  });
}
function soldierHiddenInForestAt(room, owner, cardId, c, r, viewer) {
  return owner !== viewer && isSoldierDef(cardById(cardId)) && isForestCell(room, c, r) && !forestRevealedTo(room, c, r, viewer);
}
var turnSeq = (room) => (Math.max(1, room.turnNumber) - 1) * 2 + room.turn;
var isBoosted = (room, unit) => unit.boostedUntilSeq !== null && unit.boostedUntilSeq !== undefined && unit.boostedUntilSeq === turnSeq(room);
function isForestShotRevealed(room, unit) {
  return !isEmbarked(unit) && isSoldierDef(cardById(unit.cardId)) && isForestCell(room, unit.col, unit.row) && unit.forestRevealedUntilSeq !== null && unit.forestRevealedUntilSeq !== undefined && turnSeq(room) <= unit.forestRevealedUntilSeq;
}
function isForestHiddenFrom(room, unit, viewer) {
  return !isForestShotRevealed(room, unit) && !isEmbarked(unit) && soldierHiddenInForestAt(room, unit.owner, unit.cardId, unit.col, unit.row, viewer);
}
function cellForestShotRevealed(room, c, r, viewer) {
  const u = room.units.find((x) => x.col === c && x.row === r && !isEmbarked(x));
  return !!u && u.owner !== viewer && isForestShotRevealed(room, u);
}
function cellForestHiddenFrom(room, c, r, viewer) {
  const u = room.units.find((x) => x.col === c && x.row === r && !isEmbarked(x));
  return !!u && isForestHiddenFrom(room, u, viewer);
}
function isUnitVisibleTo(room, unit, viewer, visibleSet) {
  if (isEmbarked(unit))
    return false;
  if (unit.owner === viewer)
    return true;
  if (isForestShotRevealed(room, unit))
    return true;
  if (isForestHiddenFrom(room, unit, viewer))
    return false;
  const set = visibleSet ?? new Set(visibleCellsFor(room, viewer).map(([c, r]) => key(c, r)));
  return set.has(key(unit.col, unit.row));
}
function visibleFoesFor(room, viewer, visibleSet) {
  const set = visibleSet ?? new Set(visibleCellsFor(room, viewer).map(([c, r]) => key(c, r)));
  return room.units.filter((u) => u.owner !== viewer && isUnitVisibleTo(room, u, viewer, set));
}
function visibleCellsFor(room, me) {
  const m = mapOf(room);
  const seen = new Set;
  const add = (c, r) => {
    if (inMap(room, c, r))
      seen.add(key(c, r));
  };
  for (const [c, r] of spawnCells(room, me))
    add(c, r);
  const guardCol = me === 0 ? m.spawnCols : m.cols - 1 - m.spawnCols;
  for (let r = 0;r < m.rows; r++)
    add(guardCol, r);
  const myBase = m.bases[me];
  const foeBase = m.bases[me === 0 ? 1 : 0];
  if (myBase)
    add(myBase[0], myBase[1]);
  if (foeBase)
    add(foeBase[0], foeBase[1]);
  for (const u of room.units) {
    if (u.owner !== me || isEmbarked(u))
      continue;
    const radius = visionRadius(room, u.cardId);
    for (let c = Math.max(0, u.col - radius);c <= Math.min(m.cols - 1, u.col + radius); c++)
      for (let r = Math.max(0, u.row - radius);r <= Math.min(m.rows - 1, u.row + radius); r++)
        if (hexDist([c, r], [u.col, u.row]) <= radius)
          add(c, r);
  }
  return [...seen].map((k) => k.split(",").map(Number));
}
function filterFxFor(room, fx, me, visibleSet) {
  if (!fx)
    return null;
  if (fx.type === "fin-tour")
    return { ...fx, note: null };
  if (fx.actor === me) {
    return { ...fx, hits: fx.hits.filter((h) => h.owner === me || h.cardId === "base" || h.revealed || visibleSet.has(key(h.col, h.row)) && !soldierHiddenInForestAt(room, h.owner, h.cardId, h.col, h.row, me)) };
  }
  const myHit = fx.hits.some((h) => h.owner === me);
  const targetVisible = myHit || fx.col !== null && fx.row !== null && (visibleSet.has(key(fx.col, fx.row)) && !cellForestHiddenFrom(room, fx.col, fx.row, me) || cellForestShotRevealed(room, fx.col, fx.row, me) || fx.hits.some((h) => h.revealed));
  if (!targetVisible)
    return null;
  const fromVisible = fx.fromCol !== null && fx.fromRow !== null && (visibleSet.has(key(fx.fromCol, fx.fromRow)) && !(fx.cardId && soldierHiddenInForestAt(room, fx.actor, fx.cardId, fx.fromCol, fx.fromRow, me)) || cellForestShotRevealed(room, fx.fromCol, fx.fromRow, me));
  return {
    ...fx,
    note: null,
    fromCol: fromVisible ? fx.fromCol : null,
    fromRow: fromVisible ? fx.fromRow : null,
    cardId: fromVisible ? fx.cardId : null,
    hits: fx.hits.filter((h) => h.owner === me || h.revealed || visibleSet.has(key(h.col, h.row)) && !soldierHiddenInForestAt(room, h.owner, h.cardId, h.col, h.row, me))
  };
}
function viewFor(room, me) {
  const visibleCells = visibleCellsFor(room, me);
  const visibleSet = new Set(visibleCells.map(([c, r]) => key(c, r)));
  return {
    code: room.code,
    version: room.version ?? 0,
    solo: !!room.solo,
    mode: room.mode,
    phase: room.phase,
    me,
    isHost: me === 0,
    turn: room.turn,
    turnNumber: room.turnNumber,
    jeepTransportUsed: jeepTransportUsedThisTurn(room, me),
    weather: {
      kind: weatherOf(room),
      label: WEATHER_INFO[weatherOf(room)].label,
      desc: WEATHER_INFO[weatherOf(room)].desc,
      untilRound: room.weatherUntilRound ?? 2
    },
    rematchVotes: room.players.map((_, i) => !!(room.rematchVotes ?? [])[i]),
    gameNumber: room.gameNumber ?? 0,
    mines: (room.mines ?? []).filter((m) => m.owner === me).map((m) => ({ id: m.id, col: m.col, row: m.row })),
    soloPaused: !!(room.solo && room.soloPausedAt && room.phase === "jeu"),
    serverNow: Date.now(),
    winner: room.winner,
    winReason: room.winReason,
    baseHp2: room.baseHp2,
    mapSize: room.mapSize ?? "moyen",
    bases: mapOf(room).bases,
    obstacles: mapOf(room).elements.filter((e) => e.blocks).map((e) => [e.col, e.row]),
    elements: mapOf(room).elements,
    cols: mapOf(room).cols,
    rows: mapOf(room).rows,
    spawn: [spawnCells(room, 0), spawnCells(room, 1)],
    visibleCells,
    catalog: CATALOG,
    players: room.players.map((p, i) => ({
      name: p.name,
      isAI: !!p.isAI,
      ready: p.ready,
      deckCount: p.deck.length,
      deck: i === me ? p.deck : [],
      coins: p.coins,
      hand: i === me ? p.hand : [],
      handCount: p.hand.length,
      drawCount: p.drawPile.length,
      drawRefillUsed: !!p.drawRefillUsed,
      nextIncome: i === me ? baseIncomeForRound(room.turnNumber + 1) + room.units.filter((u) => u.owner === i).reduce((sum, u) => sum + (cardById(u.cardId)?.produces ?? 0), 0) : null,
      emptyTurns: p.emptyTurns ?? 0
    })),
    units: room.units.filter((u) => isUnitVisibleTo(room, u, me, visibleSet)).map((u) => {
      const def = cardById(u.cardId);
      const mine = u.owner === me;
      const droneSeen = !mine && room.units.some((d) => d.owner === me && d.cardId === "drone" && hexDist([d.col, d.row], [u.col, u.row]) <= visionRadius(room, d.cardId));
      return {
        uid: u.uid,
        owner: u.owner,
        cardId: u.cardId,
        col: u.col,
        row: u.row,
        inForest: isSoldierDef(def) && isForestCell(room, u.col, u.row),
        forestHidden: mine && isForestHiddenFrom(room, u, me === 0 ? 1 : 0),
        forestRevealed: isForestShotRevealed(room, u),
        hp2: mine || droneSeen ? u.hp2 : null,
        maxHp2: mine || droneSeen ? (def?.hp ?? 1) * 2 : null,
        moved: mine ? u.moved : false,
        attacked: mine ? u.attacked : false,
        attacksUsed: mine ? u.attacksUsed ?? 0 : null,
        grenadeCooldown: mine ? u.grenadeCooldown ?? 0 : null,
        healCooldown: mine ? u.healCooldown ?? 0 : null,
        abilityCooldown: mine ? u.abilityCooldown ?? 0 : null,
        boosted: isBoosted(room, u),
        passenger: (() => {
          if (!mine || u.cardId !== "jeep")
            return null;
          const passenger = passengerOf(room, u);
          if (!passenger)
            return null;
          return {
            uid: passenger.uid,
            cardId: passenger.cardId,
            hp2: passenger.hp2,
            maxHp2: (cardById(passenger.cardId)?.hp ?? 1) * 2
          };
        })()
      };
    }),
    log: (() => {
      const out = [];
      let hiddenRun = 0;
      const flushHidden = () => {
        if (hiddenRun === 1)
          out.push("\uD83C\uDF2B\uFE0F 1 action ennemie dans le brouillard \u2014 d\xE9tails cach\xE9s.");
        else if (hiddenRun > 1)
          out.push(`\uD83C\uDF2B\uFE0F ${hiddenRun} actions ennemies dans le brouillard \u2014 d\xE9tails cach\xE9s.`);
        hiddenRun = 0;
      };
      for (const entry of room.log) {
        if (typeof entry === "string")
          continue;
        if (entry.victim === me) {
          flushHidden();
          out.push(entry.text);
          continue;
        }
        if (!entry.revealed && entry.hideFrom === me && entry.col !== null && entry.row !== null && (!visibleSet.has(key(entry.col, entry.row)) || cellForestHiddenFrom(room, entry.col, entry.row, me)))
          continue;
        const isHiddenFoe = entry.actor !== null && entry.actor !== me && !entry.revealed && (entry.privateTo !== null && entry.privateTo !== undefined && entry.privateTo !== me || entry.col !== null && entry.row !== null && (!visibleSet.has(key(entry.col, entry.row)) || cellForestHiddenFrom(room, entry.col, entry.row, me)) && !cellForestShotRevealed(room, entry.col, entry.row, me));
        if (isHiddenFoe) {
          hiddenRun++;
          continue;
        }
        flushHidden();
        out.push(entry.text);
      }
      flushHidden();
      return out;
    })(),
    lastEvent: (() => {
      const ev = room.lastEvent;
      if (!ev)
        return null;
      if (ev.col === null || ev.row === null)
        return ev;
      if (ev.actor !== null && ev.actor === me)
        return ev;
      if (ev.victim === me)
        return ev;
      if (ev.actor !== null && visibleSet.has(key(ev.col, ev.row)) && !cellForestHiddenFrom(room, ev.col, ev.row, me))
        return ev;
      return { ...ev, kind: "info", dice: null, dmg2: null, col: null, row: null, text: "\uD83C\uDF2B\uFE0F Action ennemie dans le brouillard." };
    })(),
    lastFx: filterFxFor(room, room.lastFx ?? null, me, visibleSet),
    fxEvents: (room.fxHistory ?? []).map((fx) => filterFxFor(room, fx, me, visibleSet)).filter((fx) => fx !== null).slice(-16)
  };
}
var fxSchema = z.object({
  id: z.number(),
  actor: z.number(),
  type: z.enum(["tir", "grenade", "artillerie", "explosion", "soin", "deploiement", "deplacement", "fin-tour"]),
  cardId: z.string().nullable(),
  fromCol: z.number().nullable(),
  fromRow: z.number().nullable(),
  col: z.number().nullable(),
  row: z.number().nullable(),
  blastRadius: z.number(),
  hits: z.array(z.object({
    col: z.number(),
    row: z.number(),
    dmg2: z.number(),
    died: z.boolean(),
    cardId: z.string(),
    owner: z.number(),
    armor: z.enum(["blindage", "anti-blind\xE9", "explosion", "vol"]).nullable().optional(),
    armorDelta2: z.number().optional(),
    revealed: z.boolean().optional()
  })),
  note: z.string().nullable().optional()
});
var viewSchema = z.object({
  code: z.string(),
  version: z.number(),
  solo: z.boolean(),
  mode: z.enum(["mort", "destruction"]),
  phase: z.enum(["lobby", "jeu", "fini"]),
  me: z.number(),
  isHost: z.boolean(),
  turn: z.number(),
  turnNumber: z.number(),
  jeepTransportUsed: z.boolean(),
  weather: z.object({
    kind: z.enum(["clair", "pluie", "nuit", "brouillard"]),
    label: z.string(),
    desc: z.string(),
    untilRound: z.number()
  }),
  rematchVotes: z.array(z.boolean()),
  gameNumber: z.number(),
  mines: z.array(z.object({ id: z.number(), col: z.number(), row: z.number() })),
  soloPaused: z.boolean(),
  serverNow: z.number(),
  winner: z.number().nullable(),
  winReason: z.string(),
  baseHp2: z.tuple([z.number(), z.number()]),
  mapSize: z.enum(["petit", "moyen", "grand", "bataille"]),
  bases: z.array(z.tuple([z.number(), z.number()])),
  elements: z.array(z.object({
    col: z.number(),
    row: z.number(),
    type: z.enum(["foret", "rocher", "tranchee", "ruines", "riviere", "pont", "barbeles", "caisses", "cratere"]),
    blocks: z.boolean(),
    cover: z.boolean()
  })),
  obstacles: z.array(z.tuple([z.number(), z.number()])),
  cols: z.number(),
  rows: z.number(),
  spawn: z.array(z.array(z.tuple([z.number(), z.number()]))),
  visibleCells: z.array(z.tuple([z.number(), z.number()])),
  catalog: z.array(z.object({
    id: z.string(),
    name: z.string(),
    kind: z.enum(["troupe", "vehicule", "explosif", "batiment", "soin"]),
    hp: z.number(),
    move: z.number(),
    range: z.number(),
    vision: z.number(),
    cost: z.number(),
    damage2: z.tuple([z.number(), z.number(), z.number()]),
    abilityDamage2: z.tuple([z.number(), z.number(), z.number()]).nullable(),
    abilityRange: z.number().optional(),
    secondDamage2: z.tuple([z.number(), z.number(), z.number()]).nullable(),
    heal2: z.tuple([z.number(), z.number(), z.number()]).nullable(),
    maxCopies: z.number(),
    explosive: z.boolean(),
    explosiveAbility: z.boolean(),
    blastRadius: z.number(),
    produces: z.number(),
    art: z.string(),
    desc: z.string(),
    ability: z.string()
  })),
  players: z.array(z.object({
    name: z.string(),
    isAI: z.boolean(),
    ready: z.boolean(),
    deckCount: z.number(),
    deck: z.array(z.string()),
    coins: z.number(),
    hand: z.array(z.string()),
    handCount: z.number(),
    drawCount: z.number(),
    drawRefillUsed: z.boolean(),
    nextIncome: z.number().nullable(),
    emptyTurns: z.number()
  })),
  units: z.array(z.object({
    uid: z.number(),
    owner: z.number(),
    cardId: z.string(),
    col: z.number(),
    row: z.number(),
    inForest: z.boolean(),
    forestHidden: z.boolean(),
    forestRevealed: z.boolean(),
    hp2: z.number().nullable(),
    maxHp2: z.number().nullable(),
    moved: z.boolean(),
    attacked: z.boolean(),
    attacksUsed: z.number().nullable(),
    grenadeCooldown: z.number().nullable(),
    healCooldown: z.number().nullable(),
    abilityCooldown: z.number().nullable(),
    boosted: z.boolean(),
    passenger: z.object({ uid: z.number(), cardId: z.string(), hp2: z.number(), maxHp2: z.number() }).nullable()
  })),
  log: z.array(z.string()),
  lastEvent: z.object({
    id: z.number(),
    actor: z.number().nullable(),
    kind: z.enum(["de", "explosion", "info"]),
    dice: z.number().nullable(),
    dmg2: z.number().nullable(),
    col: z.number().nullable(),
    row: z.number().nullable(),
    text: z.string()
  }).nullable(),
  lastFx: fxSchema.nullable(),
  fxEvents: z.array(fxSchema)
});
var authArgs = {
  code: z.string().min(6).max(6),
  token: z.string().min(8).max(128),
  actionId: z.string().min(8).max(80).optional()
};
function unitAt(room, c, r) {
  return room.units.find((u) => u.col === c && u.row === r && !isEmbarked(u));
}
function baseAt(room, c, r) {
  if (room.mode !== "destruction")
    return -1;
  return mapOf(room).bases.findIndex(([bc, br]) => bc === c && br === r);
}
function cellBlocked(room, c, r) {
  return isBlocking(room, c, r) || !!unitAt(room, c, r) || baseAt(room, c, r) >= 0;
}
function reachable(room, unit) {
  return new Set(reachableCosts(room, unit).keys());
}
function reachableCosts(room, unit, ignoreHiddenFor) {
  if (isEmbarked(unit))
    return new Map;
  const visibleSet = ignoreHiddenFor !== undefined ? new Set(visibleCellsFor(room, ignoreHiddenFor).map(([c, r]) => key(c, r))) : null;
  const occupantAt = (c, r) => {
    const u = unitAt(room, c, r);
    if (!u || ignoreHiddenFor === undefined || u.owner === ignoreHiddenFor)
      return u;
    return isUnitVisibleTo(room, u, ignoreHiddenFor, visibleSet ?? undefined) ? u : undefined;
  };
  const def = cardById(unit.cardId);
  const maxMove = effectiveMove(room, def);
  const flies = unit.cardId === "helicoptere" || unit.cardId === "drone";
  const overUnits = unit.cardId === "drone";
  const dist = new Map([[key(unit.col, unit.row), 0]]);
  const queue = [[unit.col, unit.row]];
  while (queue.length) {
    const cur = queue.shift();
    if (!cur)
      break;
    const cost = dist.get(key(cur[0], cur[1])) ?? 0;
    for (const [nc, nr] of neighbors(room, cur[0], cur[1])) {
      const step = !flies && isWire(room, nc, nr) ? 2 : 1;
      const next = cost + step;
      if (next > maxMove)
        continue;
      if (dist.has(key(nc, nr)) && (dist.get(key(nc, nr)) ?? 99) <= next)
        continue;
      const blocked = overUnits ? baseAt(room, nc, nr) >= 0 : flies ? !!occupantAt(nc, nr) || baseAt(room, nc, nr) >= 0 : isBlocking(room, nc, nr) || !!occupantAt(nc, nr) || baseAt(room, nc, nr) >= 0;
      if (blocked && !(flies && isBlocking(room, nc, nr) && (overUnits || !occupantAt(nc, nr))))
        continue;
      dist.set(key(nc, nr), next);
      queue.push([nc, nr]);
    }
  }
  dist.delete(key(unit.col, unit.row));
  for (const k of [...dist.keys()]) {
    const [c, r] = k.split(",").map(Number);
    if (isBlocking(room, c ?? -1, r ?? -1) || occupantAt(c ?? -1, r ?? -1))
      dist.delete(k);
  }
  return dist;
}
function checkEnd(room) {
  if (room.phase !== "jeu")
    return;
  const finish = (winner, reason) => {
    room.phase = "fini";
    room.soloPausedAt = null;
    room.winner = winner;
    room.winReason = reason;
    pushLog(room, reason);
    pushEvent(room, "info", reason, null, null, winner >= 0 ? winner : null);
  };
  if (room.mode === "destruction") {
    if (room.baseHp2[0] <= 0 && room.baseHp2[1] <= 0)
      return finish(-1, "Les deux bases sont d\xE9truites : \xE9galit\xE9 !");
    if (room.baseHp2[0] <= 0)
      return finish(1, `La base de ${room.players[0]?.name} est d\xE9truite ! ${room.players[1]?.name} gagne !`);
    if (room.baseHp2[1] <= 0)
      return finish(0, `La base de ${room.players[1]?.name} est d\xE9truite ! ${room.players[0]?.name} gagne !`);
  }
  if (room.mode === "mort") {
    for (let i = 0;i < 2; i++) {
      if ((room.players[i]?.emptyTurns ?? 0) >= DEATHMATCH_EMPTY_TURN_LIMIT) {
        const w = i === 0 ? 1 : 0;
        return finish(w, `${room.players[i]?.name} est rest\xE9 ${DEATHMATCH_EMPTY_TURN_LIMIT} tours de suite sans aucun soldat d\xE9ploy\xE9 : ${room.players[w]?.name} gagne le match \xE0 mort !`);
      }
    }
    return;
  }
  const exhausted = room.players.map((p, i) => p.hand.length === 0 && p.drawPile.length === 0 && !!p.drawRefillUsed && !room.units.some((u) => u.owner === i));
  if (exhausted[0] && exhausted[1]) {
    if (room.baseHp2[0] === room.baseHp2[1])
      return finish(-1, "Plus aucune carte des deux c\xF4t\xE9s, bases \xE0 \xE9galit\xE9 : match nul !");
    const w = room.baseHp2[0] > room.baseHp2[1] ? 0 : 1;
    return finish(w, `Plus aucune carte : la base de ${room.players[w]?.name} tient le mieux, victoire !`);
  }
  if (exhausted[0])
    return finish(1, `${room.players[0]?.name} n'a plus aucun soldat ni carte : ${room.players[1]?.name} gagne !`);
  if (exhausted[1])
    return finish(0, `${room.players[1]?.name} n'a plus aucun soldat ni carte : ${room.players[0]?.name} gagne !`);
}
function removeDead(room, hideFrom) {
  const passengerDeaths = new Set;
  for (const jeep of room.units.filter((u) => u.cardId === "jeep" && u.hp2 <= 0)) {
    const passenger = passengerOf(room, jeep);
    if (passenger && passenger.hp2 > 0) {
      passenger.hp2 = 0;
      passengerDeaths.add(passenger.uid);
      pushLog(room, `\uD83D\uDC80 ${cardById(passenger.cardId)?.name} de ${room.players[passenger.owner]?.name} meurt dans la Jeep d\xE9truite !`, { actor: passenger.owner, col: jeep.col, row: jeep.row, hideFrom: passenger.owner === hideFrom ? undefined : hideFrom, revealed: isForestShotRevealed(room, jeep), victim: passenger.owner });
    }
  }
  const dead = room.units.filter((u) => u.hp2 <= 0);
  for (const u of dead) {
    if (passengerDeaths.has(u.uid))
      continue;
    pushLog(room, `\uD83D\uDC80 ${cardById(u.cardId)?.name} de ${room.players[u.owner]?.name} est d\xE9truit.`, { actor: u.owner, col: u.col, row: u.row, hideFrom: u.owner === hideFrom ? undefined : hideFrom, revealed: isForestShotRevealed(room, u), victim: u.owner });
  }
  room.units = room.units.filter((u) => u.hp2 > 0);
  normalizeTransport(room);
}
function passengerDeathHit(room, jeep) {
  if (jeep.cardId !== "jeep" || jeep.hp2 > 0)
    return null;
  const passenger = passengerOf(room, jeep);
  if (!passenger)
    return null;
  return { col: jeep.col, row: jeep.row, dmg2: Math.max(0, passenger.hp2), died: true, cardId: passenger.cardId, owner: passenger.owner, armor: null };
}
function explode(room, attacker, target, dmg2) {
  const def = cardById(attacker.cardId);
  const radius = def?.blastRadius ?? 1;
  const hits = [];
  const zone = [];
  for (let c = 0;c < mapOf(room).cols; c++)
    for (let r = 0;r < mapOf(room).rows; r++)
      if (hexDist([c, r], target) <= radius)
        zone.push([c, r]);
  for (const [c, r] of zone) {
    const victim = unitAt(room, c, r);
    if (victim && victim.uid !== attacker.uid) {
      if (victim.cardId === "soldat-premier-regiment") {
        const dodge = rollDie();
        if (dodge >= 5) {
          const dir = victim.owner === 0 ? -1 : 1;
          const landing = [victim.col + 2 * dir, victim.row];
          if (inMap(room, landing[0], landing[1]) && !cellBlocked(room, landing[0], landing[1])) {
            victim.col = landing[0];
            victim.row = landing[1];
            pushLog(room, `\uD83C\uDFB2 ${room.players[victim.owner]?.name} lance un ${dodge} : son Soldat de premier r\xE9giment plonge de 2 cases en arri\xE8re et \xE9vite l'explosion !`, { actor: victim.owner, col: victim.col, row: victim.row, hideFrom: victim.owner === attacker.owner ? undefined : attacker.owner, victim: victim.owner });
            continue;
          }
          pushLog(room, `\uD83C\uDFB2 ${room.players[victim.owner]?.name} lance un ${dodge} mais la plong\xE9e est bloqu\xE9e !`, { actor: victim.owner, col: victim.col, row: victim.row, hideFrom: victim.owner === attacker.owner ? undefined : attacker.owner, victim: victim.owner });
        } else {
          pushLog(room, `\uD83C\uDFB2 ${room.players[victim.owner]?.name} lance un ${dodge} : pas d'esquive pour son Soldat de premier r\xE9giment.`, { actor: victim.owner, col: victim.col, row: victim.row, hideFrom: victim.owner === attacker.owner ? undefined : attacker.owner, victim: victim.owner });
        }
      }
      const isCenter = c === target[0] && r === target[1];
      if (mortarImmune(def, cardById(victim.cardId))) {
        hits.push({ col: victim.col, row: victim.row, dmg2: 0, died: false, cardId: victim.cardId, owner: victim.owner, armor: "vol", revealed: isForestShotRevealed(room, victim) });
        pushLog(room, `\u2708\uFE0F ${cardById(victim.cardId)?.name} de ${room.players[victim.owner]?.name} est en vol : le mortier ne lui fait aucun d\xE9g\xE2t${isCenter ? " (centre de la zone)" : " (bord de zone)"}.`, { actor: victim.owner, col: victim.col, row: victim.row, hideFrom: victim.owner === attacker.owner ? undefined : attacker.owner, revealed: isForestShotRevealed(room, victim), victim: victim.owner });
        continue;
      }
      const zoneDmg2 = explosiveAmount2(def, dmg2, isCenter);
      const armored = def ? armorDamage2(def, cardById(victim.cardId), zoneDmg2, true, 0) : { dmg2: zoneDmg2, armor: null, armorDelta2: 0, jeepBonus: null };
      const taken2 = coveredDamage2(room, victim.col, victim.row, armored.dmg2);
      victim.hp2 -= taken2;
      hits.push({ col: victim.col, row: victim.row, dmg2: taken2, died: victim.hp2 <= 0, cardId: victim.cardId, owner: victim.owner, armor: armored.armor, armorDelta2: armored.armorDelta2, revealed: isForestShotRevealed(room, victim) });
      const passengerHit = passengerDeathHit(room, victim);
      if (passengerHit)
        hits.push(passengerHit);
      pushLog(room, `\uD83D\uDCA5 ${cardById(victim.cardId)?.name} de ${room.players[victim.owner]?.name} perd ${hearts(taken2)} c\u0153ur(s) dans l'explosion${zoneDmg2 < dmg2 ? " (bord de zone : -\xBD c\u0153ur)" : ""}${armored.armor ? ` (\uD83D\uDCA5 anti-blind\xE9 : +${armorHearts(armored.armorDelta2)} c\u0153ur)` : ""}${taken2 < armored.dmg2 ? " (couvert : -\xBD c\u0153ur)" : ""}.`, { actor: victim.owner, col: victim.col, row: victim.row, hideFrom: victim.owner === attacker.owner ? undefined : attacker.owner, revealed: isForestShotRevealed(room, victim), victim: victim.owner });
    }
    const b = baseAt(room, c, r);
    if (b >= 0) {
      const baseDmg2 = explosiveAmount2(def, dmg2, c === target[0] && r === target[1]) + BASE_EXPLOSIVE_BONUS2;
      room.baseHp2[b] = Math.max(0, (room.baseHp2[b] ?? 0) - baseDmg2);
      hits.push({ col: c, row: r, dmg2: baseDmg2, died: false, cardId: "base", owner: b, armor: null });
      pushLog(room, `\uD83D\uDCA5 La base de ${room.players[b]?.name} perd ${hearts(baseDmg2)} c\u0153ur(s)${c === target[0] && r === target[1] ? "" : " (bord de zone)"} (explosif \u2605 contre base : +\xBD c\u0153ur ; reste ${hearts(room.baseHp2[b] ?? 0)}/${hearts(BASE_HP2)}).`);
    }
  }
  if (attacker.cardId === "kamikaze") {
    attacker.hp2 = 0;
    hits.push({ col: attacker.col, row: attacker.row, dmg2: 0, died: true, cardId: attacker.cardId, owner: attacker.owner, armor: null });
    pushLog(room, `\uD83D\uDCA5 Le Soldat kamikaze de ${room.players[attacker.owner]?.name} dispara\xEEt dans l'explosion.`, { actor: attacker.owner, col: attacker.col, row: attacker.row });
  }
  removeDead(room, attacker.owner);
  return hits;
}
function shuffleInPlace(pile) {
  for (let i = pile.length - 1;i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = pile[i] ?? "";
    pile[i] = pile[j] ?? "";
    pile[j] = tmp;
  }
  return pile;
}
function triggerMineIfAny(room, unit) {
  if (isEmbarked(unit) || unit.hp2 <= 0)
    return false;
  const def = cardById(unit.cardId);
  if (!def || isFlying(def))
    return false;
  const mines = room.mines ?? [];
  const mine = mines.find((m) => m.owner !== unit.owner && m.col === unit.col && m.row === unit.row);
  if (!mine)
    return false;
  room.mines = mines.filter((m) => m.id !== mine.id);
  const dice = rollDie();
  const baseDmg2 = profileAmount2([2, 3, 4], dice);
  const armored = isArmored(def) ? baseDmg2 + 2 : baseDmg2;
  const taken2 = coveredDamage2(room, unit.col, unit.row, armored);
  unit.hp2 -= taken2;
  const passengerHit = passengerDeathHit(room, unit);
  pushLog(room, `\uD83D\uDCA3 BOUM ! ${def.name} de ${room.players[unit.owner]?.name} marche sur une mine de ${room.players[mine.owner]?.name} : d\xE9 ${dice} \u2192 ${hearts(taken2)} c\u0153ur(s) de d\xE9g\xE2ts${isArmored(def) ? " (\uD83D\uDCA5 anti-blind\xE9 : +1 c\u0153ur)" : ""}${taken2 < armored ? " (couvert : -\xBD c\u0153ur)" : ""}.`, { actor: mine.owner, col: unit.col, row: unit.row, revealed: true, victim: unit.owner });
  pushEvent(room, "explosion", `\uD83D\uDCA3 Mine ! D\xE9 : ${dice}`, dice, [unit.col, unit.row], mine.owner, taken2, unit.owner);
  pushFx(room, {
    actor: mine.owner,
    type: "explosion",
    cardId: "poseur-mines",
    fromCol: unit.col,
    fromRow: unit.row,
    col: unit.col,
    row: unit.row,
    blastRadius: 0,
    hits: [
      { col: unit.col, row: unit.row, dmg2: taken2, died: unit.hp2 <= 0, cardId: unit.cardId, owner: unit.owner, armor: isArmored(def) ? "explosion" : null, armorDelta2: isArmored(def) ? 2 : 0, revealed: true },
      ...passengerHit ? [passengerHit] : []
    ]
  });
  removeDead(room);
  checkEnd(room);
  return true;
}
function drawWeather(room) {
  const prev = weatherOf(room);
  const options = WEATHER_KINDS.filter((k) => k !== prev);
  const kind = options[Math.floor(Math.random() * options.length)] ?? "pluie";
  room.weatherKind = kind;
  room.weatherUntilRound = room.turnNumber + 2;
  pushLog(room, `\uD83C\uDCCF Carte terrain : ${WEATHER_INFO[kind].label} pour les rounds ${room.turnNumber} \xE0 ${room.weatherUntilRound} ! ${WEATHER_INFO[kind].desc}`);
  pushEvent(room, "info", `\uD83C\uDCCF Carte terrain : ${WEATHER_INFO[kind].label} !`, null, null, null);
}
function destructionRefillPool(room, playerIdx) {
  const p = room.players[playerIdx];
  if (!p)
    return [];
  const unavailable = new Map;
  const mark = (id) => unavailable.set(id, (unavailable.get(id) ?? 0) + 1);
  for (const id of p.hand)
    mark(id);
  for (const u of room.units)
    if (u.owner === playerIdx)
      mark(u.cardId);
  const pool = [];
  for (const id of p.deck) {
    const left = unavailable.get(id) ?? 0;
    if (left > 0)
      unavailable.set(id, left - 1);
    else
      pool.push(id);
  }
  const nothingLeft = p.hand.length === 0 && !room.units.some((u) => u.owner === playerIdx);
  return pool.length >= Math.min(4, p.deck.length) || nothingLeft ? pool : [];
}
function startTurn(room, playerIdx, firstTurn) {
  const p = room.players[playerIdx];
  if (!p)
    return;
  const isFirstTurn = firstTurn || (p.turnsStarted ?? 0) === 0;
  p.turnsStarted = (p.turnsStarted ?? 0) + 1;
  room.turn = playerIdx;
  for (const u of room.units)
    if (u.forestRevealedUntilSeq !== null && u.forestRevealedUntilSeq !== undefined && turnSeq(room) > u.forestRevealedUntilSeq)
      u.forestRevealedUntilSeq = null;
  room.jeepTransportUsedTurn = null;
  for (const u of room.units) {
    if (u.owner === playerIdx) {
      u.moved = false;
      u.attacked = false;
      u.attacksUsed = 0;
      if (!isFirstTurn && (u.grenadeCooldown ?? 0) > 0) {
        u.grenadeCooldown--;
        if (u.grenadeCooldown === 0)
          pushLog(room, `\uD83D\uDCA3 La grenade du Grenadier de ${p.name} est de nouveau pr\xEAte !`, { actor: playerIdx, col: u.col, row: u.row });
      }
      if (!isFirstTurn && (u.healCooldown ?? 0) > 0) {
        u.healCooldown--;
        if (u.healCooldown === 0)
          pushLog(room, `${u.cardId === "ingenieur" ? "\uD83D\uDD27 La r\xE9paration de l'Ing\xE9nieur" : "\uD83E\uDE79 Le soin du M\xE9decin"} de ${p.name} est de nouveau pr\xEAt${u.cardId === "ingenieur" ? "e" : ""} !`, { actor: playerIdx, col: u.col, row: u.row });
      }
      if (!isFirstTurn && (u.abilityCooldown ?? 0) > 0) {
        u.abilityCooldown = (u.abilityCooldown ?? 0) - 1;
        if (u.abilityCooldown === 0)
          pushLog(room, `${u.cardId === "poseur-mines" ? "\uD83D\uDCA3 Le Poseur de mines peut reposer une mine" : "\u2B50 L'Officier peut redonner un ordre de tir"} (${p.name}) !`, { actor: playerIdx, col: u.col, row: u.row });
      }
    }
  }
  if (!isFirstTurn) {
    const producers = room.units.filter((u) => u.owner === playerIdx && (cardById(u.cardId)?.produces ?? 0) > 0).map((u) => `${cardById(u.cardId)?.name} +${cardById(u.cardId)?.produces}`);
    const production = room.units.filter((u) => u.owner === playerIdx).reduce((sum, u) => sum + (cardById(u.cardId)?.produces ?? 0), 0);
    const baseIncome = baseIncomeForRound(room.turnNumber);
    p.coins += baseIncome + production;
    let refilled = 0;
    if (room.mode === "destruction" && p.drawPile.length === 0 && !p.drawRefillUsed && p.deck.length > 0) {
      const pool = destructionRefillPool(room, playerIdx);
      if (pool.length > 0) {
        p.drawRefillUsed = true;
        p.drawPile = shuffleInPlace(pool);
        refilled = p.drawPile.length;
      }
    }
    const drawn = p.drawPile.pop();
    if (drawn)
      p.hand.push(drawn);
    pushLog(room, `\uD83E\uDE99 ${p.name} re\xE7oit ${baseIncome + production} pi\xE8ces (revenu ${baseIncome}${production ? ` + production ${production} : ${producers.join(", ")}` : ""})` + `${refilled ? ` \xB7 \uD83C\uDFF0 recharge Destruction : ${refilled} cartes perdues rem\xE9lang\xE9es dans la pioche (aucun doublon de ta main ou du plateau, c'est la seule recharge)` : ""}` + `${drawn ? " \xB7 \uD83C\uDCCF pioche 1 carte" : " \xB7 \uD83C\uDCCF pioche vide"}.`, { actor: playerIdx, privateTo: playerIdx });
  }
}
function endTurnCore(room, idx) {
  checkEnd(room);
  if (room.phase !== "jeu")
    return;
  const p = room.players[idx];
  if (room.mode === "mort" && p) {
    if (room.units.some((u) => u.owner === idx)) {
      p.emptyTurns = 0;
    } else {
      p.emptyTurns = (p.emptyTurns ?? 0) + 1;
      if (p.emptyTurns < DEATHMATCH_EMPTY_TURN_LIMIT) {
        const remaining = DEATHMATCH_EMPTY_TURN_LIMIT - p.emptyTurns;
        pushLog(room, `\u26A0\uFE0F ${p.name} termine son tour sans aucun soldat d\xE9ploy\xE9 (${p.emptyTurns}/${DEATHMATCH_EMPTY_TURN_LIMIT}) : encore ${remaining} tour${remaining > 1 ? "s" : ""} comme \xE7a et c'est perdu !`);
      }
      checkEnd(room);
      if (room.phase !== "jeu")
        return;
    }
  }
  if (room.phase !== "jeu")
    return;
  const next = idx === 0 ? 1 : 0;
  if (next === 0) {
    room.turnNumber++;
    pushLog(room, room.turnNumber === SIMPLE_VEHICLE_UNLOCK_ROUND ? `\uD83D\uDE99\uD83C\uDFED Round ${room.turnNumber} : v\xE9hicules simples (Jeep, camion, tank l\xE9ger) et usine d\xE9bloqu\xE9s ! Tank lourd, h\xE9licopt\xE8re et drone au round ${HEAVY_VEHICLE_UNLOCK_ROUND}.` : room.turnNumber === HEAVY_VEHICLE_UNLOCK_ROUND ? `\uD83D\uDE81 Round ${room.turnNumber} : tank lourd, h\xE9licopt\xE8re et drone d\xE9bloqu\xE9s ! Tous les v\xE9hicules sont disponibles.` : `\uD83D\uDD04 Round ${room.turnNumber} \xB7 revenu de base ${baseIncomeForRound(room.turnNumber)} pi\xE8ces.`);
    if (room.turnNumber >= 3 && (room.turnNumber - 3) % 3 === 0)
      drawWeather(room);
  }
  pushLog(room, `\uD83D\uDD1A ${room.players[idx]?.name} termine son tour.`);
  pushFx(room, { actor: idx, type: "fin-tour", cardId: null, fromCol: null, fromRow: null, col: null, row: null, blastRadius: 0, hits: [] });
  startTurn(room, next, false);
  pushEvent(room, "info", `Au tour de ${room.players[next]?.name} !`, null, null, next);
  checkEnd(room);
}
function requireTurn(room, idx) {
  if (room.phase !== "jeu")
    throw new Error("La partie n'est pas en cours.");
  if (room.turn !== idx)
    throw new Error("Ce n'est pas ton tour.");
}
function performSummon(room, idx, handIndex, col, row) {
  const p = room.players[idx];
  if (!p)
    throw new Error("Joueur introuvable.");
  const cardId = p.hand[handIndex];
  if (!cardId)
    throw new Error("Cette carte n'est plus dans ta main.");
  const def = cardById(cardId);
  if (!def)
    throw new Error("Carte inconnue.");
  if (def.kind === "soin")
    throw new Error("Le Medkit ne se d\xE9ploie pas : joue-le depuis ta main sur un soldat alli\xE9 bless\xE9.");
  if (isDeployLocked(def, room.turnNumber))
    throw new Error(`${def.id === "usine" ? "\uD83C\uDFED" : "\uD83D\uDE99"} ${def.name} verrouill\xE9${def.id === "usine" ? "e" : ""} : d\xE9ploiement possible \xE0 partir du round ${deployUnlockRound(def)} (round actuel : ${room.turnNumber}). Jeep/camion/tank l\xE9ger et usine au round ${SIMPLE_VEHICLE_UNLOCK_ROUND}, tank lourd/h\xE9licopt\xE8re/drone au round ${HEAVY_VEHICLE_UNLOCK_ROUND}. 1 round = les 2 joueurs ont jou\xE9 1 tour.`);
  if (p.coins < def.cost)
    throw new Error(`Pas assez de pi\xE8ces : il faut ${def.cost}, tu as ${p.coins}.`);
  if (!spawnCells(room, idx).some(([c, r]) => c === col && r === row))
    throw new Error(`Invoque sur ta zone de d\xE9ploiement (tes ${mapOf(room).spawnCols} colonnes de bord).`);
  if (cellBlocked(room, col, row))
    throw new Error("Cette case est occup\xE9e ou obstru\xE9e.");
  p.coins -= def.cost;
  p.hand.splice(handIndex, 1);
  room.units.push({
    uid: room.nextUid++,
    owner: idx,
    cardId,
    col,
    row,
    hp2: def.hp * 2,
    moved: false,
    attacked: false,
    attacksUsed: 0,
    grenadeCooldown: 0,
    healCooldown: 0,
    passengerUid: null,
    inJeepUid: null,
    forestRevealedUntilSeq: null,
    abilityCooldown: 0,
    boostedUntilSeq: null
  });
  p.emptyTurns = 0;
  pushLog(room, `\uD83E\uDE96 ${p.name} invoque ${def.name} pour ${def.cost} pi\xE8ces.`, { actor: idx, col, row });
  pushFx(room, { actor: idx, type: "deploiement", cardId, fromCol: null, fromRow: null, col, row, blastRadius: 0, hits: [] });
}
function performMove(room, idx, unit, col, row) {
  if (isEmbarked(unit))
    throw new Error("\uD83D\uDE99 Ce soldat est passager dans la Jeep : il doit descendre avant d'agir.");
  if (unit.moved)
    throw new Error("Cette unit\xE9 s'est d\xE9j\xE0 d\xE9plac\xE9e ce tour.");
  const costs = reachableCosts(room, unit);
  let destCol = col;
  let destRow = row;
  let guidedNote = null;
  if (!costs.has(key(col, row))) {
    const seenCosts = reachableCosts(room, unit, idx);
    const occupant = unitAt(room, col, row);
    const hiddenBlock = seenCosts.has(key(col, row)) || !!occupant && occupant.owner !== idx && !isUnitVisibleTo(room, occupant, idx) && hexDist([unit.col, unit.row], [col, row]) <= effectiveMove(room, cardById(unit.cardId));
    if (!hiddenBlock)
      throw new Error("Case hors de port\xE9e de d\xE9placement ou chemin bloqu\xE9.");
    let best = null;
    for (const [k, cost] of costs) {
      const [c = -1, r = -1] = k.split(",").map(Number);
      const distToTarget = hexDist([c, r], [col, row]);
      if (!best || distToTarget < best.distToTarget || distToTarget === best.distToTarget && cost > best.cost)
        best = { c, r, distToTarget, cost };
    }
    if (!best)
      throw new Error("\uD83E\uDDED La case vis\xE9e est bloqu\xE9e dans le brouillard et aucune case libre n'est atteignable : ton unit\xE9 reste sur place (d\xE9placement non consomm\xE9).");
    destCol = best.c;
    destRow = best.r;
    guidedNote = "\uD83E\uDDED Case vis\xE9e bloqu\xE9e dans le brouillard : ton unit\xE9 avance jusqu'\xE0 la case libre la plus proche.";
  }
  const fromCol = unit.col;
  const fromRow = unit.row;
  unit.col = destCol;
  unit.row = destRow;
  unit.moved = true;
  const passenger = passengerOf(room, unit);
  if (passenger) {
    passenger.col = destCol;
    passenger.row = destRow;
  }
  pushLog(room, `\uD83D\uDC63 ${cardById(unit.cardId)?.name} de ${room.players[idx]?.name} se d\xE9place${passenger ? ` avec ${cardById(passenger.cardId)?.name} \xE0 bord` : ""}.`, { actor: idx, col: destCol, row: destRow });
  if (guidedNote)
    pushLog(room, guidedNote, { actor: idx, privateTo: idx });
  pushFx(room, { actor: idx, type: "deplacement", cardId: unit.cardId, fromCol, fromRow, col: destCol, row: destRow, blastRadius: 0, hits: [], note: guidedNote });
  triggerMineIfAny(room, unit);
}
function performEmbark(room, idx, soldier, jeep) {
  requireJeepTransportAvailable(room, idx);
  if (jeep.cardId !== "jeep" || jeep.owner !== idx)
    throw new Error("\uD83D\uDE99 Il faut une de tes Jeeps pour embarquer un soldat.");
  if (soldier.owner !== idx || !isSoldierDef(cardById(soldier.cardId)))
    throw new Error("\uD83D\uDE99 Seul un soldat alli\xE9 (troupe ou explosif) peut monter dans la Jeep.");
  if (isEmbarked(soldier))
    throw new Error("\uD83D\uDE99 Ce soldat est d\xE9j\xE0 passager dans une Jeep.");
  if (passengerOf(room, jeep))
    throw new Error("\uD83D\uDE99 Cette Jeep transporte d\xE9j\xE0 un soldat (1 passager max).");
  if (hexDist([soldier.col, soldier.row], [jeep.col, jeep.row]) !== 1)
    throw new Error("\uD83D\uDE99 Le soldat doit \xEAtre sur une case voisine de la Jeep pour monter dedans.");
  const fromCol = soldier.col;
  const fromRow = soldier.row;
  soldier.inJeepUid = jeep.uid;
  jeep.passengerUid = soldier.uid;
  soldier.col = jeep.col;
  soldier.row = jeep.row;
  markJeepTransportUsed(room, idx, soldier);
  pushLog(room, `\uD83D\uDE99 ${cardById(soldier.cardId)?.name} de ${room.players[idx]?.name} monte dans la Jeep : passager cach\xE9 et prot\xE9g\xE9, mais il mourra si la Jeep est d\xE9truite ! (Monter/descendre Jeep : 1 seule fois ce tour, c'est fait.)`, { actor: idx, col: jeep.col, row: jeep.row });
  pushEvent(room, "info", `\uD83D\uDE99 ${cardById(soldier.cardId)?.name} monte dans la Jeep !`, null, [jeep.col, jeep.row], idx);
  pushFx(room, { actor: idx, type: "deplacement", cardId: soldier.cardId, fromCol, fromRow, col: jeep.col, row: jeep.row, blastRadius: 0, hits: [] });
}
function performDisembark(room, idx, jeep, col, row) {
  requireJeepTransportAvailable(room, idx);
  if (jeep.cardId !== "jeep" || jeep.owner !== idx)
    throw new Error("\uD83D\uDE99 Il faut une de tes Jeeps pour faire descendre un soldat.");
  const passenger = passengerOf(room, jeep);
  if (!passenger)
    throw new Error("\uD83D\uDE99 Cette Jeep ne transporte aucun soldat.");
  if (!inMap(room, col, row))
    throw new Error("Case hors de la map.");
  if (hexDist([jeep.col, jeep.row], [col, row]) !== 1)
    throw new Error("\uD83D\uDE99 Le passager descend seulement sur une case voisine de la Jeep.");
  if (cellBlocked(room, col, row))
    throw new Error("\uD83D\uDE99 Cette case n'est pas libre : choisis une case voisine vide et sans obstacle.");
  passenger.inJeepUid = null;
  jeep.passengerUid = null;
  passenger.col = col;
  passenger.row = row;
  markJeepTransportUsed(room, idx, passenger);
  pushLog(room, `\uD83D\uDE99 ${cardById(passenger.cardId)?.name} de ${room.players[idx]?.name} descend de la Jeep. (Monter/descendre Jeep : 1 seule fois ce tour, c'est fait.)`, { actor: idx, col, row });
  pushEvent(room, "info", `\uD83D\uDE99 ${cardById(passenger.cardId)?.name} descend de la Jeep !`, null, [col, row], idx);
  pushFx(room, { actor: idx, type: "deplacement", cardId: passenger.cardId, fromCol: jeep.col, fromRow: jeep.row, col, row, blastRadius: 0, hits: [] });
  triggerMineIfAny(room, passenger);
}
function performMedkit(room, idx, handIndex, col, row) {
  const p = room.players[idx];
  if (!p)
    throw new Error("Joueur introuvable.");
  const cardId = p.hand[handIndex];
  if (cardId !== "medkit")
    throw new Error("Cette carte n'est pas un Medkit.");
  const def = cardById("medkit");
  if (!def)
    throw new Error("Carte inconnue.");
  if (p.coins < def.cost)
    throw new Error(`Pas assez de pi\xE8ces : il faut ${def.cost}, tu as ${p.coins}.`);
  const patient = unitAt(room, col, row);
  if (!patient || patient.owner !== idx)
    throw new Error("Clique un de tes soldats bless\xE9s pour utiliser le Medkit.");
  const patientDef = cardById(patient.cardId);
  if (patientDef?.kind !== "troupe" && patientDef?.kind !== "explosif")
    throw new Error("Le Medkit soigne les soldats, pas les v\xE9hicules : il faut un Ing\xE9nieur pour \xE7a.");
  const maxHp2 = (patientDef?.hp ?? 1) * 2;
  if (patient.hp2 >= maxHp2)
    throw new Error("Ce soldat a d\xE9j\xE0 toute sa vie.");
  const healed2 = Math.min(4, maxHp2 - patient.hp2);
  p.coins -= def.cost;
  p.hand.splice(handIndex, 1);
  patient.hp2 += healed2;
  pushLog(room, `\uD83E\uDE79 ${p.name} utilise un Medkit sur ${patientDef?.name} : +${hearts(healed2)} c\u0153ur(s) pour ${def.cost} pi\xE8ces.`, { actor: idx, col, row });
  pushEvent(room, "info", `\uD83E\uDE79 Medkit ! ${patientDef?.name} +${hearts(healed2)} c\u0153ur(s)`, null, [col, row], idx, -healed2);
  pushFx(room, {
    actor: idx,
    type: "soin",
    cardId: "medkit",
    fromCol: col,
    fromRow: row,
    col,
    row,
    blastRadius: 0,
    hits: [{ col, row, dmg2: -healed2, died: false, cardId: patient.cardId, owner: patient.owner, armor: null }]
  });
  checkEnd(room);
}
function performAttack(room, idx, unit, col, row, kind = "normale") {
  if (isEmbarked(unit))
    throw new Error("\uD83D\uDE99 Ce soldat est passager dans la Jeep : il doit descendre avant d'agir.");
  if (unit.attacked)
    throw new Error(unit.cardId === "soldat-elite" ? "Le Soldat d'\xE9lite a d\xE9j\xE0 fait ses 2 attaques ce tour : il est \xE9puis\xE9." : "Cette unit\xE9 a d\xE9j\xE0 attaqu\xE9 ce tour.");
  const def = cardById(unit.cardId);
  if (!def)
    throw new Error("Carte inconnue.");
  if (!inMap(room, col, row))
    throw new Error("Case hors de la map.");
  const isGrenade = kind === "grenade";
  if (hexDist([unit.col, unit.row], [col, row]) > attackRange(room, def, kind))
    throw new Error(isGrenade ? `Grenade hors de port\xE9e : elle se lance \xE0 \uD83C\uDFAF${attackRange(room, def, kind)} cases max${weatherOf(room) === "brouillard" ? " (\uD83C\uDF2B\uFE0F brouillard : tir direct \u22121)" : ""}.` : kind === "mine" ? "\uD83D\uDCA3 La mine se pose sur une case libre voisine du Poseur de mines." : `Hors de port\xE9e (port\xE9e \uD83C\uDFAF${attackRange(room, def, kind)}${weatherOf(room) === "brouillard" && def.id !== "mortier" ? ", \uD83C\uDF2B\uFE0F brouillard : tir direct \u22121" : ""}).`);
  if (isGrenade) {
    if (unit.cardId !== "grenadier")
      throw new Error("Seul le Grenadier a la capacit\xE9 Grenade.");
    if ((unit.grenadeCooldown ?? 0) > 0)
      throw new Error(`Grenade en recharge : encore ${unit.grenadeCooldown} tour(s). Attaque normale en attendant.`);
  }
  if (kind === "soin") {
    if (!def.heal2 || unit.cardId !== "medecin" && unit.cardId !== "ingenieur")
      throw new Error("Seuls le M\xE9decin (soldats) et l'Ing\xE9nieur (v\xE9hicules) peuvent soigner/r\xE9parer.");
    if ((unit.healCooldown ?? 0) > 0)
      throw new Error(`${unit.cardId === "ingenieur" ? "R\xE9paration" : "Soin"} en recharge : encore ${unit.healCooldown} tour(s). Attaque faible en attendant.`);
    const patient = unitAt(room, col, row);
    if (!patient || patient.owner !== idx || patient.uid === unit.uid)
      throw new Error(unit.cardId === "ingenieur" ? "R\xE9pare un v\xE9hicule alli\xE9 bless\xE9 \xE0 port\xE9e." : "Soigne un soldat alli\xE9 bless\xE9 \xE0 port\xE9e (pas le M\xE9decin lui-m\xEAme).");
    const patientDef = cardById(patient.cardId);
    if (unit.cardId === "medecin" && patientDef?.kind !== "troupe" && patientDef?.kind !== "explosif")
      throw new Error("Le M\xE9decin soigne les soldats, pas les v\xE9hicules : il faut un Ing\xE9nieur pour \xE7a.");
    if (unit.cardId === "ingenieur" && patientDef?.kind !== "vehicule")
      throw new Error("L'Ing\xE9nieur r\xE9pare les v\xE9hicules, pas les soldats : il faut un M\xE9decin ou un Medkit pour \xE7a.");
    const maxHp2 = (patientDef?.hp ?? 1) * 2;
    if (patient.hp2 >= maxHp2)
      throw new Error("Cette unit\xE9 a d\xE9j\xE0 toute sa vie.");
    const healed2 = Math.min(2, maxHp2 - patient.hp2);
    patient.hp2 += healed2;
    unit.attacked = true;
    unit.attacksUsed = maxAttacks(def);
    unit.healCooldown = 2;
    const icon = unit.cardId === "ingenieur" ? "\uD83D\uDD27" : "\uD83E\uDE79";
    pushLog(room, `${icon} ${room.players[idx]?.name} ${unit.cardId === "ingenieur" ? "r\xE9pare" : "soigne"} ${patientDef?.name} : +${hearts(healed2)} c\u0153ur(s). Recharge : 2 tours.`, { actor: idx, col, row });
    pushEvent(room, "info", `${icon} ${patientDef?.name} +${hearts(healed2)} c\u0153ur(s) !`, null, [col, row], idx, -healed2);
    pushFx(room, {
      actor: idx,
      type: "soin",
      cardId: unit.cardId,
      fromCol: unit.col,
      fromRow: unit.row,
      col,
      row,
      blastRadius: 0,
      hits: [{ col, row, dmg2: -healed2, died: false, cardId: patient.cardId, owner: patient.owner, armor: null }]
    });
    checkEnd(room);
    return;
  }
  if (kind === "mine") {
    if (unit.cardId !== "poseur-mines")
      throw new Error("Seul le Poseur de mines peut poser une mine.");
    if ((unit.abilityCooldown ?? 0) > 0)
      throw new Error(`Mine en recharge : encore ${unit.abilityCooldown} tour(s). Attaque faible en attendant.`);
    const payer = room.players[idx];
    if (!payer || payer.coins < MINE_COST)
      throw new Error(`\uD83D\uDCA3 Pas assez de pi\xE8ces pour poser une mine : il faut ${MINE_COST} pi\xE8ces, tu en as ${payer?.coins ?? 0}.`);
    if (cellBlocked(room, col, row))
      throw new Error("\uD83D\uDCA3 Impossible de poser une mine ici : il faut une case libre voisine, sans obstacle, unit\xE9 ni base.");
    if ((room.mines ?? []).some((m) => m.col === col && m.row === row))
      throw new Error("\uD83D\uDCA3 Impossible de poser une mine ici.");
    payer.coins -= MINE_COST;
    room.nextMineId ??= 1;
    room.mines = [...room.mines ?? [], { id: room.nextMineId++, owner: idx, col, row }];
    unit.attacked = true;
    unit.attacksUsed = maxAttacks(def);
    unit.abilityCooldown = 2;
    pushLog(room, `\uD83D\uDCA3 ${room.players[idx]?.name} enterre une mine invisible pour l'ennemi pour ${MINE_COST} pi\xE8ces. Recharge : 2 tours.`, { actor: idx, privateTo: idx });
    return;
  }
  if (kind === "boost") {
    if (unit.cardId !== "officier")
      throw new Error("Seul l'Officier peut donner un ordre de tir.");
    if ((unit.abilityCooldown ?? 0) > 0)
      throw new Error(`Ordre de tir en recharge : encore ${unit.abilityCooldown} tour(s). Attaque normale en attendant.`);
    const target = unitAt(room, col, row);
    if (!target || target.owner !== idx || target.uid === unit.uid)
      throw new Error("\u2B50 Booste un soldat ou un v\xE9hicule arm\xE9 alli\xE9 \xE0 \uD83C\uDFAF2 (pas l'Officier lui-m\xEAme).");
    const targetDef = cardById(target.cardId);
    if (!canReceiveOfficerBoost(targetDef))
      throw new Error("\u2B50 L'ordre de tir booste les soldats et les v\xE9hicules arm\xE9s, pas le drone sans arme ni les b\xE2timents.");
    if (target.attacked)
      throw new Error("\u2B50 Cette unit\xE9 a d\xE9j\xE0 attaqu\xE9 ce tour : booste-la avant son attaque.");
    if (isBoosted(room, target))
      throw new Error("\u2B50 Cette unit\xE9 est d\xE9j\xE0 boost\xE9e ce tour.");
    target.boostedUntilSeq = turnSeq(room);
    unit.attacked = true;
    unit.attacksUsed = maxAttacks(def);
    unit.abilityCooldown = 2;
    pushLog(room, `\u2B50 Ordre de tir de l'Officier de ${room.players[idx]?.name} : ${targetDef?.name} gagne +\xBD c\u0153ur de d\xE9g\xE2ts sur ses attaques de ce tour ! Recharge : 2 tours.`, { actor: idx, col, row });
    pushEvent(room, "info", `\u2B50 ${targetDef?.name} boost\xE9 : +\xBD\u2764\uFE0F de d\xE9g\xE2ts ce tour !`, null, [col, row], idx);
    pushFx(room, {
      actor: idx,
      type: "soin",
      cardId: unit.cardId,
      fromCol: unit.col,
      fromRow: unit.row,
      col,
      row,
      blastRadius: 0,
      hits: []
    });
    return;
  }
  const isMortar = unit.cardId === "mortier";
  const aimedUnit = unitAt(room, col, row);
  if (!isMortar && !isGrenade && !(aimedUnit !== undefined && isForestShotRevealed(room, aimedUnit)) && (!visibleCellsFor(room, idx).some(([c, r]) => c === col && r === row) || aimedUnit !== undefined && isForestHiddenFrom(room, aimedUnit, idx)))
    throw new Error("\uD83C\uDF2B\uFE0F Cible non r\xE9v\xE9l\xE9e : avance un \xE9claireur ou un alli\xE9 pour l'\xE9clairer avant de tirer. \uD83C\uDF32 Une troupe dans une for\xEAt reste cach\xE9e sauf si un drone, un h\xE9licopt\xE8re ou un \xE9claireur l'\xE9claire, ou si une de tes unit\xE9s est coll\xE9e \xE0 elle. Seul le mortier tire dans le brouillard.");
  const isExplosive = def.explosive || isGrenade;
  const targetUnit = unitAt(room, col, row);
  const targetBase = baseAt(room, col, row);
  if (isExplosive) {
    if (isMortar) {
      if (targetUnit && targetUnit.owner === idx)
        throw new Error("Tu ne peux pas viser ta propre unit\xE9 avec le mortier (la zone \u2605 peut quand m\xEAme blesser tes alli\xE9s voisins : attention au tir ami !).");
      const ownBaseCell = mapOf(room).bases[idx];
      if (ownBaseCell && ownBaseCell[0] === col && ownBaseCell[1] === row)
        throw new Error("Tu ne peux pas viser ta propre base avec le mortier.");
    } else if (isGrenade) {
      if (targetUnit && targetUnit.owner === idx)
        throw new Error("Tu ne peux pas lancer ta grenade sur ta propre unit\xE9 (la zone \u2605 peut quand m\xEAme blesser tes alli\xE9s voisins : attention au tir ami !).");
      const ownBaseCell = mapOf(room).bases[idx];
      if (room.mode === "destruction" && ownBaseCell && ownBaseCell[0] === col && ownBaseCell[1] === row)
        throw new Error("Tu ne peux pas lancer ta grenade sur ta propre base.");
    } else {
      if (!targetUnit && targetBase < 0 && room.mode === "destruction")
        throw new Error("Vise une unit\xE9 ou une base : l'explosion part de la case vis\xE9e.");
      if (!targetUnit && room.mode === "mort")
        throw new Error("Vise une unit\xE9 : l'explosion part de sa case.");
      if (targetUnit && targetUnit.owner === idx && unit.cardId !== "kamikaze")
        throw new Error("Tu ne peux pas viser ta propre unit\xE9.");
    }
  } else {
    if (!targetUnit) {
      if (targetBase >= 0)
        throw new Error("Les bases ne prennent des d\xE9g\xE2ts que par les explosifs \u2605 (pour le Grenadier : sa capacit\xE9 Grenade, quand elle est pr\xEAte).");
      throw new Error(def.range === 0 ? "Cette carte ne peut pas attaquer." : "Aucune unit\xE9 ennemie sur cette case.");
    }
    if (targetUnit.owner === idx)
      throw new Error("Tu ne peux pas attaquer ta propre unit\xE9.");
  }
  const foeIdx = idx === 0 ? 1 : 0;
  const forestShotReveals = isSoldierDef(def) && isForestCell(room, unit.col, unit.row) && visibleCellsFor(room, foeIdx).some(([c, r]) => c === unit.col && r === unit.row);
  if (forestShotReveals)
    unit.forestRevealedUntilSeq = turnSeq(room) + 1;
  const dice = rollDie();
  const attacksBefore = unit.attacksUsed ?? 0;
  const isPistol = attacksBefore >= 1 && !!def.secondDamage2;
  const boosted = isBoosted(room, unit);
  const rawDmg2 = attackAmount2(def, kind, attacksBefore, dice);
  const dmg2 = boosted && rawDmg2 > 0 ? rawDmg2 + 1 : rawDmg2;
  const boostNote = boosted && rawDmg2 > 0 ? " (\u2B50 ordre de tir de l'Officier : +\xBD c\u0153ur)" : "";
  unit.attacksUsed = attacksBefore + 1;
  unit.attacked = unit.attacksUsed >= maxAttacks(def);
  if (isGrenade)
    unit.grenadeCooldown = 3;
  if (isExplosive) {
    pushLog(room, isGrenade ? `\uD83D\uDCA3 ${room.players[idx]?.name} utilise la capacit\xE9 Grenade de son Grenadier : d\xE9 ${dice} \u2192 ${hearts(dmg2)} c\u0153ur(s) de d\xE9g\xE2ts en zone \xE9toile${boostNote} ! Recharge : 3 tours.` : `\uD83C\uDFB2 ${room.players[idx]?.name} lance le d\xE9 pour ${def.name} : ${dice} \u2192 ${hearts(dmg2)} c\u0153ur(s) au centre de la zone \xE9toile${hasSplashFalloff(def) ? " (voisins : -\xBD c\u0153ur)" : ""}${boostNote} !${isMortar ? " \uD83D\uDCA3 Tir indirect sur la case vis\xE9e, sans \xE9clairage." : ""}`, { actor: idx, col, row });
    const hits = explode(room, unit, [col, row], dmg2);
    pushEvent(room, "explosion", isGrenade ? `\uD83D\uDCA3 Grenade ! D\xE9 : ${dice}` : `\uD83D\uDCA5 ${def.name} explose ! D\xE9 : ${dice}`, dice, [col, row], idx, dmg2, hits.find((h) => h.owner !== idx)?.owner ?? null);
    pushFx(room, {
      actor: idx,
      type: isGrenade ? "grenade" : unit.cardId === "mortier" || unit.cardId === "lance-roquettes" ? "artillerie" : "explosion",
      cardId: unit.cardId,
      fromCol: unit.col,
      fromRow: unit.row,
      col,
      row,
      blastRadius: def.blastRadius,
      hits
    });
  } else if (targetUnit) {
    const armored = armorDamage2(def, cardById(targetUnit.cardId), dmg2, false, dice, true);
    const taken2 = coveredDamage2(room, targetUnit.col, targetUnit.row, armored.dmg2);
    targetUnit.hp2 -= taken2;
    const armorNote = armored.armor === "blindage" ? taken2 === 0 ? ` \u2014 \uD83D\uDEE1\uFE0F blindage : -${armorHearts(armored.armorDelta2)} c\u0153ur, le tir ricoche, aucun d\xE9g\xE2t ! Il faut un v\xE9hicule ou une explosion \u2605.` : ` (\uD83D\uDEE1\uFE0F blindage : -${armorHearts(armored.armorDelta2)} c\u0153ur${dice === 6 && dmg2 <= 2 ? ", critique : \xBD c\u0153ur minimum" : ""})` : armored.jeepBonus === true ? " (\uD83D\uDE99 bonus anti-blind\xE9 Jeep r\xE9ussi : +\xBD c\u0153ur, 50 % de chance)" : armored.jeepBonus === false ? " (\uD83D\uDE99 bonus anti-blind\xE9 Jeep rat\xE9 : d\xE9g\xE2ts normaux, 50 % de chance)" : armored.armor === "anti-blind\xE9" ? " (\uD83D\uDE99 canon de tank anti-blind\xE9 : +\xBD c\u0153ur)" : "";
    const coverNote = taken2 < armored.dmg2 ? " (couvert : -\xBD c\u0153ur)" : "";
    const weaponNote = isPistol ? " (\uD83D\uDD2B 2e attaque au pistolet)" : def.secondDamage2 ? " (\u2694\uFE0F 1re attaque, pistolet encore pr\xEAt)" : "";
    pushLog(room, `\uD83C\uDFB2 ${room.players[idx]?.name} lance le d\xE9 pour ${def.name}${weaponNote} : ${dice} \u2192 ${cardById(targetUnit.cardId)?.name} perd ${hearts(taken2)} c\u0153ur(s)${armorNote}${coverNote}${boostNote}.`, { actor: idx, col, row, victim: targetUnit.owner });
    pushEvent(room, "de", `\uD83C\uDFB2 ${def.name}${isPistol ? " \uD83D\uDD2B pistolet" : ""} \u2014 d\xE9 : ${dice}, ${hearts(taken2)} c\u0153ur(s) de d\xE9g\xE2ts${armored.armor === "blindage" ? ` (\uD83D\uDEE1\uFE0F blindage -${armorHearts(armored.armorDelta2)}\u2764\uFE0F)` : armored.jeepBonus === true ? " (\uD83D\uDE99 anti-blind\xE9 Jeep +\xBD\u2764\uFE0F, 50 % r\xE9ussi)" : armored.jeepBonus === false ? " (\uD83D\uDE99 anti-blind\xE9 Jeep rat\xE9, 50 %)" : armored.armor ? " (anti-blind\xE9)" : ""}${coverNote}`, dice, [col, row], idx, taken2, targetUnit.owner);
    const passengerHit = passengerDeathHit(room, targetUnit);
    pushFx(room, {
      actor: idx,
      type: "tir",
      cardId: unit.cardId,
      fromCol: unit.col,
      fromRow: unit.row,
      col,
      row,
      blastRadius: 0,
      hits: [
        { col, row, dmg2: taken2, died: targetUnit.hp2 <= 0, cardId: targetUnit.cardId, owner: targetUnit.owner, armor: armored.armor, armorDelta2: armored.armorDelta2, revealed: isForestShotRevealed(room, targetUnit) },
        ...passengerHit ? [passengerHit] : []
      ]
    });
    removeDead(room);
  }
  if (forestShotReveals && unit.hp2 > 0)
    pushLog(room, `\uD83D\uDC41\uFE0F ${def.name} de ${room.players[idx]?.name} tire depuis la for\xEAt alors que sa case est \xE9clair\xE9e : il est r\xE9v\xE9l\xE9 pendant 1 tour, puis il se recachera s'il reste en for\xEAt.`, { actor: idx, col: unit.col, row: unit.row, revealed: true });
  checkEnd(room);
}
function startGameCore(room) {
  if (room.solo && room.players[1])
    room.players[1].deck = [...AI_DECKS[room.mode]];
  const generated = generateRandomMap(room.mapSize ?? "moyen");
  room.map = generated.map;
  room.phase = "jeu";
  room.units = [];
  room.mines = [];
  room.nextMineId = 1;
  room.rematchVotes = [];
  room.gameNumber = (room.gameNumber ?? 0) + 1;
  room.weatherKind = "clair";
  room.weatherUntilRound = 2;
  room.lastFx = null;
  room.fxHistory = [];
  room.baseHp2 = [BASE_HP2, BASE_HP2];
  room.winner = null;
  room.winReason = "";
  room.turnNumber = 1;
  room.soloPausedAt = null;
  room.soloLastSeenAt = Date.now();
  for (const p of room.players) {
    p.coins = 100;
    p.emptyTurns = 0;
    p.turnsStarted = 0;
    p.drawRefillUsed = false;
    const pile = shuffleInPlace([...p.deck]);
    p.hand = pile.splice(0, 4);
    p.drawPile = pile;
  }
  pushLog(room, `\uD83D\uDDFA\uFE0F Nouvelle map al\xE9atoire \xE9quilibr\xE9e : ${ORIENTATION_LABEL[generated.orientation]}, ${generated.bridges} pont${generated.bridges > 1 ? "s" : ""} traversable${generated.bridges > 1 ? "s" : ""}, terrain sym\xE9trique des deux c\xF4t\xE9s.`);
  pushLog(room, `\u2694\uFE0F La partie commence en mode ${room.mode === "mort" ? "Match \xE0 mort" : "Destruction militaire"} ! 100 pi\xE8ces au d\xE9part, revenu ${baseIncomeForRound(2)} pi\xE8ces d\xE8s le 2e tour de chacun (+5 tous les 2 rounds, plafond 45, production en plus). V\xE9hicules simples (Jeep, camion, tank l\xE9ger) et usine au round ${SIMPLE_VEHICLE_UNLOCK_ROUND}, tank lourd/h\xE9licopt\xE8re/drone au round ${HEAVY_VEHICLE_UNLOCK_ROUND}. ${room.mode === "destruction" ? "\uD83C\uDFF0 Bases \xE0 8 c\u0153urs, explosifs \u2605 +\xBD c\u0153ur contre les bases (\xE9claboussure comprise). Pioche vide : recharge unique avec tes cartes perdues seulement, aucun doublon." : `\uD83D\uDC80 ${DEATHMATCH_EMPTY_TURN_LIMIT} tours de suite sans aucun soldat d\xE9ploy\xE9 = d\xE9faite. Pioche sans recharge : les cartes d\xE9truites ne reviennent pas.`}`);
  pushLog(room, `\uD83C\uDCCF Carte terrain : \u2600\uFE0F temps clair rounds 1-2, puis pluie, nuit ou brouillard tir\xE9e toutes les 3 rounds.`);
  startTurn(room, 0, true);
  pushEvent(room, "info", `Au tour de ${room.players[0]?.name} !`, null, null, 0);
}
var AI_DECKS = {
  mort: ["soldat-premier-regiment", "eclaireur", "sniper", "medecin", "grenadier", "officier", "lance-roquettes", "jeep"],
  destruction: ["eclaireur", "lance-roquettes", "mortier", "grenadier", "medecin", "ingenieur", "jeep", "tank-leger"]
};
var effectiveProfile2 = (def, kind, target, attacksUsed = 0, zoneCenter = true, boosted = false) => {
  if (mortarImmune(def, cardById(target.cardId)))
    return [0, 0, 0];
  const raw = damageProfile(def, kind, attacksUsed);
  const boostedRaw = boosted ? [raw[0] > 0 ? raw[0] + 1 : 0, raw[1] > 0 ? raw[1] + 1 : 0, raw[2] > 0 ? raw[2] + 1 : 0] : raw;
  const profile = [explosiveAmount2(def, boostedRaw[0], zoneCenter), explosiveAmount2(def, boostedRaw[1], zoneCenter), explosiveAmount2(def, boostedRaw[2], zoneCenter)];
  const explosive = def.explosive || kind === "grenade";
  const targetDef = cardById(target.cardId);
  return [
    armorDamage2(def, targetDef, profile[0], explosive, 2).dmg2,
    armorDamage2(def, targetDef, profile[1], explosive, 5).dmg2,
    armorDamage2(def, targetDef, profile[2], explosive, 6).dmg2
  ];
};
function killChance(room, profile, target, weights = [2, 3, 1]) {
  const bands = [[profile[0], weights[0] ?? 0], [profile[1], weights[1] ?? 0], [profile[2], weights[2] ?? 0]];
  return bands.reduce((sum, [amount, weight]) => sum + (coveredDamage2(room, target.col, target.row, amount) >= target.hp2 ? weight : 0), 0) / 6;
}
var targetValue = (u) => cardById(u.cardId)?.cost ?? 40;
function zoneCellsCount(room, col, row, radius, visible) {
  let n = 0;
  for (let c = 0;c < mapOf(room).cols; c++)
    for (let r = 0;r < mapOf(room).rows; r++)
      if (hexDist([c, r], [col, row]) <= radius && !visible.has(key(c, r)))
        n++;
  return n;
}
function aiBestAttack(room) {
  const ai = 1;
  let best = null;
  const consider = (cand) => {
    if (!best) {
      best = cand;
      return;
    }
    if (best.fallbackOnly && !cand.fallbackOnly) {
      best = cand;
      return;
    }
    if (best.fallbackOnly === cand.fallbackOnly && cand.score > best.score)
      best = cand;
  };
  const roleBonus = (target) => {
    const d = cardById(target.cardId);
    if (!d)
      return 0;
    if (d.id === "medecin" || d.id === "ingenieur")
      return 27;
    if (d.id === "officier" || d.id === "poseur-mines")
      return 20;
    if (d.explosive || d.explosiveAbility)
      return 19;
    if (d.produces > 0)
      return 6 + d.produces * 1.5;
    if (d.id === "drone" || d.id === "eclaireur" || d.id === "helicoptere")
      return 18;
    if (isForestShotRevealed(room, target))
      return 17;
    if (d.id === "sniper" || d.id === "soldat-elite" || d.id === "mitrailleur")
      return 14;
    return 0;
  };
  const singleScore = (def, kind, target, attacksUsed = 0, zoneCenter = true, boosted = false) => {
    const profile = effectiveProfile2(def, kind, target, attacksUsed, zoneCenter, boosted);
    const jeepVsArmor = def.id === "jeep" && kind === "normale" && isArmored(cardById(target.cardId));
    const weights = profileWeights(def, kind, attacksUsed);
    const rawExpected = ((weights[0] ?? 0) * coveredDamage2(room, target.col, target.row, profile[0]) + (weights[1] ?? 0) * coveredDamage2(room, target.col, target.row, profile[1]) + (weights[2] ?? 0) * coveredDamage2(room, target.col, target.row, profile[2])) / 6 + (jeepVsArmor ? 0.5 : 0);
    const expected = Math.min(rawExpected, target.hp2);
    const kill = jeepVsArmor ? (killChance(room, profile, target, weights) + killChance(room, [profile[0] + 1, profile[1] + 1, profile[2] + 1], target, weights)) / 2 : killChance(room, profile, target, weights);
    const maxHp2 = (cardById(target.cardId)?.hp ?? 1) * 2;
    const woundedFocus = maxHp2 > 0 ? (1 - target.hp2 / maxHp2) * 11 : 0;
    const armoredTarget = isArmored(cardById(target.cardId));
    const antiArmor = armoredTarget && (def.explosive || kind === "grenade" || hasAntiArmorBonus(def)) ? 11 : armoredTarget && expected <= 1 ? -13 : 0;
    const overkill = Math.max(0, rawExpected - target.hp2) * (def.cost >= 80 || def.explosive ? 3.2 : 1.2);
    return expected * (7 + targetValue(target) / 14) + kill * (34 + targetValue(target) * 0.45) + (kill + Math.min(1, expected / 2.5) * 0.45) * roleBonus(target) + woundedFocus + antiArmor - overkill;
  };
  for (const unit of room.units.filter((u) => u.owner === ai && !u.attacked && !isEmbarked(u))) {
    const def = cardById(unit.cardId);
    if (!def || def.range === 0)
      continue;
    if (def.heal2 && (unit.healCooldown ?? 0) === 0) {
      for (const patient of room.units.filter((u) => u.owner === ai && u.uid !== unit.uid && !isEmbarked(u))) {
        const patientKind = cardById(patient.cardId)?.kind;
        if (unit.cardId === "medecin" && patientKind !== "troupe" && patientKind !== "explosif")
          continue;
        if (unit.cardId === "ingenieur" && patientKind !== "vehicule")
          continue;
        const maxHp2 = (cardById(patient.cardId)?.hp ?? 1) * 2;
        const missing = maxHp2 - patient.hp2;
        if (missing <= 0 || hexDist([unit.col, unit.row], [patient.col, patient.row]) > def.range)
          continue;
        const healed = Math.min(2, missing);
        consider({
          unit,
          col: patient.col,
          row: patient.row,
          fallbackOnly: false,
          kind: "soin",
          score: healed * (11 + targetValue(patient) / 9) + (patient.hp2 <= 4 ? 22 : 0)
        });
      }
    }
    if (unit.cardId === "officier" && (unit.abilityCooldown ?? 0) === 0) {
      const aiVisibleBoost = new Set(visibleCellsFor(room, ai).map(([c, r]) => key(c, r)));
      const foesBoost = visibleFoesFor(room, ai, aiVisibleBoost);
      for (const ally of room.units.filter((u) => u.owner === ai && u.uid !== unit.uid && !isEmbarked(u) && !u.attacked && !isBoosted(room, u))) {
        const allyDef = cardById(ally.cardId);
        if (!canReceiveOfficerBoost(allyDef))
          continue;
        if (hexDist([unit.col, unit.row], [ally.col, ally.row]) > def.range)
          continue;
        const allyRange = attackRange(room, allyDef, ally.cardId === "grenadier" && (ally.grenadeCooldown ?? 0) === 0 ? "grenade" : "normale");
        const hasTarget = foesBoost.some((f) => hexDist([ally.col, ally.row], [f.col, f.row]) <= allyRange) || allyDef.explosive && room.mode === "destruction" && hexDist([ally.col, ally.row], mapOf(room).bases[0] ?? [0, 0]) <= allyRange;
        if (!hasTarget)
          continue;
        consider({
          unit,
          col: ally.col,
          row: ally.row,
          fallbackOnly: false,
          kind: "boost",
          score: 26 + expectedAmount2(allyDef.damage2) * 8 + (allyDef.secondDamage2 ? 10 : 0)
        });
      }
    }
    if (unit.cardId === "poseur-mines" && (unit.abilityCooldown ?? 0) === 0 && (room.players[ai]?.coins ?? 0) >= MINE_COST) {
      const objective = mapOf(room).bases[0] ?? [0, Math.floor(mapOf(room).rows / 2)];
      const cells = neighbors(room, unit.col, unit.row).filter(([c, r]) => !cellBlocked(room, c, r) && !(room.mines ?? []).some((m) => m.owner === ai && m.col === c && m.row === r)).sort((a, b) => hexDist(a, objective) - hexDist(b, objective));
      const cell = cells[0];
      if (cell) {
        consider({
          unit,
          col: cell[0],
          row: cell[1],
          fallbackOnly: true,
          kind: "mine",
          score: 18 + Math.max(0, 10 - hexDist(cell, objective))
        });
      }
    }
    const grenadeReady = unit.cardId === "grenadier" && (unit.grenadeCooldown ?? 0) === 0;
    const aiVisible = new Set(visibleCellsFor(room, ai).map(([c, r]) => key(c, r)));
    const playerVisible = new Set(visibleCellsFor(room, 0).map(([c, r]) => key(c, r)));
    let targets;
    if (unit.cardId === "mortier") {
      targets = [];
      const ownBase = mapOf(room).bases[ai];
      for (let c = 0;c < mapOf(room).cols; c++)
        for (let r = 0;r < mapOf(room).rows; r++) {
          if (hexDist([unit.col, unit.row], [c, r]) > def.range)
            continue;
          const occ = unitAt(room, c, r);
          if (occ && occ.owner === ai)
            continue;
          if (ownBase && ownBase[0] === c && ownBase[1] === r)
            continue;
          targets.push([c, r]);
        }
    } else {
      targets = visibleFoesFor(room, ai, aiVisible).filter((u) => hexDist([unit.col, unit.row], [u.col, u.row]) <= attackRange(room, def, "normale")).map((u) => [u.col, u.row]);
      if ((def.explosive || grenadeReady) && room.mode === "destruction") {
        const foeBase = mapOf(room).bases[0];
        if (foeBase && hexDist([unit.col, unit.row], foeBase) <= attackRange(room, def, grenadeReady ? "grenade" : "normale"))
          targets.push(foeBase);
      }
      if (grenadeReady) {
        const extra = [];
        for (const [tc, tr] of targets)
          for (const [nc, nr] of neighbors(room, tc, tr)) {
            if (hexDist([unit.col, unit.row], [nc, nr]) > attackRange(room, def, "grenade"))
              continue;
            const occ = unitAt(room, nc, nr);
            if (occ && occ.owner === ai)
              continue;
            const ownBase = mapOf(room).bases[ai];
            if (ownBase && ownBase[0] === nc && ownBase[1] === nr)
              continue;
            if (!targets.some(([c, r]) => c === nc && r === nr) && !extra.some(([c, r]) => c === nc && r === nr))
              extra.push([nc, nr]);
          }
        targets.push(...extra);
      }
    }
    for (const [tc, tr] of targets) {
      const target = unitAt(room, tc, tr);
      const targetBase = baseAt(room, tc, tr);
      const kinds = grenadeReady ? ["grenade", "normale"] : ["normale"];
      for (const kind of kinds) {
        if (hexDist([unit.col, unit.row], [tc, tr]) > attackRange(room, def, kind))
          continue;
        const explosive = def.explosive || kind === "grenade";
        if (explosive) {
          const ownBaseCell = mapOf(room).bases[ai];
          if (ownBaseCell && hexDist(ownBaseCell, [tc, tr]) <= def.blastRadius)
            continue;
          if (room.units.some((u) => u.owner === ai && u.uid !== unit.uid && hexDist([u.col, u.row], [tc, tr]) <= def.blastRadius))
            continue;
        }
        if (!explosive) {
          if (target) {
            const forestRisk = isSoldierDef(def) && isForestCell(room, unit.col, unit.row) && !isForestShotRevealed(room, unit) && playerVisible.has(key(unit.col, unit.row)) ? 5 + def.cost * 0.07 + (def.hp <= 2 ? 7 : 0) : 0;
            consider({ unit, col: tc, row: tr, score: singleScore(def, kind, target, unit.attacksUsed ?? 0, true, isBoosted(room, unit)) - forestRisk, fallbackOnly: false, kind });
          }
          continue;
        }
        const profile = damageProfile(def, kind, unit.attacksUsed ?? 0);
        const expected = expectedAmount2(profile);
        const zone = room.units.filter((u) => isUnitVisibleTo(room, u, ai, aiVisible) && hexDist([u.col, u.row], [tc, tr]) <= def.blastRadius);
        const hits = zone.filter((u) => u.owner !== ai);
        const ownHits = zone.filter((u) => u.owner === ai && u.uid !== unit.uid);
        const foeBaseCell = room.mode === "destruction" ? mapOf(room).bases.find(([bc, br], bi) => bi !== ai && hexDist([bc, br], [tc, tr]) <= def.blastRadius) : undefined;
        const baseHit = !!foeBaseCell;
        const boostedNow = isBoosted(room, unit);
        const baseProfile = [0, 1, 2].map((i) => {
          const raw = profile[i];
          const boostedRaw = boostedNow && raw > 0 ? raw + 1 : raw;
          return explosiveAmount2(def, boostedRaw, !!foeBaseCell && foeBaseCell[0] === tc && foeBaseCell[1] === tr) + BASE_EXPLOSIVE_BONUS2;
        });
        const baseExpected = foeBaseCell ? expectedAmount2(baseProfile) : 0;
        const foeScore = hits.reduce((sum, u) => sum + singleScore(def, kind, u, unit.attacksUsed ?? 0, u.col === tc && u.row === tr, isBoosted(room, unit)), 0);
        const ownScore = ownHits.reduce((sum, u) => sum + singleScore(def, kind, u, unit.attacksUsed ?? 0, u.col === tc && u.row === tr, isBoosted(room, unit)) * 1.25, 0);
        if (ownScore > foeScore && !baseHit)
          continue;
        if (unit.cardId === "mortier" && hits.length > 0 && foeScore <= 0 && !baseHit)
          continue;
        const foeBaseHp2 = room.baseHp2[0] ?? BASE_HP2;
        let score = foeScore - ownScore + (baseHit ? baseExpected * 27 + (targetBase >= 0 && targetBase !== ai ? 20 : 0) + Math.max(0, BASE_HP2 - foeBaseHp2) * 2.2 + (baseProfile[2] >= foeBaseHp2 ? 85 : 0) : 0);
        if (isSoldierDef(def) && isForestCell(room, unit.col, unit.row) && !isForestShotRevealed(room, unit) && playerVisible.has(key(unit.col, unit.row)))
          score -= 5 + def.cost * 0.07 + (def.hp <= 2 ? 7 : 0);
        if (kind === "grenade" && hits.length < 2 && !baseHit && !(target && isArmored(cardById(target.cardId))) && !(target && killChance(room, effectiveProfile2(def, kind, target, unit.attacksUsed ?? 0, true, isBoosted(room, unit)), target, profileWeights(def, kind, unit.attacksUsed ?? 0)) >= 0.5))
          score -= 30;
        const blindMortar = unit.cardId === "mortier" && hits.length === 0 && !baseHit;
        if (blindMortar) {
          const foeBase = mapOf(room).bases[0];
          const foeSpawnCols = mapOf(room).spawnCols;
          const unseenZone = zoneCellsCount(room, tc, tr, def.blastRadius, aiVisible);
          score = 3 + unseenZone * 0.3 + (foeBase ? Math.max(0, 8 - hexDist([tc, tr], foeBase)) : 0) + (tc < foeSpawnCols ? 5 : 0) - ownScore;
        }
        const fallbackOnly = blindMortar || unit.cardId === "kamikaze" && !(hits.length >= 2 || baseHit || expected * hits.length >= 5 || target !== undefined && isArmored(cardById(target.cardId)) || target !== undefined && killChance(room, effectiveProfile2(def, kind, target, unit.attacksUsed ?? 0, true, isBoosted(room, unit)), target, profileWeights(def, kind, unit.attacksUsed ?? 0)) >= 0.5 && targetValue(target) >= 55);
        consider({ unit, col: tc, row: tr, score, fallbackOnly, kind });
      }
    }
  }
  return best;
}
function aiTransportStep(room) {
  const ai = 1;
  if (jeepTransportUsedThisTurn(room, ai))
    return false;
  const turnKey = `${room.turnNumber}-${ai}`;
  const aiVisible = new Set(visibleCellsFor(room, ai).map(([c, r]) => key(c, r)));
  const visibleFoes = visibleFoesFor(room, ai, aiVisible);
  const objectiveFor = (from) => {
    if (visibleFoes.length > 0) {
      const nearest = [...visibleFoes].sort((a, b) => hexDist([from.col, from.row], [a.col, a.row]) - hexDist([from.col, from.row], [b.col, b.row]))[0];
      if (nearest)
        return [nearest.col, nearest.row];
    }
    if (room.mode === "destruction")
      return mapOf(room).bases[0] ?? [0, Math.floor(mapOf(room).rows / 2)];
    return [0, Math.floor(mapOf(room).rows / 2)];
  };
  const jeeps = room.units.filter((u) => u.owner === ai && u.cardId === "jeep");
  for (const jeep of jeeps) {
    const passenger = passengerOf(room, jeep);
    if (!passenger)
      continue;
    const passengerDef = cardById(passenger.cardId);
    const objective = objectiveFor(jeep);
    const desired = Math.max(1, Math.min(4, (passengerDef?.range ?? 1) - 1));
    const distObjective = hexDist([jeep.col, jeep.row], objective);
    if (!jeep.moved && jeep.hp2 > 2 && distObjective > desired + 1)
      continue;
    const cells = neighbors(room, jeep.col, jeep.row).filter(([c, r]) => !cellBlocked(room, c, r));
    if (cells.length === 0)
      continue;
    const scored = cells.map(([c, r]) => {
      let score = -hexDist([c, r], objective) * 3 + (jeep.col - c) * 0.5;
      if (isCover(room, c, r))
        score += 2;
      if (isForestCell(room, c, r))
        score += 3;
      if (visibleFoes.some((f) => hexDist([c, r], [f.col, f.row]) <= (passengerDef?.range ?? 1)))
        score += 7;
      if ((passengerDef?.hp ?? 3) <= 2 && visibleFoes.some((f) => hexDist([c, r], [f.col, f.row]) <= (cardById(f.cardId)?.range ?? 1)))
        score -= 3;
      return { c, r, score };
    }).sort((a, b) => b.score - a.score);
    const best = scored[0];
    if (best) {
      performDisembark(room, ai, jeep, best.c, best.r);
      return true;
    }
  }
  for (const jeep of jeeps) {
    if (jeep.moved || passengerOf(room, jeep))
      continue;
    const candidates = room.units.filter((u) => {
      if (u.owner !== ai || isEmbarked(u) || u.transportTurn === turnKey)
        return false;
      const def = cardById(u.cardId);
      if (!isSoldierDef(def))
        return false;
      if (hexDist([u.col, u.row], [jeep.col, jeep.row]) !== 1)
        return false;
      return (def?.move ?? 2) <= 1 || u.hp2 <= 2 && (def?.move ?? 2) <= 2;
    }).sort((a, b) => {
      const da = cardById(a.cardId);
      const db = cardById(b.cardId);
      return (2 - (db?.move ?? 2)) * 10 + (db?.range ?? 0) * 2 + (db?.cost ?? 0) / 10 - ((2 - (da?.move ?? 2)) * 10 + (da?.range ?? 0) * 2 + (da?.cost ?? 0) / 10);
    });
    const soldier = candidates[0];
    if (soldier) {
      performEmbark(room, ai, soldier, jeep);
      return true;
    }
  }
  return false;
}
function aiPathDistances(room, objective) {
  const dist = new Map([[key(objective[0], objective[1]), 0]]);
  const queue = [objective];
  while (queue.length) {
    const cur = queue.shift();
    if (!cur)
      break;
    const cost = dist.get(key(cur[0], cur[1])) ?? 0;
    for (const [nc, nr] of neighbors(room, cur[0], cur[1])) {
      if (isBlocking(room, nc, nr) || baseAt(room, nc, nr) >= 0)
        continue;
      const next = cost + (isWire(room, nc, nr) ? 2 : 1);
      if ((dist.get(key(nc, nr)) ?? Infinity) <= next)
        continue;
      dist.set(key(nc, nr), next);
      queue.push([nc, nr]);
    }
  }
  return dist;
}
function aiPlayStep(room) {
  const ai = 1;
  const p = room.players[ai];
  if (!p || room.phase !== "jeu" || room.turn !== ai)
    return;
  const medkitIndex = p.hand.indexOf("medkit");
  if (medkitIndex >= 0 && p.coins >= (cardById("medkit")?.cost ?? 30)) {
    const patient = room.units.filter((u) => {
      if (u.owner !== ai || isEmbarked(u))
        return false;
      const kind = cardById(u.cardId)?.kind;
      if (kind !== "troupe" && kind !== "explosif")
        return false;
      const maxHp2 = (cardById(u.cardId)?.hp ?? 1) * 2;
      return maxHp2 - u.hp2 >= 2 && (u.hp2 <= maxHp2 / 2 || targetValue(u) >= 65);
    }).sort((a, b) => {
      const score = (u) => Math.min(4, (cardById(u.cardId)?.hp ?? 1) * 2 - u.hp2) * 10 + targetValue(u) / 5 + (u.hp2 <= 2 ? 20 : 0);
      return score(b) - score(a);
    })[0];
    if (patient) {
      performMedkit(room, ai, medkitIndex, patient.col, patient.row);
      return;
    }
  }
  const attack = aiBestAttack(room);
  if (attack && !attack.fallbackOnly && attack.score >= 7) {
    performAttack(room, ai, attack.unit, attack.col, attack.row, attack.kind);
    return;
  }
  if (aiTransportStep(room))
    return;
  const freeSpawn = spawnCells(room, ai).filter(([c, r]) => !cellBlocked(room, c, r));
  if (freeSpawn.length > 0) {
    const allies = room.units.filter((u) => u.owner === ai && !isEmbarked(u));
    const combatAllies = allies.filter((u) => expectedAmount2(cardById(u.cardId)?.damage2 ?? [0, 0, 0]) > 1).length;
    const wounded = allies.some((u) => u.hp2 < (cardById(u.cardId)?.hp ?? 1) * 2);
    let bestHand = -1;
    let bestScore = -1;
    p.hand.forEach((cardId, i) => {
      const def = cardById(cardId);
      if (!def || def.cost > p.coins || def.kind === "soin")
        return;
      if (isDeployLocked(def, room.turnNumber))
        return;
      let score = def.hp * 4 + expectedAmount2(def.damage2) * 9 + (def.secondDamage2 ? expectedAmount2(def.secondDamage2, [1, 4, 1]) * 9 + 6 : 0) + def.move * 2 + def.range * 3 + def.vision * 2.5 + def.produces * (room.turnNumber < 7 ? 6 : 2.5) + (def.heal2 ? expectedAmount2(def.heal2) * 8 : 0) + (def.explosive ? def.id === "kamikaze" ? 4 : 6 : 0) + (def.abilityDamage2 ? expectedAmount2(def.abilityDamage2) * 3 : 0) + (def.id === "poseur-mines" ? 14 : 0) + (def.id === "officier" ? 16 : 0) - def.cost * 0.08;
      if (deployUnlockRound(def) === room.turnNumber)
        score += 18;
      if (def.produces > 0 && combatAllies >= 2)
        score += def.produces * 1.4;
      if (def.produces > 0 && room.turnNumber >= 11)
        score -= (room.turnNumber - 10) * 5;
      if (def.id === "medecin" && wounded)
        score += 20;
      if (def.id === "ingenieur" && allies.some((u) => cardById(u.cardId)?.kind === "vehicule" && u.hp2 < (cardById(u.cardId)?.hp ?? 1) * 2))
        score += 20;
      if (allies.length === 0) {
        score += 30 + Math.max(0, 90 - def.cost) / 5;
        if (room.mode === "mort")
          score += 80 + (p.emptyTurns ?? 0) * 80;
      }
      const soonVehicles = p.hand.map((id) => cardById(id)).filter((d) => !!d && d.kind === "vehicule" && vehicleUnlockRound(d) <= room.turnNumber + 2 && (vehicleUnlockRound(d) > room.turnNumber || d.cost > p.coins)).map((d) => {
        const horizon = vehicleUnlockRound(d) > room.turnNumber ? vehicleUnlockRound(d) : room.turnNumber + 2;
        let futureIncome = 0;
        for (let r = room.turnNumber + 1;r <= horizon; r++)
          futureIncome += baseIncomeForRound(r);
        return { def: d, roundsLeft: Math.max(1, vehicleUnlockRound(d) - room.turnNumber), reserve: d.cost - futureIncome };
      }).filter((v) => v.reserve <= p.coins).sort((a, b) => b.def.cost - a.def.cost);
      const soonVehicle = soonVehicles[0];
      if (soonVehicle && def.kind !== "vehicule" && allies.length >= 2 && p.coins - def.cost < soonVehicle.reserve)
        score -= soonVehicle.roundsLeft === 1 ? 42 : 26;
      const hasSpotter = allies.some((u) => (cardById(u.cardId)?.vision ?? 0) >= 4);
      const needsSpotter = (d) => !!d && d.id !== "mortier" && d.range > d.vision + 1;
      const hasLongRange = allies.some((u) => needsSpotter(cardById(u.cardId)));
      if (def.vision >= 4 && !hasSpotter)
        score += hasLongRange ? 34 : 14;
      if (needsSpotter(def) && !hasSpotter && allies.length > 0)
        score -= 14;
      if (room.mode === "mort" && allies.length >= 3 && p.hand.length <= 2 && ["soldat-premier-regiment", "grenadier", "mitrailleur", "soldat-elite", "poseur-mines"].includes(def.id) && !(def.id === "grenadier" && allies.length <= 3))
        score -= 58;
      if (def.produces > 0 && combatAllies === 0)
        score -= 55;
      if (def.heal2 && !wounded && combatAllies < 2)
        score -= 30;
      if (def.id === "ingenieur" && allies.some((u) => cardById(u.cardId)?.kind === "vehicule"))
        score += 18;
      if (def.id === "jeep" && allies.some((u) => isSoldierDef(cardById(u.cardId)) && (cardById(u.cardId)?.move ?? 2) <= 1))
        score += 16;
      const aiVisibleNow = new Set(visibleCellsFor(room, ai).map(([c, r]) => key(c, r)));
      const foeArmored = visibleFoesFor(room, ai, aiVisibleNow).some((u) => isArmored(cardById(u.cardId)));
      if (foeArmored && (def.explosive || def.explosiveAbility || hasAntiArmorBonus(def)))
        score += 26;
      if (foeArmored && def.kind === "troupe" && !def.explosiveAbility && !def.heal2 && def.vision < 4)
        score -= 10;
      if (room.mode === "destruction" && (def.explosive || def.explosiveAbility))
        score += 22;
      if (foeArmored && def.id === "jeep")
        score += 8;
      if (allies.length === 0 && expectedAmount2(def.damage2) <= 1 && !def.heal2)
        score -= 40;
      if (score > bestScore) {
        bestScore = score;
        bestHand = i;
      }
    });
    if (bestHand >= 0 && (allies.length < 2 || bestScore >= 12)) {
      const chosen = cardById(p.hand[bestHand] ?? "");
      const stayBack = !!chosen && (chosen.produces > 0 || chosen.range >= 4 || !!chosen.heal2);
      const aiVisibleSpawn = new Set(visibleCellsFor(room, ai).map(([c, r]) => key(c, r)));
      const visibleFoesSpawn = visibleFoesFor(room, ai, aiVisibleSpawn);
      const cellScore = ([c, r]) => {
        let score = -Math.abs(r - Math.floor(mapOf(room).rows / 2)) * 0.7;
        score += stayBack ? c * 1.4 : -c * 1.4;
        if (isCover(room, c, r))
          score += chosen && chosen.hp <= 3 ? 7 : 3.5;
        if (chosen && isSoldierDef(chosen) && isForestCell(room, c, r))
          score += 4;
        if (chosen && chosen.vision >= 4)
          score += -c * 0.8;
        if (chosen && (chosen.hp <= 3 || chosen.heal2 || chosen.produces > 0 || chosen.vision >= 4) && visibleFoesSpawn.some((f) => hexDist([c, r], [f.col, f.row]) <= (cardById(f.cardId)?.range ?? 1)))
          score -= 11;
        if (chosen?.id === "officier" && allies.some((u) => canReceiveOfficerBoost(cardById(u.cardId)) && hexDist([c, r], [u.col, u.row]) <= chosen.range))
          score += 8;
        if (chosen?.heal2 && allies.some((u) => {
          const kind = cardById(u.cardId)?.kind;
          const rightKind = chosen.id === "ingenieur" ? kind === "vehicule" : kind === "troupe" || kind === "explosif";
          return rightKind && u.hp2 < (cardById(u.cardId)?.hp ?? 1) * 2 && hexDist([c, r], [u.col, u.row]) <= chosen.range;
        }))
          score += 8;
        return score;
      };
      const cell = [...freeSpawn].sort((a, b) => cellScore(b) - cellScore(a))[0];
      if (cell) {
        performSummon(room, ai, bestHand, cell[0], cell[1]);
        return;
      }
    }
  }
  let bestMove = null;
  const aiVisible = new Set(visibleCellsFor(room, ai).map(([c, r]) => key(c, r)));
  const visibleFoes = visibleFoesFor(room, ai, aiVisible);
  const threatAt = (unit, c, r) => {
    const def = cardById(unit.cardId);
    let threat = 0;
    for (const foe of visibleFoes) {
      const foeDef = cardById(foe.cardId);
      if (!foeDef || foeDef.range === 0)
        continue;
      const dist = hexDist([c, r], [foe.col, foe.row]);
      const foeRange = attackRange(room, foeDef, foe.cardId === "grenadier" && (foe.grenadeCooldown ?? 0) === 0 ? "grenade" : "normale");
      if (dist > foeRange + foeDef.move)
        continue;
      let dmg = expectedAmount2(foeDef.damage2) + (foeDef.secondDamage2 ? expectedAmount2(foeDef.secondDamage2, [1, 4, 1]) : 0);
      if (dist > foeRange)
        dmg *= 0.45;
      if (isCover(room, c, r))
        dmg *= 0.72;
      if (isSoldierDef(def) && isForestCell(room, c, r) && !FOREST_SPOTTERS.has(foe.cardId) && dist > 1)
        dmg *= 0.3;
      threat += dmg;
    }
    return threat;
  };
  const foePriority = (foe) => {
    const d = cardById(foe.cardId);
    if (!d)
      return 0;
    const maxHp2 = d.hp * 2;
    let bonus = (1 - foe.hp2 / maxHp2) * 2.2;
    if (d.id === "medecin" || d.id === "ingenieur")
      bonus += 2.4;
    else if (d.explosive || d.explosiveAbility)
      bonus += 1.9;
    else if (d.id === "officier" || d.id === "poseur-mines")
      bonus += 1.7;
    else if (d.vision >= 4)
      bonus += 1.6;
    else if (d.produces > 0)
      bonus += 1.2;
    return bonus;
  };
  const pickFoe = (from) => [...visibleFoes].sort((a, b) => hexDist([from.col, from.row], [a.col, a.row]) - foePriority(a) - (hexDist([from.col, from.row], [b.col, b.row]) - foePriority(b)))[0];
  for (const unit of room.units.filter((u) => u.owner === ai && !u.moved && !isEmbarked(u))) {
    const def = cardById(unit.cardId);
    if (!def || def.move === 0 || def.produces > 0)
      continue;
    const explosive = def.explosive || unit.cardId === "grenadier";
    let objective = null;
    let desired = unit.cardId === "grenadier" && (unit.grenadeCooldown ?? 0) === 0 ? attackRange(room, def, "grenade") : Math.max(1, def.range);
    if (unit.cardId === "jeep") {
      const passenger = passengerOf(room, unit);
      if (passenger) {
        desired = Math.max(1, Math.min(4, (cardById(passenger.cardId)?.range ?? 1) - 1));
        if (visibleFoes.length > 0) {
          const target = pickFoe(unit);
          if (target)
            objective = [target.col, target.row];
        } else if (room.mode === "destruction") {
          objective = mapOf(room).bases[0] ?? null;
        } else {
          objective = [0, Math.floor(mapOf(room).rows / 2)];
        }
      } else {
        const turnKey = `${room.turnNumber}-${ai}`;
        const slowAlly = jeepTransportUsedThisTurn(room, ai) ? undefined : room.units.filter((u) => u.owner === ai && !isEmbarked(u) && u.transportTurn !== turnKey && isSoldierDef(cardById(u.cardId)) && (cardById(u.cardId)?.move ?? 2) <= 1 && hexDist([unit.col, unit.row], [u.col, u.row]) > 1 && hexDist([unit.col, unit.row], [u.col, u.row]) <= 7).sort((a, b) => hexDist([unit.col, unit.row], [a.col, a.row]) - hexDist([unit.col, unit.row], [b.col, b.row]))[0];
        if (slowAlly) {
          objective = [slowAlly.col, slowAlly.row];
          desired = 1;
        } else if (visibleFoes.length > 0) {
          const target = pickFoe(unit);
          if (target)
            objective = [target.col, target.row];
        } else {
          objective = room.mode === "destruction" ? mapOf(room).bases[0] ?? null : [0, Math.floor(mapOf(room).rows / 2)];
        }
      }
    } else if (def.heal2) {
      const patients = room.units.filter((u) => {
        if (u.owner !== ai || u.uid === unit.uid || isEmbarked(u) || u.hp2 >= (cardById(u.cardId)?.hp ?? 1) * 2)
          return false;
        const kind = cardById(u.cardId)?.kind;
        return unit.cardId === "ingenieur" ? kind === "vehicule" : kind === "troupe" || kind === "explosif";
      }).sort((a, b) => hexDist([unit.col, unit.row], [a.col, a.row]) - hexDist([unit.col, unit.row], [b.col, b.row]));
      const allies = room.units.filter((u) => u.owner === ai && u.uid !== unit.uid && !isEmbarked(u));
      const anchor = patients[0] ?? allies.sort((a, b) => targetValue(b) - targetValue(a))[0];
      if (anchor)
        objective = [anchor.col, anchor.row];
      desired = def.range;
    } else if (unit.cardId === "officier") {
      const shooters = room.units.filter((u) => u.owner === ai && u.uid !== unit.uid && !isEmbarked(u) && canReceiveOfficerBoost(cardById(u.cardId))).sort((a, b) => expectedAmount2(cardById(b.cardId)?.damage2 ?? [0, 0, 0]) - expectedAmount2(cardById(a.cardId)?.damage2 ?? [0, 0, 0]));
      const anchor = shooters[0];
      if (anchor) {
        objective = [anchor.col, anchor.row];
        desired = def.range;
      } else if (visibleFoes.length > 0) {
        const target = pickFoe(unit);
        if (target)
          objective = [target.col, target.row];
        desired = 3;
      } else {
        objective = room.mode === "destruction" ? mapOf(room).bases[0] ?? null : [0, Math.floor(mapOf(room).rows / 2)];
        desired = 3;
      }
    } else if (room.mode === "destruction" && explosive) {
      objective = mapOf(room).bases[0] ?? null;
    } else if (visibleFoes.length > 0) {
      const target = pickFoe(unit);
      if (target)
        objective = [target.col, target.row];
    } else if (room.mode === "destruction") {
      objective = mapOf(room).bases[0] ?? null;
    } else {
      objective = [0, Math.floor(mapOf(room).rows / 2)];
      desired = unit.cardId === "mortier" ? def.range : 1;
    }
    let retreating = false;
    const maxHp2 = def.hp * 2;
    const foeBaseCell = mapOf(room).bases[0];
    const sieging = room.mode === "destruction" && explosive && foeBaseCell && hexDist([unit.col, unit.row], foeBaseCell) <= def.range + 1;
    if (unit.cardId !== "kamikaze" && !(unit.cardId === "jeep" && passengerOf(room, unit)) && !sieging && maxHp2 > 2 && unit.hp2 <= Math.max(2, maxHp2 / 3) && visibleFoes.some((f) => hexDist([unit.col, unit.row], [f.col, f.row]) <= (cardById(f.cardId)?.range ?? 1) + 2)) {
      const medic = room.units.filter((u) => {
        if (u.owner !== ai || u.uid === unit.uid || isEmbarked(u))
          return false;
        const kind = def.kind;
        return kind === "vehicule" ? u.cardId === "ingenieur" : u.cardId === "medecin" && (kind === "troupe" || kind === "explosif");
      }).sort((a, b) => hexDist([unit.col, unit.row], [a.col, a.row]) - hexDist([unit.col, unit.row], [b.col, b.row]))[0];
      const ownBase = mapOf(room).bases[ai];
      objective = medic ? [medic.col, medic.row] : ownBase ?? objective;
      desired = medic ? 2 : 1;
      retreating = true;
    }
    if (!objective)
      continue;
    const otherCombat = room.units.some((u) => u.owner === ai && u.uid !== unit.uid && (cardById(u.cardId)?.range ?? 0) > 0);
    if (!retreating && unit.cardId !== "mortier" && def.range > def.vision + 1 && visibleFoes.length === 0 && otherCombat && !(room.mode === "destruction" && explosive))
      continue;
    if (def.vision >= 4 && !retreating)
      desired = Math.max(desired, 3);
    const currentDist = hexDist([unit.col, unit.row], objective);
    const pathDist = aiPathDistances(room, objective);
    const currentPath = pathDist.get(key(unit.col, unit.row)) ?? currentDist;
    for (const k of reachable(room, unit)) {
      const [c = -1, r = -1] = k.split(",").map(Number);
      const dist = hexDist([c, r], objective);
      const path = pathDist.get(k) ?? dist;
      let gain = Math.abs(currentDist - desired) - Math.abs(dist - desired) + (currentDist > desired ? Math.max(0, currentPath - path) * 0.9 : 0);
      if (dist <= def.range && currentDist > def.range && !retreating)
        gain += 2;
      if (retreating)
        gain += (c - unit.col) * 0.35;
      else if (currentDist > desired)
        gain += (unit.col - c) * 0.35;
      if (gain <= 0 && dist <= currentDist && !retreating)
        gain = 0.12 - Math.abs(r - objective[1]) * 0.01;
      const threatHere = threatAt(unit, c, r);
      const threatNow = threatAt(unit, unit.col, unit.row);
      if (isCover(room, c, r))
        gain += threatHere > 0 ? 0.95 : 0.5;
      if (isCover(room, unit.col, unit.row) && !isCover(room, c, r) && threatNow > 0)
        gain -= 0.45;
      if (elementAt(room, c, r)?.type === "pont") {
        if (currentDist > desired && path < currentPath)
          gain += 0.55;
        if (threatHere > 0)
          gain -= 0.85;
      }
      if (isSoldierDef(def) && isForestCell(room, c, r))
        gain += 0.9 + (def.hp <= 3 || unit.hp2 <= 3 ? 0.6 : 0);
      if (isSoldierDef(def) && isForestCell(room, unit.col, unit.row) && !isForestCell(room, c, r))
        gain -= 0.5;
      if (!unit.attacked && def.range > 0 && visibleFoes.some((f) => hexDist([c, r], [f.col, f.row]) <= def.range))
        gain += 1.6;
      const effVision = effectiveVision(room, def);
      if (effVision >= 3) {
        let fresh = 0;
        for (let cc = Math.max(0, c - effVision);cc <= Math.min(mapOf(room).cols - 1, c + effVision); cc++)
          for (let rr = Math.max(0, r - effVision);rr <= Math.min(mapOf(room).rows - 1, r + effVision); rr++)
            if (hexDist([cc, rr], [c, r]) <= effVision && !aiVisible.has(key(cc, rr)))
              fresh++;
        gain += Math.min(2.2, fresh * 0.08);
        if (FOREST_SPOTTERS.has(unit.cardId)) {
          const forests = mapOf(room).elements.filter((e) => e.type === "foret" && hexDist([e.col, e.row], [c, r]) <= effVision).length;
          gain += Math.min(1.2, forests * 0.3);
        }
      }
      if (def.heal2 && room.units.some((u) => {
        if (u.owner !== ai || u.uid === unit.uid || isEmbarked(u))
          return false;
        const kind = cardById(u.cardId)?.kind;
        const rightKind = unit.cardId === "ingenieur" ? kind === "vehicule" : kind === "troupe" || kind === "explosif";
        return rightKind && u.hp2 < (cardById(u.cardId)?.hp ?? 1) * 2 && hexDist([c, r], [u.col, u.row]) <= def.range;
      }))
        gain += 1.8;
      if (unit.cardId === "officier" && room.units.some((u) => u.owner === ai && u.uid !== unit.uid && !isEmbarked(u) && !u.attacked && canReceiveOfficerBoost(cardById(u.cardId)) && hexDist([c, r], [u.col, u.row]) <= def.range))
        gain += 1.7;
      if (def.vision >= 4 && !retreating) {
        if (c < mapOf(room).spawnCols + 2)
          gain += 0.7;
        if (visibleFoes.some((f) => hexDist([c, r], [f.col, f.row]) <= effVision))
          gain += 0.8;
      }
      const vulnerability = (def.hp <= 3 ? 0.55 : 0.22) + (unit.hp2 <= maxHp2 / 2 ? 0.5 : 0) + (def.vision >= 4 || def.heal2 || def.explosive ? 0.35 : 0) + def.cost / 320;
      gain -= Math.max(0, threatHere - threatNow) * vulnerability;
      gain += Math.max(0, threatNow - threatHere) * vulnerability * 0.9;
      if (retreating && threatHere < threatNow)
        gain += 1.1;
      if (gain > 0.3 && (!bestMove || gain > bestMove.gain)) {
        bestMove = { unit, col: c, row: r, gain };
      }
    }
  }
  if (bestMove) {
    performMove(room, ai, bestMove.unit, bestMove.col, bestMove.row);
    return;
  }
  const lastAttack = aiBestAttack(room);
  if (lastAttack && lastAttack.score > 0) {
    performAttack(room, ai, lastAttack.unit, lastAttack.col, lastAttack.row, lastAttack.kind);
    return;
  }
  endTurnCore(room, ai);
}
var RawActions = {
  createRoom: defineAction({
    description: "Cr\xE9e un salon priv\xE9 Mate of War et renvoie son code de 6 lettres et le jeton secret de l'h\xF4te. L'identifiant d'appareil (sans compte) sert au classement global : seul son hash est gard\xE9.",
    privileged: [privileged.externalLeaderboard],
    request: z.object({ name: z.string().trim().min(1).max(20), mapSize: z.enum(["petit", "moyen", "grand", "bataille"]).optional(), deviceId: deviceIdArg }),
    response: z.object({ code: z.string(), token: z.string(), view: viewSchema }),
    async handler(ctx, args) {
      let code = randomCode();
      for (let i = 0;i < 10 && await loadRoom(ctx, code); i++)
        code = randomCode();
      const token = randomToken();
      const deviceHash = await hashDeviceId(args.deviceId);
      if (deviceHash)
        await ensureLeaderboardPlayerBestEffort(ctx, deviceHash, args.name);
      const room = {
        code,
        mapSize: args.mapSize ?? "moyen",
        mode: "mort",
        phase: "lobby",
        players: [newPlayer(args.name, await hashToken(token), deviceHash)],
        turn: 0,
        turnNumber: 1,
        units: [],
        baseHp2: [BASE_HP2, BASE_HP2],
        winner: null,
        winReason: "",
        log: [`\uD83C\uDFE0 ${args.name} a cr\xE9\xE9 le salon ${code}.`],
        lastEvent: null,
        nextUid: 1,
        nextEventId: 1,
        createdAt: Date.now()
      };
      await saveRoom(ctx, room);
      return { code, token, view: viewFor(room, 0) };
    }
  }),
  createSoloRoom: defineAction({
    description: "Cr\xE9e une partie solo contre l'IA : le joueur compose son deck dans le lobby, l'IA a son propre deck valide et joue c\xF4t\xE9 serveur. L'identifiant d'appareil (sans compte) sert au classement global : seul son hash est gard\xE9.",
    privileged: [privileged.externalLeaderboard],
    request: z.object({ name: z.string().trim().min(1).max(20), mapSize: z.enum(["petit", "moyen", "grand", "bataille"]).optional(), deviceId: deviceIdArg }),
    response: z.object({ code: z.string(), token: z.string(), view: viewSchema }),
    async handler(ctx, args) {
      let code = randomCode();
      for (let i = 0;i < 10 && await loadRoom(ctx, code); i++)
        code = randomCode();
      const token = randomToken();
      const deviceHash = await hashDeviceId(args.deviceId);
      if (deviceHash)
        await ensureLeaderboardPlayerBestEffort(ctx, deviceHash, args.name);
      const ai = {
        ...newPlayer("IA", await hashToken(randomToken())),
        isAI: true,
        deck: [...AI_DECKS.mort],
        ready: true
      };
      const room = {
        code,
        solo: true,
        mapSize: args.mapSize ?? "moyen",
        mode: "mort",
        phase: "lobby",
        players: [newPlayer(args.name, await hashToken(token), deviceHash), ai],
        turn: 0,
        turnNumber: 1,
        units: [],
        baseHp2: [BASE_HP2, BASE_HP2],
        winner: null,
        winReason: "",
        log: [`\uD83E\uDD16 ${args.name} lance une partie solo contre l'IA.`],
        lastEvent: null,
        nextUid: 1,
        nextEventId: 1,
        createdAt: Date.now()
      };
      await saveRoom(ctx, room);
      return { code, token, view: viewFor(room, 0) };
    }
  }),
  joinRoom: defineAction({
    description: "Rejoint un salon Mate of War avec son code de 6 lettres (2 joueurs maximum). L'identifiant d'appareil (sans compte) sert au classement global : seul son hash est gard\xE9.",
    privileged: [privileged.externalLeaderboard],
    request: z.object({ code: z.string().trim().length(6), name: z.string().trim().min(1).max(20), deviceId: deviceIdArg }),
    response: z.object({ code: z.string(), token: z.string(), view: viewSchema }),
    async handler(ctx, args) {
      const room = await loadRoom(ctx, args.code.toUpperCase());
      if (!room)
        throw new Error("Salon introuvable. V\xE9rifie le code.");
      if (room.players.length >= 2)
        throw new Error("Ce salon est d\xE9j\xE0 plein (2 joueurs).");
      if (room.phase !== "lobby")
        throw new Error("La partie a d\xE9j\xE0 commenc\xE9 dans ce salon.");
      const token = randomToken();
      const deviceHash = await hashDeviceId(args.deviceId);
      if (deviceHash)
        await ensureLeaderboardPlayerBestEffort(ctx, deviceHash, args.name);
      room.players.push(newPlayer(args.name, await hashToken(token), deviceHash));
      pushLog(room, `\uD83D\uDC4B ${args.name} a rejoint le salon.`);
      await saveRoom(ctx, room);
      return { code: room.code, token, view: viewFor(room, 1) };
    }
  }),
  getState: defineAction({
    description: "Renvoie l'\xE9tat du salon filtr\xE9 pour ce joueur (synchronisation par polling, heartbeat : le salon n'expire jamais tant qu'un joueur est pr\xE9sent, aucune limite de temps dans le lobby ni en partie).",
    privileged: [privileged.externalLeaderboard],
    request: z.object({ ...authArgs }),
    response: z.object({ view: viewSchema }),
    async handler(ctx, args) {
      const { room, idx } = await authPlayer(ctx, args.code, args.token);
      return { view: viewFor(room, idx) };
    }
  }),
  getLeaderboard: defineAction({
    description: "Classement global durable de tous les joueurs, sans compte : top 50 par points (victoire 3, \xE9galit\xE9 1), ma place et mes stats, conserv\xE9s hors du disque \xE9ph\xE9m\xE8re de l'h\xE9bergeur quand la base externe est configur\xE9e. L'identifiant d'appareil local (jamais l'IP, seul son hash est gard\xE9) retrouve ma ligne ; le pseudo envoy\xE9 la renomme sans cr\xE9er de nouvelle ligne.",
    privileged: [privileged.externalLeaderboard],
    request: z.object({ deviceId: deviceIdArg, name: z.string().trim().max(20).optional() }),
    response: z.object({ leaderboard: leaderboardSchema }),
    async handler(ctx, args) {
      const deviceHash = await hashDeviceId(args.deviceId);
      if (deviceHash && args.name)
        await ensureLeaderboardPlayer(ctx, deviceHash, args.name);
      return { leaderboard: await leaderboardPayload(ctx, deviceHash) };
    }
  }),
  syncLeaderboard: defineAction({
    description: "Lie ce joueur du salon \xE0 son identifiant d'appareil pour le classement global (salons cr\xE9\xE9s avant le classement global, reprise sur un autre appareil), renomme sa ligne au pseudo actuel et enregistre le r\xE9sultat si la partie est termin\xE9e \u2014 une seule fois par partie et par place, jamais en double.",
    privileged: [privileged.externalLeaderboard],
    request: z.object({ ...authArgs, deviceId: z.string().trim().min(16).max(128).regex(/^[A-Za-z0-9_-]+$/), name: z.string().trim().max(20).optional() }),
    response: z.object({ leaderboard: leaderboardSchema }),
    async handler(ctx, args) {
      const { room, idx } = await authPlayer(ctx, args.code, args.token);
      const deviceHash = await hashDeviceId(args.deviceId);
      if (!deviceHash)
        throw new Error("Identifiant d'appareil invalide.");
      const player = room.players[idx];
      if (!player)
        throw new Error("Joueur introuvable.");
      await ensureLeaderboardPlayer(ctx, deviceHash, args.name || player.name);
      if (player.deviceHash !== deviceHash) {
        player.deviceHash = deviceHash;
        await saveRoom(ctx, room, false, false);
      }
      await recordFinishedRoom(ctx, room);
      return { leaderboard: await leaderboardPayload(ctx, deviceHash) };
    }
  }),
  setSoloPaused: defineAction({
    description: "Mode solo uniquement : met la partie en pause (onglet cach\xE9, page ferm\xE9e, d\xE9connexion) ou la reprend \u2014 IA en attente, session conserv\xE9e, aucune limite de temps, l'absence ne fait jamais perdre. Sans effet en multijoueur.",
    privileged: [privileged.externalLeaderboard],
    request: z.object({ ...authArgs, paused: z.boolean() }),
    response: z.object({ view: viewSchema }),
    async handler(ctx, args) {
      const { room, idx } = await authPlayer(ctx, args.code, args.token, "none");
      if (!room.solo)
        return { view: viewFor(room, idx) };
      if (idx !== 0)
        throw new Error("Seul le joueur humain peut mettre la partie solo en pause.");
      const now = Date.now();
      let changed = false;
      if (args.paused) {
        changed = soloPauseAt(room, now);
      } else {
        changed = soloResume(room, now);
        room.soloLastSeenAt = now;
        changed = true;
      }
      if (changed)
        await saveRoom(ctx, room, false);
      return { view: viewFor(room, idx) };
    }
  }),
  setMode: defineAction({
    description: "L'h\xF4te choisit le mode : Match \xE0 mort ou Destruction militaire.",
    privileged: [privileged.externalLeaderboard],
    request: z.object({ ...authArgs, mode: z.enum(["mort", "destruction"]) }),
    response: z.object({ view: viewSchema }),
    async handler(ctx, args) {
      const { room, idx } = await authPlayer(ctx, args.code, args.token);
      if (idx !== 0)
        throw new Error("Seul l'h\xF4te choisit le mode.");
      if (room.phase !== "lobby")
        throw new Error("Le mode se choisit dans le lobby.");
      room.mode = args.mode;
      if (room.solo && room.players[1]) {
        room.players[1].deck = [...AI_DECKS[args.mode]];
        room.players[1].ready = true;
      }
      pushLog(room, `\uD83C\uDFAF Mode : ${args.mode === "mort" ? "Match \xE0 mort" : "Destruction militaire"}.`);
      await saveRoom(ctx, room);
      return { view: viewFor(room, idx) };
    }
  }),
  setMapSize: defineAction({
    description: "L'h\xF4te choisit la taille de la map dans le lobby : Petit, Moyen, Grand ou Champ de bataille (\xE9norme).",
    privileged: [privileged.externalLeaderboard],
    request: z.object({ ...authArgs, mapSize: z.enum(["petit", "moyen", "grand", "bataille"]) }),
    response: z.object({ view: viewSchema }),
    async handler(ctx, args) {
      const { room, idx } = await authPlayer(ctx, args.code, args.token);
      if (idx !== 0)
        throw new Error("Seul l'h\xF4te choisit la taille de la map.");
      if (room.phase !== "lobby")
        throw new Error("La taille de la map se choisit dans le lobby.");
      room.mapSize = args.mapSize;
      room.map = undefined;
      const labels = { petit: "Petit", moyen: "Moyen", grand: "Grand", bataille: "Champ de bataille" };
      pushLog(room, `\uD83D\uDDFA\uFE0F Taille de la map : ${labels[args.mapSize]} (${mapOf(room).cols}\xD7${mapOf(room).rows}). Map al\xE9atoire \xE9quilibr\xE9e g\xE9n\xE9r\xE9e au lancement de la partie.`);
      await saveRoom(ctx, room);
      return { view: viewFor(room, idx) };
    }
  }),
  setDeck: defineAction({
    description: "Enregistre le deck du joueur dans le lobby, m\xEAme en cours de composition (0 \xE0 8 cartes, autosauvegarde \xE0 chaque ajout/retrait : maximum 3 v\xE9hicules, 2 exemplaires par carte, 1 usine), valid\xE9 c\xF4t\xE9 serveur. Aucune limite de temps dans le lobby : le deck partiel est conserv\xE9 en cas de coupure, de crash ou de reprise du salon ; il faut 8 cartes pour \xEAtre pr\xEAt.",
    privileged: [privileged.externalLeaderboard],
    request: z.object({ ...authArgs, cards: z.array(z.string()).max(8) }),
    response: z.object({ view: viewSchema }),
    async handler(ctx, args) {
      const { room, idx } = await authPlayer(ctx, args.code, args.token);
      if (room.phase !== "lobby")
        throw new Error("Le deck se compose dans le lobby.");
      let vehicles = 0;
      const copies = new Map;
      for (const id of args.cards) {
        const def = cardById(id);
        if (!def)
          throw new Error(`Carte inconnue : ${id}`);
        if (def.kind === "vehicule")
          vehicles++;
        const n = (copies.get(id) ?? 0) + 1;
        copies.set(id, n);
        if (n > def.maxCopies)
          throw new Error(`Maximum ${def.maxCopies} exemplaire${def.maxCopies > 1 ? "s" : ""} de ${def.name} dans le deck.`);
      }
      if (vehicles > 3)
        throw new Error("Maximum 3 v\xE9hicules dans le deck.");
      const p = room.players[idx];
      if (!p)
        throw new Error("Joueur introuvable.");
      p.deck = args.cards;
      if (p.deck.length !== 8)
        p.ready = false;
      await saveRoom(ctx, room, false);
      return { view: viewFor(room, idx) };
    }
  }),
  setReady: defineAction({
    description: "Marque le joueur pr\xEAt (deck de 8 cartes obligatoire).",
    privileged: [privileged.externalLeaderboard],
    request: z.object({ ...authArgs, ready: z.boolean() }),
    response: z.object({ view: viewSchema }),
    async handler(ctx, args) {
      const { room, idx } = await authPlayer(ctx, args.code, args.token);
      if (room.phase !== "lobby")
        throw new Error("Pas dans le lobby.");
      const p = room.players[idx];
      if (!p)
        throw new Error("Joueur introuvable.");
      if (args.ready && p.deck.length !== 8)
        throw new Error("Compose d'abord ton deck de 8 cartes.");
      p.ready = args.ready;
      pushLog(room, args.ready ? `\u2705 ${p.name} est pr\xEAt.` : `\u23F3 ${p.name} n'est plus pr\xEAt.`);
      await saveRoom(ctx, room);
      return { view: viewFor(room, idx) };
    }
  }),
  startGame: defineAction({
    description: "L'h\xF4te lance la partie quand les 2 joueurs sont pr\xEAts : 100 pi\xE8ces, pioche de d\xE9part.",
    privileged: [privileged.externalLeaderboard],
    request: z.object({ ...authArgs }),
    response: z.object({ view: viewSchema }),
    async handler(ctx, args) {
      const { room, idx } = await authPlayer(ctx, args.code, args.token);
      if (idx !== 0)
        throw new Error("Seul l'h\xF4te lance la partie.");
      if (room.phase !== "lobby")
        throw new Error("La partie est d\xE9j\xE0 lanc\xE9e.");
      if (room.players.length < 2)
        throw new Error("Il faut 2 joueurs pour lancer la partie.");
      if (!room.players.every((p) => p.ready && p.deck.length === 8))
        throw new Error("Les deux joueurs doivent avoir un deck de 8 cartes et \xEAtre pr\xEAts.");
      startGameCore(room);
      await saveRoom(ctx, room);
      return { view: viewFor(room, idx) };
    }
  }),
  summon: defineAction({
    description: "Invoque une carte de la main en payant son co\xFBt, sur la zone de d\xE9ploiement du joueur. D\xE9blocages forc\xE9s serveur : Jeep/camion/tank l\xE9ger et usine \xE0 partir du round 4, tank lourd/h\xE9licopt\xE8re/drone \xE0 partir du round 7 (1 round = les 2 joueurs ont jou\xE9 1 tour).",
    privileged: [privileged.externalLeaderboard],
    request: z.object({ ...authArgs, handIndex: z.number().int().min(0).max(20), col: z.number().int(), row: z.number().int() }),
    response: z.object({ view: viewSchema }),
    async handler(ctx, args) {
      const { room, idx } = await authPlayer(ctx, args.code, args.token);
      requireTurn(room, idx);
      performSummon(room, idx, args.handIndex, args.col, args.row);
      await saveRoom(ctx, room);
      return { view: viewFor(room, idx) };
    }
  }),
  useMedkit: defineAction({
    description: "Joue la carte Medkit depuis la main (30 pi\xE8ces, consomm\xE9e) : +2 c\u0153urs imm\xE9diats \xE0 un soldat alli\xE9 bless\xE9 (soldats seulement, pas les v\xE9hicules), type de cible forc\xE9 c\xF4t\xE9 serveur.",
    privileged: [privileged.externalLeaderboard],
    request: z.object({ ...authArgs, handIndex: z.number().int().min(0).max(20), col: z.number().int(), row: z.number().int() }),
    response: z.object({ view: viewSchema }),
    async handler(ctx, args) {
      const { room, idx } = await authPlayer(ctx, args.code, args.token);
      requireTurn(room, idx);
      performMedkit(room, idx, args.handIndex, args.col, args.row);
      await saveRoom(ctx, room);
      return { view: viewFor(room, idx) };
    }
  }),
  moveUnit: defineAction({
    description: "D\xE9place une unit\xE9 selon son d\xE9placement, sans traverser obstacles ni unit\xE9s ; si la case vis\xE9e est occup\xE9e par un ennemi cach\xE9 dans le brouillard (ou le chemin bloqu\xE9 par lui), l'unit\xE9 est guid\xE9e automatiquement jusqu'\xE0 la case libre atteignable la plus proche de la case vis\xE9e.",
    privileged: [privileged.externalLeaderboard],
    request: z.object({ ...authArgs, uid: z.number().int(), col: z.number().int(), row: z.number().int() }),
    response: z.object({ view: viewSchema }),
    async handler(ctx, args) {
      const { room, idx } = await authPlayer(ctx, args.code, args.token);
      requireTurn(room, idx);
      const unit = room.units.find((u) => u.uid === args.uid);
      if (!unit || unit.owner !== idx)
        throw new Error("Cette unit\xE9 ne t'appartient pas.");
      performMove(room, idx, unit, args.col, args.row);
      await saveRoom(ctx, room);
      return { view: viewFor(room, idx) };
    }
  }),
  embarkJeep: defineAction({
    description: "Fait monter un soldat alli\xE9 dans une Jeep alli\xE9e vide : le soldat doit \xEAtre sur une case voisine de la Jeep (1 passager max). 1 seule action monter OU descendre par tour et par joueur (toutes Jeeps confondues). Le passager est cach\xE9 et prot\xE9g\xE9, ne peut pas agir, et meurt si la Jeep est d\xE9truite avec lui dedans.",
    privileged: [privileged.externalLeaderboard],
    request: z.object({ ...authArgs, uid: z.number().int(), jeepUid: z.number().int() }),
    response: z.object({ view: viewSchema }),
    async handler(ctx, args) {
      const { room, idx } = await authPlayer(ctx, args.code, args.token);
      requireTurn(room, idx);
      const soldier = room.units.find((u) => u.uid === args.uid);
      const jeep = room.units.find((u) => u.uid === args.jeepUid);
      if (!soldier || soldier.owner !== idx)
        throw new Error("Ce soldat ne t'appartient pas.");
      if (!jeep || jeep.owner !== idx)
        throw new Error("Cette Jeep ne t'appartient pas.");
      performEmbark(room, idx, soldier, jeep);
      await saveRoom(ctx, room);
      return { view: viewFor(room, idx) };
    }
  }),
  disembarkJeep: defineAction({
    description: "Fait descendre le passager d'une Jeep alli\xE9e sur une case libre voisine de la Jeep ; il peut ensuite agir normalement s'il n'avait pas encore agi. 1 seule action monter OU descendre par tour et par joueur (toutes Jeeps confondues) : impossible de descendre le tour m\xEAme o\xF9 il est mont\xE9.",
    privileged: [privileged.externalLeaderboard],
    request: z.object({ ...authArgs, jeepUid: z.number().int(), col: z.number().int(), row: z.number().int() }),
    response: z.object({ view: viewSchema }),
    async handler(ctx, args) {
      const { room, idx } = await authPlayer(ctx, args.code, args.token);
      requireTurn(room, idx);
      const jeep = room.units.find((u) => u.uid === args.jeepUid);
      if (!jeep || jeep.owner !== idx)
        throw new Error("Cette Jeep ne t'appartient pas.");
      performDisembark(room, idx, jeep, args.col, args.row);
      await saveRoom(ctx, room);
      return { view: viewFor(room, idx) };
    }
  }),
  attack: defineAction({
    description: "Attaque ou soin dans la port\xE9e : lancer de d\xE9 serveur, d\xE9g\xE2ts propres \xE0 chaque carte selon [1-2]/[3-5]/[6] ; Soldat d'\xE9lite : 2 attaques par tour (arme principale puis pistolet d\xE91=0, d\xE9s2-5=0,5, d\xE96=1 c\u0153ur, cibles au choix, \xE9puis\xE9 apr\xE8s la 2e) ; explosifs en zone \xE9toile (lance-roquettes et mortier : case vis\xE9e d\xE9g\xE2ts pleins, voisins -\xBD c\u0153ur, anti-blind\xE9 +\xBD ; grenade et kamikaze : zone pleine, anti-blind\xE9 +1), mortier en tir indirect sur n'importe quelle case \xE0 port\xE9e m\xEAme vide ou non \xE9clair\xE9e sans spotter, mais aucun d\xE9g\xE2t \xE0 l'h\xE9licopt\xE8re ni au drone en vol (centre et cases voisines) ; troupe ennemie dans une for\xEAt cach\xE9e (invisible et inciblable) sauf drone/h\xE9licopt\xE8re/\xE9claireur \xE0 port\xE9e d'\xE9clairage ou unit\xE9 coll\xE9e \xE0 elle ; tirer depuis une for\xEAt ne r\xE9v\xE8le le tireur pendant 1 tour (tour adverse) que si sa propre case est \xE9clair\xE9e pour l'adversaire (case sombre : il reste cach\xE9 m\xEAme en tirant vers une zone \xE9clair\xE9e), puis il se recache au d\xE9but de son tour suivant s'il reste en for\xEAt, Grenade du Grenadier \uD83C\uDFAF2 en recharge 3 tours visant une case m\xEAme vide/cach\xE9e (tir normal \uD83C\uDFAF3 sur cible r\xE9v\xE9l\xE9e), bases Destruction \xE0 8 c\u0153urs prenant +\xBD c\u0153ur des explosifs \u2605 \xE9claboussure comprise, ordre de tir de l'Officier +\xBD c\u0153ur ce tour \xE0 un soldat ou v\xE9hicule arm\xE9 alli\xE9 \xE0 \uD83C\uDFAF2 qui n'a pas attaqu\xE9 (recharge 2 tours), soin du M\xE9decin +1 c\u0153ur sur un soldat alli\xE9 et r\xE9paration de l'Ing\xE9nieur +1 c\u0153ur sur un v\xE9hicule alli\xE9 (recharge 2 tours) ; blindage (v\xE9hicules et usine) : infanterie -1 c\u0153ur, tank +\xBD garanti, Jeep +\xBD \xE0 50 % de chance par tir contre un blind\xE9 (annonc\xE9 au journal), h\xE9licopt\xE8re/camion d\xE9g\xE2ts normaux sans bonus, explosion +\xBD artillerie / +1 grenade-kamikaze (drone sans blindage).",
    privileged: [privileged.externalLeaderboard],
    request: z.object({ ...authArgs, uid: z.number().int(), col: z.number().int(), row: z.number().int(), attackKind: z.enum(["normale", "grenade", "soin", "mine", "boost"]).optional() }),
    response: z.object({ view: viewSchema }),
    async handler(ctx, args) {
      const { room, idx } = await authPlayer(ctx, args.code, args.token);
      requireTurn(room, idx);
      const unit = room.units.find((u) => u.uid === args.uid);
      if (!unit || unit.owner !== idx)
        throw new Error("Cette unit\xE9 ne t'appartient pas.");
      performAttack(room, idx, unit, args.col, args.row, args.attackKind ?? "normale");
      await saveRoom(ctx, room);
      return { view: viewFor(room, idx) };
    }
  }),
  endTurn: defineAction({
    description: "Termine le tour (aucune limite de temps par tour, jamais de fin automatique) : le joueur suivant re\xE7oit son revenu (25 pi\xE8ces, +5 tous les 2 rounds, plafond 45, production en plus) et pioche ; en Destruction seulement, une pioche vide se remplit une seule fois de plus avec les cartes perdues seulement (aucun doublon de main/plateau, quand au moins la moiti\xE9 du deck est perdue), jamais en Match \xE0 mort. En Match \xE0 mort, terminer avec 0 soldat/unit\xE9 d\xE9ploy\xE9 compte 1 tour sans soldat, m\xEAme sans carte d\xE9ployable ; d\xE9faite \xE0 3 tours cons\xE9cutifs, d\xE9ployer remet le compteur \xE0 z\xE9ro.",
    privileged: [privileged.externalLeaderboard],
    request: z.object({ ...authArgs }),
    response: z.object({ view: viewSchema }),
    async handler(ctx, args) {
      const { room, idx } = await authPlayer(ctx, args.code, args.token);
      requireTurn(room, idx);
      endTurnCore(room, idx);
      await saveRoom(ctx, room);
      return { view: viewFor(room, idx) };
    }
  }),
  concede: defineAction({
    description: "Abandonne la partie en cours.",
    privileged: [privileged.externalLeaderboard],
    request: z.object({ ...authArgs }),
    response: z.object({ view: viewSchema }),
    async handler(ctx, args) {
      const { room, idx } = await authPlayer(ctx, args.code, args.token);
      if (room.phase !== "jeu")
        throw new Error("Aucune partie en cours.");
      room.phase = "fini";
      room.soloPausedAt = null;
      room.winner = idx === 0 ? 1 : 0;
      room.winReason = `\uD83C\uDFF3\uFE0F ${room.players[idx]?.name} abandonne : ${room.players[room.winner]?.name} gagne !`;
      pushLog(room, room.winReason);
      pushEvent(room, "info", room.winReason, null, null, room.winner);
      await saveRoom(ctx, room);
      return { view: viewFor(room, idx) };
    }
  }),
  returnLobby: defineAction({
    description: "L'h\xF4te ram\xE8ne tout le monde au lobby apr\xE8s la partie.",
    privileged: [privileged.externalLeaderboard],
    request: z.object({ ...authArgs }),
    response: z.object({ view: viewSchema }),
    async handler(ctx, args) {
      const { room, idx } = await authPlayer(ctx, args.code, args.token);
      if (idx !== 0)
        throw new Error("Seul l'h\xF4te peut ramener tout le monde au lobby.");
      if (room.phase === "lobby")
        throw new Error("Vous \xEAtes d\xE9j\xE0 dans le lobby.");
      room.phase = "lobby";
      room.soloPausedAt = null;
      room.units = [];
      room.mines = [];
      room.rematchVotes = [];
      room.weatherKind = "clair";
      room.weatherUntilRound = 2;
      room.winner = null;
      room.winReason = "";
      room.baseHp2 = [BASE_HP2, BASE_HP2];
      for (const p of room.players) {
        p.ready = !!p.isAI;
        p.hand = [];
        p.drawPile = [];
        p.drawRefillUsed = false;
        p.turnsStarted = 0;
        p.coins = 100;
        p.emptyTurns = 0;
      }
      pushLog(room, "\uD83C\uDFE0 Retour au lobby. Recomposez vos decks !");
      await saveRoom(ctx, room);
      return { view: viewFor(room, idx) };
    }
  }),
  aiStep: defineAction({
    description: "Mode solo : fait jouer une action de l'IA (attaque, invocation, d\xE9placement ou fin de tour), appel\xE9e en boucle par le client avec un petit d\xE9lai.",
    privileged: [privileged.externalLeaderboard],
    request: z.object({ ...authArgs }),
    response: z.object({ view: viewSchema }),
    async handler(ctx, args) {
      const { room, idx } = await authPlayer(ctx, args.code, args.token, "none");
      if (!room.solo)
        throw new Error("Pas une partie solo.");
      if (idx !== 0)
        throw new Error("Seul le joueur humain peut faire jouer l'IA.");
      if (room.phase === "jeu" && !room.soloPausedAt && room.soloLastSeenAt && Date.now() - room.soloLastSeenAt > SOLO_PAUSE_GAP_MS) {
        soloPauseAt(room, room.soloLastSeenAt);
        await saveRoom(ctx, room, false);
      }
      if (room.soloPausedAt)
        return { view: viewFor(room, idx) };
      if (room.phase === "jeu" && room.turn === 1) {
        aiPlayStep(room);
        await saveRoom(ctx, room, false);
      }
      return { view: viewFor(room, idx) };
    }
  }),
  rematch: defineAction({
    description: "Revanche directe apr\xE8s la fin : solo imm\xE9diat, multijoueur quand les deux joueurs ont vot\xE9 (m\xEAmes decks, m\xEAme mode, nouvelle map).",
    privileged: [privileged.externalLeaderboard],
    request: z.object({ ...authArgs }),
    response: z.object({ view: viewSchema }),
    async handler(ctx, args) {
      const { room, idx } = await authPlayer(ctx, args.code, args.token);
      if (room.solo && idx !== 0)
        throw new Error("Seul le joueur humain peut lancer la revanche.");
      if (room.phase !== "fini")
        throw new Error("La partie n'est pas termin\xE9e.");
      if (!room.players.every((p) => p.deck.length === 8))
        throw new Error("Decks incomplets pour la revanche.");
      if (room.solo) {
        pushLog(room, "\uD83D\uDD01 Revanche ! M\xEAmes decks, on repart de z\xE9ro.");
        startGameCore(room);
        await saveRoom(ctx, room);
        return { view: viewFor(room, idx) };
      }
      room.rematchVotes = room.players.map((_, i) => room.rematchVotes?.[i] ?? false);
      if (!room.rematchVotes[idx]) {
        room.rematchVotes[idx] = true;
        pushLog(room, `\uD83D\uDD01 ${room.players[idx]?.name} demande la revanche directe !`);
        pushEvent(room, "info", `\uD83D\uDD01 ${room.players[idx]?.name} veut la revanche !`, null, null, idx);
      }
      if (room.players.length >= 2 && room.rematchVotes.slice(0, 2).every(Boolean)) {
        pushLog(room, "\uD83D\uDD01 Revanche directe accept\xE9e par les deux joueurs ! M\xEAmes decks, nouvelle map.");
        startGameCore(room);
      }
      await saveRoom(ctx, room);
      return { view: viewFor(room, idx) };
    }
  }),
  leaveRoom: defineAction({
    description: "Quitte le salon (lobby en multijoueur ; en solo, retour au menu et partie supprim\xE9e).",
    privileged: [privileged.externalLeaderboard],
    request: z.object({ ...authArgs }),
    response: z.object({ ok: z.boolean() }),
    async handler(ctx, args) {
      const { room, idx } = await authPlayer(ctx, args.code, args.token);
      if (room.solo) {
        const db = ctx.db();
        await db.delete(schema.rooms).where(eq(schema.rooms.code, room.code));
        ctx.invalidateQueries();
        return { ok: true };
      }
      if (room.phase !== "lobby")
        throw new Error("Tu ne peux quitter que depuis le lobby. Abandonne la partie d'abord.");
      const name = room.players[idx]?.name;
      room.players.splice(idx, 1);
      pushLog(room, `\uD83D\uDEAA ${name} a quitt\xE9 le salon.`);
      if (room.players.length === 0) {
        const db = ctx.db();
        await db.delete(schema.rooms).where(eq(schema.rooms.code, room.code));
        ctx.invalidateQueries();
      } else {
        await saveRoom(ctx, room);
      }
      return { ok: true };
    }
  })
};
var roomLocks = new Map;
function withRoomLock(code, fn) {
  const prev = roomLocks.get(code) ?? Promise.resolve();
  let release = () => {};
  const mine = new Promise((resolve) => {
    release = resolve;
  });
  const chained = prev.then(() => mine);
  roomLocks.set(code, chained);
  return prev.then(fn).finally(() => {
    release();
    if (roomLocks.get(code) === chained)
      roomLocks.delete(code);
  });
}
var DEDUPE_ACTIONS = new Set([
  "setMode",
  "setMapSize",
  "setDeck",
  "setReady",
  "startGame",
  "summon",
  "useMedkit",
  "moveUnit",
  "embarkJeep",
  "disembarkJeep",
  "attack",
  "endTurn",
  "concede",
  "returnLobby",
  "rematch"
]);
function wrapRoomActions(actions) {
  for (const [name, def] of Object.entries(actions)) {
    const action = def;
    const original = action.handler;
    action.handler = async (ctx, args) => {
      const code = typeof args?.code === "string" ? args.code.toUpperCase() : null;
      if (!code)
        return original(ctx, args);
      return withRoomLock(code, async () => {
        const actionId = typeof args.actionId === "string" ? args.actionId : null;
        const token = typeof args.token === "string" ? args.token : null;
        const dedupe = !!actionId && !!token && DEDUPE_ACTIONS.has(name);
        if (dedupe) {
          const room = await loadRoom(ctx, code);
          if (room) {
            const hash = await hashToken(token);
            const idx = room.players.findIndex((p) => p.tokenHash === hash);
            if (idx >= 0 && (room.appliedActions ?? []).includes(`${idx}:${actionId}`)) {
              if (touchHeartbeat(room, idx, Date.now()))
                await saveRoom(ctx, room, false, false);
              return { view: viewFor(room, idx) };
            }
          }
        }
        const result = await original(ctx, args);
        if (dedupe) {
          const room = await loadRoom(ctx, code);
          if (room) {
            const hash = await hashToken(token);
            const idx = room.players.findIndex((p) => p.tokenHash === hash);
            if (idx >= 0) {
              room.appliedActions = [...room.appliedActions ?? [], `${idx}:${actionId}`].slice(-64);
              await saveRoom(ctx, room, false, false);
            }
          }
        }
        return result;
      });
    };
  }
  return actions;
}
var Actions = RawActions;
wrapRoomActions(Actions);
export {
  Actions
};
