// actions-stubbed.ts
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
    name: "Soldat de premier régiment",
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
    desc: "Soldat équilibré.",
    ability: "Grenade reçue : dé 5-6 = il plonge de 2 cases en arrière et l'évite."
  },
  {
    id: "eclaireur",
    name: "Éclaireur",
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
    desc: "Éclairage \uD83D\uDD264, tir \uD83C\uDFAF1, fragile.",
    ability: "\uD83D\uDD264 : révèle les ennemis, même cachés en forêt \uD83C\uDF32 ou maison \uD83C\uDFE0."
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
    desc: "Tir \uD83C\uDFAF5, dégâts 1 / 1,5 / 2❤️, éclairage \uD83D\uDD261.",
    ability: "Tire seulement sur une cible révélée par un allié. \uD83C\uDFDA️ Peut entrer et rester dans les ruines (seule unité au sol)."
  },
  {
    id: "sniper-bionique",
    name: "Sniper bionique",
    kind: "troupe",
    hp: 2.5,
    move: 2,
    range: 5,
    vision: 2,
    cost: 110,
    damage2: [3, 4, 5],
    abilityDamage2: null,
    secondDamage2: null,
    heal2: null,
    maxCopies: 2,
    explosive: false,
    explosiveAbility: false,
    blastRadius: 0,
    produces: 0,
    art: "sniper-bionique",
    desc: "❤️2,5, tir \uD83C\uDFAF5, dégâts 1,5 / 2 / 2,5❤️, \uD83D\uDD262. Escalade ruines et montagnes. \uD83D\uDC41️ Vision secondaire : voit \uD83D\uDD263 et perce les blindés +½❤️, mais \uD83C\uDFAF3 et \uD83D\uDC631.",
    ability: "\uD83E\uDDD7 Escalade : entre et reste dans les ruines \uD83C\uDFDA️ et sur les montagnes/rochers \uD83E\uDEA8. \uD83D\uDC41️ Vision secondaire (bouton \uD83D\uDC41️ dans sa fiche, à changer avant de bouger/attaquer) : son œil bionique s'allume — il voit plus loin dans le brouillard (\uD83D\uDD262→3) et perce les blindés (+½❤️), mais tire moins loin (\uD83C\uDFAF5→3) et avance moins (\uD83D\uDC632→1). Reste actif jusqu'à désactivation, visible sur la figurine (anneau cyan + \uD83D\uDC41️), et ne repère pas les troupes cachées en forêt. Tire seulement sur une cible révélée par un allié."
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
    desc: "Rafale \uD83C\uDFAF3, déplacement \uD83D\uDC631.",
    ability: "Rafale \uD83C\uDFAF3, \uD83D\uDD262."
  },
  {
    id: "soldat-elite",
    campaignChapter: 0,
    name: "Soldat d'élite",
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
    desc: "❤️4, attaque 2 fois par tour, traverse l'eau.",
    ability: "⚔️×2 : arme principale \uD83C\uDFAF2, puis pistolet \uD83D\uDD2B (dé 1 = 0, 2-5 = ½❤️, 6 = 1❤️). \uD83C\uDF0A Rivière : case d'eau = 2 déplacements, pas de tir dans l'eau, \uD83D\uDD261."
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
    desc: "Tir \uD83C\uDFAF3, grenade ★ \uD83C\uDFAF2 en zone.",
    ability: "\uD83D\uDCA3 Grenade ★ \uD83C\uDFAF2 (recharge 3 tours) : 1 / 1,5 / 2❤️ en zone, +1❤️ contre les blindés et les forteresses. Vise une case même vide ou cachée. Tir ami possible."
  },
  {
    id: "medecin",
    name: "Médecin",
    kind: "troupe",
    hp: 2,
    move: 2,
    range: 1,
    supportRange: 2,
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
    desc: "Soigne les soldats. Tir \uD83C\uDFAF1.",
    ability: "\uD83E\uDE79 Soin (recharge 2 tours) : +1❤️ à un soldat allié à \uD83C\uDFAF2. Pas les véhicules, pas lui-même."
  },
  {
    id: "ingenieur",
    name: "Ingénieur",
    kind: "troupe",
    hp: 2,
    move: 2,
    range: 1,
    supportRange: 2,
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
    desc: "Répare et booste les véhicules. Tir \uD83C\uDFAF1.",
    ability: "\uD83D\uDD27 Au choix (recharge 2 tours, \uD83C\uDFAF2) : réparation +1❤️ à un véhicule, ou \uD83C\uDFCE️ Turbo +1\uD83D\uDC63 à son prochain déplacement seulement (pas permanent, jamais cumulable)."
  },
  {
    id: "poseur-mines",
    campaignChapter: 1,
    name: "Sapeur",
    kind: "troupe",
    hp: 3,
    move: 2,
    range: 1,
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
    art: "sapeur",
    desc: "Tir \uD83C\uDFAF1. Mines, barbelés, détection et désamorçage.",
    ability: "\uD83E\uDDF0 Stock par sapeur : \uD83D\uDCA3 4 mines anti-infanterie (\uD83E\uDE9920 la pose), \uD83E\uDDE8 2 mines antichar (\uD83E\uDE9930), \uD83C\uDF00 2 barbelés (\uD83E\uDE9930), case libre voisine, à la place du tir. Mines invisibles : 1 / 1,5 / 2❤️. Anti-infanterie : seuls les soldats la déclenchent. Antichar : seuls les véhicules au sol, +½❤️ contre les blindés et véhicule immobilisé 1 tour. \uD83D\uDD0D Détecte les mines ennemies à 1 case et peut les désamorcer. \uD83C\uDF00 Barbelés : aucun effet sur les véhicules blindés."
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
    desc: "\uD83D\uDD263, booste un allié, puis peut attaquer.",
    ability: "⭐ Ordre de tir (recharge 2 tours) : soldat ou véhicule armé allié à \uD83C\uDFAF2, pas encore attaqué : +½❤️ de dégâts ce tour. Le boost ne compte pas comme une attaque : l'Officier peut aussi attaquer ce tour. 1 par deck."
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
    desc: "Consommable : +2❤️ à un soldat allié.",
    ability: "\uD83E\uDE79 Depuis la main (\uD83E\uDE9930) : +2❤️ à un soldat allié blessé, n'importe où. Consommée après usage."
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
    desc: "Explosion ★ à chaque tir, fragile.",
    ability: "★ Zone : centre 1 / 1 / 2❤️, voisins −½❤️, +½❤️ contre blindés et forteresses. Tir ami possible."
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
    desc: "Explose une fois, puis meurt.",
    ability: "★ Zone pleine, +1❤️ contre les blindés et les forteresses. Détruit dans l'explosion."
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
    desc: "Artillerie \uD83C\uDFAF5, tir indirect, \uD83D\uDD261.",
    ability: "\uD83D\uDCA3 Vise une case \uD83C\uDFAF5 même vide ou cachée. ★ Centre ½ / 1 / 1,5❤️, voisins −½❤️, +½❤️ contre blindés et forteresses. \uD83C\uDF2B️ Case non éclairée ou météo brouillard/tempête/blizzard : 50 % de dévier à côté. ✈️ Aucun dégât aux volants."
  },
  {
    id: "jeep",
    name: "Voiture blindée",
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
    desc: "Rapide \uD83D\uDD263, tir \uD83C\uDFAF1, transporte 1 soldat.",
    ability: "\uD83D\uDE99 Transport : 1 soldat voisin monte, descend sur une case libre voisine. Monter OU descendre : 1 fois par tour. Passager caché, sans action ; voiture détruite = passager mort. \uD83D\uDEE1️ Blindée. Anti-blindé : 50 % de chance de +½❤️."
  },
  {
    id: "ambulance",
    name: "Ambulance",
    kind: "vehicule",
    hp: 3,
    move: 2,
    range: 1,
    vision: 2,
    cost: 90,
    damage2: [0, 1, 2],
    abilityDamage2: null,
    secondDamage2: null,
    heal2: null,
    maxCopies: 2,
    explosive: false,
    explosiveAbility: false,
    blastRadius: 0,
    produces: 0,
    art: "camion",
    desc: "\uD83D\uDE91 Soigne les troupes autour d'elle. Non blindée.",
    ability: "\uD83D\uDE91 Au début de tes tours : les troupes alliées sur les cases voisines regagnent ½❤️ (pas les véhicules, pas elle-même). Tir \uD83C\uDFAF1 faible. Non blindée, aucun bonus anti-blindé."
  },
  {
    id: "jeep-lourde",
    campaignChapter: 2,
    name: "Voiture blindée lourde",
    kind: "vehicule",
    hp: 3.5,
    move: 3,
    range: 1,
    vision: 3,
    cost: 110,
    damage2: [2, 3, 4],
    abilityDamage2: null,
    secondDamage2: null,
    heal2: null,
    maxCopies: 2,
    explosive: false,
    explosiveAbility: false,
    blastRadius: 0,
    produces: 0,
    art: "jeep",
    desc: "❤️3,5, canon \uD83C\uDFAF1, \uD83D\uDD263. Ne transporte pas.",
    ability: "\uD83D\uDEE1️ Blindée comme la voiture blindée (infanterie −1❤️). \uD83D\uDEAB Ne transporte pas l'infanterie. Aucun bonus anti-blindé : dégâts normaux contre les blindés."
  },
  {
    id: "tank-leger",
    name: "Tank léger",
    kind: "vehicule",
    hp: 5,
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
    desc: "❤️5, canon \uD83C\uDFAF2, jumelles \uD83D\uDD2D.",
    ability: "\uD83D\uDD2D Immobile un tour entier : +1\uD83D\uDD26 le tour suivant de ton équipe (non cumulable). Perdu s'il bouge ou se fait attaquer. \uD83D\uDEE1️ Blindé, anti-blindé +½❤️."
  },
  {
    id: "char-moyen",
    name: "Tank moyen",
    kind: "vehicule",
    hp: 7,
    move: 2,
    range: 2,
    vision: 2,
    cost: 155,
    damage2: [3, 4, 4],
    abilityDamage2: null,
    secondDamage2: null,
    heal2: null,
    maxCopies: 2,
    explosive: false,
    explosiveAbility: false,
    blastRadius: 0,
    produces: 0,
    art: "tank",
    desc: "❤️7, canon \uD83C\uDFAF2, coordination \uD83E\uDD1D.",
    ability: "\uD83E\uDD1D Coordination : tank moyen allié à 2 cases max (1 case entre vous) = tu peux tirer sur les ennemis collés à lui. \uD83D\uDEE1️ Blindé, anti-blindé +½❤️."
  },
  {
    id: "tank-lourd",
    campaignChapter: 4,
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
    desc: "❤️9, gros canon \uD83C\uDFAF2, lent.",
    ability: "\uD83C\uDF32\uD83C\uDFE0 Forêts et maisons infranchissables. \uD83C\uDF00 Barbelés : aucun effet sur les blindés ; le tank lourd les écrase en plus (détruits définitivement). \uD83D\uDFE4 Boue du marécage non écrasable : elle le ralentit (entrée = 2 déplacements) et reste en place. \uD83D\uDEE1️ Blindé, anti-blindé +½❤️."
  },
  {
    id: "tank-foudre",
    name: "Tank Foudre (prototype)",
    kind: "vehicule",
    hp: 5,
    move: 2,
    range: 2,
    vision: 2,
    cost: 160,
    damage2: [2, 3, 4],
    abilityDamage2: null,
    secondDamage2: null,
    heal2: null,
    maxCopies: 1,
    explosive: false,
    explosiveAbility: false,
    blastRadius: 0,
    produces: 0,
    storyOnly: true,
    art: "tank",
    desc: "⚡ Prototype électrique gris.",
    ability: "⚡ Arc : après chaque tir, un éclair saute sur un ennemi voisin de la cible : ½❤️. \uD83D\uDEE1️ Blindé, anti-blindé +½❤️. \uD83C\uDFAC Histoire uniquement."
  },
  {
    id: "tank-foudre-mk2",
    name: "Tank Foudre Mk II",
    kind: "vehicule",
    hp: 7,
    move: 1,
    range: 3,
    vision: 2,
    cost: 220,
    damage2: [3, 4, 5],
    abilityDamage2: null,
    secondDamage2: null,
    heal2: null,
    maxCopies: 1,
    explosive: false,
    explosiveAbility: false,
    blastRadius: 0,
    produces: 0,
    storyOnly: true,
    art: "tank",
    desc: "⚡ Canon électrique \uD83C\uDFAF3.",
    ability: "⚡ Arc : après chaque tir, un éclair saute sur un ennemi voisin de la cible : ½❤️. \uD83D\uDEE1️ Blindé, anti-blindé +½❤️. \uD83C\uDFAC Histoire uniquement."
  },
  {
    id: "helicoptere",
    name: "Hélicoptère",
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
    desc: "Vol \uD83D\uDD264, tir \uD83C\uDFAF3.",
    ability: "✈️ Survole les obstacles, révèle les troupes cachées \uD83C\uDF32\uD83C\uDFE0. \uD83D\uDEE1️ Blindé, aucun bonus anti-blindé. Mortier : 0 dégât. Aucun couvert en vol."
  },
  {
    id: "drone",
    campaignChapter: 3,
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
    desc: "Vol \uD83D\uDD265, sans arme, ❤️1.",
    ability: "\uD83D\uDEF8 Survole tout. Ennemis à \uD83D\uDD265 : vie exacte affichée, même cachés \uD83C\uDF32\uD83C\uDFE0. Non blindé. Mortier : 0 dégât. Aucun couvert en vol."
  },
  {
    id: "drone-kamikaze",
    name: "Drone kamikaze",
    kind: "vehicule",
    hp: 1,
    move: 4,
    range: 1,
    vision: 3,
    cost: 50,
    damage2: [2, 3, 4],
    abilityDamage2: null,
    secondDamage2: null,
    heal2: null,
    maxCopies: 2,
    explosive: false,
    explosiveAbility: false,
    blastRadius: 0,
    produces: 0,
    antiArmorBonus: true,
    art: "drone-kamikaze",
    desc: "Vol \uD83D\uDC634, \uD83D\uDD263, \uD83C\uDFAF1, ❤️1, \uD83E\uDE9950. Meurt en attaquant.",
    ability: "\uD83D\uDCA5 Fonce sur une cible à \uD83C\uDFAF1 : 1 / 1,5 / 2❤️, anti-blindé +½❤️, AUCUN dégât de zone, puis il meurt. \uD83D\uDED1 Un véhicule touché est immobilisé 1 tour (pas de déplacement à son prochain tour, tir possible). \uD83C\uDF32 Son \uD83D\uDD263 ne repère pas les troupes cachées en forêt. Non blindé, aucun couvert en vol, mortier : 0 dégât."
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
    desc: "+10 pièces/tour. Non blindé.",
    ability: "\uD83E\uDE99 +10 pièces au début de tes tours. Non blindé, aucun bonus anti-blindé."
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
    desc: "+20 pièces/tour, blindée, immobile. Dès le round 4.",
    ability: "\uD83D\uDD12 Dès le round 4. \uD83E\uDE99 +20 pièces au début de tes tours. \uD83D\uDEE1️ Blindée. Ne bouge pas, n'attaque pas. 1 par deck."
  }
];
var cardById = (id) => CATALOG.find((c) => c.id === id);
var unitDef = (unit) => {
  const def = cardById(unit.cardId);
  if (!def || unit.cardId !== "sniper-bionique" || !unit.visionMode)
    return def;
  return { ...def, move: 1, vision: 3, range: 3, antiArmorBonus: true };
};
var FLYING_IDS = new Set(["helicoptere", "drone", "drone-kamikaze"]);
var canClimb = (cardId, type) => type === "ruines" ? cardId === "sniper" || cardId === "sniper-bionique" : type === "rocher" ? cardId === "sniper-bionique" : false;
var campaignLockMessage = (def) => `\uD83D\uDD12 ${def.name} se débloque en terminant le chapitre ${(def.campaignChapter ?? 0) + 1} de la campagne (\uD83C\uDFAC Mode Histoire).`;
function assertDeckCampaignUnlocked(deck, completed) {
  for (const id of deck) {
    const def = cardById(id);
    if (def?.campaignChapter !== undefined && !(completed ?? []).includes(def.campaignChapter))
      throw new Error(campaignLockMessage(def));
  }
}
var MAP_THEMES = ["vallee", "desert", "ville", "montagne", "neige", "tropicale", "marecage"];
var THEME_LABEL = {
  vallee: "\uD83C\uDF32 Vallée",
  desert: "\uD83C\uDFDC️ Désert",
  ville: "\uD83C\uDFD9️ Ville",
  montagne: "\uD83C\uDFD4️ Montagne",
  neige: "❄️ Neige",
  tropicale: "\uD83C\uDF34 Tropicale",
  marecage: "\uD83D\uDC38 Marécage"
};
var MAP_SHAPES = ["rectangle", "rond", "hexagone", "losange", "croix"];
var SHAPE_LABEL = {
  rectangle: "▭ Rectangle",
  rond: "⭕ Rond",
  hexagone: "⬡ Hexagone",
  losange: "◆ Losange",
  croix: "✚ Croix"
};
function cellInShapeRaw(shape, cols, rows, c, r, soft) {
  if (shape === "rectangle")
    return true;
  const x = Math.sqrt(3) * (c + 0.5 * (r & 1) + 0.5);
  const w = Math.sqrt(3) * (cols + 0.5);
  const y = 1.5 * r + 1;
  const h = 1.5 * (rows - 1) + 2;
  const u = (x - w / 2) / (w / 2);
  const v = (y - h / 2) / (h / 2);
  const au = Math.abs(u);
  const av = Math.abs(v);
  if (shape === "rond")
    return u * u + v * v <= (soft ? 1.25 : 1.02);
  if (shape === "hexagone")
    return av + 0.55 * au <= (soft ? 1.22 : 1.04);
  if (shape === "losange")
    return au + av <= (soft ? 1.42 : 1.2);
  return av <= (soft ? 0.78 : 0.62) || au <= (soft ? 0.68 : 0.42);
}
function cellExistsInMap(map, c, r) {
  if (c < 0 || c >= map.cols || r < 0 || r >= map.rows)
    return false;
  const shape = map.shape ?? "rectangle";
  if (shape === "rectangle")
    return true;
  const soft = !!map.shapeSoft;
  if (!cellInShapeRaw(shape, map.cols, map.rows, c, r, soft))
    return false;
  if (soft)
    return true;
  return cellInShapeRaw(shape, map.cols, map.rows, map.cols - 1 - c, map.rows - 1 - r, soft);
}
function mapCells(map) {
  const cells = [];
  for (let r = 0;r < map.rows; r++)
    for (let c = 0;c < map.cols; c++)
      if (cellExistsInMap(map, c, r))
        cells.push([c, r]);
  return cells;
}
var BLOCKING = ["rocher", "ruines", "riviere", "canyon"];
var COVER = ["foret", "maison", "bunker", "tranchee", "caisses", "cratere"];
var elementFlags = (type, theme = "vallee") => ({
  blocks: BLOCKING.includes(type) && !(theme === "neige" && type === "riviere"),
  cover: COVER.includes(type)
});
function buildMap(cols, rows, spawnCols, bridges, left) {
  const elements = [];
  const seen = new Set;
  const add = (type, c, r) => {
    const k = `${c},${r}`;
    if (seen.has(k) || c < 0 || c >= cols || r < 0 || r >= rows)
      return;
    seen.add(k);
    elements.push({ col: c, row: r, type, ...elementFlags(type) });
  };
  const mid = Math.floor(cols / 2);
  for (let r = 0;r < rows; r++)
    add(bridges.includes(r) ? "pont" : "riviere", mid, r);
  for (const [type, c, r] of left) {
    add(type, c, r);
    add(type, cols - 1 - c, r);
  }
  const midRow = Math.floor(rows / 2);
  return { cols, rows, spawnCols, elements, bases: [[0, midRow], [cols - 1, midRow]], theme: "vallee" };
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
var BASE_HP2 = 16;
function storyMap(cols, rows, spawnCols, list, theme = "vallee", shape = "rectangle") {
  const midRow = Math.floor(rows / 2);
  const map = { cols, rows, spawnCols, elements: [], bases: [[0, midRow], [cols - 1, midRow]], theme, shape, shapeSoft: true };
  const seen = new Set;
  for (const [type, c, r] of list) {
    const k = `${c},${r}`;
    if (seen.has(k) || !cellExistsInMap(map, c, r))
      continue;
    seen.add(k);
    map.elements.push({ col: c, row: r, type, ...elementFlags(type, theme) });
  }
  return map;
}
function storyBridgeMap() {
  const list = [];
  for (let r = 0;r < 9; r++) {
    const bridge = r >= 3 && r <= 5;
    list.push([bridge ? "pont" : "riviere", 6, r], [bridge ? "pont" : "riviere", 7, r]);
  }
  list.push(["foret", 3, 1], ["foret", 3, 7], ["foret", 4, 0], ["foret", 4, 8], ["tranchee", 5, 2], ["tranchee", 5, 6], ["caisses", 5, 4], ["caisses", 2, 4], ["cratere", 4, 3], ["cratere", 4, 5], ["barbeles", 5, 1], ["barbeles", 5, 7], ["rocher", 3, 4], ["tranchee", 8, 4], ["tranchee", 8, 2], ["tranchee", 8, 6], ["foret", 10, 1], ["foret", 10, 7], ["foret", 9, 0], ["foret", 9, 8], ["caisses", 9, 4], ["ruines", 10, 4], ["cratere", 9, 3], ["cratere", 9, 5], ["barbeles", 8, 0], ["barbeles", 8, 8]);
  return storyMap(13, 9, 2, list, "vallee", "losange");
}
function storyConvoyMap() {
  const list = [];
  for (let r = 0;r < 13; r++)
    list.push([[2, 6, 10].includes(r) ? "pont" : "riviere", 14, r]);
  for (let r = 0;r < 13; r++)
    list.push([[3, 9].includes(r) ? "pont" : "riviere", 8, r]);
  list.push(["foret", 19, 2], ["foret", 20, 1], ["foret", 19, 10], ["foret", 20, 11], ["foret", 17, 0], ["foret", 17, 12], ["foret", 21, 6], ["caisses", 17, 4], ["caisses", 17, 8], ["caisses", 19, 6], ["tranchee", 16, 2], ["tranchee", 16, 10], ["cratere", 18, 6], ["cratere", 16, 6], ["boue", 15, 4], ["boue", 15, 8], ["ruines", 20, 4], ["ruines", 20, 8], ["foret", 11, 1], ["foret", 12, 3], ["foret", 11, 11], ["foret", 12, 9], ["foret", 10, 6], ["foret", 13, 0], ["foret", 13, 12], ["caisses", 12, 5], ["caisses", 12, 7], ["caisses", 10, 3], ["caisses", 10, 9], ["tranchee", 13, 6], ["tranchee", 11, 4], ["tranchee", 11, 8], ["cratere", 12, 6], ["cratere", 9, 6], ["boue", 13, 4], ["boue", 13, 8], ["boue", 10, 1], ["boue", 10, 11], ["ruines", 12, 1], ["ruines", 12, 11], ["foret", 5, 1], ["foret", 6, 3], ["foret", 5, 11], ["foret", 6, 9], ["foret", 4, 6], ["foret", 7, 0], ["foret", 7, 12], ["caisses", 5, 5], ["caisses", 5, 7], ["caisses", 3, 3], ["caisses", 3, 9], ["tranchee", 6, 6], ["tranchee", 4, 2], ["tranchee", 4, 10], ["cratere", 6, 4], ["cratere", 6, 8], ["cratere", 3, 6], ["boue", 7, 5], ["boue", 7, 7], ["ruines", 5, 3], ["ruines", 5, 9]);
  return storyMap(23, 13, 3, list, "marecage", "rond");
}
function storyPrototypeMap() {
  const list = [
    ["foret", 3, 1],
    ["foret", 3, 7],
    ["foret", 5, 0],
    ["foret", 5, 8],
    ["foret", 10, 1],
    ["foret", 10, 7],
    ["foret", 8, 2],
    ["foret", 8, 6],
    ["cratere", 7, 4],
    ["cratere", 8, 4],
    ["cratere", 6, 3],
    ["cratere", 6, 5],
    ["caisses", 4, 3],
    ["caisses", 4, 5],
    ["tranchee", 5, 4],
    ["tranchee", 9, 2],
    ["tranchee", 9, 6],
    ["ruines", 11, 4],
    ["rocher", 6, 1],
    ["rocher", 6, 7],
    ["barbeles", 7, 2],
    ["barbeles", 7, 6]
  ];
  return storyMap(13, 9, 2, list, "tropicale", "hexagone");
}
function storyLabMap() {
  const list = [
    ["caisses", 14, 5],
    ["caisses", 15, 5],
    ["maison", 3, 1],
    ["maison", 5, 2],
    ["maison", 7, 1],
    ["maison", 9, 2],
    ["maison", 11, 1],
    ["maison", 13, 2],
    ["maison", 3, 9],
    ["maison", 5, 8],
    ["maison", 7, 9],
    ["maison", 9, 8],
    ["maison", 11, 9],
    ["maison", 13, 8],
    ["maison", 6, 4],
    ["maison", 6, 6],
    ["maison", 10, 4],
    ["maison", 10, 6],
    ["rocher", 8, 5],
    ["rocher", 12, 5],
    ["rocher", 14, 0],
    ["rocher", 14, 10],
    ["ruines", 15, 2],
    ["ruines", 15, 8],
    ["ruines", 8, 0],
    ["ruines", 8, 10],
    ["tranchee", 11, 5],
    ["tranchee", 4, 5],
    ["tranchee", 12, 3],
    ["tranchee", 12, 7],
    ["caisses", 8, 3],
    ["caisses", 8, 7],
    ["caisses", 5, 5],
    ["cratere", 9, 5],
    ["cratere", 7, 5],
    ["cratere", 13, 5],
    ["barbeles", 13, 4],
    ["barbeles", 13, 6],
    ["barbeles", 9, 3],
    ["barbeles", 9, 7]
  ];
  return storyMap(17, 11, 2, list, "ville", "croix");
}
function storyFortressMap() {
  const list = [];
  for (let r = 0;r < 11; r++)
    list.push([[2, 5, 8].includes(r) ? "pont" : "riviere", 13, r]);
  list.push(["bunker", 14, 3], ["bunker", 14, 7], ["bunker", 15, 4], ["bunker", 15, 6], ["tranchee", 11, 2], ["tranchee", 10, 7], ["tranchee", 12, 5], ["caisses", 11, 1], ["caisses", 10, 9], ["barbeles", 12, 2], ["barbeles", 12, 8], ["barbeles", 12, 4], ["barbeles", 12, 6], ["cratere", 6, 5], ["cratere", 8, 4], ["cratere", 9, 6], ["foret", 2, 1], ["foret", 3, 7], ["foret", 4, 9], ["foret", 5, 2], ["foret", 6, 6], ["foret", 9, 8], ["caisses", 3, 5], ["caisses", 6, 8], ["ruines", 7, 8], ["rocher", 6, 0], ["rocher", 9, 0], ["rocher", 4, 10], ["rocher", 10, 10]);
  return storyMap(17, 11, 2, list, "montagne", "hexagone");
}
var STORY_SCENARIOS = [
  {
    kind: "pont",
    title: "Chapitre 1 — Le pont",
    objective: "\uD83C\uDFAF Prends le pont : élimine le soldat d'élite gris qui tient le tablier, puis mets une de tes unités sur une case du pont.",
    detail: "⚠️ Fantôme doit survivre. Garnison grise sur le pont : élite au centre, mitrailleuse en tranchée, sniper en forêt.",
    mode: "mort",
    mapSize: "moyen",
    map: storyBridgeMap(),
    weather: "clair",
    baseHp2: [BASE_HP2, BASE_HP2],
    playerCoins: 110,
    aiCoins: 50,
    playerHand: ["medecin", "grenadier", "mitrailleur", "medkit"],
    playerDraw: ["soldat-premier-regiment", "officier", "eclaireur", "jeep"],
    aiHand: ["soldat-premier-regiment", "medecin", "eclaireur", "grenadier"],
    aiDraw: ["mitrailleur", "soldat-premier-regiment", "medkit", "jeep"],
    preplaced: [
      { owner: 0, cardId: "soldat-elite", col: 4, row: 4, tag: "fantome" },
      { owner: 0, cardId: "eclaireur", col: 3, row: 2 },
      { owner: 0, cardId: "sniper", col: 2, row: 4 },
      { owner: 0, cardId: "soldat-premier-regiment", col: 4, row: 6 },
      { owner: 1, cardId: "soldat-elite", col: 7, row: 4, tag: "elite-gris" },
      { owner: 1, cardId: "soldat-premier-regiment", col: 7, row: 3 },
      { owner: 1, cardId: "grenadier", col: 7, row: 5 },
      { owner: 1, cardId: "mitrailleur", col: 8, row: 4 },
      { owner: 1, cardId: "sniper", col: 10, row: 1 }
    ],
    mines: [],
    roundLimit: null,
    zones: []
  },
  {
    kind: "convoi",
    title: "Chapitre 2 — Le convoi de cristaux",
    objective: "\uD83C\uDFAF Ramène les 2 camions de cristaux à ta zone bleue, à l'ouest. Les deux sont obligatoires : un camion détruit = mission perdue.",
    detail: "\uD83D\uDC38 Énorme marécage : camions à l'est, zone bleue loin à l'ouest, passerelles à franchir. \uD83D\uDCA3 Mines enterrées invisibles : on ne les voit qu'à l'impact, soldats et camions les déclenchent. Renforts depuis la zone bleue, ingénieur pour réparer les camions. 180 pièces.",
    mode: "mort",
    mapSize: "bataille",
    map: storyConvoyMap(),
    weather: "clair",
    baseHp2: [BASE_HP2, BASE_HP2],
    playerCoins: 180,
    aiCoins: 40,
    playerHand: ["medecin", "ingenieur", "mitrailleur", "medkit"],
    playerDraw: ["grenadier", "officier", "eclaireur", "jeep"],
    aiHand: ["soldat-premier-regiment", "eclaireur"],
    aiDraw: ["grenadier", "medecin"],
    preplaced: [
      { owner: 0, cardId: "camion-ravitaillement", col: 18, row: 5, tag: "convoi" },
      { owner: 0, cardId: "camion-ravitaillement", col: 18, row: 7, tag: "convoi" },
      { owner: 0, cardId: "soldat-premier-regiment", col: 17, row: 6 },
      { owner: 0, cardId: "grenadier", col: 17, row: 3 },
      { owner: 0, cardId: "eclaireur", col: 16, row: 5 },
      { owner: 0, cardId: "sniper", col: 16, row: 7 },
      { owner: 1, cardId: "soldat-premier-regiment", col: 19, row: 2 },
      { owner: 1, cardId: "grenadier", col: 19, row: 10 },
      { owner: 1, cardId: "mitrailleur", col: 13, row: 6, tag: "garde" },
      { owner: 1, cardId: "poseur-mines", col: 11, row: 3 },
      { owner: 1, cardId: "soldat-premier-regiment", col: 6, row: 3, tag: "garde" },
      { owner: 1, cardId: "grenadier", col: 6, row: 9, tag: "garde" },
      { owner: 1, cardId: "sniper", col: 5, row: 1 }
    ],
    mines: [
      { owner: 1, col: 16, row: 4, anyTarget: true },
      { owner: 1, col: 16, row: 8, anyTarget: true },
      { owner: 1, col: 15, row: 5, anyTarget: true },
      { owner: 1, col: 13, row: 5, anyTarget: true },
      { owner: 1, col: 13, row: 7, anyTarget: true },
      { owner: 1, col: 12, row: 2, anyTarget: true },
      { owner: 1, col: 12, row: 10, anyTarget: true },
      { owner: 1, col: 10, row: 5, anyTarget: true },
      { owner: 1, col: 10, row: 7, anyTarget: true },
      { owner: 1, col: 9, row: 3, anyTarget: true },
      { owner: 1, col: 9, row: 9, anyTarget: true },
      { owner: 1, col: 7, row: 6, anyTarget: true },
      { owner: 1, col: 4, row: 5, anyTarget: true },
      { owner: 1, col: 4, row: 7, anyTarget: true }
    ],
    roundLimit: 20,
    zones: []
  },
  {
    kind: "prototype",
    title: "Chapitre 3 — L'éclair dans la forêt",
    objective: "\uD83C\uDFAF Détruis les 3 Tanks Foudre avant la fin du round 14. 2 sont là, le 3e arrive après la destruction du premier. Attention : 2 mortiers gris cachés dès le début !",
    detail: "\uD83C\uDF34 Jungle de nuit (\uD83D\uDD26 −1). ⚡ 3 Tanks Foudre : 5❤️ blindées chacun, arc +½❤️ sur un voisin de leur cible — espace tes troupes. 2 au départ (nord et sud), le 3e entre à l'est au début du round suivant la destruction du premier. \uD83D\uDCA3 2 mortiers gris cachés dès le début (\uD83C\uDFAF5, tir indirect) : ils pilonnent ton escouade depuis le brouillard, ne campe pas en groupe. Perce les chars aux explosifs ★. Positions des chars toujours connues, mortiers cachés comme des troupes normales. 180 pièces.",
    mode: "mort",
    mapSize: "moyen",
    map: storyPrototypeMap(),
    weather: "nuit",
    baseHp2: [BASE_HP2, BASE_HP2],
    playerCoins: 180,
    aiCoins: 30,
    playerHand: ["mortier", "medecin", "medkit", "grenadier"],
    playerDraw: ["lance-roquettes", "soldat-premier-regiment", "officier", "jeep"],
    aiHand: ["soldat-premier-regiment", "medecin"],
    aiDraw: ["eclaireur", "soldat-premier-regiment"],
    preplaced: [
      { owner: 0, cardId: "lance-roquettes", col: 4, row: 4 },
      { owner: 0, cardId: "grenadier", col: 4, row: 2 },
      { owner: 0, cardId: "soldat-premier-regiment", col: 5, row: 5 },
      { owner: 0, cardId: "eclaireur", col: 5, row: 3 },
      { owner: 1, cardId: "tank-foudre", col: 9, row: 1, tag: "prototype" },
      { owner: 1, cardId: "tank-foudre", col: 9, row: 7, tag: "prototype" },
      { owner: 1, cardId: "mortier", col: 10, row: 3 },
      { owner: 1, cardId: "mortier", col: 10, row: 5 },
      { owner: 1, cardId: "soldat-premier-regiment", col: 10, row: 2 },
      { owner: 1, cardId: "grenadier", col: 10, row: 6 },
      { owner: 1, cardId: "ingenieur", col: 11, row: 4 }
    ],
    mines: [],
    roundLimit: 14,
    tanksTotal: 3,
    zones: []
  },
  {
    kind: "laboratoire",
    title: "Chapitre 4 — Les plans volés",
    objective: "\uD83C\uDFAF Phase 1 : Lynx sur une case \uD83D\uDD2C du laboratoire, à l'est. Phase 2 : Lynx de retour dans ta zone bleue, à l'ouest. Si Lynx tombe, les plans sont perdus.",
    detail: "\uD83C\uDFD9️ Ville de nuit (\uD83D\uDD26 −1) : maisons \uD83C\uDFE0 pour se cacher, immeubles bloquants. Lynx (\uD83D\uDC633, 2❤️) est fragile : nettoie les gardes d'abord, ou avance de maison en maison. Doc et Medkit en renfort.",
    mode: "mort",
    mapSize: "grand",
    map: storyLabMap(),
    weather: "nuit",
    baseHp2: [BASE_HP2, BASE_HP2],
    playerCoins: 190,
    aiCoins: 0,
    playerHand: ["medecin", "medkit", "mitrailleur", "lance-roquettes"],
    playerDraw: ["soldat-premier-regiment", "grenadier", "officier", "jeep"],
    aiHand: ["soldat-premier-regiment", "eclaireur"],
    aiDraw: ["soldat-premier-regiment", "medecin"],
    preplaced: [
      { owner: 0, cardId: "eclaireur", col: 3, row: 5, tag: "lynx" },
      { owner: 0, cardId: "soldat-elite", col: 3, row: 3 },
      { owner: 0, cardId: "grenadier", col: 3, row: 7 },
      { owner: 0, cardId: "soldat-premier-regiment", col: 4, row: 6 },
      { owner: 0, cardId: "sniper", col: 2, row: 5 },
      { owner: 1, cardId: "mitrailleur", col: 11, row: 5, tag: "garde" },
      { owner: 1, cardId: "soldat-premier-regiment", col: 11, row: 3, tag: "garde" },
      { owner: 1, cardId: "soldat-premier-regiment", col: 11, row: 7, tag: "garde" },
      { owner: 1, cardId: "soldat-premier-regiment", col: 14, row: 3, tag: "garde" },
      { owner: 1, cardId: "grenadier", col: 15, row: 4, tag: "garde" }
    ],
    mines: [],
    roundLimit: 22,
    zones: [
      { col: 14, row: 5, label: "\uD83D\uDD2C Laboratoire" },
      { col: 15, row: 5, label: "\uD83D\uDD2C Laboratoire" }
    ]
  },
  {
    kind: "forteresse",
    title: "Chapitre 5 — La forteresse et la Foudre",
    objective: "\uD83C\uDFAF Détruis la forteresse grise (10❤️) ET le Tank Foudre Mk II qui la garde, sans perdre ta base (8❤️) à l'ouest.",
    detail: "\uD83C\uDFD4️ Rivière à l'est, 3 ponts. ⚡ Mk II : 7❤️, \uD83C\uDFAF3, arc +½❤️. \uD83C\uDFF0 Forteresse blindée comme un tank : infanterie −1❤️, tanks et explosifs ★ percent. \uD83D\uDEE1️ Bunkers : troupe cachée, −1❤️. ⚡ Prototype en main : jouable au round 5. 220 pièces.",
    mode: "destruction",
    mapSize: "grand",
    map: storyFortressMap(),
    weather: "clair",
    baseHp2: [BASE_HP2, 20],
    playerCoins: 220,
    aiCoins: 100,
    playerHand: ["tank-foudre", "lance-roquettes", "soldat-premier-regiment", "eclaireur"],
    playerDraw: ["ingenieur", "soldat-premier-regiment", "jeep", "camion-ravitaillement", "tank-lourd"],
    aiHand: ["soldat-premier-regiment", "poseur-mines", "medecin", "soldat-elite"],
    aiDraw: ["soldat-premier-regiment", "jeep", "char-moyen", "char-moyen"],
    preplaced: [
      { owner: 0, cardId: "eclaireur", col: 7, row: 4 },
      { owner: 0, cardId: "sniper", col: 6, row: 6 },
      { owner: 0, cardId: "grenadier", col: 1, row: 4 },
      { owner: 0, cardId: "grenadier", col: 1, row: 6 },
      { owner: 0, cardId: "medecin", col: 2, row: 5 },
      { owner: 1, cardId: "eclaireur", col: 11, row: 1, tag: "garde" },
      { owner: 1, cardId: "mitrailleur", col: 11, row: 2, tag: "garde" },
      { owner: 1, cardId: "tank-foudre-mk2", col: 11, row: 5, tag: "foudre" },
      { owner: 1, cardId: "mitrailleur", col: 10, row: 7, tag: "garde" },
      { owner: 1, cardId: "eclaireur", col: 10, row: 9, tag: "garde" },
      { owner: 1, cardId: "ingenieur", col: 14, row: 5, tag: "garde" }
    ],
    mines: [],
    roundLimit: null,
    zones: []
  }
];
var ORIENTATION_LABEL = {
  verticale: "rivière verticale",
  diagonale: "rivière en diagonale",
  horizontale: "rivière horizontale"
};
var ELEMENT_PAIRS = {
  petit: { foret: 2, caisses: 2, tranchee: 1, rocher: 1, cratere: 2, barbeles: 2 },
  moyen: { foret: 4, caisses: 3, rocher: 2, ruines: 1, tranchee: 1, cratere: 2, barbeles: 3 },
  grand: { foret: 5, tranchee: 3, rocher: 4, ruines: 3, caisses: 4, cratere: 3, barbeles: 4 },
  bataille: { foret: 6, tranchee: 3, rocher: 5, ruines: 3, caisses: 6, cratere: 6, barbeles: 6 }
};
var BRIDGE_TARGET = { petit: 1, moyen: 2, grand: 3, bataille: 3 };
var THEME_WEIGHTS = {
  desert: { canyon: 0.14, rocher: 0.2, cratere: 0.22, caisses: 0.14, barbeles: 0.12, ruines: 0.1, tranchee: 0.08 },
  ville: { ruines: 0.18, rocher: 0.12, caisses: 0.22, barbeles: 0.14, maison: 0.14, cratere: 0.11, tranchee: 0.09 },
  montagne: { rocher: 0.34, foret: 0.24, tranchee: 0.12, caisses: 0.1, barbeles: 0.08, cratere: 0.06, ruines: 0.06 },
  neige: { foret: 0.3, rocher: 0.18, tranchee: 0.14, caisses: 0.14, barbeles: 0.1, cratere: 0.08, ruines: 0.06 },
  tropicale: { foret: 0.44, caisses: 0.14, barbeles: 0.1, cratere: 0.08, rocher: 0.08, tranchee: 0.08, ruines: 0.08 },
  marecage: { foret: 0.34, boue: 0.3, cratere: 0.14, caisses: 0.08, ruines: 0.06, tranchee: 0.08 }
};
function themeElementPairs(size, theme, cells) {
  const base = ELEMENT_PAIRS[size];
  const ratio = cells / (MAPS[size].cols * MAPS[size].rows);
  if (theme === "vallee") {
    if (ratio >= 0.99)
      return { ...base };
    const scaled = {};
    for (const [type, pairs] of Object.entries(base))
      scaled[type] = Math.max(type === "foret" ? 2 : 1, Math.round(pairs * ratio));
    return scaled;
  }
  const total = Math.max(6, Math.round(Object.values(base).reduce((n, v) => n + (v ?? 0), 0) * ratio));
  const weights = THEME_WEIGHTS[theme];
  const entries = Object.entries(weights).map(([type, w]) => ({ type, raw: w * total }));
  const pairs = {};
  let placed = 0;
  for (const e of entries) {
    pairs[e.type] = Math.floor(e.raw);
    placed += pairs[e.type] ?? 0;
  }
  entries.sort((a, b) => b.raw - Math.floor(b.raw) - (a.raw - Math.floor(a.raw)));
  for (const e of entries) {
    if (placed >= total)
      break;
    pairs[e.type] = (pairs[e.type] ?? 0) + 1;
    placed++;
  }
  const blockingCap = Math.max(2, Math.ceil(total / 5));
  for (const type of ["rocher", "ruines", "canyon"]) {
    const excess = (pairs[type] ?? 0) - blockingCap;
    if (excess > 0) {
      pairs[type] = blockingCap;
      pairs.caisses = (pairs.caisses ?? 0) + excess;
    }
  }
  if (theme === "montagne") {
    const rockPairs = Math.ceil(Math.ceil(cells * 0.25) / 2);
    const extra = {
      petit: { foret: 2, tranchee: 1, caisses: 1 },
      moyen: { foret: 2, tranchee: 1, caisses: 1, barbeles: 1 },
      grand: { foret: 3, tranchee: 2, caisses: 2, barbeles: 1, cratere: 1 },
      bataille: { foret: 4, tranchee: 2, caisses: 2, barbeles: 2, cratere: 2 }
    };
    return { rocher: rockPairs, ...extra[size] };
  }
  if (theme === "marecage") {
    delete pairs.barbeles;
    pairs.boue = Math.max(pairs.boue ?? 0, Math.ceil(Math.ceil(cells * 0.15) / 2));
  }
  if (theme === "tropicale") {
    const forestPairs = Math.ceil(Math.ceil(cells * 0.2) / 2);
    const extra = {
      petit: { caisses: 1, barbeles: 1 },
      moyen: { caisses: 2, tranchee: 1, barbeles: 1, cratere: 1 },
      grand: { caisses: 3, tranchee: 2, barbeles: 2, cratere: 2, rocher: 1, ruines: 1 },
      bataille: { caisses: 4, tranchee: 3, barbeles: 3, cratere: 3, rocher: 2, ruines: 2 }
    };
    return { foret: forestPairs, ...extra[size] };
  }
  const hideType = theme === "desert" ? null : theme === "ville" ? "maison" : "foret";
  while (hideType && (pairs[hideType] ?? 0) < 2) {
    const donor = Object.entries(pairs).filter(([t, v]) => t !== hideType && v > 1).sort((a, b) => b[1] - a[1])[0];
    if (!donor)
      break;
    pairs[donor[0]] = donor[1] - 1;
    pairs[hideType] = (pairs[hideType] ?? 0) + 1;
  }
  return pairs;
}
function hexNeighborsRaw(cols, rows, c, r) {
  const dirs = r % 2 === 0 ? [[1, 0], [0, -1], [-1, -1], [-1, 0], [-1, 1], [0, 1]] : [[1, 0], [1, -1], [0, -1], [-1, 0], [0, 1], [1, 1]];
  return dirs.map(([dc, dr]) => [c + (dc ?? 0), r + (dr ?? 0)]).filter(([nc, nr]) => nc >= 0 && nc < cols && nr >= 0 && nr < rows);
}
function hexNeighborsIn(map, c, r) {
  return hexNeighborsRaw(map.cols, map.rows, c, r).filter(([nc, nr]) => cellExistsInMap(map, nc, nr));
}
function validateGeneratedMap(map) {
  const { cols, rows, spawnCols, elements, bases } = map;
  const blocked = new Set(elements.filter((e) => e.blocks).map((e) => key(e.col, e.row)));
  const vehicleBlocked = new Set(blocked);
  if (map.theme === "neige") {
    for (const e of elements)
      if (e.type === "riviere")
        vehicleBlocked.add(key(e.col, e.row));
  }
  const bridges = elements.filter((e) => e.type === "pont");
  if (bridges.length < 1)
    return false;
  for (const b of bridges) {
    const open = hexNeighborsIn(map, b.col, b.row).filter(([c, r]) => !vehicleBlocked.has(key(c, r)));
    if (open.length < 2)
      return false;
  }
  const baseKeys = new Set(bases.map(([c, r]) => key(c, r)));
  const free = (c, r) => cellExistsInMap(map, c, r) && !blocked.has(key(c, r)) && !baseKeys.has(key(c, r));
  let totalFree = 0;
  for (let c = 0;c < cols; c++)
    for (let r = 0;r < rows; r++)
      if (free(c, r))
        totalFree++;
  let start = null;
  for (let r = 0;r < rows && !start; r++)
    for (let c = 0;c < cols; c++)
      if (free(c, r)) {
        start = [c, r];
        break;
      }
  if (!start)
    return false;
  const seen = new Set([key(start[0], start[1])]);
  const queue = [start];
  while (queue.length) {
    const [c, r] = queue.pop() ?? start;
    for (const [nc, nr] of hexNeighborsIn(map, c, r)) {
      const k = key(nc, nr);
      if (!seen.has(k) && free(nc, nr)) {
        seen.add(k);
        queue.push([nc, nr]);
      }
    }
  }
  if (seen.size !== totalFree)
    return false;
  if (map.theme === "neige") {
    const vehicleFree = (c, r) => cellExistsInMap(map, c, r) && !vehicleBlocked.has(key(c, r)) && !baseKeys.has(key(c, r));
    let totalVehicleFree = 0;
    for (let c = 0;c < cols; c++)
      for (let r = 0;r < rows; r++)
        if (vehicleFree(c, r))
          totalVehicleFree++;
    if (!vehicleFree(start[0], start[1]))
      return false;
    const vehicleSeen = new Set([key(start[0], start[1])]);
    const vehicleQueue = [start];
    while (vehicleQueue.length) {
      const [c, r] = vehicleQueue.pop() ?? start;
      for (const [nc, nr] of hexNeighborsIn(map, c, r)) {
        const k = key(nc, nr);
        if (!vehicleSeen.has(k) && vehicleFree(nc, nr)) {
          vehicleSeen.add(k);
          vehicleQueue.push([nc, nr]);
        }
      }
    }
    if (vehicleSeen.size !== totalVehicleFree)
      return false;
  }
  for (let p = 0;p < 2; p++) {
    for (let i = 0;i < spawnCols; i++) {
      const c = p === 0 ? i : cols - 1 - i;
      for (let r = 0;r < rows; r++) {
        if (baseKeys.has(key(c, r)) || !cellExistsInMap(map, c, r))
          continue;
        if (!free(c, r) || !seen.has(key(c, r)))
          return false;
      }
    }
    const base = bases[p];
    if (!base)
      return false;
    if (!hexNeighborsIn(map, base[0], base[1]).some(([c, r]) => seen.has(key(c, r))))
      return false;
  }
  const count = (type) => elements.filter((e) => e.type === type).length;
  if (map.theme === "desert") {
    if (count("foret") > 0 || count("riviere") > 0 || count("canyon") < 4)
      return false;
  } else if (map.theme === "ville") {
    if (count("foret") > 0 || count("maison") < 4)
      return false;
  } else {
    if (count("foret") < 4)
      return false;
    const cells = mapCells(map).length;
    if (map.theme === "montagne" && count("rocher") < Math.ceil(cells * 0.25))
      return false;
    if (map.theme === "tropicale" && count("foret") < Math.ceil(cells * 0.2))
      return false;
    if (map.theme === "marecage" && (count("rocher") > 0 || count("barbeles") > 0 || count("boue") < Math.ceil(cells * 0.15)))
      return false;
    if (map.theme === "neige" && elements.some((e) => e.type === "riviere" && e.blocks))
      return false;
  }
  return true;
}
function themedFallbackMap(base, theme, shape = "rectangle") {
  const shaped = { ...base, shape };
  const elements = base.elements.filter((e) => cellExistsInMap(shaped, e.col, e.row)).map((e) => {
    let type = e.type;
    if (theme === "desert")
      type = type === "riviere" ? "canyon" : type === "foret" ? "cratere" : type;
    else if (theme === "ville" && type === "foret")
      type = "maison";
    else if (theme === "marecage" && type === "rocher")
      type = "ruines";
    else if (theme === "marecage" && type === "barbeles")
      type = "boue";
    return { col: e.col, row: e.row, type, ...elementFlags(type, theme) };
  });
  const map = { ...base, elements, theme, shape };
  const cells = mapCells(map).length;
  const occupied = new Set(elements.map((e) => key(e.col, e.row)));
  for (const [c, r] of base.bases)
    occupied.add(key(c, r));
  const addPair = (type, c, r) => {
    const rc = base.cols - 1 - c;
    const rr = base.rows - 1 - r;
    if (c === rc && r === rr)
      return false;
    if (!cellExistsInMap(map, c, r) || !cellExistsInMap(map, rc, rr))
      return false;
    if (occupied.has(key(c, r)) || occupied.has(key(rc, rr)))
      return false;
    elements.push({ col: c, row: r, type, ...elementFlags(type, theme) });
    elements.push({ col: rc, row: rr, type, ...elementFlags(type, theme) });
    occupied.add(key(c, r));
    occupied.add(key(rc, rr));
    return true;
  };
  if (theme === "marecage") {
    const target = Math.ceil(cells * 0.15);
    for (let r = 0;r < base.rows && elements.filter((e) => e.type === "boue").length < target; r++)
      for (let c = base.spawnCols;c < base.cols - base.spawnCols; c++)
        if (elements.filter((e) => e.type === "boue").length < target)
          addPair("boue", c, r);
  }
  if (theme === "tropicale") {
    const kept = elements.filter((e) => e.type === "riviere" || e.type === "pont" || e.type === "foret" || e.type === "caisses" || e.type === "tranchee");
    elements.length = 0;
    elements.push(...kept);
    occupied.clear();
    for (const e of elements)
      occupied.add(key(e.col, e.row));
    for (const [c, r] of base.bases)
      occupied.add(key(c, r));
    const target = Math.ceil(cells * 0.2);
    for (let r = 0;r < base.rows && elements.filter((e) => e.type === "foret").length < target; r++)
      for (let c = base.spawnCols;c < base.cols - base.spawnCols; c++)
        if (elements.filter((e) => e.type === "foret").length < target)
          addPair("foret", c, r);
  }
  if (theme === "montagne") {
    map.elements = elements.filter((e) => e.type === "riviere" || e.type === "pont" || e.type === "foret");
    const kept = new Set(map.elements.map((e) => key(e.col, e.row)));
    for (const [c, r] of base.bases)
      kept.add(key(c, r));
    const target = Math.ceil(cells * 0.25);
    const band = base.rows >= 11 ? 2 : 1;
    const edgeRows = [...Array(band + 1).keys()].flatMap((i) => [i, base.rows - 1 - i]);
    const tryAddConnected = (c, r) => {
      const rc = base.cols - 1 - c;
      const rr = base.rows - 1 - r;
      if (c === rc && r === rr || kept.has(key(c, r)) || kept.has(key(rc, rr)))
        return;
      if (!cellExistsInMap(map, c, r) || !cellExistsInMap(map, rc, rr))
        return;
      const before = map.elements.length;
      map.elements.push({ col: c, row: r, type: "rocher", ...elementFlags("rocher", theme) });
      map.elements.push({ col: rc, row: rr, type: "rocher", ...elementFlags("rocher", theme) });
      if (validateGeneratedMap({ ...map, theme: "vallee", elements: [...map.elements] })) {
        kept.add(key(c, r));
        kept.add(key(rc, rr));
      } else {
        map.elements.length = before;
      }
    };
    for (const r of edgeRows)
      for (let c = base.spawnCols;c < base.cols - base.spawnCols; c++)
        if (map.elements.filter((e) => e.type === "rocher").length < target)
          tryAddConnected(c, r);
    for (let r = 0;r < base.rows; r++)
      for (let c = base.spawnCols;c < base.cols - base.spawnCols; c++)
        if (map.elements.filter((e) => e.type === "rocher").length < target)
          tryAddConnected(c, r);
  }
  return map;
}
function generateRandomMap(size, previousTheme, shapeChoice = "aleatoire", previousShape) {
  const base = MAPS[size];
  const { cols, rows, spawnCols } = base;
  const themePool = MAP_THEMES.filter((t) => t !== previousTheme);
  const theme = themePool[Math.floor(Math.random() * themePool.length)] ?? "vallee";
  const shapePool = MAP_SHAPES.filter((sh) => sh !== previousShape);
  const shape = shapeChoice !== "aleatoire" ? shapeChoice : shapePool[Math.floor(Math.random() * shapePool.length)] ?? "rectangle";
  const shaped = { ...base, shape };
  const exists = (c, r) => cellExistsInMap(shaped, c, r);
  const elementPairs = themeElementPairs(size, theme, mapCells(shaped).length);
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
      if (exists(c, r))
        river.add(key(c, r));
      const [rc, rr] = rot(c, r);
      if (exists(rc, rr))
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
      elements.push({ col: c, row: r, type, ...elementFlags(type, theme) });
      occupied.add(key(c, r));
    };
    for (const k of river) {
      const [c, r] = k.split(",").map(Number);
      if (c === undefined || r === undefined)
        continue;
      addElement(bridgeCells.has(k) ? "pont" : theme === "desert" ? "canyon" : "riviere", c, r);
    }
    const nearBridge = (c, r) => hexNeighborsIn(shaped, c, r).some(([nc, nr]) => bridgeCells.has(key(nc, nr)));
    const cellCandidates = [];
    const borderCandidates = [];
    for (let c = spawnCols;c <= cols - 1 - spawnCols; c++)
      for (let r = 0;r < rows; r++) {
        if (!exists(c, r))
          continue;
        const [rc, rr] = rot(c, r);
        if (c === rc && r === rr)
          continue;
        cellCandidates.push([c, r]);
        const band = rows >= 11 ? 2 : 1;
        if (r <= band || r >= rows - 1 - band || hexNeighborsRaw(cols, rows, c, r).length < 6 || hexNeighborsIn(shaped, c, r).length < hexNeighborsRaw(cols, rows, c, r).length)
          borderCandidates.push([c, r]);
      }
    let placementOk = true;
    for (const [type, pairs] of Object.entries(elementPairs)) {
      if (pairs <= 0)
        continue;
      const guaranteed = theme === "montagne" && type === "rocher" || theme === "marecage" && type === "boue" || theme === "tropicale" && type === "foret";
      const wanted = guaranteed ? pairs : Math.max(type === "foret" || type === "maison" ? 2 : 1, pairs + rand(3) - 1);
      for (let i = 0;i < wanted; i++) {
        let placed = false;
        for (let t = 0;t < 120 && !placed; t++) {
          const startCell = pick(cellCandidates) ?? [spawnCols, 0];
          let c = startCell[0];
          let r = startCell[1];
          if (theme === "montagne" && type === "rocher" && Math.random() < 0.85) {
            const edge = pick(borderCandidates);
            if (edge)
              [c, r] = edge;
          }
          if ((type === "foret" || type === "maison") && Math.random() < 0.4) {
            const forests = elements.filter((e) => e.type === type);
            const anchor = pick(forests);
            if (anchor) {
              const n = pick(hexNeighborsIn(shaped, anchor.col, anchor.row));
              if (n)
                [c, r] = n;
            }
          }
          const [rc, rr] = rot(c, r);
          if (c === rc && r === rr)
            continue;
          if (c < spawnCols || c > cols - 1 - spawnCols)
            continue;
          if (!exists(c, r) || !exists(rc, rr))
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
    const map = { cols, rows, spawnCols, elements, bases: base.bases, theme, shape };
    if (validateGeneratedMap(map))
      return { map, orientation, bridges: elements.filter((e) => e.type === "pont").length, theme, shape };
  }
  const fallback = themedFallbackMap(base, theme, shape);
  for (let guard = 0;guard < 40 && !validateGeneratedMap(fallback); guard++) {
    const idx = fallback.elements.findIndex((e) => e.type === "rocher" || e.type === "ruines");
    if (idx < 0)
      break;
    const [removed] = fallback.elements.splice(idx, 1);
    if (removed) {
      const [rc, rr] = [cols - 1 - removed.col, rows - 1 - removed.row];
      const twin = fallback.elements.findIndex((e) => e.col === rc && e.row === rr && e.type === removed.type);
      if (twin >= 0)
        fallback.elements.splice(twin, 1);
    }
  }
  return { map: fallback, orientation: "verticale", bridges: fallback.elements.filter((e) => e.type === "pont").length, theme, shape };
}
var baseExplosiveBonus2 = (def) => hasSplashFalloff(def) ? 1 : 2;
var SIMPLE_VEHICLE_UNLOCK_ROUND = 4;
var FACTORY_UNLOCK_ROUND = 4;
var HEAVY_VEHICLE_UNLOCK_ROUND = 7;
var baseIncomeForRound = (round) => Math.min(45, 25 + 5 * Math.floor(Math.max(0, round - 1) / 2));
var DEATHMATCH_EMPTY_TURN_LIMIT = 3;
var SAPEUR_ID = "poseur-mines";
var SAPEUR_STOCK = { antiInfantry: 4, antiTank: 2, wire: 2 };
var SAPEUR_PRICES = { mine: 20, "mine-antichar": 30, barbeles: 30 };
var SIMPLE_VEHICLES = new Set(["jeep", "jeep-lourde", "ambulance", "camion-ravitaillement", "tank-leger", "drone-kamikaze"]);
var vehicleUnlockRound = (def) => SIMPLE_VEHICLES.has(def.id) ? SIMPLE_VEHICLE_UNLOCK_ROUND : HEAVY_VEHICLE_UNLOCK_ROUND;
var deployUnlockRound = (def) => def.id === "tank-foudre" ? 5 : def.id === "usine" ? FACTORY_UNLOCK_ROUND : def.kind === "vehicule" ? vehicleUnlockRound(def) : null;
var isDeployLocked = (def, round) => {
  const unlock = deployUnlockRound(def);
  return unlock !== null && round < unlock;
};
var WEATHER_INFO = {
  clair: { label: "☀️ Temps clair", desc: "Aucun effet." },
  pluie: { label: "\uD83C\uDF27️ Pluie", desc: "Déplacement au sol −1 (min 1). Vol non gêné." },
  nuit: { label: "\uD83C\uDF19 Nuit", desc: "Éclairage \uD83D\uDD26 −1 (min 1)." },
  brouillard: { label: "\uD83C\uDF2B️ Brouillard", desc: "Tir direct et grenade \uD83C\uDFAF −1 (min 1). Mortier \uD83C\uDFAF5, 50 % de dévier." },
  tempete: { label: "⛈️ Tempête tropicale", desc: "Déplacement −1 pour tous, vol compris (min 1). Tir \uD83C\uDFAF −1. Mortier : 50 % de dévier." },
  "tempete-sable": { label: "\uD83C\uDFDC️ Tempête de sable", desc: "\uD83D\uDD26 −1, tir \uD83C\uDFAF −1 (min 1). Mortier : 50 % de dévier." },
  "tempete-neige": { label: "\uD83C\uDF28️ Tempête de neige", desc: "\uD83D\uDD26 −1, déplacement au sol −1 (min 1). Mortier : 50 % de dévier." },
  canicule: { label: "\uD83E\uDD75 Canicule extrême", desc: "Mirages : 4 fausses troupes ennemies par joueur, visibles même dans le brouillard et ciblables — tirer dessus les dissipe. Les vrais ennemis tremblent aussi dans la chaleur." },
  blizzard: { label: "❄️ Blizzard", desc: "Véhicules immobiles, vol compris. \uD83D\uDD26 −1. Mortier : 50 % de dévier." },
  eboulement: { label: "\uD83E\uDEA8 Éboulement", desc: "Chaque round, chaque pic rocheux fait tomber des rochers sur 2 cases voisines au hasard : −½❤️ aux unités au sol touchées (max −1❤️ par unité et par round). Bases et volants épargnés." },
  inondation: { label: "\uD83C\uDF0A Inondation", desc: "Déplacement au sol −1 (min 1). Chaque case d'eau d'origine inonde 2 cases voisines, ponts immergés, le temps de la crue." },
  bombardement: { label: "\uD83D\uDCA5 Bombardement", desc: "À chaque tour, 6 bombes comme des tirs de mortier (visibles même dans le brouillard) : −½❤️ aux unités au sol, maison touchée = ruines \uD83C\uDFDA️. Bases et volants épargnés." }
};
var WEATHER_POOLS = {
  vallee: [["pluie", 3], ["nuit", 3], ["brouillard", 3]],
  desert: [["tempete-sable", 4], ["canicule", 3], ["nuit", 2], ["brouillard", 1]],
  ville: [["bombardement", 3], ["pluie", 2], ["nuit", 2], ["brouillard", 2]],
  montagne: [["eboulement", 3], ["brouillard", 3], ["pluie", 2], ["nuit", 2]],
  neige: [["blizzard", 3], ["tempete-neige", 3], ["nuit", 2], ["brouillard", 2]],
  tropicale: [["pluie", 6], ["tempete", 2], ["nuit", 1], ["brouillard", 1]],
  marecage: [["inondation", 3], ["pluie", 3], ["brouillard", 3], ["nuit", 1]]
};
function pickWeather(theme, previous) {
  const pool = WEATHER_POOLS[theme].filter(([kind]) => kind !== previous);
  const total = pool.reduce((n, [, w]) => n + w, 0);
  let roll = Math.random() * total;
  for (const [kind, w] of pool) {
    roll -= w;
    if (roll < 0)
      return kind;
  }
  return pool[pool.length - 1]?.[0] ?? "pluie";
}
var key = (c, r) => `${c},${r}`;
var mapOf = (room) => room.map ?? MAPS[room.mapSize ?? "moyen"];
var inMap = (room, c, r) => cellExistsInMap(mapOf(room), c, r);
var elementAt = (room, c, r) => mapOf(room).elements.find((e) => e.col === c && e.row === r);
var isBlocking = (room, c, r) => !!elementAt(room, c, r)?.blocks;
var isCover = (room, c, r) => !!elementAt(room, c, r)?.cover;
var isWire = (room, c, r) => elementAt(room, c, r)?.type === "barbeles";
var isMud = (room, c, r) => elementAt(room, c, r)?.type === "boue";
var isHouseCell = (room, c, r) => {
  const type = elementAt(room, c, r)?.type;
  return type === "maison" || type === "bunker";
};
var isRuinsCell = (room, c, r) => elementAt(room, c, r)?.type === "ruines";
var isWaterCell = (room, c, r) => elementAt(room, c, r)?.type === "riviere" && mapOf(room).theme !== "neige";
var isFrozenWaterCell = (room, c, r) => elementAt(room, c, r)?.type === "riviere" && mapOf(room).theme === "neige";
var isEliteInWater = (room, unit) => unit.cardId === "soldat-elite" && isWaterCell(room, unit.col, unit.row);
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
      if (inMap(room, c, r) && !isBlocking(room, c, r) && !(m.bases[player]?.[0] === c && m.bases[player]?.[1] === r))
        cells.push([c, r]);
  return cells;
}
var weatherOf = (room) => room.weatherKind ?? "clair";
var VISION_DOWN = ["nuit", "tempete-sable", "tempete-neige", "blizzard"];
var effectiveVision = (room, def, bonus = 0) => {
  const base = (def?.vision ?? 2) + bonus;
  return VISION_DOWN.includes(weatherOf(room)) ? Math.max(1, base - 1) : base;
};
var unitVisionRadius = (room, unit) => isEliteInWater(room, unit) ? 1 : effectiveVision(room, unitDef(unit), unit.cardId === "tank-leger" && unit.binoculars ? 1 : 0);
var effectiveMove = (room, def, speedBonus = 0) => {
  const base = (def?.move ?? 1) + Math.min(1, Math.max(0, speedBonus));
  const weather = weatherOf(room);
  if (base === 0)
    return base;
  if (weather === "blizzard" && def?.kind === "vehicule")
    return 0;
  if (weather === "tempete")
    return Math.max(1, base - 1);
  if (weather !== "pluie" && weather !== "tempete-neige" && weather !== "inondation")
    return base;
  if (def && FLYING_IDS.has(def.id))
    return base;
  return Math.max(1, base - 1);
};
var effectiveRange = (room, def, kind) => {
  const base = kind === "grenade" ? def.abilityRange ?? def.range : kind === "mine" || kind === "mine-antichar" || kind === "barbeles" || kind === "desamorcer" ? 1 : kind === "soin" || kind === "vitesse" ? def.supportRange ?? def.range : def.range;
  const weather = weatherOf(room);
  if (weather !== "brouillard" && weather !== "tempete" && weather !== "tempete-sable")
    return base;
  if (def.id === "mortier" && kind === "normale")
    return base;
  if (kind === "soin" || kind === "mine" || kind === "mine-antichar" || kind === "barbeles" || kind === "desamorcer" || kind === "boost" || kind === "vitesse")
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
    throw new Error("\uD83D\uDE99 Tu as déjà fait monter ou descendre un soldat de la voiture blindée ce tour : une seule fois par tour (monter OU descendre, pas les deux). Réessaie au prochain tour.");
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
var otherFaction = (f) => f === "bleu" ? "gris" : "bleu";
var factionLabel = (f) => f === "bleu" ? "\uD83D\uDD35 les Bleus" : "⚪ les Gris";
var RPS_LABEL = { pierre: "✊ pierre", feuille: "✋ feuille", ciseau: "✌️ ciseau" };
var rpsWinner = (a, b) => a === b ? null : a === "pierre" && b === "ciseau" || a === "feuille" && b === "pierre" || a === "ciseau" && b === "feuille" ? 0 : 1;
var freshRps = () => ({ choices: [null, null], winner: null, done: false, round: 1, lastChoices: null, lastWinner: null });
var mineKindOf = (m) => m.kind ?? "anti-infanterie";
var mineDetectedBySapeur = (room, viewer, mine) => mine.owner !== viewer && room.units.some((u) => u.owner === viewer && u.cardId === SAPEUR_ID && u.hp2 > 0 && !isEmbarked(u) && hexDist([u.col, u.row], [mine.col, mine.row]) <= 1);
var knownEnemyMineAt = (room, viewer, c, r) => (room.mines ?? []).some((m) => m.owner !== viewer && m.col === c && m.row === r && (!!m.spotted || mineDetectedBySapeur(room, viewer, m)));
var sapeurStockInit = (cardId) => cardId === SAPEUR_ID ? { minesAntiInfantry: SAPEUR_STOCK.antiInfantry, minesAntiTank: SAPEUR_STOCK.antiTank, wireStock: SAPEUR_STOCK.wire } : { minesAntiInfantry: 0, minesAntiTank: 0, wireStock: 0 };
function newPlayer(name, tokenHash, deviceHash = null, identityHash = null) {
  return { name, tokenHash, deviceHash, identityHash, deck: [], ready: false, coins: 100, hand: [], drawPile: [], drawRefillUsed: false, turnsStarted: 0, emptyTurns: 0 };
}
var factionsOf = (room) => room.factions && room.factions[0] !== room.factions[1] ? room.factions : ["bleu", "gris"];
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
async function seatIdentityHash(ctx) {
  const viewer = ctx.viewer;
  if (!viewer)
    return null;
  let identity = null;
  if (viewer.source === "peer")
    identity = `peer:${viewer.museId}`;
  else if (viewer.source === "local")
    identity = viewer.onBehalfOf ? `peer:${viewer.onBehalfOf.museId}` : viewer.isOwner ? `owner:${viewer.ownerUserId}` : `local:${viewer.userId}`;
  else if (viewer.isOwner)
    identity = "owner:shared-link";
  if (!identity)
    return null;
  return hashToken(`mate-of-war-seat:${identity}`);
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
async function resolveDevMode(ctx, deviceHash) {
  const external = await ctx.executePrivileged(privileged.externalLeaderboard, {
    operation: "devAccess",
    deviceHash
  });
  if (external.operation !== "devAccess")
    return false;
  if (!external.configured)
    return true;
  if (external.error)
    return false;
  return external.devMode;
}
async function ensureLeaderboardPlayer(ctx, deviceHash, rawName) {
  const devMode = await resolveDevMode(ctx, deviceHash);
  const name = rawName.trim().slice(0, 20) || "Joueur";
  const external = await ctx.executePrivileged(privileged.externalLeaderboard, {
    operation: "ensure",
    deviceHash,
    name
  });
  if (external.error)
    throw new Error(external.error);
  if (external.configured)
    return devMode;
  const db = ctx.db();
  const now = Date.now();
  await db.insert(schema.leaderboardPlayers).values({ deviceHash, name, createdAt: now, updatedAt: now }).onConflictDoNothing();
  await db.update(schema.leaderboardPlayers).set({ name, updatedAt: now }).where(eq(schema.leaderboardPlayers.deviceHash, deviceHash));
  return devMode;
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
  if (room.story)
    return;
  if (!room.solo) {
    const [a, b] = room.players;
    if (a?.identityHash && b?.identityHash && a.identityHash === b.identityHash)
      return;
  }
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
var coveredDamage2 = (room, col, row, dmg2, targetCardId) => dmg2 <= 0 ? 0 : targetCardId !== undefined && FLYING_IDS.has(targetCardId) ? dmg2 : elementAt(room, col, row)?.type === "bunker" ? Math.max(1, dmg2 - 2) : isCover(room, col, row) ? Math.max(1, dmg2 - 1) : dmg2;
var isArmored = (def) => !!def && (def.kind === "vehicule" && def.id !== "drone" && def.id !== "drone-kamikaze" && def.id !== "camion-ravitaillement" && def.id !== "ambulance" || def.id === "usine");
var hasAntiArmorBonus = (def) => !!def && (!!def.antiArmorBonus || def.id === "tank-leger" || def.id === "char-moyen" || def.id === "tank-lourd" || def.id === "tank-foudre" || def.id === "tank-foudre-mk2");
var coordinationAlly = (room, unit) => unit.cardId !== "char-moyen" ? undefined : room.units.find((u) => u.owner === unit.owner && u.uid !== unit.uid && u.cardId === "char-moyen" && u.hp2 > 0 && !isEmbarked(u) && hexDist([u.col, u.row], [unit.col, unit.row]) <= 2);
var isCoverShot = (room, unit, col, row) => {
  const ally = coordinationAlly(room, unit);
  return !!ally && hexDist([ally.col, ally.row], [col, row]) <= 1;
};
function markAttacked(room, unit) {
  if (unit.cardId !== "tank-leger")
    return;
  unit.hitSinceIdle = true;
  if (unit.binoculars) {
    unit.binoculars = false;
    pushLog(room, "\uD83D\uDD2D Tank léger attaqué : jumelles perdues.", { actor: unit.owner, col: unit.col, row: unit.row, privateTo: unit.owner });
  }
}
var isFoudre = (cardId) => cardId === "tank-foudre" || cardId === "tank-foudre-mk2";
var isFlying = (def) => !!def && FLYING_IDS.has(def.id);
var mortarImmune = (attacker, target) => attacker?.id === "mortier" && isFlying(target);
var hasSplashFalloff = (def) => !!def && (def.id === "lance-roquettes" || def.id === "mortier");
var explosiveAmount2 = (def, dmg2, isCenter) => hasSplashFalloff(def) && !isCenter ? Math.max(0, dmg2 - 1) : dmg2;
function armorDamage2(attacker, target, dmg2, explosive, dice, rollJeepBonus = false) {
  return armorCoreDamage2(attacker, isArmored(target), dmg2, explosive, dice, rollJeepBonus);
}
function armorCoreDamage2(attacker, armoredTarget, dmg2, explosive, dice, rollJeepBonus = false) {
  if (!armoredTarget || dmg2 <= 0)
    return { dmg2, armor: null, armorDelta2: 0, jeepBonus: null };
  if (explosive) {
    const bonus2 = hasSplashFalloff(attacker) ? 1 : 2;
    return { dmg2: dmg2 + bonus2, armor: "explosion", armorDelta2: bonus2, jeepBonus: null };
  }
  if (hasAntiArmorBonus(attacker))
    return { dmg2: dmg2 + 1, armor: "anti-blindé", armorDelta2: 1, jeepBonus: null };
  if (attacker.id === "jeep" && rollJeepBonus) {
    const won = Math.random() < 0.5;
    return won ? { dmg2: dmg2 + 1, armor: "anti-blindé", armorDelta2: 1, jeepBonus: true } : { dmg2, armor: null, armorDelta2: 0, jeepBonus: false };
  }
  if (attacker.kind === "vehicule")
    return { dmg2, armor: null, armorDelta2: 0, jeepBonus: null };
  const after2 = Math.max(dice === 6 ? 1 : 0, dmg2 - 2);
  const armorDelta2 = dmg2 === 1 ? -1 : after2 - dmg2;
  return { dmg2: after2, armor: "blindage", armorDelta2, jeepBonus: null };
}
var armorHearts = (delta2) => Math.abs(delta2) === 1 ? "½" : hearts(Math.abs(delta2));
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
    room.story ??= null;
    room.factions = factionsOf(room);
    room.rps ??= null;
    if (room.rps) {
      room.rps.choices = [room.rps.choices?.[0] ?? null, room.rps.choices?.[1] ?? null];
      room.rps.lastChoices = room.rps.lastChoices ? [room.rps.lastChoices[0] ?? null, room.rps.lastChoices[1] ?? null] : null;
      room.rps.round ??= 1;
      if (room.phase !== "lobby")
        room.rps.done = true;
    }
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
      u.speedBonus ??= 0;
      u.binoculars ??= false;
      u.idleReady ??= false;
      u.hitSinceIdle ??= false;
      u.freshDeploy ??= false;
      u.immobilizedUntilSeq ??= null;
      u.visionMode ??= false;
      if (u.cardId === SAPEUR_ID) {
        u.minesAntiInfantry ??= SAPEUR_STOCK.antiInfantry;
        u.minesAntiTank ??= SAPEUR_STOCK.antiTank;
        u.wireStock ??= SAPEUR_STOCK.wire;
      }
      if (u.cardId === "tank-leger")
        u.hp2 = Math.min(u.hp2, 10);
    }
    const baseCaps = room.story?.baseMaxHp2 ?? [BASE_HP2, BASE_HP2];
    room.baseHp2 = [
      Math.min(room.baseHp2[0] ?? BASE_HP2, baseCaps[0] ?? BASE_HP2),
      Math.min(room.baseHp2[1] ?? BASE_HP2, baseCaps[1] ?? BASE_HP2)
    ];
    room.mines ??= [];
    for (const m of room.mines)
      m.kind ??= "anti-infanterie";
    if (room.story?.kind === "convoi") {
      for (const m of room.mines)
        if (m.spotted) {
          m.spotted = false;
          m.anyTarget = true;
        }
    }
    room.nextMineId ??= 1;
    room.weatherKind ??= "clair";
    room.weatherUntilRound ??= 2;
    room.mirages ??= [];
    room.mirages = room.mirages.flatMap((m) => {
      const cardId = m.cardId === "soldat" ? "soldat-premier-regiment" : m.cardId === "mitrailleuse" ? "mitrailleur" : m.cardId;
      const def = cardById(cardId);
      if (!def || def.storyOnly || def.kind === "batiment" || def.kind === "soin")
        return [];
      if (typeof m.viewer === "number")
        return [{ ...m, cardId }];
      return [{ col: m.col, row: m.row, cardId, viewer: 0 }, { col: m.col, row: m.row, cardId, viewer: 1 }];
    });
    room.floodCells ??= [];
    if (room.map) {
      const theme = room.map.theme ?? "vallee";
      for (const e of room.map.elements) {
        if (theme === "ville" && e.type === "foret")
          e.type = "maison";
        else if (theme === "desert" && e.type === "riviere")
          e.type = "canyon";
        else if (theme === "desert" && e.type === "foret")
          e.type = "cratere";
        else if (theme === "marecage" && e.type === "rocher")
          e.type = "ruines";
        else if (theme === "marecage" && e.type === "barbeles")
          e.type = "boue";
        Object.assign(e, elementFlags(e.type, theme));
      }
    }
    delete room.mission;
    room.rematchVotes ??= [];
    room.gameNumber ??= 0;
    room.replay ??= null;
    if (room.replay && !Array.isArray(room.replay.frames))
      room.replay = null;
    if (room.replay)
      for (const f of room.replay.frames)
        for (const u of f.units) {
          u.speedBonus ??= false;
          u.inWater ??= false;
          u.binoculars ??= false;
        }
    room.jeepTransportUsedTurn ??= room.units.some((u) => u.owner === room.turn && u.transportTurn === jeepTransportTurnKey(room, room.turn)) ? jeepTransportTurnKey(room, room.turn) : null;
    normalizeTransport(room);
    return room;
  } catch {
    return null;
  }
}
async function saveRoom(ctx, room, notify = true, bumpVersion = true) {
  captureReplayFrame(room);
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
    pushLog(room, "⏸️ Partie solo en pause : l'IA attend ton retour. Ta session est conservée, aucune limite de temps.");
  return true;
}
function soloResume(room, now, log = true) {
  if (!room.solo || !room.soloPausedAt)
    return false;
  const pausedFor = Math.max(0, now - room.soloPausedAt);
  room.soloPausedAt = null;
  if (log && pausedFor >= 1000)
    pushLog(room, `▶️ Partie reprise après ${Math.round(pausedFor / 1000)} s d'absence : rien n'est perdu, aucune limite de temps.`);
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
    throw new Error("Salon introuvable. Vérifie le code.");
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
function pushEvent(room, kind, text, dice, cell, actor = null, dmg2 = null, victim = null, privateTo = null) {
  room.lastEvent = {
    id: room.nextEventId++,
    actor,
    kind,
    dice,
    dmg2,
    col: cell ? cell[0] : null,
    row: cell ? cell[1] : null,
    text,
    victim,
    privateTo
  };
}
function pushFx(room, fx) {
  room.nextFxId ??= 1;
  const event = { ...fx, id: room.nextFxId++ };
  room.lastFx = event;
  room.fxHistory = [...(room.fxHistory ?? []).slice(-23), event];
}
var REPLAY_MAX_FRAMES = 1400;
function latestReplayCaption(room) {
  for (let i = room.log.length - 1;i >= 0; i--) {
    const entry = room.log[i];
    const text = typeof entry === "string" ? entry : entry?.text;
    if (!text)
      continue;
    if (text.startsWith("⏸️ Partie solo en pause") || text.startsWith("▶️ Partie reprise"))
      continue;
    return text;
  }
  return "⚔️ Mate of War";
}
function captureReplayFrame(room) {
  if (room.phase === "lobby")
    return;
  const gameNumber = room.gameNumber ?? 0;
  if (!room.replay || room.replay.gameNumber !== gameNumber) {
    room.replay = {
      gameNumber,
      startedAt: Date.now(),
      complete: room.phase === "jeu" && room.turnNumber === 1 && room.turn === 0 && room.units.length === 0 && (room.mines ?? []).length === 0,
      sampled: false,
      lastEventId: 0,
      lastFxId: 0,
      frames: []
    };
  }
  const replay = room.replay;
  replay.lastEventId ??= Math.max(0, ...replay.frames.map((f) => f.event?.id ?? 0));
  replay.lastFxId ??= Math.max(0, ...replay.frames.map((f) => f.fx?.id ?? 0));
  const prev = replay.frames[replay.frames.length - 1];
  const event = room.lastEvent && room.lastEvent.id > replay.lastEventId ? { ...room.lastEvent } : null;
  const fx = room.lastFx && room.lastFx.id > replay.lastFxId ? { ...room.lastFx, hits: room.lastFx.hits.map((h) => ({ ...h })) } : null;
  let caption;
  if (!prev) {
    caption = replay.complete ? `⚔️ Début de la partie — ${room.players[0]?.name ?? "Joueur 1"} contre ${room.players[1]?.name ?? "Joueur 2"}` : "\uD83C\uDFAC Reprise de l'enregistrement en cours de partie";
  } else if (room.phase === "fini" && prev.phase !== "fini") {
    caption = room.winReason || "\uD83C\uDFC1 Partie terminée";
  } else if (event && (event.kind === "de" || event.kind === "explosion" || fx?.type === "soin" || fx?.type === "fin-tour")) {
    caption = event.text;
  } else {
    caption = latestReplayCaption(room);
  }
  const frame = {
    seq: (prev?.seq ?? -1) + 1,
    at: Date.now(),
    round: room.turnNumber,
    turn: room.turn,
    phase: room.phase,
    winner: room.winner,
    weather: weatherOf(room),
    baseHp2: [room.baseHp2[0] ?? BASE_HP2, room.baseHp2[1] ?? BASE_HP2],
    coins: [room.players[0]?.coins ?? 0, room.players[1]?.coins ?? 0],
    units: room.units.filter((u) => !isEmbarked(u)).map((u) => {
      const passenger = passengerOf(room, u);
      return {
        uid: u.uid,
        owner: u.owner,
        cardId: u.cardId,
        col: u.col,
        row: u.row,
        hp2: Math.max(0, u.hp2),
        maxHp2: (cardById(u.cardId)?.hp ?? 1) * 2,
        passengerCardId: passenger?.cardId ?? null,
        boosted: isBoosted(room, u),
        inForest: isSoldierDef(cardById(u.cardId)) && isForestCell(room, u.col, u.row),
        speedBonus: (u.speedBonus ?? 0) > 0,
        inWater: isEliteInWater(room, u),
        binoculars: !!u.binoculars,
        visionMode: !!u.visionMode
      };
    }).sort((a, b) => a.row - b.row || a.col - b.col || a.uid - b.uid),
    mines: (room.mines ?? []).map((m) => ({ owner: m.owner, col: m.col, row: m.row, kind: mineKindOf(m) })),
    caption: caption.slice(0, 260),
    event,
    fx
  };
  if (prev) {
    if (prev.phase === "fini" && frame.phase === "fini" && JSON.stringify(prev.units) === JSON.stringify(frame.units) && JSON.stringify(prev.baseHp2) === JSON.stringify(frame.baseHp2))
      return;
    const signature = (f) => JSON.stringify({ ...f, seq: 0, at: 0 });
    if (signature(prev) === signature(frame))
      return;
  }
  replay.frames.push(frame);
  if (event)
    replay.lastEventId = Math.max(replay.lastEventId ?? 0, event.id);
  if (fx)
    replay.lastFxId = Math.max(replay.lastFxId ?? 0, fx.id);
  if (replay.frames.length > REPLAY_MAX_FRAMES) {
    const lastIndex = replay.frames.length - 1;
    replay.frames = replay.frames.filter((_, i) => i % 2 === 0 || i === lastIndex);
    replay.sampled = true;
  }
}
var FOREST_SPOTTERS = new Set(["drone", "helicoptere", "eclaireur"]);
var isForestCell = (room, c, r) => {
  const type = elementAt(room, c, r)?.type;
  return type === "foret" || type === "maison" || type === "bunker";
};
function forestRevealedTo(room, c, r, viewer) {
  return room.units.some((u) => {
    if (u.owner !== viewer || isEmbarked(u))
      return false;
    const d = hexDist([u.col, u.row], [c, r]);
    return d <= 1 || FOREST_SPOTTERS.has(u.cardId) && d <= unitVisionRadius(room, u);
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
  if (unit.storyTag === "otage" && viewer === 1 && !isEmbarked(unit) && isForestCell(room, unit.col, unit.row) && !isForestShotRevealed(room, unit))
    return true;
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
  if (room.story?.kind === "pont" && me === 0) {
    for (const e of m.elements) {
      if (e.type !== "pont")
        continue;
      add(e.col, e.row);
      for (const [nc, nr] of neighbors(room, e.col, e.row))
        add(nc, nr);
    }
  }
  if (room.story && me === 0) {
    for (const u of room.units)
      if (u.storyTag === "prototype" || u.storyTag === "foudre")
        add(u.col, u.row);
    for (const z of room.story.zones ?? []) {
      add(z.col, z.row);
      for (const [nc, nr] of neighbors(room, z.col, z.row))
        add(nc, nr);
    }
  }
  for (const u of room.units) {
    if (u.owner !== me || isEmbarked(u))
      continue;
    const radius = unitVisionRadius(room, u);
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
  if (fx.privateTo !== null && fx.privateTo !== undefined && fx.privateTo !== me)
    return null;
  if (fx.type === "fin-tour")
    return { ...fx, note: null };
  if (fx.weather) {
    return {
      ...fx,
      note: null,
      hits: fx.hits.filter((h) => h.owner === me || h.revealed || visibleSet.has(key(h.col, h.row)) && !soldierHiddenInForestAt(room, h.owner, h.cardId, h.col, h.row, me))
    };
  }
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
function storyProgress(room) {
  if (!room.story)
    return null;
  const tagged = (tag) => room.units.find((u) => u.storyTag === tag && u.hp2 > 0);
  const heartsTxt = (hp2) => (hp2 / 2).toString().replace(".", ",");
  switch (room.story.kind) {
    case "pont":
      return tagged("elite-gris") ? "\uD83C\uDFAF Élite gris encore debout sur le pont" : "✅ Élite gris tombé : mets une unité sur le pont !";
    case "convoi": {
      const trucks = room.units.filter((u) => u.storyTag === "convoi" && u.hp2 > 0);
      const arrived = trucks.filter((u) => u.col < mapOf(room).spawnCols).length;
      return `\uD83D\uDE9A Camions rentrés : ${arrived}/2 (les deux obligatoires)`;
    }
    case "prototype": {
      const alive = room.units.filter((u) => u.storyTag === "prototype" && u.hp2 > 0);
      const total = room.story.tanksTotal ?? 1;
      if (total <= 1)
        return alive[0] ? `⚡ Tank Foudre : ${heartsTxt(alive[0].hp2)}/5❤️` : "⚡ Prototype détruit !";
      const destroyed = total - alive.length - (room.story.reinforcementArrived ? 0 : 1);
      const lives = alive.map((u) => `${heartsTxt(u.hp2)}❤️`).join(" + ");
      const next = room.story.reinforcementArrived ? "" : room.story.reinforcementRound ? ` · ⚡ 3e arrive au round ${room.story.reinforcementRound}` : " · ⚡ 3e pas encore arrivé";
      return `⚡ Tanks Foudre détruits : ${destroyed}/${total}${alive.length ? ` · en vie : ${lives}` : ""}${next}`;
    }
    case "laboratoire":
      return (room.story.phase ?? 0) === 0 ? "\uD83D\uDD2C Phase 1/2 : amène Lynx sur une case \uD83D\uDD2C du laboratoire" : "\uD83D\uDD2C Phase 2/2 : plans volés, ramène Lynx à l'ouest !";
    case "forteresse": {
      const boss = tagged("foudre");
      return `\uD83C\uDFF0 Forteresse grise : ${heartsTxt(Math.max(0, room.baseHp2[1] ?? 0))}/10❤️ · ⚡ Mk II : ${boss ? `${heartsTxt(boss.hp2)}/7❤️` : "détruit ✅"}`;
    }
    default:
      return null;
  }
}
function viewFor(room, me) {
  const visibleCells = visibleCellsFor(room, me);
  const visibleSet = new Set(visibleCells.map(([c, r]) => key(c, r)));
  return {
    code: room.code,
    version: room.version ?? 0,
    solo: !!room.solo,
    factions: factionsOf(room),
    rps: !room.solo && !room.story && room.rps ? {
      myChoice: room.rps.choices[me] ?? null,
      opponentChosen: room.players.length >= 2 ? !!room.rps.choices[me === 0 ? 1 : 0] : false,
      winner: room.rps.winner,
      done: room.rps.done,
      round: room.rps.round,
      lastChoices: room.rps.lastChoices,
      lastWinner: room.rps.lastWinner
    } : null,
    story: room.story ? { ...room.story, phase: room.story.phase ?? 0, zones: room.story.zones ?? [], baseMaxHp2: room.story.baseMaxHp2 ?? [BASE_HP2, BASE_HP2], progress: storyProgress(room) } : null,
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
    replay: {
      available: room.phase === "fini" && (room.replay?.frames.length ?? 0) > 0,
      frames: room.replay?.frames.length ?? 0,
      complete: !!room.replay?.complete,
      sampled: !!room.replay?.sampled
    },
    mines: (room.mines ?? []).filter((m) => m.owner === me || m.spotted || mineDetectedBySapeur(room, me, m)).map((m) => ({
      id: m.id,
      col: m.col,
      row: m.row,
      owner: m.owner,
      spotted: !!m.spotted,
      kind: mineKindOf(m),
      detected: mineDetectedBySapeur(room, me, m)
    })),
    mirages: weatherOf(room) === "canicule" ? (room.mirages ?? []).filter((m) => m.viewer === me && !room.units.some((u) => u.col === m.col && u.row === m.row && isUnitVisibleTo(room, u, me, visibleSet))).map((m) => ({ col: m.col, row: m.row, cardId: m.cardId })) : [],
    soloPaused: !!(room.solo && room.soloPausedAt && room.phase === "jeu"),
    serverNow: Date.now(),
    winner: room.winner,
    winReason: room.winReason,
    baseHp2: room.baseHp2,
    mapSize: room.mapSize ?? "moyen",
    mapTheme: mapOf(room).theme ?? "vallee",
    mapShape: mapOf(room).shape ?? "rectangle",
    mapShapeChoice: "aleatoire",
    cells: mapCells(mapOf(room)),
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
      const droneSeen = !mine && room.units.some((d) => d.owner === me && d.cardId === "drone" && hexDist([d.col, d.row], [u.col, u.row]) <= unitVisionRadius(room, d));
      return {
        uid: u.uid,
        owner: u.owner,
        cardId: u.cardId,
        col: u.col,
        row: u.row,
        inForest: isSoldierDef(def) && isForestCell(room, u.col, u.row),
        forestHidden: mine && isForestHiddenFrom(room, u, me === 0 ? 1 : 0),
        forestRevealed: isForestShotRevealed(room, u),
        hp2: mine || droneSeen || u.storyTag === "elite-gris" || u.storyTag === "prototype" || u.storyTag === "foudre" ? u.hp2 : null,
        maxHp2: mine || droneSeen || u.storyTag === "elite-gris" || u.storyTag === "prototype" || u.storyTag === "foudre" ? (def?.hp ?? 1) * 2 : null,
        moved: mine ? u.moved : false,
        attacked: mine ? u.attacked : false,
        attacksUsed: mine ? u.attacksUsed ?? 0 : null,
        grenadeCooldown: mine ? u.grenadeCooldown ?? 0 : null,
        healCooldown: mine ? u.healCooldown ?? 0 : null,
        abilityCooldown: mine ? u.abilityCooldown ?? 0 : null,
        sapeurStock: mine && u.cardId === SAPEUR_ID ? { antiInfantry: u.minesAntiInfantry ?? 0, antiTank: u.minesAntiTank ?? 0, wire: u.wireStock ?? 0 } : null,
        immobilized: u.immobilizedUntilSeq !== null && u.immobilizedUntilSeq !== undefined && u.immobilizedUntilSeq >= turnSeq(room),
        boosted: isBoosted(room, u),
        speedBonus: (u.speedBonus ?? 0) > 0,
        inWater: isEliteInWater(room, u),
        binoculars: !!u.binoculars,
        visionMode: !!u.visionMode,
        storyTag: u.storyTag ?? null,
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
          out.push("\uD83C\uDF2B️ 1 action ennemie dans le brouillard — détails cachés.");
        else if (hiddenRun > 1)
          out.push(`\uD83C\uDF2B️ ${hiddenRun} actions ennemies dans le brouillard — détails cachés.`);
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
      if (ev.privateTo !== null && ev.privateTo !== undefined && ev.privateTo !== me)
        return null;
      if (ev.col === null || ev.row === null)
        return ev;
      if (ev.actor !== null && ev.actor === me)
        return ev;
      if (ev.victim === me)
        return ev;
      if (ev.actor !== null && visibleSet.has(key(ev.col, ev.row)) && !cellForestHiddenFrom(room, ev.col, ev.row, me))
        return ev;
      return { ...ev, kind: "info", dice: null, dmg2: null, col: null, row: null, text: "\uD83C\uDF2B️ Action ennemie dans le brouillard." };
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
  privateTo: z.number().nullable().optional(),
  mineKind: z.enum(["anti-infanterie", "antichar"]).optional(),
  weather: z.enum(["eboulement", "bombardement"]).optional(),
  cells: z.array(z.object({
    fromCol: z.number(),
    fromRow: z.number(),
    col: z.number(),
    row: z.number()
  })).optional(),
  hits: z.array(z.object({
    col: z.number(),
    row: z.number(),
    dmg2: z.number(),
    died: z.boolean(),
    cardId: z.string(),
    owner: z.number(),
    armor: z.enum(["blindage", "anti-blindé", "explosion", "vol"]).nullable().optional(),
    armorDelta2: z.number().optional(),
    revealed: z.boolean().optional()
  })),
  note: z.string().nullable().optional()
});
var viewSchema = z.object({
  code: z.string(),
  version: z.number(),
  solo: z.boolean(),
  factions: z.tuple([z.enum(["bleu", "gris"]), z.enum(["bleu", "gris"])]),
  rps: z.object({
    myChoice: z.enum(["pierre", "feuille", "ciseau"]).nullable(),
    opponentChosen: z.boolean(),
    winner: z.number().nullable(),
    done: z.boolean(),
    round: z.number(),
    lastChoices: z.array(z.enum(["pierre", "feuille", "ciseau"]).nullable()).nullable(),
    lastWinner: z.number().nullable()
  }).nullable(),
  story: z.object({
    chapter: z.number(),
    kind: z.enum(["pont", "convoi", "prototype", "laboratoire", "forteresse", "otage"]),
    title: z.string(),
    objective: z.string(),
    detail: z.string(),
    roundLimit: z.number().nullable(),
    phase: z.number(),
    zones: z.array(z.object({ col: z.number(), row: z.number(), label: z.string() })),
    baseMaxHp2: z.tuple([z.number(), z.number()]),
    progress: z.string().nullable()
  }).nullable(),
  mode: z.enum(["mort", "destruction"]),
  phase: z.enum(["lobby", "jeu", "fini"]),
  me: z.number(),
  isHost: z.boolean(),
  turn: z.number(),
  turnNumber: z.number(),
  jeepTransportUsed: z.boolean(),
  weather: z.object({
    kind: z.enum(["clair", "pluie", "nuit", "brouillard", "tempete", "tempete-sable", "tempete-neige", "canicule", "blizzard", "eboulement", "inondation", "bombardement"]),
    label: z.string(),
    desc: z.string(),
    untilRound: z.number()
  }),
  rematchVotes: z.array(z.boolean()),
  gameNumber: z.number(),
  replay: z.object({
    available: z.boolean(),
    frames: z.number(),
    complete: z.boolean(),
    sampled: z.boolean()
  }),
  mines: z.array(z.object({ id: z.number(), col: z.number(), row: z.number(), owner: z.number(), spotted: z.boolean(), kind: z.enum(["anti-infanterie", "antichar"]), detected: z.boolean() })),
  mirages: z.array(z.object({ col: z.number(), row: z.number(), cardId: z.string() })),
  soloPaused: z.boolean(),
  serverNow: z.number(),
  winner: z.number().nullable(),
  winReason: z.string(),
  baseHp2: z.tuple([z.number(), z.number()]),
  mapSize: z.enum(["petit", "moyen", "grand", "bataille"]),
  mapTheme: z.enum(["vallee", "desert", "ville", "montagne", "neige", "tropicale", "marecage"]),
  mapShape: z.enum(["rectangle", "rond", "hexagone", "losange", "croix"]),
  mapShapeChoice: z.enum(["rectangle", "rond", "hexagone", "losange", "croix", "aleatoire"]),
  cells: z.array(z.tuple([z.number(), z.number()])),
  bases: z.array(z.tuple([z.number(), z.number()])),
  elements: z.array(z.object({
    col: z.number(),
    row: z.number(),
    type: z.enum(["foret", "maison", "bunker", "canyon", "rocher", "tranchee", "ruines", "riviere", "pont", "barbeles", "boue", "caisses", "cratere"]),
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
    supportRange: z.number().optional(),
    secondDamage2: z.tuple([z.number(), z.number(), z.number()]).nullable(),
    heal2: z.tuple([z.number(), z.number(), z.number()]).nullable(),
    maxCopies: z.number(),
    explosive: z.boolean(),
    explosiveAbility: z.boolean(),
    blastRadius: z.number(),
    produces: z.number(),
    antiArmorBonus: z.boolean().optional(),
    storyOnly: z.boolean().optional(),
    campaignChapter: z.number().optional(),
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
    sapeurStock: z.object({ antiInfantry: z.number(), antiTank: z.number(), wire: z.number() }).nullable(),
    immobilized: z.boolean(),
    boosted: z.boolean(),
    speedBonus: z.boolean(),
    inWater: z.boolean(),
    binoculars: z.boolean(),
    visionMode: z.boolean(),
    storyTag: z.enum(["elite-gris", "fantome", "convoi", "prototype", "lynx", "foudre", "garde", "otage"]).nullable(),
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
var replayFrameSchema = z.object({
  seq: z.number(),
  at: z.number(),
  round: z.number(),
  turn: z.number(),
  phase: z.enum(["lobby", "jeu", "fini"]),
  winner: z.number().nullable(),
  weather: z.enum(["clair", "pluie", "nuit", "brouillard", "tempete", "tempete-sable", "tempete-neige", "canicule", "blizzard", "eboulement", "inondation", "bombardement"]),
  baseHp2: z.tuple([z.number(), z.number()]),
  coins: z.tuple([z.number(), z.number()]),
  units: z.array(z.object({
    uid: z.number(),
    owner: z.number(),
    cardId: z.string(),
    col: z.number(),
    row: z.number(),
    hp2: z.number(),
    maxHp2: z.number(),
    passengerCardId: z.string().nullable(),
    boosted: z.boolean(),
    inForest: z.boolean(),
    speedBonus: z.boolean(),
    inWater: z.boolean(),
    binoculars: z.boolean(),
    visionMode: z.boolean().optional()
  })),
  mines: z.array(z.object({ owner: z.number(), col: z.number(), row: z.number(), kind: z.enum(["anti-infanterie", "antichar"]).optional() })),
  caption: z.string(),
  event: z.object({
    id: z.number(),
    actor: z.number().nullable(),
    kind: z.enum(["de", "explosion", "info"]),
    dice: z.number().nullable(),
    dmg2: z.number().nullable(),
    col: z.number().nullable(),
    row: z.number().nullable(),
    text: z.string(),
    victim: z.number().nullable().optional()
  }).nullable(),
  fx: fxSchema.nullable()
});
var replaySchema = z.object({
  code: z.string(),
  gameNumber: z.number(),
  mode: z.enum(["mort", "destruction"]),
  mapSize: z.enum(["petit", "moyen", "grand", "bataille"]),
  mapTheme: z.enum(["vallee", "desert", "ville", "montagne", "neige", "tropicale", "marecage"]),
  mapShape: z.enum(["rectangle", "rond", "hexagone", "losange", "croix"]),
  cells: z.array(z.tuple([z.number(), z.number()])),
  me: z.number(),
  factions: z.tuple([z.enum(["bleu", "gris"]), z.enum(["bleu", "gris"])]),
  winner: z.number().nullable(),
  winReason: z.string(),
  complete: z.boolean(),
  sampled: z.boolean(),
  startedAt: z.number(),
  cols: z.number(),
  rows: z.number(),
  bases: z.array(z.tuple([z.number(), z.number()])),
  baseMaxHp2: z.tuple([z.number(), z.number()]),
  elements: z.array(z.object({
    col: z.number(),
    row: z.number(),
    type: z.enum(["foret", "maison", "bunker", "canyon", "rocher", "tranchee", "ruines", "riviere", "pont", "barbeles", "boue", "caisses", "cratere"]),
    blocks: z.boolean(),
    cover: z.boolean()
  })),
  spawn: z.array(z.array(z.tuple([z.number(), z.number()]))),
  players: z.array(z.object({ name: z.string(), isAI: z.boolean() })),
  frames: z.array(replayFrameSchema)
});
function replayPayload(room, me) {
  if (room.phase !== "fini")
    throw new Error("\uD83C\uDFAC La vidéo se génère à la fin de la partie : pendant le combat, le brouillard garde les positions ennemies secrètes.");
  if (!room.replay || room.replay.frames.length === 0)
    throw new Error("\uD83C\uDFAC Aucun enregistrement pour cette partie : elle a commencé avant l'arrivée de la vidéo. La prochaine partie sera enregistrée du début à la fin.");
  return {
    code: room.code,
    gameNumber: room.gameNumber ?? 0,
    mode: room.mode,
    mapSize: room.mapSize ?? "moyen",
    mapTheme: mapOf(room).theme ?? "vallee",
    mapShape: mapOf(room).shape ?? "rectangle",
    cells: mapCells(mapOf(room)),
    me,
    factions: factionsOf(room),
    winner: room.winner,
    winReason: room.winReason,
    complete: room.replay.complete,
    sampled: room.replay.sampled,
    startedAt: room.replay.startedAt,
    cols: mapOf(room).cols,
    rows: mapOf(room).rows,
    bases: mapOf(room).bases,
    baseMaxHp2: room.story?.baseMaxHp2 ?? [BASE_HP2, BASE_HP2],
    elements: mapOf(room).elements,
    spawn: [spawnCells(room, 0), spawnCells(room, 1)],
    players: room.players.map((p) => ({ name: p.name, isAI: !!p.isAI })),
    frames: room.replay.frames
  };
}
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
  const def = unitDef(unit);
  const maxMove = effectiveMove(room, def, unit.speedBonus ?? 0);
  const flies = FLYING_IDS.has(unit.cardId);
  const swims = unit.cardId === "soldat-elite";
  const onFoot = isSoldierDef(def);
  const startsOnIce = !onFoot && isFrozenWaterCell(room, unit.col, unit.row);
  const terrainBlocked = (c, r) => isBlocking(room, c, r) && !(swims && isWaterCell(room, c, r)) && !canClimb(unit.cardId, elementAt(room, c, r)?.type) || def?.kind === "vehicule" && isHouseCell(room, c, r) && !(c === unit.col && r === unit.row) || unit.cardId === "tank-lourd" && isForestCell(room, c, r) && !(c === unit.col && r === unit.row) || !onFoot && !startsOnIce && isFrozenWaterCell(room, c, r) || knownEnemyMineAt(room, unit.owner, c, r);
  const overUnits = unit.cardId === "drone" || unit.cardId === "drone-kamikaze";
  const dist = new Map([[key(unit.col, unit.row), 0]]);
  const queue = [[unit.col, unit.row]];
  while (queue.length) {
    const cur = queue.shift();
    if (!cur)
      break;
    const cost = dist.get(key(cur[0], cur[1])) ?? 0;
    for (const [nc, nr] of neighbors(room, cur[0], cur[1])) {
      const step = !flies && (isWire(room, nc, nr) && !isArmored(def) || isMud(room, nc, nr) || swims && isWaterCell(room, nc, nr)) ? 2 : 1;
      const next = cost + step;
      if (next > maxMove)
        continue;
      if (dist.has(key(nc, nr)) && (dist.get(key(nc, nr)) ?? 99) <= next)
        continue;
      const blocked = overUnits ? baseAt(room, nc, nr) >= 0 : flies ? !!occupantAt(nc, nr) || baseAt(room, nc, nr) >= 0 : terrainBlocked(nc, nr) || !!occupantAt(nc, nr) || baseAt(room, nc, nr) >= 0;
      if (blocked && !(flies && isBlocking(room, nc, nr) && (overUnits || !occupantAt(nc, nr))))
        continue;
      dist.set(key(nc, nr), next);
      queue.push([nc, nr]);
    }
  }
  dist.delete(key(unit.col, unit.row));
  for (const k of [...dist.keys()]) {
    const [c, r] = k.split(",").map(Number);
    if (terrainBlocked(c ?? -1, r ?? -1) || occupantAt(c ?? -1, r ?? -1) || !onFoot && isFrozenWaterCell(room, c ?? -1, r ?? -1))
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
  if (room.story) {
    const tagged = (tag) => room.units.find((u) => u.storyTag === tag);
    if (room.story.kind === "pont") {
      if (!tagged("fantome"))
        return finish(1, "\uD83D\uDC80 Fantôme est tombé sur le pont. Sans lui, l'escouade bleue se replie : mission perdue.");
      const eliteDown = !tagged("elite-gris");
      const blueOnBridge = room.units.some((u) => u.owner === 0 && !isEmbarked(u) && elementAt(room, u.col, u.row)?.type === "pont");
      if (eliteDown && blueOnBridge)
        return finish(0, "\uD83C\uDF09 Le soldat d'élite gris est tombé et les bleus tiennent le pont ! La rivière est franchie : mission réussie.");
    }
    if (room.story.kind === "convoi") {
      const trucks = room.units.filter((u) => u.storyTag === "convoi" && u.hp2 > 0);
      if (trucks.length < 2)
        return finish(1, trucks.length === 0 ? "\uD83D\uDD25 Les deux camions de cristaux brûlent sur la route. Sans cristaux, la vallée ne tiendra pas : mission perdue." : "\uD83D\uDD25 Un camion de cristaux brûle sur la route. Il fallait les deux : mission perdue.");
      const arrived = trucks.filter((u) => u.col < mapOf(room).spawnCols).length;
      if (arrived >= 2)
        return finish(0, "\uD83D\uDE9A Les deux camions de cristaux sont rentrés à l'ouest, chargés ! Les Gris repartent les mains vides : mission réussie.");
      if (room.story.roundLimit !== null && room.turnNumber > room.story.roundLimit)
        return finish(1, `\uD83C\uDF19 Round ${room.story.roundLimit} dépassé : les renforts gris ont coupé la route du convoi. Mission perdue.`);
    }
    if (room.story.kind === "prototype") {
      const alive = room.units.filter((u) => u.storyTag === "prototype" && u.hp2 > 0).length;
      const total = room.story.tanksTotal ?? 1;
      if (total <= 1) {
        if (alive === 0)
          return finish(0, "⚡ Le Tank Foudre gît dans la clairière, circuits grillés. Les Gris viennent de perdre leur secret : mission réussie.");
      } else {
        if (alive < total - 1 && !room.story.reinforcementArrived && (room.story.reinforcementRound === null || room.story.reinforcementRound === undefined)) {
          room.story.reinforcementRound = room.turnNumber + 1;
          pushLog(room, `⚡ Un Tank Foudre détruit ! Mais Lynx entend des chenilles à l'est : un troisième arrive au début du round ${room.story.reinforcementRound}.`);
          pushEvent(room, "info", `⚡ 3e Tank Foudre en approche : arrivée au round ${room.story.reinforcementRound} !`, null, null, 1);
        }
        if (room.story.reinforcementArrived && alive === 0)
          return finish(0, "⚡ Les trois Tanks Foudre gisent dans la clairière, circuits grillés. Les Gris viennent de perdre leur secret : mission réussie.");
      }
      if (room.story.roundLimit !== null && room.turnNumber > room.story.roundLimit)
        return finish(1, `\uD83C\uDF19 Round ${room.story.roundLimit} dépassé : les renforts gris récupèrent les prototypes et les échappent dans la nuit. Mission perdue.`);
    }
    if (room.story.kind === "laboratoire") {
      const lynx = tagged("lynx");
      if (!lynx || lynx.hp2 <= 0)
        return finish(1, "\uD83D\uDC80 Lynx est tombé avant de rapporter les plans. Le secret des Gris reste entier : mission perdue.");
      if ((room.story.phase ?? 0) === 0 && (room.story.zones ?? []).some((z) => z.col === lynx.col && z.row === lynx.row)) {
        room.story.phase = 1;
        pushLog(room, "\uD83D\uDD2C Plans volés ! Phase 2 : ramène Lynx à ta zone bleue.");
        pushEvent(room, "info", "\uD83D\uDD2C Plans volés ! Ramène Lynx à l'ouest !", null, [lynx.col, lynx.row], 0);
      }
      if ((room.story.phase ?? 0) >= 1 && lynx.col < mapOf(room).spawnCols)
        return finish(0, "\uD83D\uDD2C Lynx est rentré avec les plans du Tank Foudre Mk II. On sait enfin ce que les Gris préparent : mission réussie.");
      if (room.story.roundLimit !== null && room.turnNumber > room.story.roundLimit)
        return finish(1, `\uD83C\uDF19 Round ${room.story.roundLimit} dépassé : les Gris changent leurs codes et verrouillent le laboratoire. Mission perdue.`);
    }
    if (room.story.kind === "forteresse") {
      const bossDown = !tagged("foudre") || (tagged("foudre")?.hp2 ?? 0) <= 0;
      if (room.baseHp2[0] <= 0)
        return finish(1, "\uD83C\uDFF0 Ta base est tombée sous les tirs gris. La vallée est perdue : mission perdue.");
      if (room.baseHp2[1] <= 0 && bossDown)
        return finish(0, "\uD83C\uDFF0⚡ La forteresse grise s'effondre et le Tank Foudre Mk II brûle devant ses murs. Sans cristaux ni machine, les Gris se replient : la vallée est libre !");
      return;
    }
    if (room.story.kind === "otage") {
      const hostage = tagged("otage");
      if (!hostage)
        return finish(1, "\uD83D\uDC80 L'otage est mort dans la forêt. L'escouade bleue arrive trop tard : mission perdue.");
      if (hostage.col < mapOf(room).spawnCols)
        return finish(0, "\uD83C\uDF96️ L'otage est exfiltré jusqu'à la zone bleue, vivant ! Mission réussie.");
      if (room.story.roundLimit !== null && room.turnNumber > room.story.roundLimit)
        return finish(1, `\uD83C\uDF19 Round ${room.story.roundLimit} dépassé : les Gris ont déplacé l'otage hors de portée. Mission perdue.`);
    }
  }
  if (room.mode === "destruction") {
    if (room.baseHp2[0] <= 0 && room.baseHp2[1] <= 0)
      return finish(-1, "Les deux bases sont détruites : égalité !");
    if (room.baseHp2[0] <= 0)
      return finish(1, `La base de ${room.players[0]?.name} est détruite ! ${room.players[1]?.name} gagne !`);
    if (room.baseHp2[1] <= 0)
      return finish(0, `La base de ${room.players[1]?.name} est détruite ! ${room.players[0]?.name} gagne !`);
  }
  if (room.mode === "mort") {
    for (let i = 0;i < 2; i++) {
      if (room.story && i === 1)
        continue;
      if ((room.players[i]?.emptyTurns ?? 0) >= DEATHMATCH_EMPTY_TURN_LIMIT) {
        const w = i === 0 ? 1 : 0;
        return finish(w, `${room.players[i]?.name} est resté ${DEATHMATCH_EMPTY_TURN_LIMIT} tours de suite sans aucun soldat déployé : ${room.players[w]?.name} gagne le match à mort !`);
      }
    }
    return;
  }
  const exhausted = room.players.map((p, i) => p.hand.length === 0 && p.drawPile.length === 0 && !!p.drawRefillUsed && !room.units.some((u) => u.owner === i));
  if (exhausted[0] && exhausted[1]) {
    if (room.baseHp2[0] === room.baseHp2[1])
      return finish(-1, "Plus aucune carte des deux côtés, bases à égalité : match nul !");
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
      pushLog(room, `\uD83D\uDC80 ${cardById(passenger.cardId)?.name} de ${room.players[passenger.owner]?.name} meurt dans la voiture blindée détruite !`, { actor: passenger.owner, col: jeep.col, row: jeep.row, hideFrom: passenger.owner === hideFrom ? undefined : hideFrom, revealed: isForestShotRevealed(room, jeep), victim: passenger.owner });
    }
  }
  const dead = room.units.filter((u) => u.hp2 <= 0);
  for (const u of dead) {
    if (passengerDeaths.has(u.uid))
      continue;
    pushLog(room, `\uD83D\uDC80 ${cardById(u.cardId)?.name} de ${room.players[u.owner]?.name} est détruit.`, { actor: u.owner, col: u.col, row: u.row, hideFrom: u.owner === hideFrom ? undefined : hideFrom, revealed: isForestShotRevealed(room, u), victim: u.owner });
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
      if (inMap(room, c, r) && hexDist([c, r], target) <= radius)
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
            pushLog(room, `\uD83C\uDFB2 ${room.players[victim.owner]?.name} lance un ${dodge} : son Soldat de premier régiment plonge de 2 cases en arrière et évite l'explosion !`, { actor: victim.owner, col: victim.col, row: victim.row, hideFrom: victim.owner === attacker.owner ? undefined : attacker.owner, victim: victim.owner });
            continue;
          }
          pushLog(room, `\uD83C\uDFB2 ${room.players[victim.owner]?.name} lance un ${dodge} mais la plongée est bloquée !`, { actor: victim.owner, col: victim.col, row: victim.row, hideFrom: victim.owner === attacker.owner ? undefined : attacker.owner, victim: victim.owner });
        } else {
          pushLog(room, `\uD83C\uDFB2 ${room.players[victim.owner]?.name} lance un ${dodge} : pas d'esquive pour son Soldat de premier régiment.`, { actor: victim.owner, col: victim.col, row: victim.row, hideFrom: victim.owner === attacker.owner ? undefined : attacker.owner, victim: victim.owner });
        }
      }
      const isCenter = c === target[0] && r === target[1];
      if (mortarImmune(def, cardById(victim.cardId))) {
        hits.push({ col: victim.col, row: victim.row, dmg2: 0, died: false, cardId: victim.cardId, owner: victim.owner, armor: "vol", revealed: isForestShotRevealed(room, victim) });
        pushLog(room, `✈️ ${cardById(victim.cardId)?.name} de ${room.players[victim.owner]?.name} est en vol : le mortier ne lui fait aucun dégât${isCenter ? " (centre de la zone)" : " (bord de zone)"}.`, { actor: victim.owner, col: victim.col, row: victim.row, hideFrom: victim.owner === attacker.owner ? undefined : attacker.owner, revealed: isForestShotRevealed(room, victim), victim: victim.owner });
        continue;
      }
      const zoneDmg2 = explosiveAmount2(def, dmg2, isCenter);
      const armored = def ? armorDamage2(def, cardById(victim.cardId), zoneDmg2, true, 0) : { dmg2: zoneDmg2, armor: null, armorDelta2: 0, jeepBonus: null };
      const taken2 = coveredDamage2(room, victim.col, victim.row, armored.dmg2, victim.cardId);
      victim.hp2 -= taken2;
      markAttacked(room, victim);
      hits.push({ col: victim.col, row: victim.row, dmg2: taken2, died: victim.hp2 <= 0, cardId: victim.cardId, owner: victim.owner, armor: armored.armor, armorDelta2: armored.armorDelta2, revealed: isForestShotRevealed(room, victim) });
      const passengerHit = passengerDeathHit(room, victim);
      if (passengerHit)
        hits.push(passengerHit);
      pushLog(room, `\uD83D\uDCA5 ${cardById(victim.cardId)?.name} de ${room.players[victim.owner]?.name} perd ${hearts(taken2)} cœur(s) dans l'explosion${zoneDmg2 < dmg2 ? " (bord de zone : -½ cœur)" : ""}${armored.armor ? ` (\uD83D\uDCA5 anti-blindé : +${armorHearts(armored.armorDelta2)} cœur)` : ""}${taken2 < armored.dmg2 ? ` (couvert : -${armorHearts(armored.dmg2 - taken2)} cœur)` : ""}.`, { actor: victim.owner, col: victim.col, row: victim.row, hideFrom: victim.owner === attacker.owner ? undefined : attacker.owner, revealed: isForestShotRevealed(room, victim), victim: victim.owner });
    }
    const b = baseAt(room, c, r);
    if (b >= 0) {
      const baseBonus2 = baseExplosiveBonus2(def);
      const baseDmg2 = explosiveAmount2(def, dmg2, c === target[0] && r === target[1]) + baseBonus2;
      room.baseHp2[b] = Math.max(0, (room.baseHp2[b] ?? 0) - baseDmg2);
      const baseMax2 = room.story?.baseMaxHp2?.[b] ?? BASE_HP2;
      hits.push({ col: c, row: r, dmg2: baseDmg2, died: room.baseHp2[b] <= 0, cardId: "base", owner: b, armor: "explosion", armorDelta2: baseBonus2 });
      pushLog(room, `\uD83D\uDCA5 La forteresse de ${room.players[b]?.name} perd ${hearts(baseDmg2)} cœur(s)${c === target[0] && r === target[1] ? "" : " (bord de zone)"} (\uD83D\uDCA5 anti-blindé contre forteresse : +${armorHearts(baseBonus2)} cœur ; reste ${hearts(room.baseHp2[b] ?? 0)}/${hearts(baseMax2)}).`);
    }
  }
  if (attacker.cardId === "kamikaze") {
    attacker.hp2 = 0;
    hits.push({ col: attacker.col, row: attacker.row, dmg2: 0, died: true, cardId: attacker.cardId, owner: attacker.owner, armor: null });
    pushLog(room, `\uD83D\uDCA5 Le Soldat kamikaze de ${room.players[attacker.owner]?.name} disparaît dans l'explosion.`, { actor: attacker.owner, col: attacker.col, row: attacker.row });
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
  const kind = mineKindOf(mine);
  const infantry = isSoldierDef(def);
  const groundVehicle = def.kind === "vehicule" && !isFlying(def);
  if (!mine.anyTarget && kind === "anti-infanterie" && !infantry)
    return false;
  if (!mine.anyTarget && kind === "antichar" && !groundVehicle)
    return false;
  room.mines = mines.filter((m) => m.id !== mine.id);
  const dice = rollDie();
  const baseDmg2 = profileAmount2([2, 3, 4], dice);
  const bonus2 = kind === "antichar" && isArmored(def) ? 1 : 0;
  const taken2 = coveredDamage2(room, unit.col, unit.row, baseDmg2 + bonus2, unit.cardId);
  unit.hp2 -= taken2;
  markAttacked(room, unit);
  const immobilizes = kind === "antichar" && groundVehicle && unit.hp2 > 0;
  if (immobilizes)
    unit.immobilizedUntilSeq = turnSeq(room) + 2;
  const passengerHit = passengerDeathHit(room, unit);
  const kindLabel = mine.anyTarget ? "mine enterrée \uD83D\uDCA3" : kind === "antichar" ? "mine antichar \uD83E\uDDE8" : "mine anti-infanterie \uD83D\uDCA3";
  pushLog(room, `\uD83D\uDCA3 BOUM ! ${def.name} de ${room.players[unit.owner]?.name} marche sur une ${kindLabel} de ${room.players[mine.owner]?.name} : dé ${dice} → ${hearts(taken2)} cœur(s) de dégâts${bonus2 ? " (\uD83D\uDCA5 antichar : +½ cœur contre le blindage)" : ""}${taken2 < baseDmg2 + bonus2 ? ` (couvert : -${armorHearts(baseDmg2 + bonus2 - taken2)} cœur)` : ""}.${immobilizes ? " \uD83D\uDED1 Véhicule immobilisé : pas de déplacement à son prochain tour (tir possible)." : ""}`, { actor: mine.owner, col: unit.col, row: unit.row, revealed: true, victim: unit.owner });
  pushEvent(room, "explosion", `\uD83D\uDCA3 Mine ${kind === "antichar" ? "antichar" : "anti-infanterie"} ! Dé : ${dice}`, dice, [unit.col, unit.row], mine.owner, taken2, unit.owner);
  pushFx(room, {
    actor: mine.owner,
    type: "explosion",
    cardId: SAPEUR_ID,
    mineKind: kind,
    fromCol: unit.col,
    fromRow: unit.row,
    col: unit.col,
    row: unit.row,
    blastRadius: 0,
    hits: [
      { col: unit.col, row: unit.row, dmg2: taken2, died: unit.hp2 <= 0, cardId: unit.cardId, owner: unit.owner, armor: bonus2 ? "explosion" : null, armorDelta2: bonus2, revealed: true },
      ...passengerHit ? [passengerHit] : []
    ]
  });
  removeDead(room);
  checkEnd(room);
  return true;
}
function setElement(room, c, r, type) {
  const map = mapOf(room);
  const theme = map.theme ?? "vallee";
  const idx = map.elements.findIndex((e) => e.col === c && e.row === r);
  if (type === null) {
    if (idx >= 0)
      map.elements.splice(idx, 1);
    return;
  }
  const el = { col: c, row: r, type, ...elementFlags(type, theme) };
  if (idx >= 0)
    map.elements[idx] = el;
  else
    map.elements.push(el);
}
function mapStillConnected(room) {
  const map = mapOf(room);
  const blocked = new Set(map.elements.filter((e) => e.blocks).map((e) => key(e.col, e.row)));
  const baseKeys = new Set(map.bases.map(([c, r]) => key(c, r)));
  const free = (c, r) => cellExistsInMap(map, c, r) && !blocked.has(key(c, r)) && !baseKeys.has(key(c, r));
  for (const b of map.elements.filter((e) => e.type === "pont")) {
    if (neighbors(room, b.col, b.row).filter(([c, r]) => free(c, r)).length < 2)
      return false;
  }
  let totalFree = 0;
  for (let c = 0;c < map.cols; c++)
    for (let r = 0;r < map.rows; r++)
      if (free(c, r))
        totalFree++;
  let startCell = null;
  for (let r = 0;r < map.rows && !startCell; r++)
    for (let c = 0;c < map.cols; c++)
      if (free(c, r)) {
        startCell = [c, r];
        break;
      }
  if (!startCell)
    return false;
  const seen = new Set([key(startCell[0], startCell[1])]);
  const queue = [startCell];
  while (queue.length) {
    const [c, r] = queue.pop() ?? [0, 0];
    for (const [nc, nr] of neighbors(room, c, r)) {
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
    for (let i = 0;i < map.spawnCols; i++) {
      const c = p === 0 ? i : map.cols - 1 - i;
      for (let r = 0;r < map.rows; r++) {
        if (baseKeys.has(key(c, r)) || !cellExistsInMap(map, c, r))
          continue;
        if (!seen.has(key(c, r)))
          return false;
      }
    }
    const base = map.bases[p];
    if (!base || !neighbors(room, base[0], base[1]).some(([c, r]) => seen.has(key(c, r))))
      return false;
  }
  return true;
}
function symmetricPairs(room, eligible) {
  const map = mapOf(room);
  const pairs = [];
  const seen = new Set;
  for (let c = 0;c < map.cols; c++) {
    for (let r = 0;r < map.rows; r++) {
      const rc = map.cols - 1 - c;
      const rr = map.rows - 1 - r;
      if (c === rc && r === rr)
        continue;
      const id = [key(c, r), key(rc, rr)].sort().join("|");
      if (seen.has(id))
        continue;
      seen.add(id);
      if (cellExistsInMap(map, c, r) && cellExistsInMap(map, rc, rr) && eligible(c, r) && eligible(rc, rr))
        pairs.push([[c, r], [rc, rr]]);
    }
  }
  for (let i = pairs.length - 1;i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = pairs[i];
    if (tmp && pairs[j]) {
      pairs[i] = pairs[j];
      pairs[j] = tmp;
    }
  }
  return pairs;
}
var weatherCellFree = (room, c, r) => {
  const map = mapOf(room);
  return cellExistsInMap(map, c, r) && c >= map.spawnCols && c <= map.cols - 1 - map.spawnCols && !map.bases.some(([bc, br]) => bc === c && br === r) && !room.units.some((u) => u.col === c && u.row === r) && !(room.mines ?? []).some((m) => m.col === c && m.row === r);
};
var weatherVictimAt = (room, c, r) => room.units.find((u) => u.col === c && u.row === r && !isEmbarked(u) && !isFlying(cardById(u.cardId)));
function triggerEboulement(room) {
  const map = mapOf(room);
  const rocks = map.elements.filter((e) => e.type === "rocher");
  if (!rocks.length)
    return;
  const cells = [];
  const damage = new Map;
  for (const rock of rocks) {
    const around = neighbors(room, rock.col, rock.row).filter(([c, r]) => !map.bases.some(([bc, br]) => bc === c && br === r));
    for (let i = around.length - 1;i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = around[i];
      if (tmp && around[j]) {
        around[i] = around[j];
        around[j] = tmp;
      }
    }
    for (const [c, r] of around.slice(0, 2)) {
      cells.push({ fromCol: rock.col, fromRow: rock.row, col: c, row: r });
      const victim = weatherVictimAt(room, c, r);
      if (!victim)
        continue;
      const entry = damage.get(victim.uid) ?? { unit: victim, dmg2: 0 };
      entry.dmg2 = Math.min(2, entry.dmg2 + 1);
      damage.set(victim.uid, entry);
    }
  }
  const hits = [];
  for (const { unit, dmg2 } of damage.values()) {
    unit.hp2 -= dmg2;
    markAttacked(room, unit);
    hits.push({ col: unit.col, row: unit.row, dmg2, died: unit.hp2 <= 0, cardId: unit.cardId, owner: unit.owner, armor: null, revealed: false });
    const passengerHit = passengerDeathHit(room, unit);
    if (passengerHit)
      hits.push(passengerHit);
    pushLog(room, `\uD83E\uDEA8 Éboulement : ${cardById(unit.cardId)?.name ?? "Une unité"} de ${room.players[unit.owner]?.name} est écrasé par les rochers (−${hearts(dmg2)}❤️) !`, { actor: unit.owner, col: unit.col, row: unit.row, victim: unit.owner });
  }
  pushLog(room, `\uD83E\uDEA8 Éboulement ! ${rocks.length} pic(s) rocheux font tomber ${cells.length} rocher(s) sur les cases voisines.`);
  const first = cells[0];
  pushFx(room, {
    actor: -1,
    type: "explosion",
    cardId: null,
    fromCol: first?.fromCol ?? null,
    fromRow: first?.fromRow ?? null,
    col: first?.col ?? null,
    row: first?.row ?? null,
    blastRadius: 0,
    hits,
    weather: "eboulement",
    cells
  });
  removeDead(room);
  checkEnd(room);
}
function triggerBombardement(room) {
  const map = mapOf(room);
  const eligible = (c, r) => {
    const el = elementAt(room, c, r);
    return cellExistsInMap(map, c, r) && c >= map.spawnCols && c <= map.cols - 1 - map.spawnCols && !map.bases.some(([bc, br]) => bc === c && br === r) && el?.type !== "pont" && el?.type !== "riviere" && el?.type !== "canyon";
  };
  const pairs = symmetricPairs(room, eligible);
  pairs.sort((a, b) => {
    const score = (pair) => (weatherVictimAt(room, pair[0][0], pair[0][1]) ? 1 : 0) + (weatherVictimAt(room, pair[1][0], pair[1][1]) ? 1 : 0);
    const sa = score(a);
    const sb = score(b);
    return (sa === 1 ? 1 : 0) - (sb === 1 ? 1 : 0);
  });
  const targets = pairs.slice(0, 3).flat();
  if (!targets.length)
    return;
  const hits = [];
  let housesRuined = 0;
  const cells = targets.map(([c, r]) => ({ fromCol: c - 2, fromRow: r - 3, col: c, row: r }));
  for (const [c, r] of targets) {
    const victim = weatherVictimAt(room, c, r);
    if (victim) {
      victim.hp2 -= 1;
      markAttacked(room, victim);
      hits.push({ col: c, row: r, dmg2: 1, died: victim.hp2 <= 0, cardId: victim.cardId, owner: victim.owner, armor: null, revealed: false });
      const passengerHit = passengerDeathHit(room, victim);
      if (passengerHit)
        hits.push(passengerHit);
      pushLog(room, `\uD83D\uDCA5 Bombardement : ${cardById(victim.cardId)?.name ?? "Une unité"} de ${room.players[victim.owner]?.name} est touché par une bombe (−½❤️) !`, { actor: victim.owner, col: c, row: r, victim: victim.owner });
    }
    const prev = elementAt(room, c, r)?.type ?? null;
    if (prev === "maison") {
      setElement(room, c, r, "ruines");
      if (!mapStillConnected(room))
        setElement(room, c, r, prev);
      else
        housesRuined++;
    } else if (prev !== "cratere") {
      setElement(room, c, r, "cratere");
      if (!mapStillConnected(room))
        setElement(room, c, r, prev);
    }
  }
  pushLog(room, `\uD83D\uDCA5 Bombardement : ${targets.length} bombes tombent sur la ville !`);
  if (housesRuined > 0)
    pushLog(room, `\uD83C\uDFDA️ ${housesRuined} maison(s) s'effondre(nt) en ruines sous les bombes !`);
  const first = cells[0];
  pushFx(room, {
    actor: -1,
    type: "artillerie",
    cardId: "mortier",
    fromCol: first?.fromCol ?? null,
    fromRow: first?.fromRow ?? null,
    col: first?.col ?? null,
    row: first?.row ?? null,
    blastRadius: 0,
    hits,
    weather: "bombardement",
    cells
  });
  removeDead(room);
  checkEnd(room);
}
function triggerInondation(room) {
  const map = mapOf(room);
  const originalWater = map.elements.filter((e) => e.type === "riviere").map((e) => [e.col, e.row]);
  const bridges = map.elements.filter((e) => e.type === "pont").map((e) => [e.col, e.row]);
  const flooded = new Map;
  const flood = (c, r) => {
    const k = key(c, r);
    if (flooded.has(k) || elementAt(room, c, r)?.type === "riviere")
      return;
    flooded.set(k, { col: c, row: r, previous: elementAt(room, c, r)?.type ?? null });
    setElement(room, c, r, "riviere");
  };
  for (const [c, r] of bridges)
    flood(c, r);
  const eligible = (c, r) => cellExistsInMap(map, c, r) && c >= map.spawnCols && c <= map.cols - 1 - map.spawnCols && !map.bases.some(([bc, br]) => bc === c && br === r) && elementAt(room, c, r)?.type !== "riviere" && !flooded.has(key(c, r)) && !(room.mines ?? []).some((m) => m.col === c && m.row === r);
  const rot = (c, r) => [map.cols - 1 - c, map.rows - 1 - r];
  const seenWater = new Set;
  for (const [c, r] of originalWater) {
    if (seenWater.has(key(c, r)))
      continue;
    const [rc, rr] = rot(c, r);
    seenWater.add(key(c, r));
    seenWater.add(key(rc, rr));
    if (c === rc && r === rr) {
      const around = neighbors(room, c, r).filter(([nc, nr]) => eligible(nc, nr));
      const pairStarts = around.filter(([nc, nr]) => {
        const [mc, mr] = rot(nc, nr);
        return eligible(mc, mr) && key(nc, nr) < key(mc, mr);
      });
      const start = pairStarts[Math.floor(Math.random() * pairStarts.length)];
      if (start) {
        flood(start[0], start[1]);
        const [mc, mr] = rot(start[0], start[1]);
        flood(mc, mr);
      } else {
        for (const [nc, nr] of around.slice(0, 2))
          flood(nc, nr);
      }
      continue;
    }
    const candidates = neighbors(room, c, r).filter(([nc, nr]) => {
      const [mc, mr] = rot(nc, nr);
      return eligible(nc, nr) && eligible(mc, mr);
    });
    for (let i = candidates.length - 1;i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = candidates[i];
      if (tmp && candidates[j]) {
        candidates[i] = candidates[j];
        candidates[j] = tmp;
      }
    }
    for (const [nc, nr] of candidates.slice(0, 2)) {
      flood(nc, nr);
      const [mc, mr] = rot(nc, nr);
      flood(mc, mr);
    }
  }
  room.floodCells = [...flooded.values()];
  if (room.floodCells.length)
    pushLog(room, `\uD83C\uDF0A Le marais déborde : chaque case d'eau inonde 2 cases voisines, ${bridges.length} pont(s) immergé(s) — ${room.floodCells.length} case(s) sous l'eau le temps de la crue.`);
}
function applyWeatherEvent(room, kind) {
  if (kind === "canicule") {
    const pool = CATALOG.filter((d) => !d.storyOnly && d.kind !== "batiment" && d.kind !== "soin");
    const map = mapOf(room);
    room.mirages = [];
    for (let viewer = 0;viewer < 2; viewer++) {
      const lit = new Set(visibleCellsFor(room, viewer).map(([c, r]) => key(c, r)));
      const cells = [];
      for (let c = 0;c < map.cols; c++)
        for (let r = 0;r < map.rows; r++)
          if (weatherCellFree(room, c, r))
            cells.push([c, r]);
      for (let i = cells.length - 1;i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        const tmp = cells[i];
        if (tmp && cells[j]) {
          cells[i] = cells[j];
          cells[j] = tmp;
        }
      }
      cells.sort((a, b) => Number(lit.has(key(a[0], a[1]))) - Number(lit.has(key(b[0], b[1]))));
      let placed = 0;
      for (const [c, r] of cells) {
        if (placed >= 4)
          break;
        const el = elementAt(room, c, r);
        const compatible = pool.filter((d) => el?.blocks ? canClimb(d.id, el.type) : !(d.kind === "vehicule" && (el?.type === "maison" || el?.type === "bunker")));
        const def = compatible[Math.floor(Math.random() * compatible.length)];
        if (!def)
          continue;
        room.mirages.push({ col: c, row: r, cardId: def.id, viewer });
        placed++;
      }
    }
    if (room.mirages.length)
      pushLog(room, "\uD83E\uDD75 Canicule : des silhouettes tremblent dans l'air brûlant, même dans le brouillard…");
    return;
  }
  if (kind === "eboulement") {
    triggerEboulement(room);
    return;
  }
  if (kind === "inondation") {
    triggerInondation(room);
    return;
  }
  if (kind === "bombardement") {
    triggerBombardement(room);
    return;
  }
}
function drawWeather(room) {
  if (!room.map)
    room.map = JSON.parse(JSON.stringify(mapOf(room)));
  for (const f of room.floodCells ?? [])
    setElement(room, f.col, f.row, f.previous);
  room.floodCells = [];
  room.mirages = [];
  const theme = room.map.theme ?? "vallee";
  const kind = pickWeather(theme, weatherOf(room));
  room.weatherKind = kind;
  room.weatherUntilRound = room.turnNumber + 2;
  pushLog(room, `\uD83C\uDCCF Carte terrain : ${WEATHER_INFO[kind].label} pour les rounds ${room.turnNumber} à ${room.weatherUntilRound} ! ${WEATHER_INFO[kind].desc}`);
  pushEvent(room, "info", `\uD83C\uDCCF Carte terrain : ${WEATHER_INFO[kind].label} !`, null, null, null);
  applyWeatherEvent(room, kind);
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
      if (u.cardId === "tank-leger") {
        u.binoculars = !!u.idleReady && !u.hitSinceIdle && u.hp2 > 0;
        if (u.binoculars)
          pushLog(room, "\uD83D\uDD2D Tank léger immobile un tour : jumelles, \uD83D\uDD26+1 ce tour.", { actor: playerIdx, col: u.col, row: u.row, privateTo: playerIdx });
        u.hitSinceIdle = false;
        u.freshDeploy = false;
      }
      u.moved = false;
      if (u.immobilizedUntilSeq !== null && u.immobilizedUntilSeq !== undefined && u.immobilizedUntilSeq === turnSeq(room)) {
        u.moved = true;
        pushLog(room, `\uD83D\uDED1 ${cardById(u.cardId)?.name} de ${p.name} est immobilisé (mine antichar ou drone kamikaze) : pas de déplacement ce tour (tir possible).`, { actor: playerIdx, col: u.col, row: u.row });
      }
      u.attacked = false;
      u.attacksUsed = 0;
      if (!isFirstTurn && (u.grenadeCooldown ?? 0) > 0) {
        u.grenadeCooldown--;
        if (u.grenadeCooldown === 0)
          pushLog(room, `\uD83D\uDCA3 La grenade du Grenadier de ${p.name} est de nouveau prête !`, { actor: playerIdx, col: u.col, row: u.row });
      }
      if (!isFirstTurn && (u.healCooldown ?? 0) > 0) {
        u.healCooldown--;
        if (u.healCooldown === 0)
          pushLog(room, `${u.cardId === "ingenieur" ? "\uD83D\uDD27 La réparation de l'Ingénieur" : "\uD83E\uDE79 Le soin du Médecin"} de ${p.name} est de nouveau prêt${u.cardId === "ingenieur" ? "e" : ""} !`, { actor: playerIdx, col: u.col, row: u.row });
      }
      if (!isFirstTurn && (u.abilityCooldown ?? 0) > 0) {
        u.abilityCooldown = (u.abilityCooldown ?? 0) - 1;
        if (u.abilityCooldown === 0 && u.cardId === "officier")
          pushLog(room, `⭐ L'Officier peut redonner un ordre de tir (${p.name}) !`, { actor: playerIdx, col: u.col, row: u.row });
      }
    }
  }
  for (const amb of room.units.filter((u) => u.owner === playerIdx && u.cardId === "ambulance" && u.hp2 > 0 && !isEmbarked(u))) {
    const healed = [];
    for (const u of room.units) {
      if (u.owner !== playerIdx || u.uid === amb.uid || isEmbarked(u))
        continue;
      if (!isSoldierDef(cardById(u.cardId)))
        continue;
      if (hexDist([u.col, u.row], [amb.col, amb.row]) !== 1)
        continue;
      const maxHp2 = (cardById(u.cardId)?.hp ?? 1) * 2;
      if (u.hp2 >= maxHp2)
        continue;
      u.hp2 = Math.min(maxHp2, u.hp2 + 1);
      healed.push({ unit: u, amount2: 1 });
    }
    if (healed.length) {
      pushLog(room, `\uD83D\uDE91 L'Ambulance de ${p.name} soigne ${healed.map((h) => `${cardById(h.unit.cardId)?.name} +½❤️`).join(", ")} au début du tour.`, { actor: playerIdx, col: amb.col, row: amb.row, privateTo: playerIdx });
      pushFx(room, {
        actor: playerIdx,
        type: "soin",
        cardId: "ambulance",
        fromCol: amb.col,
        fromRow: amb.row,
        col: amb.col,
        row: amb.row,
        blastRadius: 0,
        hits: healed.map((h) => ({ col: h.unit.col, row: h.unit.row, dmg2: -h.amount2, died: false, cardId: h.unit.cardId, owner: h.unit.owner, armor: null }))
      });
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
    pushLog(room, `\uD83E\uDE99 ${p.name} reçoit ${baseIncome + production} pièces (revenu ${baseIncome}${production ? ` + production ${production} : ${producers.join(", ")}` : ""})` + `${refilled ? ` · \uD83C\uDFF0 recharge Destruction : ${refilled} cartes perdues remélangées dans la pioche (aucun doublon de ta main ou du plateau, c'est la seule recharge)` : ""}` + `${drawn ? " · \uD83C\uDCCF pioche 1 carte" : " · \uD83C\uDCCF pioche vide"}.`, { actor: playerIdx, privateTo: playerIdx });
  }
}
function spawnStoryReinforcement(room) {
  const story = room.story;
  if (!story || story.kind !== "prototype" || (story.tanksTotal ?? 1) <= 1)
    return;
  if (story.reinforcementArrived || story.reinforcementRound === null || story.reinforcementRound === undefined)
    return;
  if (room.turnNumber < story.reinforcementRound)
    return;
  const map = mapOf(room);
  const mid = Math.floor(map.rows / 2);
  const candidates = [
    [11, 3],
    [11, 5],
    [12, 3],
    [12, 5],
    [10, 4],
    [12, 2],
    [12, 6],
    [11, 2],
    [11, 6],
    [10, 3],
    [10, 5]
  ];
  for (let c = map.cols - 1;c >= map.cols - 4; c--)
    for (let d = 0;d <= mid; d++) {
      candidates.push([c, mid - d]);
      if (d > 0)
        candidates.push([c, mid + d]);
    }
  const free = candidates.find(([c, r]) => cellExistsInMap(map, c, r) && !unitAt(room, c, r) && baseAt(room, c, r) < 0 && !isBlocking(room, c, r) && !isHouseCell(room, c, r) && !isForestCell(room, c, r));
  if (!free) {
    story.reinforcementRound = room.turnNumber + 1;
    pushLog(room, `⚡ Le 3e Tank Foudre est retardé par la jungle : arrivée au round ${story.reinforcementRound}.`);
    return;
  }
  const def = cardById("tank-foudre");
  if (!def)
    return;
  const [col, row] = free;
  room.units.push({
    uid: room.nextUid++,
    owner: 1,
    cardId: "tank-foudre",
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
    boostedUntilSeq: null,
    speedBonus: 0,
    binoculars: false,
    idleReady: false,
    hitSinceIdle: false,
    freshDeploy: false,
    immobilizedUntilSeq: null,
    ...sapeurStockInit("tank-foudre"),
    storyTag: "prototype"
  });
  story.reinforcementArrived = true;
  story.reinforcementRound = null;
  pushLog(room, "⚡ Le troisième Tank Foudre entre dans la clairière par l'est, bobine crépitante !", { actor: 1, col, row });
  pushFx(room, { actor: 1, type: "deploiement", cardId: "tank-foudre", fromCol: null, fromRow: null, col, row, blastRadius: 0, hits: [] });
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
        pushLog(room, `⚠️ ${p.name} termine son tour sans aucun soldat déployé (${p.emptyTurns}/${DEATHMATCH_EMPTY_TURN_LIMIT}) : encore ${remaining} tour${remaining > 1 ? "s" : ""} comme ça et c'est perdu !`);
      }
      checkEnd(room);
      if (room.phase !== "jeu")
        return;
    }
  }
  if (room.phase !== "jeu")
    return;
  for (const u of room.units)
    if (u.owner === idx && u.cardId === "tank-leger") {
      u.idleReady = !u.moved && !u.freshDeploy;
      u.binoculars = false;
    }
  const next = idx === 0 ? 1 : 0;
  if (next === 0) {
    room.turnNumber++;
    pushLog(room, room.turnNumber === SIMPLE_VEHICLE_UNLOCK_ROUND ? `\uD83D\uDE99\uD83C\uDFED Round ${room.turnNumber} : véhicules simples (voiture blindée, voiture blindée lourde, ambulance, camion, tank léger, drone kamikaze) et usine débloqués ! Tank moyen, tank lourd, hélicoptère et drone éclaireur au round ${HEAVY_VEHICLE_UNLOCK_ROUND}.` : room.turnNumber === HEAVY_VEHICLE_UNLOCK_ROUND ? `\uD83D\uDE81 Round ${room.turnNumber} : tank moyen, tank lourd, hélicoptère et drone débloqués ! Tous les véhicules sont disponibles.` : `\uD83D\uDD04 Round ${room.turnNumber} · revenu de base ${baseIncomeForRound(room.turnNumber)} pièces.`);
    if (!room.story && room.turnNumber >= 3 && (room.turnNumber - 3) % 3 === 0)
      drawWeather(room);
    else if (!room.story && weatherOf(room) === "eboulement" && room.turnNumber <= (room.weatherUntilRound ?? 0))
      triggerEboulement(room);
  }
  if (!room.story && weatherOf(room) === "bombardement" && room.turnNumber <= (room.weatherUntilRound ?? 0) && !(next === 0 && room.turnNumber >= 3 && (room.turnNumber - 3) % 3 === 0)) {
    triggerBombardement(room);
  }
  if (room.phase !== "jeu")
    return;
  spawnStoryReinforcement(room);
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
function logSapeurDetection(room, unit) {
  if (unit.cardId !== SAPEUR_ID || unit.hp2 <= 0 || isEmbarked(unit))
    return;
  const found = (room.mines ?? []).filter((m) => m.owner !== unit.owner && hexDist([unit.col, unit.row], [m.col, m.row]) <= 1);
  if (found.length === 0)
    return;
  pushLog(room, `\uD83D\uDD0D Ton sapeur détecte ${found.length} mine${found.length > 1 ? "s" : ""} ennemie${found.length > 1 ? "s" : ""} à 1 case (⚠️ sur la map) : sélectionne-le et clique « Désamorcer », ou contourne.`, { actor: unit.owner, privateTo: unit.owner });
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
    throw new Error("Le Medkit ne se déploie pas : joue-le depuis ta main sur un soldat allié blessé.");
  if (isDeployLocked(def, room.turnNumber))
    throw new Error(`${def.id === "usine" ? "\uD83C\uDFED" : "\uD83D\uDE99"} ${def.name} verrouillé${def.id === "usine" ? "e" : ""} : déploiement possible à partir du round ${deployUnlockRound(def)} (round actuel : ${room.turnNumber}). Véhicules simples (voiture blindée, voiture blindée lourde, ambulance, camion, tank léger, drone kamikaze) et usine au round ${SIMPLE_VEHICLE_UNLOCK_ROUND}, Tank Foudre prototype au round 5, tank moyen/tank lourd/hélicoptère/drone éclaireur au round ${HEAVY_VEHICLE_UNLOCK_ROUND}. 1 round = les 2 joueurs ont joué 1 tour.`);
  if (p.coins < def.cost)
    throw new Error(`Pas assez de pièces : il faut ${def.cost}, tu as ${p.coins}.`);
  if (!spawnCells(room, idx).some(([c, r]) => c === col && r === row))
    throw new Error(`Invoque sur ta zone de déploiement (tes ${mapOf(room).spawnCols} colonnes de bord).`);
  if (!isSoldierDef(def) && isFrozenWaterCell(room, col, row))
    throw new Error("\uD83E\uDDCA Eau gelée : à pied seulement ! Un véhicule ou un bâtiment ne peut pas se déployer sur la glace.");
  if (def.kind === "vehicule" && isHouseCell(room, col, row))
    throw new Error("\uD83C\uDFE0 Aucun véhicule ne peut entrer dans une maison ou un bunker, déploie-le ailleurs.");
  if (def.id === "tank-lourd" && isForestCell(room, col, row))
    throw new Error("\uD83C\uDF32\uD83C\uDFE0 Tank lourd : forêts, maisons et bunkers lui sont infranchissables, déploie-le ailleurs.");
  if (cellBlocked(room, col, row))
    throw new Error("Cette case est occupée ou obstruée.");
  if (knownEnemyMineAt(room, idx, col, row))
    throw new Error("⚠️\uD83D\uDCA3 Mine ennemie connue sur cette case (repérée ou détectée par ton sapeur) : déploie ton unité ailleurs, ou désamorce-la !");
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
    boostedUntilSeq: null,
    speedBonus: 0,
    binoculars: false,
    idleReady: false,
    hitSinceIdle: false,
    freshDeploy: true,
    immobilizedUntilSeq: null,
    visionMode: false,
    ...sapeurStockInit(cardId)
  });
  p.emptyTurns = 0;
  if (dissipateMirages(room, idx, [col, row], 0).length)
    pushLog(room, "\uD83E\uDD75 La silhouette sur la case de déploiement se dissipe : c'était un mirage de canicule !", { actor: idx, privateTo: idx });
  pushLog(room, `\uD83E\uDE96 ${p.name} invoque ${def.name} pour ${def.cost} pièces.`, { actor: idx, col, row });
  pushFx(room, { actor: idx, type: "deploiement", cardId, fromCol: null, fromRow: null, col, row, blastRadius: 0, hits: [] });
  const deployed = room.units[room.units.length - 1];
  if (deployed)
    logSapeurDetection(room, deployed);
  checkEnd(room);
}
function performMove(room, idx, unit, col, row) {
  if (isEmbarked(unit))
    throw new Error("\uD83D\uDE99 Ce soldat est passager dans la voiture blindée : il doit descendre avant d'agir.");
  if (unit.immobilizedUntilSeq !== null && unit.immobilizedUntilSeq !== undefined && unit.immobilizedUntilSeq === turnSeq(room))
    throw new Error("\uD83D\uDED1 Véhicule immobilisé (mine antichar ou drone kamikaze) : pas de déplacement ce tour (tir possible). Il repartira au prochain tour.");
  if (unit.moved)
    throw new Error("Cette unité s'est déjà déplacée ce tour.");
  if (!isSoldierDef(cardById(unit.cardId)) && isFrozenWaterCell(room, col, row))
    throw new Error("\uD83E\uDDCA Eau gelée : à pied seulement ! Les véhicules au sol passent par les ponts, l'hélicoptère et le drone survolent la glace sans s'y poser.");
  if (knownEnemyMineAt(room, idx, col, row) && !isFlying(cardById(unit.cardId)))
    throw new Error("⚠️\uD83D\uDCA3 Mine ennemie connue sur cette case (repérée ou détectée par ton sapeur) : impossible d'y aller au sol, contourne-la ou désamorce-la !");
  if (cardById(unit.cardId)?.kind === "vehicule" && isHouseCell(room, col, row))
    throw new Error("\uD83C\uDFE0 Aucun véhicule ne peut entrer dans une maison ou un bunker : contourne-le (hélicoptère et drone le survolent sans s'y poser).");
  if (isRuinsCell(room, col, row) && !canClimb(unit.cardId, "ruines") && !isFlying(cardById(unit.cardId)))
    throw new Error("\uD83C\uDFDA️ Ruines bloquantes : seuls le sniper et le sniper bionique peuvent y entrer et y rester.");
  if (elementAt(room, col, row)?.type === "rocher" && !canClimb(unit.cardId, "rocher") && !isFlying(cardById(unit.cardId)))
    throw new Error("\uD83E\uDEA8 Montagne/rocher bloquant : seul le sniper bionique peut l'escalader.");
  const costs = reachableCosts(room, unit);
  let destCol = col;
  let destRow = row;
  let guidedNote = null;
  if (!costs.has(key(col, row))) {
    const seenCosts = reachableCosts(room, unit, idx);
    const occupant = unitAt(room, col, row);
    const hiddenBlock = seenCosts.has(key(col, row)) || !!occupant && occupant.owner !== idx && !isUnitVisibleTo(room, occupant, idx) && hexDist([unit.col, unit.row], [col, row]) <= effectiveMove(room, unitDef(unit), unit.speedBonus ?? 0);
    if (!hiddenBlock)
      throw new Error("Case hors de portée de déplacement ou chemin bloqué.");
    let best = null;
    for (const [k, cost] of costs) {
      const [c = -1, r = -1] = k.split(",").map(Number);
      const distToTarget = hexDist([c, r], [col, row]);
      if (!best || distToTarget < best.distToTarget || distToTarget === best.distToTarget && cost > best.cost)
        best = { c, r, distToTarget, cost };
    }
    if (!best)
      throw new Error("\uD83E\uDDED La case visée est bloquée dans le brouillard et aucune case libre n'est atteignable : ton unité reste sur place (déplacement non consommé).");
    destCol = best.c;
    destRow = best.r;
    guidedNote = "\uD83E\uDDED Case visée bloquée dans le brouillard : ton unité avance jusqu'à la case libre la plus proche.";
  }
  const fromCol = unit.col;
  const fromRow = unit.row;
  const moveDef = cardById(unit.cardId);
  if (moveDef && !isFlying(moveDef) && (room.mines ?? []).length) {
    const stepInto = (c, r) => isWire(room, c, r) && !isArmored(moveDef) || isMud(room, c, r) || unit.cardId === "soldat-elite" && isWaterCell(room, c, r) ? 2 : 1;
    const path = [[destCol, destRow]];
    let cur = [destCol, destRow];
    while (cur[0] !== fromCol || cur[1] !== fromRow) {
      const curCost = costs.get(key(cur[0], cur[1])) ?? 0;
      const pred = neighbors(room, cur[0], cur[1]).find(([nc, nr]) => {
        const pc = nc === fromCol && nr === fromRow ? 0 : costs.get(key(nc, nr));
        return pc !== undefined && pc + stepInto(cur[0], cur[1]) === curCost;
      });
      if (!pred)
        break;
      path.unshift(pred);
      cur = pred;
    }
    if (cur[0] === fromCol && cur[1] === fromRow) {
      for (const [pc, pr] of path.slice(1)) {
        const mine = (room.mines ?? []).find((m) => m.owner !== idx && m.col === pc && m.row === pr);
        if (!mine)
          continue;
        const triggers = !!mine.anyTarget || mineKindOf(mine) === "anti-infanterie" && isSoldierDef(moveDef) || mineKindOf(mine) === "antichar" && moveDef.kind === "vehicule";
        if (triggers) {
          destCol = pc;
          destRow = pr;
          break;
        }
      }
    }
  }
  let crushedWire = 0;
  if (unit.cardId === "tank-lourd") {
    const parent = new Map;
    const seen = new Set([key(fromCol, fromRow)]);
    const queue = [[fromCol, fromRow]];
    while (queue.length) {
      const cur = queue.shift();
      if (!cur)
        break;
      if (cur[0] === destCol && cur[1] === destRow)
        break;
      for (const [nc, nr] of neighbors(room, cur[0], cur[1])) {
        const k = key(nc, nr);
        if (seen.has(k))
          continue;
        const occupant = unitAt(room, nc, nr);
        if (isBlocking(room, nc, nr) || isForestCell(room, nc, nr) || isFrozenWaterCell(room, nc, nr) || knownEnemyMineAt(room, idx, nc, nr) || baseAt(room, nc, nr) >= 0 || occupant && occupant.uid !== unit.uid)
          continue;
        seen.add(k);
        parent.set(k, key(cur[0], cur[1]));
        queue.push([nc, nr]);
      }
    }
    let cursor = key(destCol, destRow);
    const pathCells = [];
    while (cursor) {
      const [pc = -1, pr = -1] = cursor.split(",").map(Number);
      pathCells.push([pc, pr]);
      if (pc === fromCol && pr === fromRow)
        break;
      cursor = parent.get(cursor);
    }
    for (const [pc, pr] of pathCells)
      if (isWire(room, pc, pr)) {
        setElement(room, pc, pr, null);
        crushedWire++;
      }
  }
  unit.col = destCol;
  unit.row = destRow;
  unit.moved = true;
  const turboUsed = (unit.speedBonus ?? 0) > 0;
  if (turboUsed)
    unit.speedBonus = 0;
  if (unit.cardId === "tank-leger" && unit.binoculars) {
    unit.binoculars = false;
    pushLog(room, "\uD83D\uDD2D Tank léger bouge : jumelles rangées.", { actor: idx, col: destCol, row: destRow, privateTo: idx });
  }
  const passenger = passengerOf(room, unit);
  if (passenger) {
    passenger.col = destCol;
    passenger.row = destRow;
  }
  const mirageGone = dissipateMirages(room, idx, [destCol, destRow], 0);
  if (mirageGone.length)
    pushLog(room, `\uD83E\uDD75 ${cardById(mirageGone[0]?.cardId ?? "")?.name ?? "La silhouette"} se dissipe au passage : c'était un mirage de canicule !`, { actor: idx, privateTo: idx });
  pushLog(room, `\uD83D\uDC63 ${cardById(unit.cardId)?.name} de ${room.players[idx]?.name} se déplace${turboUsed ? " \uD83C\uDFCE️ Turbo consommé : +1 déplacement, une seule fois." : ""}${isEliteInWater(room, unit) ? " \uD83C\uDF0A Il est dans l'eau : pas de tir, éclairage \uD83D\uDD261." : ""}.`, { actor: idx, col: destCol, row: destRow });
  if (passenger)
    pushLog(room, `\uD83D\uDE99 ${cardById(passenger.cardId)?.name} voyage à bord de la voiture blindée.`, { actor: idx, privateTo: idx });
  if (guidedNote)
    pushLog(room, guidedNote, { actor: idx, privateTo: idx });
  if (crushedWire > 0)
    pushLog(room, `\uD83D\uDEE1️ Tank lourd écrase les barbelés : détruits définitivement${crushedWire > 1 ? ` (${crushedWire} cases)` : ""}.`, { actor: idx, col: destCol, row: destRow });
  pushFx(room, { actor: idx, type: "deplacement", cardId: unit.cardId, fromCol, fromRow, col: destCol, row: destRow, blastRadius: 0, hits: [], note: guidedNote ?? (crushedWire > 0 ? "\uD83D\uDEE1️ Barbelés écrasés !" : null) });
  triggerMineIfAny(room, unit);
  logSapeurDetection(room, unit);
  checkEnd(room);
}
function performEmbark(room, idx, soldier, jeep) {
  requireJeepTransportAvailable(room, idx);
  if (jeep.cardId !== "jeep" || jeep.owner !== idx)
    throw new Error("\uD83D\uDE99 Il faut une de tes voitures blindées pour embarquer un soldat.");
  if (soldier.owner !== idx || !isSoldierDef(cardById(soldier.cardId)))
    throw new Error("\uD83D\uDE99 Seul un soldat allié (troupe ou explosif) peut monter dans la voiture blindée.");
  if (isEmbarked(soldier))
    throw new Error("\uD83D\uDE99 Ce soldat est déjà passager dans une voiture blindée.");
  if (passengerOf(room, jeep))
    throw new Error("\uD83D\uDE99 Cette voiture blindée transporte déjà un soldat (1 passager max).");
  if (hexDist([soldier.col, soldier.row], [jeep.col, jeep.row]) !== 1)
    throw new Error("\uD83D\uDE99 Le soldat doit être sur une case voisine de la voiture blindée pour monter dedans.");
  const fromCol = soldier.col;
  const fromRow = soldier.row;
  soldier.inJeepUid = jeep.uid;
  jeep.passengerUid = soldier.uid;
  soldier.col = jeep.col;
  soldier.row = jeep.row;
  markJeepTransportUsed(room, idx, soldier);
  pushLog(room, `\uD83D\uDE99 ${cardById(soldier.cardId)?.name} de ${room.players[idx]?.name} monte dans la voiture blindée.`, { actor: idx, col: jeep.col, row: jeep.row, privateTo: idx });
  pushEvent(room, "info", `\uD83D\uDE99 ${cardById(soldier.cardId)?.name} monte dans la voiture blindée !`, null, [jeep.col, jeep.row], idx, null, null, idx);
  pushFx(room, { actor: idx, type: "deplacement", cardId: soldier.cardId, fromCol, fromRow, col: jeep.col, row: jeep.row, blastRadius: 0, hits: [] });
}
function performDisembark(room, idx, jeep, col, row) {
  requireJeepTransportAvailable(room, idx);
  if (jeep.cardId !== "jeep" || jeep.owner !== idx)
    throw new Error("\uD83D\uDE99 Il faut une de tes voitures blindées pour faire descendre un soldat.");
  const passenger = passengerOf(room, jeep);
  if (!passenger)
    throw new Error("\uD83D\uDE99 Cette voiture blindée ne transporte aucun soldat.");
  if (!inMap(room, col, row))
    throw new Error("Case hors de la map.");
  if (hexDist([jeep.col, jeep.row], [col, row]) !== 1)
    throw new Error("\uD83D\uDE99 Le passager descend seulement sur une case voisine de la voiture blindée.");
  if (cellBlocked(room, col, row) && !(canClimb(passenger.cardId, elementAt(room, col, row)?.type) && !unitAt(room, col, row) && baseAt(room, col, row) < 0))
    throw new Error("\uD83D\uDE99 Cette case n'est pas libre : choisis une case voisine vide et sans obstacle.");
  if (knownEnemyMineAt(room, idx, col, row))
    throw new Error("⚠️\uD83D\uDCA3 Mine ennemie connue sur cette case (repérée ou détectée par ton sapeur) : fais descendre le passager ailleurs !");
  passenger.inJeepUid = null;
  jeep.passengerUid = null;
  passenger.col = col;
  passenger.row = row;
  if (dissipateMirages(room, idx, [col, row], 0).length)
    pushLog(room, "\uD83E\uDD75 La silhouette sur la case de descente se dissipe : c'était un mirage de canicule !", { actor: idx, privateTo: idx });
  markJeepTransportUsed(room, idx, passenger);
  pushLog(room, `\uD83D\uDE99 ${cardById(passenger.cardId)?.name} de ${room.players[idx]?.name} descend de la voiture blindée.`, { actor: idx, col, row });
  pushEvent(room, "info", `\uD83D\uDE99 ${cardById(passenger.cardId)?.name} descend de la voiture blindée !`, null, [col, row], idx);
  pushFx(room, { actor: idx, type: "deplacement", cardId: passenger.cardId, fromCol: jeep.col, fromRow: jeep.row, col, row, blastRadius: 0, hits: [] });
  triggerMineIfAny(room, passenger);
  logSapeurDetection(room, passenger);
  checkEnd(room);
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
    throw new Error(`Pas assez de pièces : il faut ${def.cost}, tu as ${p.coins}.`);
  const patient = unitAt(room, col, row);
  if (!patient || patient.owner !== idx)
    throw new Error("Clique un de tes soldats blessés pour utiliser le Medkit.");
  const patientDef = cardById(patient.cardId);
  if (patientDef?.kind !== "troupe" && patientDef?.kind !== "explosif")
    throw new Error("Le Medkit soigne les soldats, pas les véhicules : il faut un Ingénieur pour ça.");
  const maxHp2 = (patientDef?.hp ?? 1) * 2;
  if (patient.hp2 >= maxHp2)
    throw new Error("Ce soldat a déjà toute sa vie.");
  const healed2 = Math.min(4, maxHp2 - patient.hp2);
  p.coins -= def.cost;
  p.hand.splice(handIndex, 1);
  patient.hp2 += healed2;
  pushLog(room, `\uD83E\uDE79 ${p.name} utilise un Medkit sur ${patientDef?.name} : +${hearts(healed2)} cœur(s) pour ${def.cost} pièces.`, { actor: idx, col, row });
  pushEvent(room, "info", `\uD83E\uDE79 Medkit ! ${patientDef?.name} +${hearts(healed2)} cœur(s)`, null, [col, row], idx, -healed2);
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
function mirageAt(room, viewer, col, row) {
  if (weatherOf(room) !== "canicule")
    return;
  const occupant = unitAt(room, col, row);
  if (occupant && isUnitVisibleTo(room, occupant, viewer))
    return;
  return (room.mirages ?? []).find((m) => m.viewer === viewer && m.col === col && m.row === row);
}
function dissipateMirages(room, viewer, center, radius) {
  const gone = (room.mirages ?? []).filter((m) => m.viewer === viewer && hexDist([m.col, m.row], center) <= radius);
  if (gone.length)
    room.mirages = (room.mirages ?? []).filter((m) => !gone.includes(m));
  return gone;
}
function performToggleVisionMode(room, idx, unit) {
  if (unit.cardId !== "sniper-bionique")
    throw new Error("\uD83D\uDC41️ Seul le sniper bionique a un mode vision secondaire.");
  if (isEmbarked(unit))
    throw new Error("\uD83D\uDE99 Ce soldat est passager dans la voiture blindée : il doit descendre avant d'agir.");
  if (unit.moved || unit.attacked)
    throw new Error("\uD83D\uDC41️ Mode vision secondaire : à activer ou désactiver avant de bouger et d'attaquer ce tour.");
  unit.visionMode = !unit.visionMode;
  pushLog(room, unit.visionMode ? `\uD83D\uDC41️ ${room.players[idx]?.name} active la vision secondaire de son Sniper bionique : voit plus loin \uD83D\uDD263 et perce les blindés +½❤️, mais \uD83C\uDFAF3 et \uD83D\uDC631.` : `\uD83D\uDC41️ ${room.players[idx]?.name} repasse son Sniper bionique en mode normal : \uD83D\uDC632, \uD83D\uDD262, \uD83C\uDFAF5.`, { actor: idx, col: unit.col, row: unit.row });
  pushEvent(room, "info", unit.visionMode ? "\uD83D\uDC41️ Vision secondaire : voit \uD83D\uDD263 + anti-blindé +½❤️, mais \uD83C\uDFAF3 \uD83D\uDC631" : "\uD83D\uDC41️ Mode normal : \uD83D\uDC632, \uD83D\uDD262, \uD83C\uDFAF5", null, [unit.col, unit.row], idx);
}
function performAttack(room, idx, unit, col, row, kind = "normale") {
  if (isEmbarked(unit))
    throw new Error("\uD83D\uDE99 Ce soldat est passager dans la voiture blindée : il doit descendre avant d'agir.");
  if (unit.attacked && kind !== "boost")
    throw new Error(unit.cardId === "soldat-elite" ? "Le Soldat d'élite a déjà fait ses 2 attaques ce tour : il est épuisé." : "Cette unité a déjà attaqué ce tour.");
  const def = unitDef(unit);
  if (!def)
    throw new Error("Carte inconnue.");
  if (!inMap(room, col, row))
    throw new Error("Case hors de la map.");
  if (kind === "normale" && isEliteInWater(room, unit))
    throw new Error("\uD83C\uDF0A Le Soldat d'élite est dans l'eau : il ne peut pas tirer. Sors-le sur la berge d'abord (éclairage \uD83D\uDD261 dans l'eau).");
  const isGrenade = kind === "grenade";
  const coverShot = kind === "normale" && hexDist([unit.col, unit.row], [col, row]) > attackRange(room, def, kind) && isCoverShot(room, unit, col, row);
  if (hexDist([unit.col, unit.row], [col, row]) > attackRange(room, def, kind) && !coverShot)
    throw new Error(isGrenade ? `Grenade hors de portée : elle se lance à \uD83C\uDFAF${attackRange(room, def, kind)} cases max${weatherOf(room) === "brouillard" ? " (\uD83C\uDF2B️ brouillard : tir direct −1)" : ""}.` : kind === "mine" || kind === "mine-antichar" || kind === "barbeles" || kind === "desamorcer" ? "\uD83E\uDDF0 Le sapeur agit sur une case voisine (mine, barbelés ou désamorçage à 1 case)." : `Hors de portée (portée \uD83C\uDFAF${attackRange(room, def, kind)}${weatherOf(room) === "brouillard" && def.id !== "mortier" ? ", \uD83C\uDF2B️ brouillard : tir direct −1" : ""}${def.id === "char-moyen" ? " ; \uD83E\uDD1D coordination : binôme à 2 cases max = tir sur les ennemis collés à lui" : ""}).`);
  if (isGrenade) {
    if (unit.cardId !== "grenadier")
      throw new Error("Seul le Grenadier a la capacité Grenade.");
    if ((unit.grenadeCooldown ?? 0) > 0)
      throw new Error(`Grenade en recharge : encore ${unit.grenadeCooldown} tour(s). Attaque normale en attendant.`);
  }
  if (kind === "soin") {
    if (!def.heal2 || unit.cardId !== "medecin" && unit.cardId !== "ingenieur")
      throw new Error("Seuls le Médecin (soldats) et l'Ingénieur (véhicules) peuvent soigner/réparer.");
    if ((unit.healCooldown ?? 0) > 0)
      throw new Error(`${unit.cardId === "ingenieur" ? "Réparation" : "Soin"} en recharge : encore ${unit.healCooldown} tour(s). Attaque faible en attendant.`);
    const patient = unitAt(room, col, row);
    if (!patient || patient.owner !== idx || patient.uid === unit.uid)
      throw new Error(unit.cardId === "ingenieur" ? "Répare un véhicule allié blessé à portée." : "Soigne un soldat allié blessé à portée (pas le Médecin lui-même).");
    const patientDef = cardById(patient.cardId);
    if (unit.cardId === "medecin" && patientDef?.kind !== "troupe" && patientDef?.kind !== "explosif")
      throw new Error("Le Médecin soigne les soldats, pas les véhicules : il faut un Ingénieur pour ça.");
    if (unit.cardId === "ingenieur" && patientDef?.kind !== "vehicule")
      throw new Error("L'Ingénieur répare les véhicules, pas les soldats : il faut un Médecin ou un Medkit pour ça.");
    const maxHp2 = (patientDef?.hp ?? 1) * 2;
    if (patient.hp2 >= maxHp2)
      throw new Error("Cette unité a déjà toute sa vie.");
    const healed2 = Math.min(2, maxHp2 - patient.hp2);
    patient.hp2 += healed2;
    unit.attacked = true;
    unit.attacksUsed = maxAttacks(def);
    unit.healCooldown = 2;
    const icon = unit.cardId === "ingenieur" ? "\uD83D\uDD27" : "\uD83E\uDE79";
    pushLog(room, `${icon} ${room.players[idx]?.name} ${unit.cardId === "ingenieur" ? "répare" : "soigne"} ${patientDef?.name} : +${hearts(healed2)} cœur(s). Recharge : 2 tours.`, { actor: idx, col, row });
    pushEvent(room, "info", `${icon} ${patientDef?.name} +${hearts(healed2)} cœur(s) !`, null, [col, row], idx, -healed2);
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
  if (kind === "vitesse") {
    if (unit.cardId !== "ingenieur")
      throw new Error("Seul l'Ingénieur peut booster la vitesse d'un véhicule.");
    if ((unit.healCooldown ?? 0) > 0)
      throw new Error(`Turbo en recharge : encore ${unit.healCooldown} tour(s) (recharge commune avec la réparation). Attaque faible en attendant.`);
    const target = unitAt(room, col, row);
    if (!target || target.owner !== idx || target.uid === unit.uid)
      throw new Error("\uD83C\uDFCE️ Booste la vitesse d'un véhicule allié à \uD83C\uDFAF2.");
    const targetDef = cardById(target.cardId);
    if (targetDef?.kind !== "vehicule")
      throw new Error("\uD83C\uDFCE️ Le Turbo booste les véhicules, pas les soldats ni les bâtiments.");
    if ((target.speedBonus ?? 0) > 0)
      throw new Error("\uD83C\uDFCE️ Ce véhicule a déjà son Turbo en attente (+1 à son prochain déplacement) : jamais cumulable.");
    target.speedBonus = 1;
    unit.attacked = true;
    unit.attacksUsed = maxAttacks(def);
    unit.healCooldown = 2;
    pushLog(room, `\uD83C\uDFCE️ Turbo de l'Ingénieur de ${room.players[idx]?.name} : ${targetDef?.name} bougera de +1 à son prochain déplacement (\uD83D\uDC63${targetDef?.move} → \uD83D\uDC63${(targetDef?.move ?? 0) + 1}, une seule fois${target.moved ? ", au prochain tour" : ", dès ce tour"}). Recharge : 2 tours.`, { actor: idx, col, row });
    pushEvent(room, "info", `\uD83C\uDFCE️ ${targetDef?.name} +1\uD83D\uDC63 au prochain déplacement !`, null, [col, row], idx);
    pushFx(room, {
      actor: idx,
      type: "soin",
      cardId: unit.cardId,
      fromCol: unit.col,
      fromRow: unit.row,
      col,
      row,
      blastRadius: 0,
      hits: [{ col, row, dmg2: 0, died: false, cardId: target.cardId, owner: target.owner, armor: null }]
    });
    return;
  }
  if (kind === "mine" || kind === "mine-antichar" || kind === "barbeles" || kind === "desamorcer") {
    if (unit.cardId !== SAPEUR_ID)
      throw new Error("Seul le Sapeur peut poser des mines et des barbelés, et désamorcer.");
    unit.minesAntiInfantry ??= SAPEUR_STOCK.antiInfantry;
    unit.minesAntiTank ??= SAPEUR_STOCK.antiTank;
    unit.wireStock ??= SAPEUR_STOCK.wire;
    if (kind === "desamorcer") {
      const target = (room.mines ?? []).find((m) => m.owner !== idx && m.col === col && m.row === row);
      if (!target)
        throw new Error("✂️ Aucune mine ennemie détectée sur cette case : le sapeur désamorce une mine ⚠️ à 1 case de lui.");
      room.mines = (room.mines ?? []).filter((m) => m.id !== target.id);
      unit.attacked = true;
      unit.attacksUsed = maxAttacks(def);
      const label = mineKindOf(target) === "antichar" ? "mine antichar \uD83E\uDDE8" : "mine anti-infanterie \uD83D\uDCA3";
      pushLog(room, `✂️ Le sapeur de ${room.players[idx]?.name} désamorce une ${label} ennemie détectée à 1 case : case libre !`, { actor: idx, col, row });
      pushEvent(room, "info", `✂️ Mine désamorcée par le sapeur !`, null, [col, row], idx);
      return;
    }
    const stockKey = kind === "mine" ? "minesAntiInfantry" : kind === "mine-antichar" ? "minesAntiTank" : "wireStock";
    const stockLabel = kind === "mine" ? "\uD83D\uDCA3 mines anti-infanterie" : kind === "mine-antichar" ? "\uD83E\uDDE8 mines antichar" : "\uD83C\uDF00 barbelés";
    if ((unit[stockKey] ?? 0) <= 0)
      throw new Error(`\uD83E\uDDF0 Stock épuisé : ce sapeur n'a plus de ${stockLabel}. Tir \uD83C\uDFAF1 ou déplacement en attendant (un nouveau sapeur arrive avec un stock plein).`);
    if (cellBlocked(room, col, row) || (room.mines ?? []).some((m) => m.col === col && m.row === row) || kind === "barbeles" && !!elementAt(room, col, row))
      throw new Error(kind === "barbeles" ? "\uD83C\uDF00 Impossible de créer des barbelés ici : il faut une case libre voisine, sans terrain, obstacle, unité ni base." : "\uD83D\uDCA3 Impossible de poser une mine ici : il faut une case libre voisine, sans obstacle, unité ni base.");
    const price = SAPEUR_PRICES[kind];
    const payer = room.players[idx];
    if (!payer || payer.coins < price)
      throw new Error(`\uD83E\uDE99 Pas assez de pièces : ${kind === "mine" ? "une mine basique" : kind === "mine-antichar" ? "une mine antichar" : "des barbelés"} coûte ${price} pièces, tu as ${payer?.coins ?? 0}.`);
    payer.coins -= price;
    unit[stockKey] = (unit[stockKey] ?? 0) - 1;
    unit.attacked = true;
    unit.attacksUsed = maxAttacks(def);
    if (kind === "barbeles") {
      setElement(room, col, row, "barbeles");
      pushLog(room, `\uD83C\uDF00 Le sapeur de ${room.players[idx]?.name} crée des barbelés pour ${price} pièces (reste ${unit.wireStock} dans son stock) : entrée = 2 déplacements, aucun effet sur les véhicules blindés.`, { actor: idx, col, row });
      pushEvent(room, "info", `\uD83C\uDF00 Barbelés créés par le sapeur !`, null, [col, row], idx);
      return;
    }
    room.nextMineId ??= 1;
    const mineKind = kind === "mine-antichar" ? "antichar" : "anti-infanterie";
    room.mines = [...room.mines ?? [], { id: room.nextMineId++, owner: idx, col, row, kind: mineKind }];
    pushLog(room, `${mineKind === "antichar" ? "\uD83E\uDDE8" : "\uD83D\uDCA3"} ${room.players[idx]?.name} enterre une mine ${mineKind === "antichar" ? "antichar" : "anti-infanterie"} pour ${price} pièces, invisible pour l'ennemi (reste ${unit[stockKey]} dans le stock du sapeur).`, { actor: idx, privateTo: idx });
    const foe = idx === 0 ? 1 : 0;
    if (room.units.some((u) => u.owner === foe && u.cardId === SAPEUR_ID && u.hp2 > 0 && !isEmbarked(u) && hexDist([u.col, u.row], [col, row]) <= 1))
      pushLog(room, "\uD83D\uDD0D Ton sapeur détecte une mine ennemie fraîchement posée à 1 case (⚠️ sur la map) : sélectionne-le et clique « Désamorcer », ou contourne.", { actor: foe, privateTo: foe });
    return;
  }
  if (kind === "boost") {
    if (unit.cardId !== "officier")
      throw new Error("Seul l'Officier peut donner un ordre de tir.");
    if ((unit.abilityCooldown ?? 0) > 0)
      throw new Error(`Ordre de tir en recharge : encore ${unit.abilityCooldown} tour(s). Attaque normale en attendant.`);
    const target = unitAt(room, col, row);
    if (!target || target.owner !== idx || target.uid === unit.uid)
      throw new Error("⭐ Booste un soldat ou un véhicule armé allié à \uD83C\uDFAF2 (pas l'Officier lui-même).");
    const targetDef = cardById(target.cardId);
    if (!canReceiveOfficerBoost(targetDef))
      throw new Error("⭐ L'ordre de tir booste les soldats et les véhicules armés, pas le drone sans arme ni les bâtiments.");
    if (target.attacked)
      throw new Error("⭐ Cette unité a déjà attaqué ce tour : booste-la avant son attaque.");
    if (isEliteInWater(room, target))
      throw new Error("\uD83C\uDF0A Le Soldat d'élite est dans l'eau : il ne peut pas tirer ce tour, l'ordre de tir ne lui servirait à rien.");
    if (isBoosted(room, target))
      throw new Error("⭐ Cette unité est déjà boostée ce tour.");
    target.boostedUntilSeq = turnSeq(room);
    unit.abilityCooldown = 2;
    pushLog(room, `⭐ Ordre de tir de l'Officier de ${room.players[idx]?.name} : ${targetDef?.name} gagne +½ cœur de dégâts sur ses attaques de ce tour ! ${unit.attacked ? "" : "L'Officier peut encore attaquer. "}Recharge : 2 tours.`, { actor: idx, col, row });
    pushEvent(room, "info", `⭐ ${targetDef?.name} boosté : +½❤️ de dégâts ce tour !`, null, [col, row], idx);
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
  const invalidTarget = "\uD83C\uDFAF Cible invalide : vise une unité ennemie révélée à portée. \uD83C\uDF2B️ Une case dans le brouillard ou une troupe cachée en forêt, dans une maison ou dans un bunker ne peut pas être visée directement : avance un éclaireur, un drone, un hélicoptère ou un allié pour l'éclairer. Seul le mortier tire dans le brouillard, et la grenade vise une case.";
  const aimedUnit = unitAt(room, col, row);
  const mirage = mirageAt(room, idx, col, row);
  if (!isMortar && !isGrenade && !mirage && !(aimedUnit !== undefined && isForestShotRevealed(room, aimedUnit)) && (!visibleCellsFor(room, idx).some(([c, r]) => c === col && r === row) || aimedUnit !== undefined && isForestHiddenFrom(room, aimedUnit, idx)))
    throw new Error(invalidTarget);
  const isExplosive = def.explosive || isGrenade;
  const targetUnit = unitAt(room, col, row);
  const targetBase = baseAt(room, col, row);
  if (isExplosive) {
    if (isMortar) {
      if (targetUnit && targetUnit.owner === idx)
        throw new Error("Tu ne peux pas viser ta propre unité avec le mortier (la zone ★ peut quand même blesser tes alliés voisins : attention au tir ami !).");
      const ownBaseCell = mapOf(room).bases[idx];
      if (ownBaseCell && ownBaseCell[0] === col && ownBaseCell[1] === row)
        throw new Error("Tu ne peux pas viser ta propre base avec le mortier.");
    } else if (isGrenade) {
      if (targetUnit && targetUnit.owner === idx)
        throw new Error("Tu ne peux pas lancer ta grenade sur ta propre unité (la zone ★ peut quand même blesser tes alliés voisins : attention au tir ami !).");
      const ownBaseCell = mapOf(room).bases[idx];
      if (room.mode === "destruction" && ownBaseCell && ownBaseCell[0] === col && ownBaseCell[1] === row)
        throw new Error("Tu ne peux pas lancer ta grenade sur ta propre base.");
    } else {
      if (!targetUnit && !mirage && targetBase < 0 && room.mode === "destruction")
        throw new Error(invalidTarget);
      if (!targetUnit && !mirage && room.mode === "mort")
        throw new Error(invalidTarget);
      if (targetUnit && targetUnit.owner === idx && unit.cardId !== "kamikaze")
        throw new Error("Tu ne peux pas viser ta propre unité.");
    }
  } else {
    if (!targetUnit && !mirage && targetBase === idx)
      throw new Error("Tu ne peux pas attaquer ta propre base.");
    if (!targetUnit && !mirage && targetBase < 0)
      throw new Error(invalidTarget);
    if (targetUnit && targetUnit.owner === idx)
      throw new Error("Tu ne peux pas attaquer ta propre unité.");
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
  const boostNote = boosted && rawDmg2 > 0 ? " (⭐ ordre de tir de l'Officier : +½ cœur)" : "";
  unit.attacksUsed = attacksBefore + 1;
  unit.attacked = unit.attacksUsed >= maxAttacks(def);
  if (isGrenade)
    unit.grenadeCooldown = 3;
  if (isExplosive) {
    let landCol = col;
    let landRow = row;
    let deviated = false;
    const mortarImprecise = ["brouillard", "tempete", "tempete-sable", "tempete-neige", "blizzard"];
    if (isMortar && (mortarImprecise.includes(weatherOf(room)) || !visibleCellsFor(room, idx).some(([c, r]) => c === col && r === row))) {
      if (Math.random() < 0.5) {
        const around = neighbors(room, col, row);
        const landing = around[Math.floor(Math.random() * around.length)];
        if (landing) {
          landCol = landing[0];
          landRow = landing[1];
          deviated = true;
        }
      }
    }
    const deviationNote = deviated ? " \uD83C\uDF2B️ Météo/visibilité : l'obus dévie et tombe sur une case voisine (50 % de chance) !" : "";
    pushLog(room, isGrenade ? `\uD83D\uDCA3 ${room.players[idx]?.name} utilise la capacité Grenade de son Grenadier : dé ${dice} → ${hearts(dmg2)} cœur(s) de dégâts en zone étoile${boostNote} ! Recharge : 3 tours.` : `\uD83C\uDFB2 ${room.players[idx]?.name} lance le dé pour ${def.name} : ${dice} → ${hearts(dmg2)} cœur(s) au centre de la zone étoile${hasSplashFalloff(def) ? " (voisins : -½ cœur)" : ""}${boostNote} !${isMortar ? " \uD83D\uDCA3 Tir indirect sans éclairage." : ""}${deviationNote}`, { actor: idx, col: landCol, row: landRow });
    const hits = explode(room, unit, [landCol, landRow], dmg2);
    const mirageGone = dissipateMirages(room, idx, [landCol, landRow], def.blastRadius);
    if (mirageGone.length)
      pushLog(room, `\uD83E\uDD75 ${mirageGone.map((m) => cardById(m.cardId)?.name ?? "Une silhouette").join(", ")} : c'était un mirage de canicule, dissipé dans l'explosion !`, { actor: idx, privateTo: idx });
    pushEvent(room, "explosion", isGrenade ? `\uD83D\uDCA3 Grenade ! Dé : ${dice}` : `\uD83D\uDCA5 ${def.name} explose ! Dé : ${dice}${deviated ? " \uD83C\uDF2B️ obus dévié !" : ""}`, dice, [landCol, landRow], idx, dmg2, hits.find((h) => h.owner !== idx)?.owner ?? null);
    pushFx(room, {
      actor: idx,
      type: isGrenade ? "grenade" : unit.cardId === "mortier" || unit.cardId === "lance-roquettes" ? "artillerie" : "explosion",
      cardId: unit.cardId,
      fromCol: unit.col,
      fromRow: unit.row,
      col: landCol,
      row: landRow,
      blastRadius: def.blastRadius,
      hits
    });
  } else if (targetUnit && !mirage) {
    const armored = armorDamage2(def, cardById(targetUnit.cardId), dmg2, false, dice, true);
    const taken2 = coveredDamage2(room, targetUnit.col, targetUnit.row, armored.dmg2, targetUnit.cardId);
    targetUnit.hp2 -= taken2;
    markAttacked(room, targetUnit);
    const armorNote = armored.armor === "blindage" ? taken2 === 0 ? ` — \uD83D\uDEE1️ ricochet, aucun dégât.` : ` (\uD83D\uDEE1️ -${armorHearts(armored.armorDelta2)}❤️)` : armored.jeepBonus === true ? " (\uD83D\uDE99 anti-blindé +½❤️)" : armored.jeepBonus === false ? " (\uD83D\uDE99 anti-blindé raté)" : armored.armor === "anti-blindé" ? " (anti-blindé +½❤️)" : "";
    const coverNote = taken2 < armored.dmg2 ? ` (couvert : -${armorHearts(armored.dmg2 - taken2)} cœur)` : "";
    const coordNote = coverShot ? " (\uD83E\uDD1D tir de couverture)" : "";
    const weaponNote = isPistol ? " \uD83D\uDD2B" : "";
    const kamikazeNote = unit.cardId === "drone-kamikaze" ? ` \uD83D\uDCA5 Le drone kamikaze meurt dans l'attaque (aucun dégât de zone).${targetUnit.hp2 > 0 && cardById(targetUnit.cardId)?.kind === "vehicule" ? " \uD83D\uDED1 Véhicule immobilisé 1 tour : pas de déplacement à son prochain tour (tir possible)." : ""}` : "";
    pushLog(room, `\uD83C\uDFB2 ${room.players[idx]?.name} lance le dé pour ${def.name}${weaponNote} : ${dice} → ${cardById(targetUnit.cardId)?.name} perd ${hearts(taken2)} cœur(s)${armorNote}${coverNote}${coordNote}${boostNote}.${kamikazeNote}`, { actor: idx, col, row, victim: targetUnit.owner });
    pushEvent(room, "de", `\uD83C\uDFB2 ${def.name}${isPistol ? " \uD83D\uDD2B pistolet" : ""} — dé : ${dice}, ${hearts(taken2)} cœur(s) de dégâts${armored.armor === "blindage" ? ` (\uD83D\uDEE1️ blindage -${armorHearts(armored.armorDelta2)}❤️)` : armored.jeepBonus === true ? " (\uD83D\uDE99 anti-blindé +½❤️)" : armored.jeepBonus === false ? " (\uD83D\uDE99 anti-blindé raté)" : armored.armor ? " (anti-blindé)" : ""}${coverNote}${coordNote}`, dice, [col, row], idx, taken2, targetUnit.owner);
    const kamikazeDrone = unit.cardId === "drone-kamikaze";
    const immobilizes = kamikazeDrone && targetUnit.hp2 > 0 && cardById(targetUnit.cardId)?.kind === "vehicule";
    if (immobilizes)
      targetUnit.immobilizedUntilSeq = Math.max(targetUnit.immobilizedUntilSeq ?? 0, turnSeq(room) + 1);
    if (kamikazeDrone)
      unit.hp2 = 0;
    const passengerHit = passengerDeathHit(room, targetUnit);
    const arcHits = [];
    if (isFoudre(unit.cardId)) {
      const arcTarget = room.units.filter((u) => u.owner !== idx && u.uid !== targetUnit.uid && u.hp2 > 0 && !isEmbarked(u) && hexDist([u.col, u.row], [col, row]) <= 1).sort((a, b) => a.hp2 - b.hp2)[0];
      if (arcTarget) {
        arcTarget.hp2 -= 1;
        markAttacked(room, arcTarget);
        arcHits.push({ col: arcTarget.col, row: arcTarget.row, dmg2: 1, died: arcTarget.hp2 <= 0, cardId: arcTarget.cardId, owner: arcTarget.owner, armor: null, revealed: isForestShotRevealed(room, arcTarget) });
        pushLog(room, `⚡ Arc du ${def.name} : ${cardById(arcTarget.cardId)?.name} prend ½❤️.`, {
          actor: idx,
          col: arcTarget.col,
          row: arcTarget.row,
          victim: arcTarget.owner,
          hideFrom: isUnitVisibleTo(room, arcTarget, idx) ? undefined : idx
        });
        const arcPassengerHit = passengerDeathHit(room, arcTarget);
        if (arcPassengerHit)
          arcHits.push(arcPassengerHit);
      }
    }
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
        ...unit.cardId === "drone-kamikaze" ? [{ col: unit.col, row: unit.row, dmg2: 2, died: true, cardId: unit.cardId, owner: unit.owner, armor: null }] : [],
        ...passengerHit ? [passengerHit] : [],
        ...arcHits
      ]
    });
    removeDead(room);
  } else if (targetBase >= 0 && !targetUnit) {
    const armored = armorCoreDamage2(def, true, dmg2, false, dice, true);
    const taken2 = armored.dmg2;
    if (unit.cardId === "drone-kamikaze")
      unit.hp2 = 0;
    room.baseHp2[targetBase] = Math.max(0, (room.baseHp2[targetBase] ?? 0) - taken2);
    const baseMax2 = room.story?.baseMaxHp2?.[targetBase] ?? BASE_HP2;
    const armorNote = armored.armor === "blindage" ? taken2 === 0 ? ` — \uD83D\uDEE1️ ricochet sur le blindage de la forteresse, aucun dégât.` : ` (\uD83D\uDEE1️ blindage -${armorHearts(armored.armorDelta2)}❤️)` : armored.jeepBonus === true ? " (\uD83D\uDE99 anti-blindé +½❤️)" : armored.jeepBonus === false ? " (\uD83D\uDE99 anti-blindé raté)" : armored.armor === "anti-blindé" ? " (anti-blindé +½❤️)" : "";
    const coordNote = coverShot ? " (\uD83E\uDD1D tir de couverture)" : "";
    const weaponNote = isPistol ? " \uD83D\uDD2B" : "";
    pushLog(room, `\uD83C\uDFB2 ${room.players[idx]?.name} lance le dé pour ${def.name}${weaponNote} : ${dice} → la forteresse de ${room.players[targetBase]?.name} perd ${hearts(taken2)} cœur(s)${armorNote}${coordNote}${boostNote} (reste ${hearts(room.baseHp2[targetBase] ?? 0)}/${hearts(baseMax2)}).`, { actor: idx, col, row, victim: targetBase });
    pushEvent(room, "de", `\uD83C\uDFB2 ${def.name}${isPistol ? " \uD83D\uDD2B pistolet" : ""} — dé : ${dice}, forteresse -${hearts(taken2)}❤️${armored.armor === "blindage" ? ` (\uD83D\uDEE1️ blindage -${armorHearts(armored.armorDelta2)}❤️)` : armored.jeepBonus === true ? " (\uD83D\uDE99 anti-blindé +½❤️)" : armored.jeepBonus === false ? " (\uD83D\uDE99 anti-blindé raté)" : armored.armor ? " (anti-blindé)" : ""}${coordNote}`, dice, [col, row], idx, taken2, targetBase);
    const arcHits = [];
    if (isFoudre(unit.cardId)) {
      const arcTarget = room.units.filter((u) => u.owner !== idx && u.hp2 > 0 && !isEmbarked(u) && hexDist([u.col, u.row], [col, row]) <= 1).sort((a, b) => a.hp2 - b.hp2)[0];
      if (arcTarget) {
        arcTarget.hp2 -= 1;
        markAttacked(room, arcTarget);
        arcHits.push({ col: arcTarget.col, row: arcTarget.row, dmg2: 1, died: arcTarget.hp2 <= 0, cardId: arcTarget.cardId, owner: arcTarget.owner, armor: null, revealed: isForestShotRevealed(room, arcTarget) });
        pushLog(room, `⚡ Arc du ${def.name} : ${cardById(arcTarget.cardId)?.name} prend ½❤️.`, {
          actor: idx,
          col: arcTarget.col,
          row: arcTarget.row,
          victim: arcTarget.owner,
          hideFrom: isUnitVisibleTo(room, arcTarget, idx) ? undefined : idx
        });
        const arcPassengerHit = passengerDeathHit(room, arcTarget);
        if (arcPassengerHit)
          arcHits.push(arcPassengerHit);
      }
    }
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
        { col, row, dmg2: taken2, died: (room.baseHp2[targetBase] ?? 0) <= 0, cardId: "base", owner: targetBase, armor: armored.armor, armorDelta2: armored.armorDelta2 },
        ...unit.cardId === "drone-kamikaze" ? [{ col: unit.col, row: unit.row, dmg2: 2, died: true, cardId: unit.cardId, owner: unit.owner, armor: null }] : [],
        ...arcHits
      ]
    });
    removeDead(room);
  } else if (mirage) {
    if (unit.cardId === "drone-kamikaze") {
      unit.hp2 = 0;
      removeDead(room);
    }
    dissipateMirages(room, idx, [col, row], 0);
    const mirageName = cardById(mirage.cardId)?.name ?? "Une silhouette";
    pushLog(room, `\uD83C\uDFB2 ${room.players[idx]?.name} lance le dé pour ${def.name} : ${dice} → ${mirageName} se dissipe dans l'air brûlant : c'était un mirage de canicule ! \uD83E\uDD75`, { actor: idx, privateTo: idx });
    pushEvent(room, "de", `\uD83C\uDFB2 ${def.name} — dé : ${dice}… \uD83E\uDD75 C'était un mirage !`, dice, [col, row], idx, 0, null, idx);
    pushFx(room, {
      actor: idx,
      type: "tir",
      cardId: unit.cardId,
      fromCol: unit.col,
      fromRow: unit.row,
      col,
      row,
      blastRadius: 0,
      privateTo: idx,
      hits: [{ col, row, dmg2: 0, died: true, cardId: mirage.cardId, owner: idx === 0 ? 1 : 0, armor: null }]
    });
  }
  if (forestShotReveals && unit.hp2 > 0) {
    const hideType = elementAt(room, unit.col, unit.row)?.type;
    const hidePlace = hideType === "maison" ? "la maison" : hideType === "bunker" ? "le bunker" : "la forêt";
    pushLog(room, `\uD83D\uDC41️ ${def.name} de ${room.players[idx]?.name} est révélé 1 tour (tir depuis ${hidePlace}, case éclairée).`, { actor: idx, col: unit.col, row: unit.row, revealed: true });
  }
  checkEnd(room);
}
function startGameCore(room) {
  const scenario = room.story ? STORY_SCENARIOS[room.story.chapter] : undefined;
  if (!scenario) {
    for (const p of room.players)
      if (!p.isAI)
        assertDeckCampaignUnlocked(p.deck, p.storyCompleted);
  }
  if (scenario && room.story) {
    room.mode = scenario.mode;
    room.mapSize = scenario.mapSize;
    room.map = JSON.parse(JSON.stringify(scenario.map));
    room.story = {
      chapter: room.story.chapter,
      kind: scenario.kind,
      title: scenario.title,
      objective: scenario.objective,
      detail: scenario.detail,
      roundLimit: scenario.roundLimit,
      phase: 0,
      zones: scenario.zones,
      baseMaxHp2: [...scenario.baseHp2],
      tanksTotal: scenario.tanksTotal,
      reinforcementArrived: false,
      reinforcementRound: null
    };
  } else if (room.solo && room.players[1]) {
    room.players[1].deck = [...AI_DECKS[room.mode]];
  }
  const generated = scenario ? null : generateRandomMap(room.mapSize ?? "moyen", room.map?.theme, "aleatoire", room.map?.shape);
  if (generated)
    room.map = generated.map;
  room.phase = "jeu";
  room.units = [];
  room.mines = [];
  room.nextMineId = 1;
  room.rematchVotes = [];
  room.gameNumber = (room.gameNumber ?? 0) + 1;
  room.replay = null;
  room.weatherKind = scenario ? scenario.weather : "clair";
  room.mirages = [];
  room.floodCells = [];
  room.weatherUntilRound = scenario ? 999 : 2;
  room.lastFx = null;
  room.fxHistory = [];
  room.baseHp2 = scenario ? [...scenario.baseHp2] : [BASE_HP2, BASE_HP2];
  room.winner = null;
  room.winReason = "";
  room.turnNumber = 1;
  room.soloPausedAt = null;
  room.soloLastSeenAt = Date.now();
  if (scenario) {
    const setups = [
      { coins: scenario.playerCoins, hand: scenario.playerHand, draw: scenario.playerDraw },
      { coins: scenario.aiCoins, hand: scenario.aiHand, draw: scenario.aiDraw }
    ];
    room.players.forEach((p, i) => {
      const setup = setups[i];
      if (!setup)
        return;
      p.coins = setup.coins;
      p.emptyTurns = 0;
      p.turnsStarted = 0;
      p.drawRefillUsed = false;
      p.deck = [...setup.hand, ...setup.draw];
      p.hand = [...setup.hand];
      p.drawPile = [...setup.draw].reverse();
      p.ready = true;
    });
    for (const pre of scenario.preplaced) {
      const def = cardById(pre.cardId);
      if (!def)
        continue;
      room.units.push({
        uid: room.nextUid++,
        owner: pre.owner,
        cardId: pre.cardId,
        col: pre.col,
        row: pre.row,
        hp2: pre.hp2 ?? def.hp * 2,
        moved: false,
        attacked: false,
        attacksUsed: 0,
        grenadeCooldown: 0,
        healCooldown: 0,
        passengerUid: null,
        inJeepUid: null,
        forestRevealedUntilSeq: null,
        abilityCooldown: 0,
        boostedUntilSeq: null,
        speedBonus: 0,
        binoculars: false,
        idleReady: false,
        hitSinceIdle: false,
        freshDeploy: false,
        immobilizedUntilSeq: null,
        ...sapeurStockInit(pre.cardId),
        storyTag: pre.tag ?? null
      });
    }
    for (const mine of scenario.mines)
      room.mines.push({ id: room.nextMineId++, owner: mine.owner, col: mine.col, row: mine.row, kind: "anti-infanterie", anyTarget: !!mine.anyTarget });
    pushLog(room, `\uD83C\uDFAC ${scenario.title} — ${scenario.objective}`);
    pushLog(room, `\uD83D\uDDFA️ ${THEME_LABEL[scenario.map.theme ?? "vallee"]} · plateau ${SHAPE_LABEL[scenario.map.shape ?? "rectangle"]}${scenario.kind === "convoi" ? " · zone bleue à l'ouest" : ""}.`);
    pushLog(room, scenario.detail);
    pushLog(room, `\uD83C\uDCCF Météo fixe : ${WEATHER_INFO[scenario.weather].label}. ${WEATHER_INFO[scenario.weather].desc}`);
    pushLog(room, `\uD83E\uDE99 ${scenario.playerCoins} pièces, renforts en main, escouade déployée.`);
  } else {
    for (const p of room.players) {
      p.coins = 100;
      p.emptyTurns = 0;
      p.turnsStarted = 0;
      p.drawRefillUsed = false;
      const pile = shuffleInPlace([...p.deck]);
      p.hand = pile.splice(0, 4);
      p.drawPile = pile;
    }
    if (generated) {
      const barrier = generated.theme === "desert" ? `canyon ${generated.orientation === "verticale" ? "vertical" : generated.orientation === "diagonale" ? "en diagonale" : "horizontal"}, ${generated.bridges} passage${generated.bridges > 1 ? "s" : ""} rocheux traversable${generated.bridges > 1 ? "s" : ""} (aucune forêt, aucune rivière)` : generated.theme === "neige" ? `${ORIENTATION_LABEL[generated.orientation]} gelée : à pied seulement sur la glace, véhicules par les ponts ! ${generated.bridges} pont${generated.bridges > 1 ? "s" : ""} traversable${generated.bridges > 1 ? "s" : ""}` : `${ORIENTATION_LABEL[generated.orientation]}, ${generated.bridges} pont${generated.bridges > 1 ? "s" : ""} traversable${generated.bridges > 1 ? "s" : ""}`;
      const biomeNote = generated.theme === "montagne" ? " Au moins 25 % de la map en pics rocheux." : generated.theme === "marecage" ? " Aucune montagne dans le marécage, boue non écrasable sur au moins 15 % de la map (à la place des barbelés)." : generated.theme === "ville" ? " Pas de forêt en ville : les maisons cachent les troupes comme des forêts." : generated.theme === "tropicale" ? " Jungle sur au moins 20 % de la map." : "";
      pushLog(room, `\uD83C\uDFB2 Thème : ${THEME_LABEL[generated.theme]} · plateau ${SHAPE_LABEL[generated.shape]} · ${barrier}.${biomeNote}`);
    }
    pushLog(room, `⚔️ ${room.mode === "mort" ? "Match à mort" : "Destruction militaire"} · 100 pièces · véhicules simples et usine au round ${SIMPLE_VEHICLE_UNLOCK_ROUND}, lourds au round ${HEAVY_VEHICLE_UNLOCK_ROUND}. ${room.mode === "destruction" ? "\uD83C\uDFF0 Forteresses 8❤️ blindées comme des tanks : infanterie −1❤️, tanks et explosifs ★ percent." : `\uD83D\uDC80 ${DEATHMATCH_EMPTY_TURN_LIMIT} tours sans soldat déployé = défaite.`}`);
    pushLog(room, `\uD83C\uDCCF Météo : ☀️ clair rounds 1-2, puis météo du biome toutes les 3 rounds.`);
  }
  if (!scenario) {
    const [f0, f1] = factionsOf(room);
    pushLog(room, `\uD83C\uDFA8 ${room.players[0]?.name} joue ${factionLabel(f0)} · ${room.players[1]?.name} joue ${factionLabel(f1)}.`);
  }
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
  return bands.reduce((sum, [amount, weight]) => sum + (coveredDamage2(room, target.col, target.row, amount, target.cardId) >= target.hp2 ? weight : 0), 0) / 6;
}
var targetValue = (u) => cardById(u.cardId)?.cost ?? 40;
function zoneCellsCount(room, col, row, radius, visible) {
  let n = 0;
  for (let c = 0;c < mapOf(room).cols; c++)
    for (let r = 0;r < mapOf(room).rows; r++)
      if (inMap(room, c, r) && hexDist([c, r], [col, row]) <= radius && !visible.has(key(c, r)))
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
    if (target.storyTag === "otage")
      return 26;
    if (target.storyTag === "fantome")
      return 42;
    if (target.storyTag === "convoi")
      return 18;
    if (target.storyTag === "lynx")
      return 16;
    if (d.id === "medecin" || d.id === "ingenieur" || d.id === "ambulance")
      return 27;
    if (d.id === "officier" || d.id === "poseur-mines")
      return 20;
    if (d.explosive || d.explosiveAbility)
      return 19;
    if (d.produces > 0)
      return 6 + d.produces * 1.5;
    if (d.id === "drone" || d.id === "eclaireur" || d.id === "helicoptere")
      return 18;
    if (d.id === "drone-kamikaze")
      return 16;
    if (isForestShotRevealed(room, target))
      return 17;
    if (d.id === "sniper" || d.id === "sniper-bionique" || d.id === "soldat-elite" || d.id === "mitrailleur")
      return 14;
    return 0;
  };
  const singleScore = (def, kind, target, attacksUsed = 0, zoneCenter = true, boosted = false) => {
    const profile = effectiveProfile2(def, kind, target, attacksUsed, zoneCenter, boosted);
    const jeepVsArmor = def.id === "jeep" && kind === "normale" && isArmored(cardById(target.cardId));
    const weights = profileWeights(def, kind, attacksUsed);
    const rawExpected = ((weights[0] ?? 0) * coveredDamage2(room, target.col, target.row, profile[0], target.cardId) + (weights[1] ?? 0) * coveredDamage2(room, target.col, target.row, profile[1], target.cardId) + (weights[2] ?? 0) * coveredDamage2(room, target.col, target.row, profile[2], target.cardId)) / 6 + (jeepVsArmor ? 0.5 : 0);
    const expected = Math.min(rawExpected, target.hp2);
    const kill = jeepVsArmor ? (killChance(room, profile, target, weights) + killChance(room, [profile[0] + 1, profile[1] + 1, profile[2] + 1], target, weights)) / 2 : killChance(room, profile, target, weights);
    const maxHp2 = (cardById(target.cardId)?.hp ?? 1) * 2;
    const woundedFocus = maxHp2 > 0 ? (1 - target.hp2 / maxHp2) * 11 : 0;
    const armoredTarget = isArmored(cardById(target.cardId));
    const antiArmor = armoredTarget && (def.explosive || kind === "grenade" || hasAntiArmorBonus(def)) ? 11 : armoredTarget && expected <= 1 ? -13 : 0;
    const overkill = Math.max(0, rawExpected - target.hp2) * (def.cost >= 80 || def.explosive ? 3.2 : 1.2);
    return expected * (7 + targetValue(target) / 14) + kill * (34 + targetValue(target) * 0.45) + (kill + Math.min(1, expected / 2.5) * 0.45) * roleBonus(target) + woundedFocus + antiArmor - overkill;
  };
  for (const unit of room.units.filter((u) => u.owner === ai && !isEmbarked(u) && (!u.attacked || u.cardId === "officier" && (u.abilityCooldown ?? 0) === 0))) {
    const def = unitDef(unit);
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
        if (missing <= 0 || hexDist([unit.col, unit.row], [patient.col, patient.row]) > (def.supportRange ?? def.range))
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
    if (unit.cardId === "ingenieur" && (unit.healCooldown ?? 0) === 0) {
      for (const vehicle of room.units.filter((u) => u.owner === ai && u.uid !== unit.uid && !isEmbarked(u) && cardById(u.cardId)?.kind === "vehicule" && (u.speedBonus ?? 0) === 0)) {
        if (hexDist([unit.col, unit.row], [vehicle.col, vehicle.row]) > (def.supportRange ?? def.range))
          continue;
        const vDef = cardById(vehicle.cardId);
        consider({
          unit,
          col: vehicle.col,
          row: vehicle.row,
          fallbackOnly: false,
          kind: "vitesse",
          score: 30 + Math.max(0, 4 - (vDef?.move ?? 2)) * 6 + (vDef?.cost ?? 0) * 0.08 + (vehicle.moved ? 0 : 6)
        });
      }
    }
    if (unit.cardId === "officier" && (unit.abilityCooldown ?? 0) === 0) {
      const aiVisibleBoost = new Set(visibleCellsFor(room, ai).map(([c, r]) => key(c, r)));
      const foesBoost = visibleFoesFor(room, ai, aiVisibleBoost);
      for (const ally of room.units.filter((u) => u.owner === ai && u.uid !== unit.uid && !isEmbarked(u) && !u.attacked && !isBoosted(room, u))) {
        const allyDef = cardById(ally.cardId);
        if (!canReceiveOfficerBoost(allyDef) || isEliteInWater(room, ally))
          continue;
        if (hexDist([unit.col, unit.row], [ally.col, ally.row]) > def.range)
          continue;
        const allyRange = attackRange(room, allyDef, ally.cardId === "grenadier" && (ally.grenadeCooldown ?? 0) === 0 ? "grenade" : "normale");
        const hasTarget = foesBoost.some((f) => hexDist([ally.col, ally.row], [f.col, f.row]) <= allyRange || isCoverShot(room, ally, f.col, f.row)) || room.mode === "destruction" && hexDist([ally.col, ally.row], mapOf(room).bases[0] ?? [0, 0]) <= allyRange;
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
    if (unit.attacked)
      continue;
    if (unit.cardId === SAPEUR_ID) {
      const detected = (room.mines ?? []).find((m) => m.owner !== ai && hexDist([unit.col, unit.row], [m.col, m.row]) <= 1);
      if (detected) {
        consider({
          unit,
          col: detected.col,
          row: detected.row,
          fallbackOnly: false,
          kind: "desamorcer",
          score: 36
        });
      } else {
        const objective = mapOf(room).bases[0] ?? [0, Math.floor(mapOf(room).rows / 2)];
        const cells = neighbors(room, unit.col, unit.row).filter(([c, r]) => !cellBlocked(room, c, r) && !(room.mines ?? []).some((m) => m.col === c && m.row === r)).sort((a, b) => hexDist(a, objective) - hexDist(b, objective));
        const cell = cells[0];
        const aiVisibleSapeur = new Set(visibleCellsFor(room, ai).map(([c, r]) => key(c, r)));
        const foeVehicleNear = visibleFoesFor(room, ai, aiVisibleSapeur).some((f) => cardById(f.cardId)?.kind === "vehicule" && !isFlying(cardById(f.cardId)) && hexDist([unit.col, unit.row], [f.col, f.row]) <= 5);
        const aiCoins = room.players[ai]?.coins ?? 0;
        const kind = foeVehicleNear && (unit.minesAntiTank ?? 0) > 0 && aiCoins >= SAPEUR_PRICES["mine-antichar"] ? "mine-antichar" : (unit.minesAntiInfantry ?? 0) > 0 && aiCoins >= SAPEUR_PRICES.mine ? "mine" : (unit.minesAntiTank ?? 0) > 0 && aiCoins >= SAPEUR_PRICES["mine-antichar"] ? "mine-antichar" : null;
        if (cell && kind) {
          consider({
            unit,
            col: cell[0],
            row: cell[1],
            fallbackOnly: true,
            kind,
            score: 18 + Math.max(0, 10 - hexDist(cell, objective))
          });
        } else if ((unit.wireStock ?? 0) > 0 && (room.players[ai]?.coins ?? 0) >= SAPEUR_PRICES.barbeles) {
          const wireCell = cells.find(([c, r]) => !elementAt(room, c, r));
          if (wireCell) {
            consider({
              unit,
              col: wireCell[0],
              row: wireCell[1],
              fallbackOnly: true,
              kind: "barbeles",
              score: 12 + Math.max(0, 10 - hexDist(wireCell, objective))
            });
          }
        }
      }
    }
    if (isEliteInWater(room, unit))
      continue;
    const grenadeReady = unit.cardId === "grenadier" && (unit.grenadeCooldown ?? 0) === 0;
    const aiVisible = new Set(visibleCellsFor(room, ai).map(([c, r]) => key(c, r)));
    const playerVisible = new Set(visibleCellsFor(room, 0).map(([c, r]) => key(c, r)));
    let targets;
    if (unit.cardId === "mortier") {
      targets = [];
      const ownBase = mapOf(room).bases[ai];
      for (let c = 0;c < mapOf(room).cols; c++)
        for (let r = 0;r < mapOf(room).rows; r++) {
          if (!inMap(room, c, r))
            continue;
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
      targets = visibleFoesFor(room, ai, aiVisible).filter((u) => hexDist([unit.col, unit.row], [u.col, u.row]) <= attackRange(room, def, "normale") || isCoverShot(room, unit, u.col, u.row)).map((u) => [u.col, u.row]);
      if (room.mode === "destruction") {
        const foeBase = mapOf(room).bases[0];
        if (foeBase && (hexDist([unit.col, unit.row], foeBase) <= attackRange(room, def, "normale") || isCoverShot(room, unit, foeBase[0], foeBase[1])))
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
        if (hexDist([unit.col, unit.row], [tc, tr]) > attackRange(room, def, kind) && !(kind === "normale" && isCoverShot(room, unit, tc, tr)))
          continue;
        const explosive = def.explosive || kind === "grenade";
        if (explosive) {
          const ownBaseCell = mapOf(room).bases[ai];
          const foggyMortar = unit.cardId === "mortier" && (weatherOf(room) === "brouillard" || !aiVisible.has(key(tc, tr)));
          const vetoRadius = def.blastRadius + (foggyMortar ? 1 : 0);
          if (ownBaseCell && hexDist(ownBaseCell, [tc, tr]) <= vetoRadius)
            continue;
          if (room.units.some((u) => u.owner === ai && u.uid !== unit.uid && hexDist([u.col, u.row], [tc, tr]) <= vetoRadius))
            continue;
        }
        if (!explosive) {
          if (!target && targetBase >= 0 && targetBase !== ai) {
            const rawProfile = damageProfile(def, kind, unit.attacksUsed ?? 0);
            const boostedNow = isBoosted(room, unit);
            const weights = profileWeights(def, kind, unit.attacksUsed ?? 0);
            const baseProfile = [0, 1, 2].map((i) => {
              const raw = rawProfile[i];
              const boostedRaw = boostedNow && raw > 0 ? raw + 1 : raw;
              return armorCoreDamage2(def, true, boostedRaw, false, [2, 5, 6][i] ?? 2).dmg2;
            });
            const jeepVsFortress = def.id === "jeep";
            const baseExpected = ((weights[0] ?? 0) * baseProfile[0] + (weights[1] ?? 0) * baseProfile[1] + (weights[2] ?? 0) * baseProfile[2]) / 6 + (jeepVsFortress ? 0.5 : 0);
            const foeBaseHp2 = room.baseHp2[0] ?? BASE_HP2;
            const canFinish = baseProfile[2] + (jeepVsFortress ? 1 : 0) >= foeBaseHp2;
            const forestRisk = isSoldierDef(def) && isForestCell(room, unit.col, unit.row) && !isForestShotRevealed(room, unit) && playerVisible.has(key(unit.col, unit.row)) ? 5 + def.cost * 0.07 + (def.hp <= 2 ? 7 : 0) : 0;
            consider({
              unit,
              col: tc,
              row: tr,
              kind,
              fallbackOnly: false,
              score: baseExpected * 27 + 20 + Math.max(0, BASE_HP2 - foeBaseHp2) * 2.2 + (canFinish ? 85 : 0) + (hasAntiArmorBonus(def) ? 11 : baseExpected <= 1 ? -13 : 0) - forestRisk - (unit.cardId === "drone-kamikaze" && !canFinish ? 30 : 0)
            });
          }
          if (target) {
            const forestRisk = isSoldierDef(def) && isForestCell(room, unit.col, unit.row) && !isForestShotRevealed(room, unit) && playerVisible.has(key(unit.col, unit.row)) ? 5 + def.cost * 0.07 + (def.hp <= 2 ? 7 : 0) : 0;
            const droneSuicide = unit.cardId === "drone-kamikaze";
            const targetIsVehicle = cardById(target.cardId)?.kind === "vehicule";
            const droneWorthIt = !droneSuicide || targetIsVehicle || isArmored(cardById(target.cardId)) || killChance(room, effectiveProfile2(def, kind, target, unit.attacksUsed ?? 0, true, isBoosted(room, unit)), target, profileWeights(def, kind, unit.attacksUsed ?? 0)) >= 0.5 && targetValue(target) >= 55;
            consider({
              unit,
              col: tc,
              row: tr,
              kind,
              score: singleScore(def, kind, target, unit.attacksUsed ?? 0, true, isBoosted(room, unit)) - forestRisk + (droneSuicide && targetIsVehicle && target.hp2 > 0 ? 14 : 0),
              fallbackOnly: droneSuicide && !droneWorthIt
            });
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
          return explosiveAmount2(def, boostedRaw, !!foeBaseCell && foeBaseCell[0] === tc && foeBaseCell[1] === tr) + baseExplosiveBonus2(def);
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
        if (unit.cardId === "mortier" && score > 0 && (weatherOf(room) === "brouillard" || !aiVisible.has(key(tc, tr))))
          score *= 0.72;
        if (isSoldierDef(def) && isForestCell(room, unit.col, unit.row) && !isForestShotRevealed(room, unit) && playerVisible.has(key(unit.col, unit.row)))
          score -= 5 + def.cost * 0.07 + (def.hp <= 2 ? 7 : 0);
        if (kind === "grenade" && hits.length < 2 && !baseHit && !(target && isArmored(cardById(target.cardId))) && !(target && killChance(room, effectiveProfile2(def, kind, target, unit.attacksUsed ?? 0, true, isBoosted(room, unit)), target, profileWeights(def, kind, unit.attacksUsed ?? 0)) >= 0.5))
          score -= 30;
        const blindMortar = unit.cardId === "mortier" && hits.length === 0 && !baseHit;
        if (blindMortar) {
          const foeBase = mapOf(room).bases[0];
          const foeSpawnCols = mapOf(room).spawnCols;
          const unseenZone = zoneCellsCount(room, tc, tr, def.blastRadius, aiVisible);
          score = (3 + unseenZone * 0.3) * 0.72 + (foeBase ? Math.max(0, 8 - hexDist([tc, tr], foeBase)) : 0) + (tc < foeSpawnCols ? 5 : 0) - ownScore;
        }
        const fallbackOnly = blindMortar || unit.cardId === "kamikaze" && !(hits.length >= 2 || baseHit || expected * hits.length >= 5 || target !== undefined && isArmored(cardById(target.cardId)) || target !== undefined && killChance(room, effectiveProfile2(def, kind, target, unit.attacksUsed ?? 0, true, isBoosted(room, unit)), target, profileWeights(def, kind, unit.attacksUsed ?? 0)) >= 0.5 && targetValue(target) >= 55);
        consider({ unit, col: tc, row: tr, score, fallbackOnly, kind });
      }
    }
    if (weatherOf(room) === "canicule" && unit.cardId !== "mortier") {
      for (const m of room.mirages ?? []) {
        const occupant = unitAt(room, m.col, m.row);
        if (m.viewer !== ai || occupant && isUnitVisibleTo(room, occupant, ai))
          continue;
        if (hexDist([unit.col, unit.row], [m.col, m.row]) > attackRange(room, def, "normale") && !isCoverShot(room, unit, m.col, m.row))
          continue;
        if (def.explosive && room.units.some((u) => u.owner === ai && u.uid !== unit.uid && hexDist([u.col, u.row], [m.col, m.row]) <= def.blastRadius))
          continue;
        const mDef = cardById(m.cardId);
        consider({
          unit,
          col: m.col,
          row: m.row,
          kind: "normale",
          score: 16 + (mDef?.cost ?? 50) * 0.14 + expectedAmount2(def.damage2) * 4,
          fallbackOnly: unit.cardId === "kamikaze"
        });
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
    const cells = neighbors(room, jeep.col, jeep.row).filter(([c, r]) => !cellBlocked(room, c, r) || canClimb(passenger.cardId, elementAt(room, c, r)?.type) && !unitAt(room, c, r) && baseAt(room, c, r) < 0);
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
function aiPathDistances(room, objective, unit) {
  const def = unit ? unitDef(unit) : undefined;
  const swimmer = unit?.cardId === "soldat-elite";
  const flies = !!unit && FLYING_IDS.has(unit.cardId);
  const iceBlocked = (c, r) => isFrozenWaterCell(room, c, r) && !isSoldierDef(def) && !flies && !(unit && isFrozenWaterCell(room, unit.col, unit.row));
  const dist = new Map([[key(objective[0], objective[1]), 0]]);
  const queue = [objective];
  while (queue.length) {
    const cur = queue.shift();
    if (!cur)
      break;
    const cost = dist.get(key(cur[0], cur[1])) ?? 0;
    for (const [nc, nr] of neighbors(room, cur[0], cur[1])) {
      if (isBlocking(room, nc, nr) && !(swimmer && isWaterCell(room, nc, nr)) && !(unit && canClimb(unit.cardId, elementAt(room, nc, nr)?.type)) || iceBlocked(nc, nr) || baseAt(room, nc, nr) >= 0 || !flies && def?.kind === "vehicule" && isHouseCell(room, nc, nr) || unit?.cardId === "tank-lourd" && isForestCell(room, nc, nr) || !flies && unit && knownEnemyMineAt(room, unit.owner, nc, nr))
        continue;
      const next = cost + (isWire(room, nc, nr) && !isArmored(def) || isMud(room, nc, nr) || swimmer && isWaterCell(room, nc, nr) ? 2 : 1);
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
  for (const unit of room.units.filter((u) => u.owner === ai && u.cardId === "sniper-bionique" && !u.moved && !u.attacked && !isEmbarked(u))) {
    const aiVisibleNow = new Set(visibleCellsFor(room, ai).map(([c, r]) => key(c, r)));
    const armoredClose = visibleFoesFor(room, ai, aiVisibleNow).some((f) => isArmored(cardById(f.cardId)) && hexDist([unit.col, unit.row], [f.col, f.row]) <= 4);
    if (armoredClose !== !!unit.visionMode) {
      performToggleVisionMode(room, ai, unit);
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
      if (weatherOf(room) === "blizzard" && def.kind === "vehicule" && allies.length > 0)
        score -= 30;
      if (def.id === "medecin" && wounded)
        score += 20;
      if (def.id === "ambulance" && wounded)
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
      if (room.mode === "destruction" && (def.explosive || def.explosiveAbility || hasAntiArmorBonus(def)))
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
      const stayBack = !!chosen && (chosen.produces > 0 || chosen.range >= 4 || !!chosen.heal2 || chosen.id === "ambulance");
      const aiVisibleSpawn = new Set(visibleCellsFor(room, ai).map(([c, r]) => key(c, r)));
      const visibleFoesSpawn = visibleFoesFor(room, ai, aiVisibleSpawn);
      const cellScore = ([c, r]) => {
        let score = -Math.abs(r - Math.floor(mapOf(room).rows / 2)) * 0.7;
        score += stayBack ? c * 1.4 : -c * 1.4;
        if (isCover(room, c, r) && !(chosen && FLYING_IDS.has(chosen.id)))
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
      const spawnCandidates = freeSpawn.filter(([c, r]) => (isSoldierDef(chosen) || !isFrozenWaterCell(room, c, r)) && !(chosen?.kind === "vehicule" && isHouseCell(room, c, r)) && !(chosen?.id === "tank-lourd" && isForestCell(room, c, r)));
      const cell = [...spawnCandidates].sort((a, b) => cellScore(b) - cellScore(a))[0];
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
      const foeDef = unitDef(foe);
      if (!foeDef || foeDef.range === 0)
        continue;
      const dist = hexDist([c, r], [foe.col, foe.row]);
      const foeRange = attackRange(room, foeDef, foe.cardId === "grenadier" && (foe.grenadeCooldown ?? 0) === 0 ? "grenade" : "normale");
      const foeCover = foe.cardId === "char-moyen" && visibleFoes.some((o) => o.uid !== foe.uid && o.cardId === "char-moyen" && hexDist([o.col, o.row], [foe.col, foe.row]) <= 2 && hexDist([c, r], [o.col, o.row]) <= 1);
      if (dist > foeRange + foeDef.move && !foeCover)
        continue;
      let dmg = expectedAmount2(foeDef.damage2) + (foeDef.secondDamage2 ? expectedAmount2(foeDef.secondDamage2, [1, 4, 1]) : 0);
      if (dist > foeRange && !foeCover)
        dmg *= 0.45;
      if (isCover(room, c, r) && !FLYING_IDS.has(unit.cardId))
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
    if (d.id === "medecin" || d.id === "ingenieur" || d.id === "ambulance")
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
    const def = unitDef(unit);
    if (!def || def.move === 0 || def.produces > 0)
      continue;
    if (room.story?.kind === "pont" && unit.storyTag === "elite-gris" && elementAt(room, unit.col, unit.row)?.type === "pont" && unit.hp2 > 4)
      continue;
    if (room.story && unit.storyTag === "garde" && unit.hp2 > 2)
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
    } else if (unit.cardId === "ambulance") {
      const patients = room.units.filter((u) => u.owner === ai && u.uid !== unit.uid && !isEmbarked(u) && isSoldierDef(cardById(u.cardId)) && u.hp2 < (cardById(u.cardId)?.hp ?? 1) * 2).sort((a, b) => hexDist([unit.col, unit.row], [a.col, a.row]) - hexDist([unit.col, unit.row], [b.col, b.row]));
      const allies = room.units.filter((u) => u.owner === ai && u.uid !== unit.uid && !isEmbarked(u) && isSoldierDef(cardById(u.cardId)));
      const anchor = patients[0] ?? allies.sort((a, b) => targetValue(b) - targetValue(a))[0];
      if (anchor)
        objective = [anchor.col, anchor.row];
      desired = 1;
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
      desired = def.supportRange ?? def.range;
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
    } else if (room.mode === "destruction" && (explosive || hasAntiArmorBonus(def))) {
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
    const sieging = room.mode === "destruction" && (explosive || hasAntiArmorBonus(def)) && foeBaseCell && hexDist([unit.col, unit.row], foeBaseCell) <= def.range + 1;
    if (unit.cardId !== "kamikaze" && unit.cardId !== "drone-kamikaze" && !(unit.cardId === "jeep" && passengerOf(room, unit)) && !sieging && maxHp2 > 2 && unit.hp2 <= Math.max(2, maxHp2 / 3) && visibleFoes.some((f) => hexDist([unit.col, unit.row], [f.col, f.row]) <= (cardById(f.cardId)?.range ?? 1) + 2)) {
      const medic = room.units.filter((u) => {
        if (u.owner !== ai || u.uid === unit.uid || isEmbarked(u))
          return false;
        const kind = def.kind;
        return kind === "vehicule" ? u.cardId === "ingenieur" : (u.cardId === "medecin" || u.cardId === "ambulance") && (kind === "troupe" || kind === "explosif");
      }).sort((a, b) => hexDist([unit.col, unit.row], [a.col, a.row]) - hexDist([unit.col, unit.row], [b.col, b.row]))[0];
      const ownBase = mapOf(room).bases[ai];
      objective = medic ? [medic.col, medic.row] : ownBase ?? objective;
      desired = medic ? medic.cardId === "ambulance" ? 1 : 2 : 1;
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
    const pathDist = aiPathDistances(room, objective, unit);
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
      const fliesUnit = FLYING_IDS.has(unit.cardId);
      if (!fliesUnit && isCover(room, c, r))
        gain += threatHere > 0 ? 0.95 : 0.5;
      if (!fliesUnit && isCover(room, unit.col, unit.row) && !isCover(room, c, r) && threatNow > 0)
        gain -= 0.45;
      if (unit.cardId === "soldat-elite" && isWaterCell(room, c, r) && !isWaterCell(room, unit.col, unit.row))
        gain -= path < currentPath - 1 ? 0.4 : 1.6;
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
        return rightKind && u.hp2 < (cardById(u.cardId)?.hp ?? 1) * 2 && hexDist([c, r], [u.col, u.row]) <= (def.supportRange ?? def.range);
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
    description: "Crée un salon privé Mate of War et renvoie son code de 6 lettres et le jeton secret de l'hôte. L'identifiant d'appareil (sans compte) sert au classement global : seul son hash est gardé.",
    privileged: [privileged.externalLeaderboard],
    request: z.object({ name: z.string().trim().min(1).max(20), mapSize: z.enum(["petit", "moyen", "grand", "bataille"]).optional(), mapShape: z.enum(["rectangle", "rond", "hexagone", "losange", "croix", "aleatoire"]).optional(), storyCompleted: z.array(z.number().int().min(0).max(4)).max(5).optional(), deviceId: deviceIdArg }),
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
        factions: ["bleu", "gris"],
        rps: freshRps(),
        mapSize: args.mapSize ?? "moyen",
        mapShapeChoice: "aleatoire",
        mode: "mort",
        phase: "lobby",
        players: [{ ...newPlayer(args.name, await hashToken(token), deviceHash, await seatIdentityHash(ctx)), storyCompleted: args.storyCompleted ?? [] }],
        turn: 0,
        turnNumber: 1,
        units: [],
        baseHp2: [BASE_HP2, BASE_HP2],
        winner: null,
        winReason: "",
        log: [`\uD83C\uDFE0 ${args.name} a créé le salon ${code}.`],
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
    description: "Crée une partie solo (escarmouche) contre l'IA : le joueur compose son deck et choisit de jouer les Bleus ou les Gris dans le lobby (l'IA prend l'autre camp), l'IA a son propre deck valide et joue côté serveur. L'identifiant d'appareil (sans compte) sert au classement global : seul son hash est gardé.",
    privileged: [privileged.externalLeaderboard],
    request: z.object({ name: z.string().trim().min(1).max(20), mapSize: z.enum(["petit", "moyen", "grand", "bataille"]).optional(), mapShape: z.enum(["rectangle", "rond", "hexagone", "losange", "croix", "aleatoire"]).optional(), storyCompleted: z.array(z.number().int().min(0).max(4)).max(5).optional(), deviceId: deviceIdArg }),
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
        factions: ["bleu", "gris"],
        rps: null,
        mapSize: args.mapSize ?? "moyen",
        mapShapeChoice: "aleatoire",
        mode: "mort",
        phase: "lobby",
        players: [{ ...newPlayer(args.name, await hashToken(token), deviceHash), storyCompleted: args.storyCompleted ?? [] }, ai],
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
  createStoryRoom: defineAction({
    description: "Lance une mission du mode Histoire (5 chapitres) contre l'armée grise qui envahit la vallée pour ses cristaux : map écrite selon le récit dans le biome du chapitre (vallée, marécage miné pour le convoi, jungle, ville, montagne — jamais aléatoire), zone bleue marquée seulement quand l'objectif demande d'y rentrer (convoi : les deux camions obligatoires, un détruit = mission perdue ; retour de Lynx), jamais de zone grise peinte, escouade déjà déployée, renforts et météo imposés, objectif propre à chaque chapitre forcé serveur (prendre le pont, ramener le convoi de cristaux à travers le marécage aux mines enterrées invisibles, détruire les 3 Tanks Foudre prototypes (2 au départ, le 3e arrive après la destruction du premier, 2 mortiers gris cachés dans le brouillard dès le début qui pilonnent l'escouade, troupes normales non suivies à la trace comme les tanks), voler les plans du laboratoire avec Lynx, détruire la forteresse grise de 10 cœurs derrière sa rivière et ses bunkers, et le Tank Foudre Mk II, avec le Tank Foudre prototype en main jouable au round 5). Ne compte pas au classement global.",
    privileged: [privileged.externalLeaderboard],
    request: z.object({ name: z.string().trim().min(1).max(20), chapter: z.number().int().min(0).max(4), deviceId: deviceIdArg }),
    response: z.object({ code: z.string(), token: z.string(), view: viewSchema }),
    async handler(ctx, args) {
      const scenario = STORY_SCENARIOS[args.chapter];
      if (!scenario)
        throw new Error("Chapitre d'histoire inconnu.");
      let code = randomCode();
      for (let i = 0;i < 10 && await loadRoom(ctx, code); i++)
        code = randomCode();
      const token = randomToken();
      const deviceHash = await hashDeviceId(args.deviceId);
      if (deviceHash)
        await ensureLeaderboardPlayerBestEffort(ctx, deviceHash, args.name);
      const ai = {
        ...newPlayer("Armée grise", await hashToken(randomToken())),
        isAI: true,
        deck: [...scenario.aiHand, ...scenario.aiDraw],
        ready: true
      };
      const room = {
        code,
        solo: true,
        factions: ["bleu", "gris"],
        rps: null,
        story: {
          chapter: args.chapter,
          kind: scenario.kind,
          title: scenario.title,
          objective: scenario.objective,
          detail: scenario.detail,
          roundLimit: scenario.roundLimit
        },
        mapSize: scenario.mapSize,
        mode: scenario.mode,
        phase: "lobby",
        players: [
          { ...newPlayer(args.name, await hashToken(token), deviceHash), deck: [...scenario.playerHand, ...scenario.playerDraw], ready: true },
          ai
        ],
        turn: 0,
        turnNumber: 1,
        units: [],
        baseHp2: [...scenario.baseHp2],
        winner: null,
        winReason: "",
        log: [`\uD83C\uDFAC ${args.name} commence ${scenario.title}.`],
        lastEvent: null,
        nextUid: 1,
        nextEventId: 1,
        createdAt: Date.now()
      };
      startGameCore(room);
      await saveRoom(ctx, room);
      return { code, token, view: viewFor(room, 0) };
    }
  }),
  joinRoom: defineAction({
    description: "Rejoint un salon Mate of War avec son code de 6 lettres (2 joueurs maximum). L'identifiant d'appareil (sans compte) sert au classement global : seul son hash est gardé.",
    privileged: [privileged.externalLeaderboard],
    request: z.object({ code: z.string().trim().length(6), name: z.string().trim().min(1).max(20), storyCompleted: z.array(z.number().int().min(0).max(4)).max(5).optional(), deviceId: deviceIdArg }),
    response: z.object({ code: z.string(), token: z.string(), view: viewSchema }),
    async handler(ctx, args) {
      const room = await loadRoom(ctx, args.code.toUpperCase());
      if (!room)
        throw new Error("Salon introuvable. Vérifie le code.");
      if (room.players.length >= 2)
        throw new Error("Ce salon est déjà plein (2 joueurs).");
      if (room.phase !== "lobby")
        throw new Error("La partie a déjà commencé dans ce salon.");
      const token = randomToken();
      const deviceHash = await hashDeviceId(args.deviceId);
      if (deviceHash)
        await ensureLeaderboardPlayerBestEffort(ctx, deviceHash, args.name);
      room.players.push({ ...newPlayer(args.name, await hashToken(token), deviceHash, await seatIdentityHash(ctx)), storyCompleted: args.storyCompleted ?? [] });
      room.factions = ["bleu", "gris"];
      room.rps = freshRps();
      pushLog(room, `\uD83D\uDC4B ${args.name} a rejoint le salon. ✊✋✌️ Pierre-feuille-ciseau : le gagnant choisit de jouer les Bleus ou les Gris !`);
      await saveRoom(ctx, room);
      return { code: room.code, token, view: viewFor(room, 1) };
    }
  }),
  getState: defineAction({
    description: "Renvoie l'état du salon filtré pour ce joueur (synchronisation par polling, heartbeat : le salon n'expire jamais tant qu'un joueur est présent, aucune limite de temps dans le lobby ni en partie).",
    privileged: [privileged.externalLeaderboard],
    request: z.object({ ...authArgs }),
    response: z.object({ view: viewSchema }),
    async handler(ctx, args) {
      const { room, idx } = await authPlayer(ctx, args.code, args.token);
      return { view: viewFor(room, idx) };
    }
  }),
  getReplay: defineAction({
    description: "Renvoie l'historique complet de la partie terminée pour générer sa vidéo sans brouillard (alliés et ennemis visibles, mines et passager de la voiture blindée compris). Refusé pendant la partie pour ne jamais révéler les positions cachées.",
    privileged: [privileged.externalLeaderboard],
    request: z.object({ ...authArgs }),
    response: z.object({ replay: replaySchema }),
    async handler(ctx, args) {
      const { room, idx } = await authPlayer(ctx, args.code, args.token, "none");
      return { replay: replayPayload(room, idx) };
    }
  }),
  getLeaderboard: defineAction({
    description: "Classement global durable de tous les joueurs, sans compte : top 50 par points (victoire 3, égalité 1), ma place et mes stats, conservés hors du disque éphémère de l'hébergeur quand la base externe est configurée. L'identifiant d'appareil local (jamais l'IP, seul son hash est gardé) retrouve ma ligne ; le pseudo envoyé la renomme sans créer de nouvelle ligne.",
    privileged: [privileged.externalLeaderboard],
    request: z.object({ deviceId: deviceIdArg, name: z.string().trim().max(20).optional() }),
    response: z.object({ leaderboard: leaderboardSchema, devMode: z.boolean() }),
    async handler(ctx, args) {
      const deviceHash = await hashDeviceId(args.deviceId);
      const devMode = deviceHash && args.name ? await ensureLeaderboardPlayer(ctx, deviceHash, args.name) : await resolveDevMode(ctx, deviceHash);
      return { leaderboard: await leaderboardPayload(ctx, deviceHash), devMode };
    }
  }),
  syncLeaderboard: defineAction({
    description: "Lie ce joueur du salon à son identifiant d'appareil pour le classement global (salons créés avant le classement global, reprise sur un autre appareil), renomme sa ligne au pseudo actuel et enregistre le résultat si la partie est terminée — une seule fois par partie et par place, jamais en double.",
    privileged: [privileged.externalLeaderboard],
    request: z.object({ ...authArgs, deviceId: z.string().trim().min(16).max(128).regex(/^[A-Za-z0-9_-]+$/), name: z.string().trim().max(20).optional() }),
    response: z.object({ leaderboard: leaderboardSchema, devMode: z.boolean() }),
    async handler(ctx, args) {
      const { room, idx } = await authPlayer(ctx, args.code, args.token);
      const deviceHash = await hashDeviceId(args.deviceId);
      if (!deviceHash)
        throw new Error("Identifiant d'appareil invalide.");
      const player = room.players[idx];
      if (!player)
        throw new Error("Joueur introuvable.");
      const devMode = await ensureLeaderboardPlayer(ctx, deviceHash, args.name || player.name);
      if (player.deviceHash !== deviceHash) {
        player.deviceHash = deviceHash;
        await saveRoom(ctx, room, false, false);
      }
      await recordFinishedRoom(ctx, room);
      return { leaderboard: await leaderboardPayload(ctx, deviceHash), devMode };
    }
  }),
  setSoloPaused: defineAction({
    description: "Mode solo uniquement : met la partie en pause (onglet caché, page fermée, déconnexion) ou la reprend — IA en attente, session conservée, aucune limite de temps, l'absence ne fait jamais perdre. Sans effet en multijoueur.",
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
  playRps: defineAction({
    description: "Multijoueur, dans le lobby : joue pierre, feuille ou ciseau (choix secret tant que les deux joueurs n'ont pas choisi ; égalité = on rejoue, le gagnant choisit ensuite de jouer les Bleus ou les Gris avec setFaction).",
    privileged: [privileged.externalLeaderboard],
    request: z.object({ ...authArgs, choice: z.enum(["pierre", "feuille", "ciseau"]) }),
    response: z.object({ view: viewSchema }),
    async handler(ctx, args) {
      const { room, idx } = await authPlayer(ctx, args.code, args.token);
      if (room.solo || room.story)
        throw new Error("✊✋✌️ Le pierre-feuille-ciseau, c'est en multijoueur : en escarmouche, tu choisis ton camp directement.");
      if (room.phase !== "lobby")
        throw new Error("Le pierre-feuille-ciseau se joue dans le lobby, avant la partie.");
      if (room.players.length < 2)
        throw new Error("⏳ Attends le 2e joueur pour le pierre-feuille-ciseau.");
      room.rps ??= freshRps();
      const rps = room.rps;
      if (rps.done)
        throw new Error("\uD83C\uDFA8 Les camps sont déjà choisis pour cette partie.");
      if (rps.winner !== null)
        throw new Error(`✊✋✌️ ${room.players[rps.winner]?.name} a gagné le duel : à lui de choisir son camp.`);
      rps.choices[idx] = args.choice;
      const [a, b] = [rps.choices[0], rps.choices[1]];
      if (a && b) {
        rps.lastChoices = [a, b];
        const w = rpsWinner(a, b);
        rps.lastWinner = w;
        if (w === null) {
          rps.choices = [null, null];
          rps.round++;
          pushLog(room, `✊✋✌️ ${RPS_LABEL[a]} contre ${RPS_LABEL[b]} : égalité ! On rejoue (manche ${rps.round}).`);
          pushEvent(room, "info", "✊✋✌️ Égalité ! On rejoue le pierre-feuille-ciseau.", null, null, null);
        } else {
          rps.winner = w;
          pushLog(room, `✊✋✌️ ${room.players[0]?.name} : ${RPS_LABEL[a]} · ${room.players[1]?.name} : ${RPS_LABEL[b]} — ${room.players[w]?.name} gagne et choisit son camp !`);
          pushEvent(room, "info", `✊✋✌️ ${room.players[w]?.name} gagne le duel et choisit son camp !`, null, null, w);
        }
      }
      await saveRoom(ctx, room);
      return { view: viewFor(room, idx) };
    }
  }),
  setFaction: defineAction({
    description: "Choix du camp dans le lobby : en escarmouche solo, le joueur choisit de jouer les Bleus ou les Gris (l'IA prend l'autre camp) ; en multijoueur, seul le gagnant du pierre-feuille-ciseau choisit, l'autre joueur prend le camp restant. Mode Histoire : camps imposés, bleus contre gris.",
    privileged: [privileged.externalLeaderboard],
    request: z.object({ ...authArgs, faction: z.enum(["bleu", "gris"]) }),
    response: z.object({ view: viewSchema }),
    async handler(ctx, args) {
      const { room, idx } = await authPlayer(ctx, args.code, args.token);
      if (room.story)
        throw new Error("\uD83C\uDFAC Mission histoire : tu joues les Bleus contre l'armée grise, c'est le récit.");
      if (room.phase !== "lobby")
        throw new Error("Le camp se choisit dans le lobby, avant la partie.");
      if (room.solo) {
        if (idx !== 0)
          throw new Error("Seul le joueur humain choisit son camp en escarmouche.");
        room.factions = [args.faction, otherFaction(args.faction)];
        pushLog(room, `\uD83C\uDFA8 Tu joues ${factionLabel(args.faction)}, l'IA joue ${factionLabel(otherFaction(args.faction))}.`);
      } else {
        room.rps ??= freshRps();
        if (room.rps.done)
          throw new Error("\uD83C\uDFA8 Les camps sont déjà choisis pour cette partie.");
        if (room.rps.winner === null)
          throw new Error("✊✋✌️ D'abord le pierre-feuille-ciseau : le gagnant choisira son camp.");
        if (room.rps.winner !== idx)
          throw new Error(`✊✋✌️ ${room.players[room.rps.winner]?.name} a gagné le duel : c'est lui qui choisit son camp, tu prendras l'autre.`);
        room.factions = idx === 0 ? [args.faction, otherFaction(args.faction)] : [otherFaction(args.faction), args.faction];
        room.rps.done = true;
        pushLog(room, `\uD83C\uDFA8 ${room.players[idx]?.name} choisit ${factionLabel(args.faction)} · ${room.players[idx === 0 ? 1 : 0]?.name} joue ${factionLabel(otherFaction(args.faction))}.`);
        pushEvent(room, "info", `\uD83C\uDFA8 ${room.players[idx]?.name} joue ${factionLabel(args.faction)} !`, null, null, idx);
      }
      await saveRoom(ctx, room);
      return { view: viewFor(room, idx) };
    }
  }),
  setMode: defineAction({
    description: "L'hôte choisit le mode : Match à mort ou Destruction militaire.",
    privileged: [privileged.externalLeaderboard],
    request: z.object({ ...authArgs, mode: z.enum(["mort", "destruction"]) }),
    response: z.object({ view: viewSchema }),
    async handler(ctx, args) {
      const { room, idx } = await authPlayer(ctx, args.code, args.token);
      if (idx !== 0)
        throw new Error("Seul l'hôte choisit le mode.");
      if (room.story)
        throw new Error("\uD83C\uDFAC Mission histoire : le mode est imposé par le chapitre.");
      if (room.phase !== "lobby")
        throw new Error("Le mode se choisit dans le lobby.");
      room.mode = args.mode;
      if (room.solo && room.players[1]) {
        room.players[1].deck = [...AI_DECKS[args.mode]];
        room.players[1].ready = true;
      }
      pushLog(room, `\uD83C\uDFAF Mode : ${args.mode === "mort" ? "Match à mort" : "Destruction militaire"}.`);
      await saveRoom(ctx, room);
      return { view: viewFor(room, idx) };
    }
  }),
  setMapSize: defineAction({
    description: "L'hôte choisit la grandeur de la map dans le lobby : Petit, Moyen, Grand ou Champ de bataille (énorme). La forme du plateau (rectangle, rond, hexagone, losange ou croix) est toujours tirée au hasard au lancement, elle ne se choisit pas.",
    privileged: [privileged.externalLeaderboard],
    request: z.object({ ...authArgs, mapSize: z.enum(["petit", "moyen", "grand", "bataille"]), mapShape: z.enum(["rectangle", "rond", "hexagone", "losange", "croix", "aleatoire"]).optional() }),
    response: z.object({ view: viewSchema }),
    async handler(ctx, args) {
      const { room, idx } = await authPlayer(ctx, args.code, args.token);
      if (idx !== 0)
        throw new Error("Seul l'hôte choisit la taille de la map.");
      if (room.story)
        throw new Error("\uD83C\uDFAC Mission histoire : la map est celle du chapitre, écrite selon le récit.");
      if (room.phase !== "lobby")
        throw new Error("La taille de la map se choisit dans le lobby.");
      room.mapSize = args.mapSize;
      room.mapShapeChoice = "aleatoire";
      room.map = undefined;
      const labels = { petit: "Petit", moyen: "Moyen", grand: "Grand", bataille: "Champ de bataille" };
      pushLog(room, `\uD83D\uDDFA️ Map : ${labels[args.mapSize]} (${mapOf(room).cols}×${mapOf(room).rows}) · forme \uD83C\uDFB2 aléatoire. Au lancement : thème, forme et map tirés au hasard, symétriques des deux côtés.`);
      await saveRoom(ctx, room);
      return { view: viewFor(room, idx) };
    }
  }),
  setDeck: defineAction({
    description: "Enregistre le deck du joueur dans le lobby, même en cours de composition (0 à 8 cartes, autosauvegarde à chaque ajout/retrait : maximum 3 véhicules, 2 exemplaires par carte, 1 usine), validé côté serveur. Aucune limite de temps dans le lobby : le deck partiel est conservé en cas de coupure, de crash ou de reprise du salon ; il faut 8 cartes pour être prêt.",
    privileged: [privileged.externalLeaderboard],
    request: z.object({ ...authArgs, cards: z.array(z.string()).max(8), storyCompleted: z.array(z.number().int().min(0).max(4)).max(5).optional() }),
    response: z.object({ view: viewSchema }),
    async handler(ctx, args) {
      const { room, idx } = await authPlayer(ctx, args.code, args.token);
      if (room.story)
        throw new Error("\uD83C\uDFAC Mission histoire : tes renforts sont imposés par le chapitre.");
      if (room.phase !== "lobby")
        throw new Error("Le deck se compose dans le lobby.");
      let vehicles = 0;
      const copies = new Map;
      for (const id of args.cards) {
        const def = cardById(id);
        if (!def)
          throw new Error(`Carte inconnue : ${id}`);
        if (def.storyOnly)
          throw new Error(`⚡ ${def.name} est une machine secrète du mode Histoire : elle n'existe pas dans les decks normaux.`);
        if (def.kind === "vehicule")
          vehicles++;
        const n = (copies.get(id) ?? 0) + 1;
        copies.set(id, n);
        if (n > def.maxCopies)
          throw new Error(`Maximum ${def.maxCopies} exemplaire${def.maxCopies > 1 ? "s" : ""} de ${def.name} dans le deck.`);
      }
      if (vehicles > 3)
        throw new Error("Maximum 3 véhicules dans le deck.");
      const p = room.players[idx];
      if (!p)
        throw new Error("Joueur introuvable.");
      if (args.storyCompleted)
        p.storyCompleted = [...new Set(args.storyCompleted)];
      assertDeckCampaignUnlocked(args.cards, p.storyCompleted);
      p.deck = args.cards;
      if (p.deck.length !== 8)
        p.ready = false;
      await saveRoom(ctx, room, false);
      return { view: viewFor(room, idx) };
    }
  }),
  setReady: defineAction({
    description: "Marque le joueur prêt (deck de 8 cartes obligatoire).",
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
      pushLog(room, args.ready ? `✅ ${p.name} est prêt.` : `⏳ ${p.name} n'est plus prêt.`);
      await saveRoom(ctx, room);
      return { view: viewFor(room, idx) };
    }
  }),
  startGame: defineAction({
    description: "L'hôte lance la partie quand les 2 joueurs sont prêts (en multi, après le pierre-feuille-ciseau du lobby : le gagnant a choisi de jouer les Bleus ou les Gris) : 100 pièces, pioche de départ.",
    privileged: [privileged.externalLeaderboard],
    request: z.object({ ...authArgs }),
    response: z.object({ view: viewSchema }),
    async handler(ctx, args) {
      const { room, idx } = await authPlayer(ctx, args.code, args.token);
      if (idx !== 0)
        throw new Error("Seul l'hôte lance la partie.");
      if (room.phase !== "lobby")
        throw new Error("La partie est déjà lancée.");
      if (room.players.length < 2)
        throw new Error("Il faut 2 joueurs pour lancer la partie.");
      if (!room.players.every((p) => p.ready && p.deck.length === 8))
        throw new Error("Les deux joueurs doivent avoir un deck de 8 cartes et être prêts.");
      if (!room.solo && !room.story && !room.rps?.done)
        throw new Error("✊✋✌️ D'abord le pierre-feuille-ciseau : le gagnant choisit de jouer les Bleus ou les Gris, ensuite on lance la partie.");
      startGameCore(room);
      await saveRoom(ctx, room);
      return { view: viewFor(room, idx) };
    }
  }),
  summon: defineAction({
    description: "Invoque une carte de la main en payant son coût, sur la zone de déploiement du joueur. Déblocages forcés serveur : voiture blindée/camion/tank léger/drone kamikaze et usine à partir du round 4, Tank Foudre prototype (chapitre 5) à partir du round 5, tank moyen/tank lourd/hélicoptère/drone éclaireur à partir du round 7 (1 round = les 2 joueurs ont joué 1 tour).",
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
    description: "Joue la carte Medkit depuis la main (30 pièces, consommée) : +2 cœurs immédiats à un soldat allié blessé (soldats seulement, pas les véhicules), type de cible forcé côté serveur.",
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
    description: "Déplace une unité selon son déplacement (météo du biome comprise : blizzard = véhicules immobiles, pluie/tempête/inondation = -1 ; eau gelée du biome neige traversable à pied seulement (véhicules au sol par les ponts, hélicoptère/drone en survol sans s'y poser), canyon du désert infranchissable hors passages rocheux, aucun véhicule dans les maisons de ville (vol en survol sans pose), ruines bloquantes sauf sniper et sniper bionique qui peuvent y entrer et y rester, montagnes/rochers bloquants sauf sniper bionique qui les escalade ; sniper bionique en mode vision secondaire : déplacement 1, éclairage 3, portée 3), sans traverser obstacles ni unités ; si la case visée est occupée par un ennemi caché dans le brouillard (ou le chemin bloqué par lui), l'unité est guidée automatiquement jusqu'à la case libre atteignable la plus proche de la case visée.",
    privileged: [privileged.externalLeaderboard],
    request: z.object({ ...authArgs, uid: z.number().int(), col: z.number().int(), row: z.number().int() }),
    response: z.object({ view: viewSchema }),
    async handler(ctx, args) {
      const { room, idx } = await authPlayer(ctx, args.code, args.token);
      requireTurn(room, idx);
      const unit = room.units.find((u) => u.uid === args.uid);
      if (!unit || unit.owner !== idx)
        throw new Error("Cette unité ne t'appartient pas.");
      performMove(room, idx, unit, args.col, args.row);
      await saveRoom(ctx, room);
      return { view: viewFor(room, idx) };
    }
  }),
  embarkJeep: defineAction({
    description: "Fait monter un soldat allié dans une voiture blindée alliée vide : le soldat doit être sur une case voisine de la voiture blindée (1 passager max). 1 seule action monter OU descendre par tour et par joueur (toutes voitures blindées confondues). Le passager est caché et protégé, ne peut pas agir, et meurt si la voiture blindée est détruite avec lui dedans.",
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
        throw new Error("Cette voiture blindée ne t'appartient pas.");
      performEmbark(room, idx, soldier, jeep);
      await saveRoom(ctx, room);
      return { view: viewFor(room, idx) };
    }
  }),
  disembarkJeep: defineAction({
    description: "Fait descendre le passager d'une voiture blindée alliée sur une case libre voisine de la voiture blindée ; il peut ensuite agir normalement s'il n'avait pas encore agi. 1 seule action monter OU descendre par tour et par joueur (toutes voitures blindées confondues) : impossible de descendre le tour même où il est monté.",
    privileged: [privileged.externalLeaderboard],
    request: z.object({ ...authArgs, jeepUid: z.number().int(), col: z.number().int(), row: z.number().int() }),
    response: z.object({ view: viewSchema }),
    async handler(ctx, args) {
      const { room, idx } = await authPlayer(ctx, args.code, args.token);
      requireTurn(room, idx);
      const jeep = room.units.find((u) => u.uid === args.jeepUid);
      if (!jeep || jeep.owner !== idx)
        throw new Error("Cette voiture blindée ne t'appartient pas.");
      performDisembark(room, idx, jeep, args.col, args.row);
      await saveRoom(ctx, room);
      return { view: viewFor(room, idx) };
    }
  }),
  attack: defineAction({
    description: "Attaque ou soin dans la portée : lancer de dé serveur, dégâts propres à chaque carte selon [1-2]/[3-5]/[6] ; Soldat d'élite : 2 attaques par tour (arme principale puis pistolet dé1=0, dés2-5=0,5, dé6=1 cœur, cibles au choix, épuisé après la 2e) ; explosifs en zone étoile (lance-roquettes et mortier : case visée dégâts pleins, voisins -½ cœur, anti-blindé +½ ; grenade et kamikaze : zone pleine, anti-blindé +1), mortier en tir indirect sur n'importe quelle case à portée même vide ou non éclairée sans spotter, mais 50 % de chance de dévier sur une case voisine si la case visée n'est pas éclairée pour le tireur ou pendant la météo brouillard, et aucun dégât à l'hélicoptère ni au drone en vol (centre et cases voisines) ; Soldat d'élite dans l'eau : aucun tir possible ; troupe ennemie cachée dans une forêt ou une maison de ville (invisible et inciblable, même effet) sauf drone/hélicoptère/éclaireur à portée d'éclairage ou unité collée à elle ; tirer depuis une forêt ou une maison ne révèle le tireur pendant 1 tour (tour adverse) que si sa propre case est éclairée pour l'adversaire (case sombre : il reste caché même en tirant vers une zone éclairée), puis il se recache au début de son tour suivant s'il reste caché ; canicule du désert : 4 mirages par joueur (fausses troupes ennemies visibles même dans son brouillard, nom normal, ciblables en direct — tirer dessus les dissipe, les vrais ennemis tremblent aussi), Grenade du Grenadier \uD83C\uDFAF2 en recharge 3 tours visant une case même vide/cachée (tir normal \uD83C\uDFAF3 sur cible révélée), forteresses Destruction à 8 cœurs blindées comme des tanks, attaquables en tir direct par tout le monde : infanterie -1 cœur (dé 6 : ½ minimum), tanks +½ anti-blindé garanti, voiture blindée +½ à 50 %, hélicoptère/camion/drone dégâts normaux, explosifs ★ anti-blindé +½ artillerie / +1 grenade-kamikaze éclaboussure comprise, sapeur (tir \uD83C\uDFAF1, stock par sapeur : 4 mines anti-infanterie à 20 pièces la pose déclenchées par les seuls soldats, 2 mines antichar à 30 pièces déclenchées par les seuls véhicules au sol avec +½ cœur contre les blindés et immobilisation 1 tour, 2 barbelés à 30 pièces sans aucun effet sur les véhicules blindés ; détecte les mines ennemies à 1 case et les désamorce ; poses sur case libre voisine à la place du tir, mines invisibles 1/1,5/2 cœurs), ordre de tir de l'Officier +½ cœur ce tour à un soldat ou véhicule armé allié à \uD83C\uDFAF2 qui n'a pas attaqué (recharge 2 tours ; le boost ne compte pas comme une attaque, l'Officier peut aussi attaquer ce tour, avant ou après le boost), soin du Médecin +1 cœur sur un soldat allié à \uD83C\uDFAF2 et réparation de l'Ingénieur +1 cœur sur un véhicule allié à \uD83C\uDFAF2, ou Turbo de l'Ingénieur +1 déplacement au prochain déplacement seulement (pas permanent, jamais cumulable) à un véhicule allié à \uD83C\uDFAF2 (recharge commune 2 tours ; leur tir faible ne porte qu'à \uD83C\uDFAF1) ; véhicules volants sans bonus de couvert ; blindage (véhicules et usine) : infanterie -1 cœur, tank +½ garanti, voiture blindée +½ à 50 % de chance par tir contre un blindé (annoncé au journal), hélicoptère/camion dégâts normaux sans bonus, explosion +½ artillerie / +1 grenade-kamikaze (drones et camion sans blindage) ; drone kamikaze (50 pièces, ❤️1, \uD83D\uDC634, \uD83D\uDD263 sans repérer les forêts, \uD83C\uDFAF1, dégâts 1/1,5/2, anti-blindé +½, aucun dégât de zone) meurt en attaquant et immobilise 1 tour un véhicule touché ; sniper bionique (110 pièces, ❤️2,5, \uD83D\uDC632, \uD83D\uDD262, \uD83C\uDFAF5, dégâts 1,5/2/2,5, escalade ruines et montagnes) avec mode vision secondaire \uD83D\uDC631/\uD83D\uDD263/\uD83C\uDFAF3 et anti-blindé +½ dans ce mode.",
    privileged: [privileged.externalLeaderboard],
    request: z.object({ ...authArgs, uid: z.number().int(), col: z.number().int(), row: z.number().int(), attackKind: z.enum(["normale", "grenade", "soin", "mine", "mine-antichar", "barbeles", "desamorcer", "boost", "vitesse"]).optional() }),
    response: z.object({ view: viewSchema }),
    async handler(ctx, args) {
      const { room, idx } = await authPlayer(ctx, args.code, args.token);
      requireTurn(room, idx);
      const unit = room.units.find((u) => u.uid === args.uid);
      if (!unit || unit.owner !== idx)
        throw new Error("Cette unité ne t'appartient pas.");
      performAttack(room, idx, unit, args.col, args.row, args.attackKind ?? "normale");
      await saveRoom(ctx, room);
      return { view: viewFor(room, idx) };
    }
  }),
  toggleVisionMode: defineAction({
    description: "Active ou désactive la vision secondaire du sniper bionique : son œil bionique voit plus loin dans le brouillard (éclairage 3) et perce les blindés (+½ cœur), mais il tire moins loin (portée 3) et avance moins (déplacement 1) ; mode normal déplacement 2, éclairage 2, portée 5, sans bonus anti-blindé. Seulement pendant son tour, avant de bouger et d'attaquer ; reste actif d'un tour à l'autre tant qu'il n'est pas désactivé, visible sur la figurine des deux camps (anneau cyan), et ne repère pas les troupes cachées en forêt.",
    privileged: [privileged.externalLeaderboard],
    request: z.object({ ...authArgs, uid: z.number().int() }),
    response: z.object({ view: viewSchema }),
    async handler(ctx, args) {
      const { room, idx } = await authPlayer(ctx, args.code, args.token);
      requireTurn(room, idx);
      const unit = room.units.find((u) => u.uid === args.uid);
      if (!unit || unit.owner !== idx)
        throw new Error("Cette unité ne t'appartient pas.");
      performToggleVisionMode(room, idx, unit);
      await saveRoom(ctx, room);
      return { view: viewFor(room, idx) };
    }
  }),
  endTurn: defineAction({
    description: "Termine le tour (aucune limite de temps par tour, jamais de fin automatique) : le joueur suivant reçoit son revenu (25 pièces, +5 tous les 2 rounds, plafond 45, production en plus) et pioche ; en Destruction seulement, une pioche vide se remplit une seule fois de plus avec les cartes perdues seulement (aucun doublon de main/plateau, quand au moins la moitié du deck est perdue), jamais en Match à mort. En Match à mort, terminer avec 0 soldat/unité déployé compte 1 tour sans soldat, même sans carte déployable ; défaite à 3 tours consécutifs, déployer remet le compteur à zéro.",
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
      room.winReason = `\uD83C\uDFF3️ ${room.players[idx]?.name} abandonne : ${room.players[room.winner]?.name} gagne !`;
      pushLog(room, room.winReason);
      pushEvent(room, "info", room.winReason, null, null, room.winner);
      await saveRoom(ctx, room);
      return { view: viewFor(room, idx) };
    }
  }),
  returnLobby: defineAction({
    description: "L'hôte ramène tout le monde au lobby après la partie.",
    privileged: [privileged.externalLeaderboard],
    request: z.object({ ...authArgs }),
    response: z.object({ view: viewSchema }),
    async handler(ctx, args) {
      const { room, idx } = await authPlayer(ctx, args.code, args.token);
      if (idx !== 0)
        throw new Error("Seul l'hôte peut ramener tout le monde au lobby.");
      if (room.phase === "lobby")
        throw new Error("Vous êtes déjà dans le lobby.");
      if (room.phase !== "fini")
        throw new Error("La partie est en cours : le retour au lobby n'est possible qu'après la fin de la partie.");
      room.phase = "lobby";
      room.soloPausedAt = null;
      room.units = [];
      room.mines = [];
      room.rematchVotes = [];
      room.replay = null;
      room.weatherKind = "clair";
      room.mirages = [];
      room.floodCells = [];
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
      if (!room.solo && !room.story) {
        room.factions = ["bleu", "gris"];
        room.rps = freshRps();
      }
      pushLog(room, room.solo ? "\uD83C\uDFE0 Retour au lobby. Recomposez vos decks !" : "\uD83C\uDFE0 Retour au lobby. Recomposez vos decks, puis ✊✋✌️ pierre-feuille-ciseau pour les camps !");
      await saveRoom(ctx, room);
      return { view: viewFor(room, idx) };
    }
  }),
  aiStep: defineAction({
    description: "Mode solo : fait jouer une action de l'IA (attaque, invocation, déplacement ou fin de tour), appelée en boucle par le client avec un petit délai.",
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
    description: "Revanche directe après la fin : solo immédiat, multijoueur quand les deux joueurs ont voté (mêmes decks, même mode, nouvelle map).",
    privileged: [privileged.externalLeaderboard],
    request: z.object({ ...authArgs }),
    response: z.object({ view: viewSchema }),
    async handler(ctx, args) {
      const { room, idx } = await authPlayer(ctx, args.code, args.token);
      if (room.solo && idx !== 0)
        throw new Error("Seul le joueur humain peut lancer la revanche.");
      if (room.phase !== "fini")
        throw new Error("La partie n'est pas terminée.");
      if (!room.players.every((p) => p.deck.length === 8))
        throw new Error("Decks incomplets pour la revanche.");
      if (room.solo) {
        pushLog(room, "\uD83D\uDD01 Revanche ! Mêmes decks, on repart de zéro.");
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
        pushLog(room, "\uD83D\uDD01 Revanche directe acceptée par les deux joueurs ! Mêmes decks, nouvelle map.");
        startGameCore(room);
      }
      await saveRoom(ctx, room);
      return { view: viewFor(room, idx) };
    }
  }),
  leaveRoom: defineAction({
    description: "Quitte le salon (lobby en multijoueur ; en solo, retour au menu et partie supprimée).",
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
      room.factions = ["bleu", "gris"];
      room.rps = freshRps();
      pushLog(room, `\uD83D\uDEAA ${name} a quitté le salon.`);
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
  "playRps",
  "setFaction",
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
