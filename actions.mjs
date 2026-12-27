// ../../../../tmp/mow-build/actions-stubbed.ts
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
    desc: "Le soldat équilibré : ni fragile, ni lent, dégâts corrects.",
    ability: "Si une grenade est lancée sur lui, lance un dé : si le résultat est [5-6], le soldat plonge de 2 cases en arrière pour éviter la grenade."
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
    desc: "L'œil de l'armée : éclairage énorme, mais tir de près seulement et fragile.",
    ability: "Reconnaissance \uD83D\uDD264 : révèle les ennemis à 4 cases pour ton sniper, y compris les troupes cachées dans les forêts \uD83C\uDF32. Portée de tir \uD83C\uDFAF1 seulement."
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
    desc: "Tir de très loin \uD83C\uDFAF5, dégâts 1 / 1,5 / 2 cœurs, mais presque aveugle : il lui faut un éclaireur.",
    ability: "Tir embusqué \uD83C\uDFAF5, éclairage \uD83D\uDD261, dégâts 1 / 1,5 / 2 cœurs selon le dé : ne peut tirer que sur une cible révélée par un allié, un éclaireur ou ta base."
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
    desc: "Tir soutenu à \uD83C\uDFAF3 : dégâts moyens mais réguliers, vie correcte, très lente à déplacer.",
    ability: "Rafale \uD83C\uDFAF3, éclairage \uD83D\uDD262 : pose-la sur une ligne de tir et elle arrose tout ce qui avance. Déplacement \uD83D\uDC631 seulement : choisis bien sa position."
  },
  {
    id: "soldat-elite",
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
    desc: "Le meilleur soldat : ❤️4, mobile, il attaque DEUX fois par tour et traverse l'eau lentement. Au prix fort.",
    ability: "❤️4 cœurs. ⚔️⚔️ Double attaque : 1) arme principale (gros dégâts \uD83C\uDFAF2), 2) pistolet \uD83D\uDD2B : dé 1 = 0, dés 2-5 = 0,5 cœur, dé 6 = 1 cœur. Un dé par attaque, cibles séparées ou même cible, puis épuisé. \uD83C\uDF0A Traversée : il peut entrer dans la rivière, mais chaque case d'eau coûte 2 déplacements ; dans l'eau, il ne peut pas tirer et son éclairage tombe à \uD83D\uDD261."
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
    desc: "Déplacement \uD83D\uDC632, tir normal \uD83C\uDFAF3 (½ / 1 / 1,5 cœur au dé), et sa grenade \uD83C\uDFAF2 fait de gros dégâts en zone.",
    ability: "Capacité Grenade ★ \uD83C\uDFAF2 (au choix, recharge 3 tours) : 1 / 1,5 / 2 cœurs en zone, +1 cœur contre les blindés, +½ cœur contre les bases. Elle vise une case à 2 cases max, même vide ou cachée dans le brouillard/en forêt (attention au tir ami) ; entre deux grenades, tir normal \uD83C\uDFAF3 : dés 1-2 = ½ cœur, dés 3-5 = 1 cœur, dé 6 = 1,5 cœur."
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
    desc: "Presque aucun dégât, tir \uD83C\uDFAF1 seulement, éclairage \uD83D\uDD262 : reste derrière et soigne les soldats à \uD83C\uDFAF2.",
    ability: "\uD83E\uDE79 Capacité Soin (recharge 2 tours) : +1 cœur à un soldat allié blessé à \uD83C\uDFAF2 (pas les véhicules, pas lui-même). Son tir faible ne porte qu'à \uD83C\uDFAF1. Au choix : attaquer faiblement ou soigner."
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
    desc: "Le mécano du front : fragile comme le Médecin (❤️2, tir \uD83C\uDFAF1, ½ cœur max), mais il répare les véhicules et les rend plus rapides.",
    ability: "\uD83D\uDD27 Capacités au choix (recharge commune 2 tours, à \uD83C\uDFAF2) : Réparation +1 cœur à un véhicule allié blessé, ou \uD83C\uDFCE️ Turbo +1 déplacement permanent à un véhicule allié (1 seule fois par véhicule ; utilisable dès ce tour s'il n'a pas encore bougé). Pas les soldats. Son tir faible ne porte qu'à \uD83C\uDFAF1."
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
    ability: "\uD83D\uDCA3 Capacité Mine (\uD83E\uDE9920 pièces à chaque pose, recharge 2 tours) : pose une mine invisible pour l'ennemi sur une case libre voisine (pas sur un obstacle, une unité ou une base). La première unité ennemie au sol qui entre sur la case la déclenche : explosion 1 / 1,5 / 2 cœurs au dé, +1 cœur contre les blindés (couvert −½❤️ comme d'habitude). Hélicoptère et drone en vol ne la déclenchent pas. Tes propres unités ne la déclenchent jamais. Tu vois tes mines sur la map, l'ennemi non."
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
    desc: "Éclairage \uD83D\uDD263 et ordre de tir : il booste un soldat ou un véhicule armé allié proche avant son attaque.",
    ability: "⭐ Capacité Ordre de tir (recharge 2 tours) : un soldat ou un véhicule armé allié à \uD83C\uDFAF2 qui n'a pas encore attaqué gagne +½ cœur de dégâts sur ses attaques de ce tour (tir direct et grenade). Au choix : attaquer lui-même ou booster un allié. 1 seul officier par deck."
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
    desc: "Carte consommable : ne se déploie pas, se joue depuis la main pour soigner +2 cœurs à un soldat allié blessé.",
    ability: "\uD83E\uDE79 Joue-la depuis ta main (30 pièces) : +2 cœurs immédiats à un soldat allié blessé, n'importe où sur la map (soldats seulement, pas les véhicules). Carte consommée après usage."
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
    desc: "Déplacement \uD83D\uDC632, explosion en zone à chaque tir : centre fort, bords plus faibles, très fragile.",
    ability: "Carte explosive : l'attaque explose en zone (étoile) et peut endommager les bases. \uD83C\uDFAF Case visée : dégâts pleins (1 / 1 / 2 cœurs) ; cases voisines : −½ cœur. \uD83D\uDCA5 Anti-blindé : +½ cœur contre les blindés. Attention au tir ami !"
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
    desc: "Rapide et dévastateur une seule fois : il meurt dans son explosion.",
    ability: "Carte explosive : l'attaque explose en zone (étoile), le kamikaze est détruit dans l'explosion. \uD83D\uDCA5 Anti-blindé : +1 cœur contre les véhicules."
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
    desc: "Artillerie \uD83C\uDFAF5, éclairage \uD83D\uDD261 : tire sur n'importe quelle case à portée, même dans le brouillard — mais alors 50 % de chance de tomber à côté. Aucun dégât aux unités en vol.",
    ability: "\uD83D\uDCA3 Tir indirect : vise une case à \uD83C\uDFAF5, même non éclairée ou vide — pas besoin d'éclaireur. L'obus explose en zone ★ et peut endommager les bases (8 cœurs, +½ cœur d'explosif contre elles) : \uD83C\uDFAF case visée dégâts pleins (½ / 1 / 1,5 cœur, +½ sur la base), cases voisines −½ cœur (la base voisine prend donc quand même des dégâts) (attention au tir ami ; dans le brouillard, tu ne sauras pas ce que tu as touché). \uD83C\uDF2B️ Imprécision : si la case visée n'est pas éclairée pour toi, ou pendant la météo brouillard, l'obus a 50 % de chance de dévier sur une case voisine au hasard. \uD83D\uDCA5 Anti-blindé : +½ cœur contre les blindés au sol. ✈️ Hélicoptère et drone en vol : aucun dégât du mortier, ni au centre ni sur les cases voisines."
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
    desc: "Reconnaissance rapide \uD83D\uDD263, tir de près \uD83C\uDFAF1 — et transport : elle embarque 1 soldat allié et le dépose plus loin.",
    ability: "\uD83D\uDE99 Transport : 1 soldat allié sur une case voisine peut monter dedans (puis descendre sur une case libre voisine). ⚠️ 1 seule fois par tour et par joueur : monter OU descendre, pas les deux le même tour. Le passager est caché et protégé, mais il ne peut pas agir — et si la voiture blindée est détruite avec lui dedans, il meurt aussi ! \uD83D\uDEE1️ Blindage : infanterie −1 cœur (\uD83C\uDFB26 : ½ cœur minimum) ; seuls les tanks (+½ cœur) et les explosions ★ (+½ artillerie, +1 grenade/kamikaze) percent le blindage. \uD83D\uDE99 Bonus anti-blindé de la voiture blindée : contre un véhicule blindé, 50 % de chance de +½ cœur (pile ou face serveur à chaque tir, annoncé dans le journal) ; sinon dégâts normaux."
  },
  {
    id: "tank-leger",
    name: "Tank léger",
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
    desc: "Blindé, mobile et bon canon : un vrai char, cher mais fiable.",
    ability: "\uD83D\uDE99 Canon anti-blindé : +½ cœur contre les blindés, à tous les coups (la voiture blindée n'a que 50 % de chance de l'avoir). \uD83D\uDEE1️ Blindage : infanterie −1 cœur (\uD83C\uDFB26 : ½ cœur minimum) ; seuls les tanks (+½ cœur) et les explosions ★ (+½ artillerie, +1 grenade/kamikaze) percent le blindage."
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
    desc: "Énorme vie et gros canon, mais portée courte \uD83C\uDFAF2, optique faible \uD83D\uDD262, très lent et très cher.",
    ability: "\uD83D\uDE99 Canon énorme mais court \uD83C\uDFAF2, anti-blindé : +½ cœur contre les blindés, à tous les coups (la voiture blindée n'a que 50 % de chance de l'avoir). \uD83D\uDEE1️ Blindage : infanterie −1 cœur (\uD83C\uDFB26 : ½ cœur minimum) ; seuls les tanks (+½ cœur) et les explosions ★ (+½ artillerie, +1 grenade/kamikaze) percent le blindage."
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
    desc: "Reconnaissance aérienne \uD83D\uDD264, tir \uD83C\uDFAF3 : survole les obstacles, mais fragile et cher.",
    ability: "\uD83C\uDFAF3 portée d'attaque, \uD83D\uDD264 éclairage. Vol : peut traverser les obstacles pendant son déplacement. Révèle les cibles pour le sniper et les troupes cachées dans les forêts \uD83C\uDF32 dans son éclairage \uD83D\uDD264. Pas de bonus anti-blindé pour l'hélicoptère : dégâts normaux contre les blindés. ✈️ En vol : le mortier ne lui fait aucun dégât, ni au centre ni en bord de zone, et il ne profite d'aucun couvert (forêt, tranchée, caisses, cratère : aucun −½❤️). \uD83D\uDEE1️ Blindage : infanterie −1 cœur, tanks +½, voiture blindée +½ à 50 % de chance, explosions ★ +½ artillerie / +1 grenade-kamikaze."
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
    desc: "Œil volant \uD83D\uDD265 sans arme \uD83C\uDFAF0 : révèle les ennemis et leur vie exacte, mais 1 seul cœur.",
    ability: "Surveillance \uD83D\uDEF8 : vole au-dessus des obstacles, de la rivière et des unités. Les ennemis dans son éclairage \uD83D\uDD265 montrent leur vie précise, y compris les troupes cachées dans les forêts \uD83C\uDF32. N'attaque pas. ✈️ En vol : le mortier ne lui fait aucun dégât, ni au centre ni en bord de zone. ⚠️ Véhicule léger SANS blindage : fragile, l'infanterie le descend normalement. ✈️ En vol, il ne profite d'aucun couvert."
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
    desc: "Économie mobile non blindée : peu de dégâts, mais +10 pièces à chacun de tes tours.",
    ability: "Production : +10 pièces au début de chacun de tes tours tant qu'il est en jeu. Pas de bonus anti-blindé pour le camion : dégâts normaux contre les blindés. ⚠️ Camion NON blindé : l'infanterie le touche normalement et les explosions ne gagnent pas leur bonus anti-blindé contre lui."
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
    desc: "Économie (+20 pièces/tour), blindée, mais immobile et sans arme. Déployable à partir du round 4 seulement.",
    ability: "\uD83D\uDD12 Déploiement à partir du round 4 (pas avant). Production : +20 pièces au début de chacun de tes tours. \uD83D\uDEE1️ Usine blindée : les tirs d'infanterie font −1 cœur (\uD83C\uDFB26 : ½ cœur minimum) ; tanks +½ cœur, voiture blindée +½ à 50 % de chance, explosions ★ +½ artillerie / +1 grenade-kamikaze. Ne bouge pas, n'attaque pas. 1 seule par deck."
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
  clair: { label: "☀️ Temps clair", desc: "Aucun effet : déplacement, éclairage et tir normaux." },
  pluie: { label: "\uD83C\uDF27️ Pluie", desc: "Déplacement au sol −1 case (minimum 1). Hélicoptère et drone en vol ne sont pas gênés." },
  nuit: { label: "\uD83C\uDF19 Nuit", desc: "Éclairage \uD83D\uDD26 −1 case pour tout le monde (minimum 1) : le sniper a encore plus besoin d'un éclaireur." },
  brouillard: { label: "\uD83C\uDF2B️ Brouillard", desc: "Portée de tir direct \uD83C\uDFAF −1 case (minimum 1, grenade comprise). Le mortier garde \uD83C\uDFAF5, mais son obus a 50 % de chance de tomber sur une case voisine." }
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
var isWaterCell = (room, c, r) => elementAt(room, c, r)?.type === "riviere";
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
      if (!isBlocking(room, c, r) && !(m.bases[player]?.[0] === c && m.bases[player]?.[1] === r))
        cells.push([c, r]);
  return cells;
}
var weatherOf = (room) => room.weatherKind ?? "clair";
var effectiveVision = (room, def) => {
  const base = def?.vision ?? 2;
  return weatherOf(room) === "nuit" ? Math.max(1, base - 1) : base;
};
var unitVisionRadius = (room, unit) => isEliteInWater(room, unit) ? 1 : effectiveVision(room, cardById(unit.cardId));
var effectiveMove = (room, def, speedBonus = 0) => {
  const base = (def?.move ?? 1) + speedBonus;
  if (weatherOf(room) !== "pluie" || base === 0)
    return base;
  if (def && (def.id === "helicoptere" || def.id === "drone"))
    return base;
  return Math.max(1, base - 1);
};
var effectiveRange = (room, def, kind) => {
  const base = kind === "grenade" ? def.abilityRange ?? def.range : kind === "mine" ? 1 : kind === "soin" || kind === "vitesse" ? def.supportRange ?? def.range : def.range;
  if (weatherOf(room) !== "brouillard")
    return base;
  if (def.id === "mortier" && kind === "normale")
    return base;
  if (kind === "soin" || kind === "mine" || kind === "boost" || kind === "vitesse")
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
function newPlayer(name, tokenHash, deviceHash = null, identityHash = null) {
  return { name, tokenHash, deviceHash, identityHash, deck: [], ready: false, coins: 100, hand: [], drawPile: [], drawRefillUsed: false, turnsStarted: 0, emptyTurns: 0 };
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
var coveredDamage2 = (room, col, row, dmg2, targetCardId) => dmg2 <= 0 ? 0 : targetCardId === "helicoptere" || targetCardId === "drone" ? dmg2 : isCover(room, col, row) ? Math.max(1, dmg2 - 1) : dmg2;
var isArmored = (def) => !!def && (def.kind === "vehicule" && def.id !== "drone" && def.id !== "camion-ravitaillement" || def.id === "usine");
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
    }
    room.baseHp2 = [Math.min(room.baseHp2[0] ?? BASE_HP2, BASE_HP2), Math.min(room.baseHp2[1] ?? BASE_HP2, BASE_HP2)];
    room.mines ??= [];
    room.nextMineId ??= 1;
    room.weatherKind ??= "clair";
    room.weatherUntilRound ??= 2;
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
        inWater: isEliteInWater(room, u)
      };
    }).sort((a, b) => a.row - b.row || a.col - b.col || a.uid - b.uid),
    mines: (room.mines ?? []).map((m) => ({ owner: m.owner, col: m.col, row: m.row })),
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
var isForestCell = (room, c, r) => elementAt(room, c, r)?.type === "foret";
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
    replay: {
      available: room.phase === "fini" && (room.replay?.frames.length ?? 0) > 0,
      frames: room.replay?.frames.length ?? 0,
      complete: !!room.replay?.complete,
      sampled: !!room.replay?.sampled
    },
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
        hp2: mine || droneSeen ? u.hp2 : null,
        maxHp2: mine || droneSeen ? (def?.hp ?? 1) * 2 : null,
        moved: mine ? u.moved : false,
        attacked: mine ? u.attacked : false,
        attacksUsed: mine ? u.attacksUsed ?? 0 : null,
        grenadeCooldown: mine ? u.grenadeCooldown ?? 0 : null,
        healCooldown: mine ? u.healCooldown ?? 0 : null,
        abilityCooldown: mine ? u.abilityCooldown ?? 0 : null,
        boosted: isBoosted(room, u),
        speedBonus: (u.speedBonus ?? 0) > 0,
        inWater: isEliteInWater(room, u),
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
  replay: z.object({
    available: z.boolean(),
    frames: z.number(),
    complete: z.boolean(),
    sampled: z.boolean()
  }),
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
    supportRange: z.number().optional(),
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
    speedBonus: z.boolean(),
    inWater: z.boolean(),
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
  weather: z.enum(["clair", "pluie", "nuit", "brouillard"]),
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
    inWater: z.boolean()
  })),
  mines: z.array(z.object({ owner: z.number(), col: z.number(), row: z.number() })),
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
  me: z.number(),
  winner: z.number().nullable(),
  winReason: z.string(),
  complete: z.boolean(),
  sampled: z.boolean(),
  startedAt: z.number(),
  cols: z.number(),
  rows: z.number(),
  bases: z.array(z.tuple([z.number(), z.number()])),
  elements: z.array(z.object({
    col: z.number(),
    row: z.number(),
    type: z.enum(["foret", "rocher", "tranchee", "ruines", "riviere", "pont", "barbeles", "caisses", "cratere"]),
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
    me,
    winner: room.winner,
    winReason: room.winReason,
    complete: room.replay.complete,
    sampled: room.replay.sampled,
    startedAt: room.replay.startedAt,
    cols: mapOf(room).cols,
    rows: mapOf(room).rows,
    bases: mapOf(room).bases,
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
  const def = cardById(unit.cardId);
  const maxMove = effectiveMove(room, def, unit.speedBonus ?? 0);
  const flies = unit.cardId === "helicoptere" || unit.cardId === "drone";
  const swims = unit.cardId === "soldat-elite";
  const terrainBlocked = (c, r) => isBlocking(room, c, r) && !(swims && isWaterCell(room, c, r));
  const overUnits = unit.cardId === "drone";
  const dist = new Map([[key(unit.col, unit.row), 0]]);
  const queue = [[unit.col, unit.row]];
  while (queue.length) {
    const cur = queue.shift();
    if (!cur)
      break;
    const cost = dist.get(key(cur[0], cur[1])) ?? 0;
    for (const [nc, nr] of neighbors(room, cur[0], cur[1])) {
      const step = !flies && (isWire(room, nc, nr) || swims && isWaterCell(room, nc, nr)) ? 2 : 1;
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
    if (terrainBlocked(c ?? -1, r ?? -1) || occupantAt(c ?? -1, r ?? -1))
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
      return finish(-1, "Les deux bases sont détruites : égalité !");
    if (room.baseHp2[0] <= 0)
      return finish(1, `La base de ${room.players[0]?.name} est détruite ! ${room.players[1]?.name} gagne !`);
    if (room.baseHp2[1] <= 0)
      return finish(0, `La base de ${room.players[1]?.name} est détruite ! ${room.players[0]?.name} gagne !`);
  }
  if (room.mode === "mort") {
    for (let i = 0;i < 2; i++) {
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
      hits.push({ col: victim.col, row: victim.row, dmg2: taken2, died: victim.hp2 <= 0, cardId: victim.cardId, owner: victim.owner, armor: armored.armor, armorDelta2: armored.armorDelta2, revealed: isForestShotRevealed(room, victim) });
      const passengerHit = passengerDeathHit(room, victim);
      if (passengerHit)
        hits.push(passengerHit);
      pushLog(room, `\uD83D\uDCA5 ${cardById(victim.cardId)?.name} de ${room.players[victim.owner]?.name} perd ${hearts(taken2)} cœur(s) dans l'explosion${zoneDmg2 < dmg2 ? " (bord de zone : -½ cœur)" : ""}${armored.armor ? ` (\uD83D\uDCA5 anti-blindé : +${armorHearts(armored.armorDelta2)} cœur)` : ""}${taken2 < armored.dmg2 ? " (couvert : -½ cœur)" : ""}.`, { actor: victim.owner, col: victim.col, row: victim.row, hideFrom: victim.owner === attacker.owner ? undefined : attacker.owner, revealed: isForestShotRevealed(room, victim), victim: victim.owner });
    }
    const b = baseAt(room, c, r);
    if (b >= 0) {
      const baseDmg2 = explosiveAmount2(def, dmg2, c === target[0] && r === target[1]) + BASE_EXPLOSIVE_BONUS2;
      room.baseHp2[b] = Math.max(0, (room.baseHp2[b] ?? 0) - baseDmg2);
      hits.push({ col: c, row: r, dmg2: baseDmg2, died: false, cardId: "base", owner: b, armor: null });
      pushLog(room, `\uD83D\uDCA5 La base de ${room.players[b]?.name} perd ${hearts(baseDmg2)} cœur(s)${c === target[0] && r === target[1] ? "" : " (bord de zone)"} (explosif ★ contre base : +½ cœur ; reste ${hearts(room.baseHp2[b] ?? 0)}/${hearts(BASE_HP2)}).`);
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
  room.mines = mines.filter((m) => m.id !== mine.id);
  const dice = rollDie();
  const baseDmg2 = profileAmount2([2, 3, 4], dice);
  const armored = isArmored(def) ? baseDmg2 + 2 : baseDmg2;
  const taken2 = coveredDamage2(room, unit.col, unit.row, armored, unit.cardId);
  unit.hp2 -= taken2;
  const passengerHit = passengerDeathHit(room, unit);
  pushLog(room, `\uD83D\uDCA3 BOUM ! ${def.name} de ${room.players[unit.owner]?.name} marche sur une mine de ${room.players[mine.owner]?.name} : dé ${dice} → ${hearts(taken2)} cœur(s) de dégâts${isArmored(def) ? " (\uD83D\uDCA5 anti-blindé : +1 cœur)" : ""}${taken2 < armored ? " (couvert : -½ cœur)" : ""}.`, { actor: mine.owner, col: unit.col, row: unit.row, revealed: true, victim: unit.owner });
  pushEvent(room, "explosion", `\uD83D\uDCA3 Mine ! Dé : ${dice}`, dice, [unit.col, unit.row], mine.owner, taken2, unit.owner);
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
  pushLog(room, `\uD83C\uDCCF Carte terrain : ${WEATHER_INFO[kind].label} pour les rounds ${room.turnNumber} à ${room.weatherUntilRound} ! ${WEATHER_INFO[kind].desc}`);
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
          pushLog(room, `\uD83D\uDCA3 La grenade du Grenadier de ${p.name} est de nouveau prête !`, { actor: playerIdx, col: u.col, row: u.row });
      }
      if (!isFirstTurn && (u.healCooldown ?? 0) > 0) {
        u.healCooldown--;
        if (u.healCooldown === 0)
          pushLog(room, `${u.cardId === "ingenieur" ? "\uD83D\uDD27 La réparation de l'Ingénieur" : "\uD83E\uDE79 Le soin du Médecin"} de ${p.name} est de nouveau prêt${u.cardId === "ingenieur" ? "e" : ""} !`, { actor: playerIdx, col: u.col, row: u.row });
      }
      if (!isFirstTurn && (u.abilityCooldown ?? 0) > 0) {
        u.abilityCooldown = (u.abilityCooldown ?? 0) - 1;
        if (u.abilityCooldown === 0)
          pushLog(room, `${u.cardId === "poseur-mines" ? "\uD83D\uDCA3 Le Poseur de mines peut reposer une mine" : "⭐ L'Officier peut redonner un ordre de tir"} (${p.name}) !`, { actor: playerIdx, col: u.col, row: u.row });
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
    pushLog(room, `\uD83E\uDE99 ${p.name} reçoit ${baseIncome + production} pièces (revenu ${baseIncome}${production ? ` + production ${production} : ${producers.join(", ")}` : ""})` + `${refilled ? ` · \uD83C\uDFF0 recharge Destruction : ${refilled} cartes perdues remélangées dans la pioche (aucun doublon de ta main ou du plateau, c'est la seule recharge)` : ""}` + `${drawn ? " · \uD83C\uDCCF pioche 1 carte" : " · \uD83C\uDCCF pioche vide"}.`, { actor: playerIdx, privateTo: playerIdx });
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
        pushLog(room, `⚠️ ${p.name} termine son tour sans aucun soldat déployé (${p.emptyTurns}/${DEATHMATCH_EMPTY_TURN_LIMIT}) : encore ${remaining} tour${remaining > 1 ? "s" : ""} comme ça et c'est perdu !`);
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
    pushLog(room, room.turnNumber === SIMPLE_VEHICLE_UNLOCK_ROUND ? `\uD83D\uDE99\uD83C\uDFED Round ${room.turnNumber} : véhicules simples (voiture blindée, camion, tank léger) et usine débloqués ! Tank lourd, hélicoptère et drone au round ${HEAVY_VEHICLE_UNLOCK_ROUND}.` : room.turnNumber === HEAVY_VEHICLE_UNLOCK_ROUND ? `\uD83D\uDE81 Round ${room.turnNumber} : tank lourd, hélicoptère et drone débloqués ! Tous les véhicules sont disponibles.` : `\uD83D\uDD04 Round ${room.turnNumber} · revenu de base ${baseIncomeForRound(room.turnNumber)} pièces.`);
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
    throw new Error("Le Medkit ne se déploie pas : joue-le depuis ta main sur un soldat allié blessé.");
  if (isDeployLocked(def, room.turnNumber))
    throw new Error(`${def.id === "usine" ? "\uD83C\uDFED" : "\uD83D\uDE99"} ${def.name} verrouillé${def.id === "usine" ? "e" : ""} : déploiement possible à partir du round ${deployUnlockRound(def)} (round actuel : ${room.turnNumber}). Voiture blindée/camion/tank léger et usine au round ${SIMPLE_VEHICLE_UNLOCK_ROUND}, tank lourd/hélicoptère/drone au round ${HEAVY_VEHICLE_UNLOCK_ROUND}. 1 round = les 2 joueurs ont joué 1 tour.`);
  if (p.coins < def.cost)
    throw new Error(`Pas assez de pièces : il faut ${def.cost}, tu as ${p.coins}.`);
  if (!spawnCells(room, idx).some(([c, r]) => c === col && r === row))
    throw new Error(`Invoque sur ta zone de déploiement (tes ${mapOf(room).spawnCols} colonnes de bord).`);
  if (cellBlocked(room, col, row))
    throw new Error("Cette case est occupée ou obstruée.");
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
    speedBonus: 0
  });
  p.emptyTurns = 0;
  pushLog(room, `\uD83E\uDE96 ${p.name} invoque ${def.name} pour ${def.cost} pièces.`, { actor: idx, col, row });
  pushFx(room, { actor: idx, type: "deploiement", cardId, fromCol: null, fromRow: null, col, row, blastRadius: 0, hits: [] });
}
function performMove(room, idx, unit, col, row) {
  if (isEmbarked(unit))
    throw new Error("\uD83D\uDE99 Ce soldat est passager dans la voiture blindée : il doit descendre avant d'agir.");
  if (unit.moved)
    throw new Error("Cette unité s'est déjà déplacée ce tour.");
  const costs = reachableCosts(room, unit);
  let destCol = col;
  let destRow = row;
  let guidedNote = null;
  if (!costs.has(key(col, row))) {
    const seenCosts = reachableCosts(room, unit, idx);
    const occupant = unitAt(room, col, row);
    const hiddenBlock = seenCosts.has(key(col, row)) || !!occupant && occupant.owner !== idx && !isUnitVisibleTo(room, occupant, idx) && hexDist([unit.col, unit.row], [col, row]) <= effectiveMove(room, cardById(unit.cardId), unit.speedBonus ?? 0);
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
  unit.col = destCol;
  unit.row = destRow;
  unit.moved = true;
  const passenger = passengerOf(room, unit);
  if (passenger) {
    passenger.col = destCol;
    passenger.row = destRow;
  }
  pushLog(room, `\uD83D\uDC63 ${cardById(unit.cardId)?.name} de ${room.players[idx]?.name} se déplace${passenger ? ` avec ${cardById(passenger.cardId)?.name} à bord` : ""}${isEliteInWater(room, unit) ? " \uD83C\uDF0A Il est dans l'eau : pas de tir, éclairage \uD83D\uDD261." : ""}.`, { actor: idx, col: destCol, row: destRow });
  if (guidedNote)
    pushLog(room, guidedNote, { actor: idx, privateTo: idx });
  pushFx(room, { actor: idx, type: "deplacement", cardId: unit.cardId, fromCol, fromRow, col: destCol, row: destRow, blastRadius: 0, hits: [], note: guidedNote });
  triggerMineIfAny(room, unit);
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
  pushLog(room, `\uD83D\uDE99 ${cardById(soldier.cardId)?.name} de ${room.players[idx]?.name} monte dans la voiture blindée : passager caché et protégé, mais il mourra si la Jeep est détruite ! (Monter/descendre de la voiture blindée : 1 seule fois ce tour, c'est fait.)`, { actor: idx, col: jeep.col, row: jeep.row });
  pushEvent(room, "info", `\uD83D\uDE99 ${cardById(soldier.cardId)?.name} monte dans la voiture blindée !`, null, [jeep.col, jeep.row], idx);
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
  if (cellBlocked(room, col, row))
    throw new Error("\uD83D\uDE99 Cette case n'est pas libre : choisis une case voisine vide et sans obstacle.");
  passenger.inJeepUid = null;
  jeep.passengerUid = null;
  passenger.col = col;
  passenger.row = row;
  markJeepTransportUsed(room, idx, passenger);
  pushLog(room, `\uD83D\uDE99 ${cardById(passenger.cardId)?.name} de ${room.players[idx]?.name} descend de la voiture blindée. (Monter/descendre de la voiture blindée : 1 seule fois ce tour, c'est fait.)`, { actor: idx, col, row });
  pushEvent(room, "info", `\uD83D\uDE99 ${cardById(passenger.cardId)?.name} descend de la voiture blindée !`, null, [col, row], idx);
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
function performAttack(room, idx, unit, col, row, kind = "normale") {
  if (isEmbarked(unit))
    throw new Error("\uD83D\uDE99 Ce soldat est passager dans la voiture blindée : il doit descendre avant d'agir.");
  if (unit.attacked)
    throw new Error(unit.cardId === "soldat-elite" ? "Le Soldat d'élite a déjà fait ses 2 attaques ce tour : il est épuisé." : "Cette unité a déjà attaqué ce tour.");
  const def = cardById(unit.cardId);
  if (!def)
    throw new Error("Carte inconnue.");
  if (!inMap(room, col, row))
    throw new Error("Case hors de la map.");
  if (kind === "normale" && isEliteInWater(room, unit))
    throw new Error("\uD83C\uDF0A Le Soldat d'élite est dans l'eau : il ne peut pas tirer. Sors-le sur la berge d'abord (éclairage \uD83D\uDD261 dans l'eau).");
  const isGrenade = kind === "grenade";
  if (hexDist([unit.col, unit.row], [col, row]) > attackRange(room, def, kind))
    throw new Error(isGrenade ? `Grenade hors de portée : elle se lance à \uD83C\uDFAF${attackRange(room, def, kind)} cases max${weatherOf(room) === "brouillard" ? " (\uD83C\uDF2B️ brouillard : tir direct −1)" : ""}.` : kind === "mine" ? "\uD83D\uDCA3 La mine se pose sur une case libre voisine du Poseur de mines." : `Hors de portée (portée \uD83C\uDFAF${attackRange(room, def, kind)}${weatherOf(room) === "brouillard" && def.id !== "mortier" ? ", \uD83C\uDF2B️ brouillard : tir direct −1" : ""}).`);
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
      throw new Error("\uD83C\uDFCE️ Ce véhicule a déjà son Turbo (+1 déplacement permanent) : un seul par véhicule.");
    target.speedBonus = 1;
    unit.attacked = true;
    unit.attacksUsed = maxAttacks(def);
    unit.healCooldown = 2;
    pushLog(room, `\uD83C\uDFCE️ Turbo de l'Ingénieur de ${room.players[idx]?.name} : ${targetDef?.name} gagne +1 déplacement permanent (\uD83D\uDC63${targetDef?.move} → \uD83D\uDC63${(targetDef?.move ?? 0) + 1})${target.moved ? " dès le prochain tour" : " utilisable dès ce tour"} ! Recharge : 2 tours.`, { actor: idx, col, row });
    pushEvent(room, "info", `\uD83C\uDFCE️ ${targetDef?.name} +1\uD83D\uDC63 permanent !`, null, [col, row], idx);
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
  if (kind === "mine") {
    if (unit.cardId !== "poseur-mines")
      throw new Error("Seul le Poseur de mines peut poser une mine.");
    if ((unit.abilityCooldown ?? 0) > 0)
      throw new Error(`Mine en recharge : encore ${unit.abilityCooldown} tour(s). Attaque faible en attendant.`);
    const payer = room.players[idx];
    if (!payer || payer.coins < MINE_COST)
      throw new Error(`\uD83D\uDCA3 Pas assez de pièces pour poser une mine : il faut ${MINE_COST} pièces, tu en as ${payer?.coins ?? 0}.`);
    if (cellBlocked(room, col, row) || (room.mines ?? []).some((m) => m.col === col && m.row === row))
      throw new Error("\uD83D\uDCA3 Impossible de poser une mine ici : il faut une case libre voisine, sans obstacle, unité ni base.");
    payer.coins -= MINE_COST;
    room.nextMineId ??= 1;
    room.mines = [...room.mines ?? [], { id: room.nextMineId++, owner: idx, col, row }];
    unit.attacked = true;
    unit.attacksUsed = maxAttacks(def);
    unit.abilityCooldown = 2;
    pushLog(room, `\uD83D\uDCA3 ${room.players[idx]?.name} enterre une mine invisible pour l'ennemi pour ${MINE_COST} pièces. Recharge : 2 tours.`, { actor: idx, privateTo: idx });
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
    unit.attacked = true;
    unit.attacksUsed = maxAttacks(def);
    unit.abilityCooldown = 2;
    pushLog(room, `⭐ Ordre de tir de l'Officier de ${room.players[idx]?.name} : ${targetDef?.name} gagne +½ cœur de dégâts sur ses attaques de ce tour ! Recharge : 2 tours.`, { actor: idx, col, row });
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
  const invalidTarget = "\uD83C\uDFAF Cible invalide : vise une unité ennemie révélée à portée. \uD83C\uDF2B️ Une case dans le brouillard ou une troupe cachée en forêt ne peut pas être visée directement : avance un éclaireur, un drone, un hélicoptère ou un allié pour l'éclairer. Seul le mortier tire dans le brouillard, et la grenade vise une case.";
  const aimedUnit = unitAt(room, col, row);
  if (!isMortar && !isGrenade && !(aimedUnit !== undefined && isForestShotRevealed(room, aimedUnit)) && (!visibleCellsFor(room, idx).some(([c, r]) => c === col && r === row) || aimedUnit !== undefined && isForestHiddenFrom(room, aimedUnit, idx)))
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
      if (!targetUnit && targetBase < 0 && room.mode === "destruction")
        throw new Error(invalidTarget);
      if (!targetUnit && room.mode === "mort")
        throw new Error(invalidTarget);
      if (targetUnit && targetUnit.owner === idx && unit.cardId !== "kamikaze")
        throw new Error("Tu ne peux pas viser ta propre unité.");
    }
  } else {
    if (!targetUnit) {
      if (targetBase >= 0)
        throw new Error("Les bases ne prennent des dégâts que par les explosifs ★ (pour le Grenadier : sa capacité Grenade, quand elle est prête).");
      throw new Error(invalidTarget);
    }
    if (targetUnit.owner === idx)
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
    if (isMortar && (weatherOf(room) === "brouillard" || !visibleCellsFor(room, idx).some(([c, r]) => c === col && r === row))) {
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
    const deviationNote = deviated ? " \uD83C\uDF2B️ Brouillard : l'obus dévie et tombe sur une case voisine (50 % de chance) !" : "";
    pushLog(room, isGrenade ? `\uD83D\uDCA3 ${room.players[idx]?.name} utilise la capacité Grenade de son Grenadier : dé ${dice} → ${hearts(dmg2)} cœur(s) de dégâts en zone étoile${boostNote} ! Recharge : 3 tours.` : `\uD83C\uDFB2 ${room.players[idx]?.name} lance le dé pour ${def.name} : ${dice} → ${hearts(dmg2)} cœur(s) au centre de la zone étoile${hasSplashFalloff(def) ? " (voisins : -½ cœur)" : ""}${boostNote} !${isMortar ? " \uD83D\uDCA3 Tir indirect sans éclairage." : ""}${deviationNote}`, { actor: idx, col: landCol, row: landRow });
    const hits = explode(room, unit, [landCol, landRow], dmg2);
    pushEvent(room, "explosion", isGrenade ? `\uD83D\uDCA3 Grenade ! Dé : ${dice}` : `\uD83D\uDCA5 ${def.name} explose ! Dé : ${dice}${deviated ? " \uD83C\uDF2B️ dévié dans le brouillard !" : ""}`, dice, [landCol, landRow], idx, dmg2, hits.find((h) => h.owner !== idx)?.owner ?? null);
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
  } else if (targetUnit) {
    const armored = armorDamage2(def, cardById(targetUnit.cardId), dmg2, false, dice, true);
    const taken2 = coveredDamage2(room, targetUnit.col, targetUnit.row, armored.dmg2, targetUnit.cardId);
    targetUnit.hp2 -= taken2;
    const armorNote = armored.armor === "blindage" ? taken2 === 0 ? ` — \uD83D\uDEE1️ blindage : -${armorHearts(armored.armorDelta2)} cœur, le tir ricoche, aucun dégât ! Il faut un véhicule ou une explosion ★.` : ` (\uD83D\uDEE1️ blindage : -${armorHearts(armored.armorDelta2)} cœur${dice === 6 && dmg2 <= 2 ? ", critique : ½ cœur minimum" : ""})` : armored.jeepBonus === true ? " (\uD83D\uDE99 bonus anti-blindé de la voiture blindée réussi : +½ cœur, 50 % de chance)" : armored.jeepBonus === false ? " (\uD83D\uDE99 bonus anti-blindé de la voiture blindée raté : dégâts normaux, 50 % de chance)" : armored.armor === "anti-blindé" ? " (\uD83D\uDE99 canon de tank anti-blindé : +½ cœur)" : "";
    const coverNote = taken2 < armored.dmg2 ? " (couvert : -½ cœur)" : "";
    const weaponNote = isPistol ? " (\uD83D\uDD2B 2e attaque au pistolet)" : def.secondDamage2 ? " (⚔️ 1re attaque, pistolet encore prêt)" : "";
    pushLog(room, `\uD83C\uDFB2 ${room.players[idx]?.name} lance le dé pour ${def.name}${weaponNote} : ${dice} → ${cardById(targetUnit.cardId)?.name} perd ${hearts(taken2)} cœur(s)${armorNote}${coverNote}${boostNote}.`, { actor: idx, col, row, victim: targetUnit.owner });
    pushEvent(room, "de", `\uD83C\uDFB2 ${def.name}${isPistol ? " \uD83D\uDD2B pistolet" : ""} — dé : ${dice}, ${hearts(taken2)} cœur(s) de dégâts${armored.armor === "blindage" ? ` (\uD83D\uDEE1️ blindage -${armorHearts(armored.armorDelta2)}❤️)` : armored.jeepBonus === true ? " (\uD83D\uDE99 anti-blindé voiture blindée +½❤️, 50 % réussi)" : armored.jeepBonus === false ? " (\uD83D\uDE99 anti-blindé voiture blindée raté, 50 %)" : armored.armor ? " (anti-blindé)" : ""}${coverNote}`, dice, [col, row], idx, taken2, targetUnit.owner);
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
    pushLog(room, `\uD83D\uDC41️ ${def.name} de ${room.players[idx]?.name} tire depuis la forêt alors que sa case est éclairée : il est révélé pendant 1 tour, puis il se recachera s'il reste en forêt.`, { actor: idx, col: unit.col, row: unit.row, revealed: true });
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
  room.replay = null;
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
  pushLog(room, `\uD83D\uDDFA️ Nouvelle map aléatoire équilibrée : ${ORIENTATION_LABEL[generated.orientation]}, ${generated.bridges} pont${generated.bridges > 1 ? "s" : ""} traversable${generated.bridges > 1 ? "s" : ""}, terrain symétrique des deux côtés.`);
  pushLog(room, `⚔️ La partie commence en mode ${room.mode === "mort" ? "Match à mort" : "Destruction militaire"} ! 100 pièces au départ, revenu ${baseIncomeForRound(2)} pièces dès le 2e tour de chacun (+5 tous les 2 rounds, plafond 45, production en plus). Véhicules simples (Jeep, camion, tank léger) et usine au round ${SIMPLE_VEHICLE_UNLOCK_ROUND}, tank lourd/hélicoptère/drone au round ${HEAVY_VEHICLE_UNLOCK_ROUND}. ${room.mode === "destruction" ? "\uD83C\uDFF0 Bases à 8 cœurs, explosifs ★ +½ cœur contre les bases (éclaboussure comprise). Pioche vide : recharge unique avec tes cartes perdues seulement, aucun doublon." : `\uD83D\uDC80 ${DEATHMATCH_EMPTY_TURN_LIMIT} tours de suite sans aucun soldat déployé = défaite. Pioche sans recharge : les cartes détruites ne reviennent pas.`}`);
  pushLog(room, `\uD83C\uDCCF Carte terrain : ☀️ temps clair rounds 1-2, puis pluie, nuit ou brouillard tirée toutes les 3 rounds.`);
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
          const foggyMortar = unit.cardId === "mortier" && (weatherOf(room) === "brouillard" || !aiVisible.has(key(tc, tr)));
          const vetoRadius = def.blastRadius + (foggyMortar ? 1 : 0);
          if (ownBaseCell && hexDist(ownBaseCell, [tc, tr]) <= vetoRadius)
            continue;
          if (room.units.some((u) => u.owner === ai && u.uid !== unit.uid && hexDist([u.col, u.row], [tc, tr]) <= vetoRadius))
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
function aiPathDistances(room, objective, swimmer = false) {
  const dist = new Map([[key(objective[0], objective[1]), 0]]);
  const queue = [objective];
  while (queue.length) {
    const cur = queue.shift();
    if (!cur)
      break;
    const cost = dist.get(key(cur[0], cur[1])) ?? 0;
    for (const [nc, nr] of neighbors(room, cur[0], cur[1])) {
      if (isBlocking(room, nc, nr) && !(swimmer && isWaterCell(room, nc, nr)) || baseAt(room, nc, nr) >= 0)
        continue;
      const next = cost + (isWire(room, nc, nr) || swimmer && isWaterCell(room, nc, nr) ? 2 : 1);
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
        if (isCover(room, c, r) && chosen?.id !== "helicoptere" && chosen?.id !== "drone")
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
      if (isCover(room, c, r) && unit.cardId !== "helicoptere" && unit.cardId !== "drone")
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
    const pathDist = aiPathDistances(room, objective, unit.cardId === "soldat-elite");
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
      const fliesUnit = unit.cardId === "helicoptere" || unit.cardId === "drone";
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
        players: [newPlayer(args.name, await hashToken(token), deviceHash, await seatIdentityHash(ctx))],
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
    description: "Crée une partie solo contre l'IA : le joueur compose son deck dans le lobby, l'IA a son propre deck valide et joue côté serveur. L'identifiant d'appareil (sans compte) sert au classement global : seul son hash est gardé.",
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
    description: "Rejoint un salon Mate of War avec son code de 6 lettres (2 joueurs maximum). L'identifiant d'appareil (sans compte) sert au classement global : seul son hash est gardé.",
    privileged: [privileged.externalLeaderboard],
    request: z.object({ code: z.string().trim().length(6), name: z.string().trim().min(1).max(20), deviceId: deviceIdArg }),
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
      room.players.push(newPlayer(args.name, await hashToken(token), deviceHash, await seatIdentityHash(ctx)));
      pushLog(room, `\uD83D\uDC4B ${args.name} a rejoint le salon.`);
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
    response: z.object({ leaderboard: leaderboardSchema }),
    async handler(ctx, args) {
      const deviceHash = await hashDeviceId(args.deviceId);
      if (deviceHash && args.name)
        await ensureLeaderboardPlayer(ctx, deviceHash, args.name);
      return { leaderboard: await leaderboardPayload(ctx, deviceHash) };
    }
  }),
  syncLeaderboard: defineAction({
    description: "Lie ce joueur du salon à son identifiant d'appareil pour le classement global (salons créés avant le classement global, reprise sur un autre appareil), renomme sa ligne au pseudo actuel et enregistre le résultat si la partie est terminée — une seule fois par partie et par place, jamais en double.",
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
  setMode: defineAction({
    description: "L'hôte choisit le mode : Match à mort ou Destruction militaire.",
    privileged: [privileged.externalLeaderboard],
    request: z.object({ ...authArgs, mode: z.enum(["mort", "destruction"]) }),
    response: z.object({ view: viewSchema }),
    async handler(ctx, args) {
      const { room, idx } = await authPlayer(ctx, args.code, args.token);
      if (idx !== 0)
        throw new Error("Seul l'hôte choisit le mode.");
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
    description: "L'hôte choisit la taille de la map dans le lobby : Petit, Moyen, Grand ou Champ de bataille (énorme).",
    privileged: [privileged.externalLeaderboard],
    request: z.object({ ...authArgs, mapSize: z.enum(["petit", "moyen", "grand", "bataille"]) }),
    response: z.object({ view: viewSchema }),
    async handler(ctx, args) {
      const { room, idx } = await authPlayer(ctx, args.code, args.token);
      if (idx !== 0)
        throw new Error("Seul l'hôte choisit la taille de la map.");
      if (room.phase !== "lobby")
        throw new Error("La taille de la map se choisit dans le lobby.");
      room.mapSize = args.mapSize;
      room.map = undefined;
      const labels = { petit: "Petit", moyen: "Moyen", grand: "Grand", bataille: "Champ de bataille" };
      pushLog(room, `\uD83D\uDDFA️ Taille de la map : ${labels[args.mapSize]} (${mapOf(room).cols}×${mapOf(room).rows}). Map aléatoire équilibrée générée au lancement de la partie.`);
      await saveRoom(ctx, room);
      return { view: viewFor(room, idx) };
    }
  }),
  setDeck: defineAction({
    description: "Enregistre le deck du joueur dans le lobby, même en cours de composition (0 à 8 cartes, autosauvegarde à chaque ajout/retrait : maximum 3 véhicules, 2 exemplaires par carte, 1 usine), validé côté serveur. Aucune limite de temps dans le lobby : le deck partiel est conservé en cas de coupure, de crash ou de reprise du salon ; il faut 8 cartes pour être prêt.",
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
        throw new Error("Maximum 3 véhicules dans le deck.");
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
    description: "L'hôte lance la partie quand les 2 joueurs sont prêts : 100 pièces, pioche de départ.",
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
      startGameCore(room);
      await saveRoom(ctx, room);
      return { view: viewFor(room, idx) };
    }
  }),
  summon: defineAction({
    description: "Invoque une carte de la main en payant son coût, sur la zone de déploiement du joueur. Déblocages forcés serveur : Voiture blindée/camion/tank léger et usine à partir du round 4, tank lourd/hélicoptère/drone à partir du round 7 (1 round = les 2 joueurs ont joué 1 tour).",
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
    description: "Déplace une unité selon son déplacement, sans traverser obstacles ni unités ; si la case visée est occupée par un ennemi caché dans le brouillard (ou le chemin bloqué par lui), l'unité est guidée automatiquement jusqu'à la case libre atteignable la plus proche de la case visée.",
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
    description: "Attaque ou soin dans la portée : lancer de dé serveur, dégâts propres à chaque carte selon [1-2]/[3-5]/[6] ; Soldat d'élite : 2 attaques par tour (arme principale puis pistolet dé1=0, dés2-5=0,5, dé6=1 cœur, cibles au choix, épuisé après la 2e) ; explosifs en zone étoile (lance-roquettes et mortier : case visée dégâts pleins, voisins -½ cœur, anti-blindé +½ ; grenade et kamikaze : zone pleine, anti-blindé +1), mortier en tir indirect sur n'importe quelle case à portée même vide ou non éclairée sans spotter, mais 50 % de chance de dévier sur une case voisine si la case visée n'est pas éclairée pour le tireur ou pendant la météo brouillard, et aucun dégât à l'hélicoptère ni au drone en vol (centre et cases voisines) ; Soldat d'élite dans l'eau : aucun tir possible ; troupe ennemie dans une forêt cachée (invisible et inciblable) sauf drone/hélicoptère/éclaireur à portée d'éclairage ou unité collée à elle ; tirer depuis une forêt ne révèle le tireur pendant 1 tour (tour adverse) que si sa propre case est éclairée pour l'adversaire (case sombre : il reste caché même en tirant vers une zone éclairée), puis il se recache au début de son tour suivant s'il reste en forêt, Grenade du Grenadier \uD83C\uDFAF2 en recharge 3 tours visant une case même vide/cachée (tir normal \uD83C\uDFAF3 sur cible révélée), bases Destruction à 8 cœurs prenant +½ cœur des explosifs ★ éclaboussure comprise, ordre de tir de l'Officier +½ cœur ce tour à un soldat ou véhicule armé allié à \uD83C\uDFAF2 qui n'a pas attaqué (recharge 2 tours), soin du Médecin +1 cœur sur un soldat allié à \uD83C\uDFAF2 et réparation de l'Ingénieur +1 cœur sur un véhicule allié à \uD83C\uDFAF2, ou Turbo de l'Ingénieur +1 déplacement permanent à un véhicule allié à \uD83C\uDFAF2 une seule fois par véhicule (recharge commune 2 tours ; leur tir faible ne porte qu'à \uD83C\uDFAF1) ; véhicules volants sans bonus de couvert ; blindage (véhicules et usine) : infanterie -1 cœur, tank +½ garanti, voiture blindée +½ à 50 % de chance par tir contre un blindé (annoncé au journal), hélicoptère/camion dégâts normaux sans bonus, explosion +½ artillerie / +1 grenade-kamikaze (drone et camion sans blindage).",
    privileged: [privileged.externalLeaderboard],
    request: z.object({ ...authArgs, uid: z.number().int(), col: z.number().int(), row: z.number().int(), attackKind: z.enum(["normale", "grenade", "soin", "mine", "boost", "vitesse"]).optional() }),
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
