// Mate of War - prototype multijoueur 2 joueurs, Node zéro dépendance.
const http = require('http');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const PORT = process.env.PORT || 3000;
const PUBLIC = path.join(__dirname, 'public');
const MAP_SIZES = {
  petit:{id:'petit',name:'Petit',cols:9,rows:5},
  moyen:{id:'moyen',name:'Moyen',cols:13,rows:7},
  grand:{id:'grand',name:'Grand',cols:17,rows:9},
  bataille:{id:'bataille',name:'Champ de bataille',cols:23,rows:11},
};
const TERRAIN_INFO = {
  foret:{name:'Forêt',icon:'🌲',blocking:false,cover:true,desc:'Passable, couvert : -½ cœur de dégâts subis.'},
  rocher:{name:'Rochers',icon:'🪨',blocking:true,cover:false,desc:'Bloque déplacement et invocation.'},
  tranchee:{name:'Tranchée',icon:'🕳️',blocking:false,cover:true,desc:'Passable, couvert : -½ cœur de dégâts subis.'},
  ruines:{name:'Ruines',icon:'🏚️',blocking:true,cover:false,desc:'Bloque déplacement et invocation.'},
  riviere:{name:'Rivière',icon:'🌊',blocking:true,cover:false,desc:'Infranchissable, sauf par un pont.'},
  pont:{name:'Pont',icon:'🌉',blocking:false,cover:false,desc:'Passable, traverse la rivière.'},
  barbeles:{name:'Barbelés',icon:'🪢',blocking:true,cover:false,desc:'Bloque déplacement et invocation.'},
  caisses:{name:'Caisses',icon:'📦',blocking:true,cover:false,desc:'Bloque déplacement et invocation.'},
  cratere:{name:'Cratère',icon:'💥',blocking:false,cover:true,desc:'Passable, couvert : -½ cœur de dégâts subis.'},
};
function buildMap(sizeId){
  const cfg=MAP_SIZES[sizeId]||MAP_SIZES.moyen, cols=cfg.cols, rows=cfg.rows, mid=Math.floor(rows/2), center=Math.floor(cols/2);
  const terrain={}; const put=(col,row,type)=>{ if(col>=3&&col<cols-3&&row>=0&&row<rows){ terrain[col+','+row]=type; terrain[(cols-1-col)+','+row]=type; } };
  // Rivière centrale + ponts (miroir symétrique, chemins garantis)
  for(let row=0;row<rows;row++) terrain[center+','+row]='riviere';
  terrain[center+','+mid]='pont';
  if(rows>=9){ terrain[center+',1']='pont'; terrain[center+','+(rows-2)]='pont'; }
  // Éléments déterministes et symétriques, hors zones de départ
  const pattern=['foret','rocher','tranchee','caisses','foret','cratere','ruines','barbeles','tranchee','foret','rocher','caisses'];
  let seed=cols*1000+rows; const rnd=()=>{seed=(seed*1103515245+12345)%2147483648;return seed/2147483648;};
  for(let col=3;col<center;col++) for(let row=0;row<rows;row++){
    if((col*3+row*5)%3===0 && !(row===mid&&col>center-3)){ put(col,row,pattern[Math.floor(rnd()*pattern.length)]); }
  }
  // Dégager l'axe central vers les ponts
  for(let col=3;col<cols-3;col++){ if(terrain[col+','+mid]&&terrain[col+','+mid]!=='pont'&&terrain[col+','+mid]!=='riviere') delete terrain[col+','+mid]; }
  const obstacles=Object.entries(terrain).filter(([,t])=>TERRAIN_INFO[t].blocking).map(([key])=>key.split(',').map(Number));
  return {size:cfg.id,sizeName:cfg.name,cols,rows,terrain,obstacles,bases:[{col:0,row:mid},{col:cols-1,row:mid}]};
}
function mapOf(room){ if(!room.map) room.map=buildMap(room.mapSize||'moyen'); return room.map; }
function terrainAt(room,col,row){ return mapOf(room).terrain[col+','+row]||null; }

// Cartes de substitution : Matt remplacera les visuels plus tard (voir public/index.html, CARD_IMAGES).
const CATALOG = {
  // dmg = dégâts selon le dé : [1-2, 3-5, 6]. Chaque rôle a son profil.
  soldat:    {id:'soldat', name:'Soldat de premier régiment', type:'soldat', cost:50, hp:3, move:2, range:2, vision:3, dmg:[0.5,1,1.5], desc:'Polyvalent et fiable, le cœur de l’armée.', capacity:'Si une grenade est lancée sur lui, lance un dé : sur 5-6, il plonge de 2 cases en arrière pour éviter la grenade.', grenadeDodge:true},
  fusilier:  {id:'fusilier', name:'Fusilier', type:'soldat', cost:35, hp:2, move:2, range:3, vision:3, dmg:[0.5,0.5,1], desc:'Pas cher, tir moyen, dégâts faibles.', capacity:''},
  eclaireur: {id:'eclaireur', name:'Éclaireur', type:'soldat', cost:40, hp:2, move:3, range:1, vision:4, dmg:[0,0.5,1], desc:'Très rapide, attaque courte, mais éclaire à 4 cases pour révéler les cibles du sniper et de l’artillerie.', capacity:'🔦 Éclairage 4 : révèle les ennemis pour tes alliés. 🎯 Attaque seulement à 1 case.'},
  lourd:     {id:'lourd', name:'Soldat lourd', type:'soldat', cost:75, hp:5, move:1, range:2, vision:2, dmg:[0.5,1,2], desc:'Tank humain lent, gros dégâts sur un 6.', capacity:''},
  sniper:    {id:'sniper', name:'Sniper', type:'soldat', cost:85, hp:2, move:1, range:6, vision:2, dmg:[1,1.5,2.5], desc:'Dégâts énormes de très loin, mais fragile, lent et presque aveugle sans éclaireur.', capacity:'🎯 Attaque 6, 🔦 éclairage 2 seulement : il ne peut tirer que sur une cible révélée par un allié. Doit rester immobile pour tirer.', stationary:true},
  grenadier: {id:'grenadier', name:'Grenadier', type:'soldat', cost:70, hp:3, move:2, range:3, vision:3, dmg:[0.5,1,1], grenadeDmg:[1,1,1.5], desc:'Tir normal moyen, grenade en zone.', capacity:'★ Grenade (au choix, recharge 3 tours) : dégâts de zone [1, 1, 1½], peut toucher les bases. Sinon attaque normale.', grenadeCapacity:true, radius:1},
  elite:     {id:'elite', name:'Soldat d’élite', type:'soldat', cost:90, hp:4, move:2, range:3, vision:3, dmg:[0.5,1,2], pistolRange:2, pistolDmg:[0,0.5,1], doubleAttack:true, desc:'Vétérant polyvalent : arme principale puissante, puis petit pistolet en deuxième attaque.', capacity:'Double attaque : d’abord l’arme principale 🎯3 (dégâts ½/1/2), ensuite le pistolet 🎯2 (dégâts du médecin 0/½/1, max 1 cœur). Cibles au choix, un dé pour chaque tir.'},
  mitrailleuse:{id:'mitrailleuse', name:'Mitrailleuse', type:'soldat', cost:85, hp:3, move:1, range:3, vision:3, dmg:[0.5,1.5,2], desc:'Tir soutenu dévastateur à moyenne portée, mais lente et fragile une fois repérée.', capacity:'Tir soutenu : gros dégâts au dé. Doit rester immobile pour tirer, comme le sniper.', stationary:true},
  medecin:   {id:'medecin', name:'Médecin de terrain', type:'soldat', cost:50, hp:2, move:2, range:2, vision:3, dmg:[0,0.5,1], healAmount:1, healTarget:'tous', healCooldownTurns:2, desc:'Soigne soldats et véhicules, dégâts faibles (1 cœur max).', capacity:'Choix : attaquer ou soigner un allié à portée (+1 cœur). Soin en recharge 2 tours après usage.', heal:true},
  medkit:    {id:'medkit', name:'Medkit', type:'soldat', cost:45, hp:2, move:2, range:2, vision:3, dmg:[0,0.5,1], healAmount:1, healTarget:'soldat', healCooldownTurns:2, desc:'Soldat de soutien : soigne uniquement les soldats alliés, dégâts faibles (1 cœur max).', capacity:'Choix : attaquer ou soigner un soldat allié à portée (+1 cœur). Soin en recharge 2 tours après usage.', heal:true},
  ingenieur: {id:'ingenieur', name:'Ingénieur', type:'soldat', cost:55, hp:3, move:2, range:2, vision:3, dmg:[0,0.5,1], healAmount:1, healTarget:'vehicule', healCooldownTurns:2, desc:'Répare uniquement les véhicules alliés, dégâts faibles (1 cœur max).', capacity:'Choix : attaquer ou réparer un véhicule allié à portée (+1 cœur). Réparation en recharge 2 tours après usage.', heal:true},
  jeep:      {id:'jeep', name:'Jeep armée', type:'vehicule', cost:70, hp:3, move:4, range:2, vision:4, dmg:[0.5,1,1], desc:'Très rapide, bonne reconnaissance, mais fragile.', capacity:'🔦 Éclairage 4 : repère les ennemis en avançant vite.'},
  tankleger: {id:'tankleger', name:'Tank léger', type:'vehicule', cost:110, hp:5, move:2, range:3, vision:3, dmg:[0.5,1,1.5], desc:'Blindé mobile, canon explosif en zone.', capacity:'Attaque explosive : dégâts en zone, peut toucher les bases.', explosive:true, radius:1},
  tank:      {id:'tank', name:'Tank lourd', type:'vehicule', cost:160, hp:8, move:1, range:3, vision:2, dmg:[1,1.5,2], desc:'Monstre d’acier lent, très cher, dégâts de zone lourds.', capacity:'Attaque explosive : dégâts en zone, peut toucher les bases.', explosive:true, radius:1},
  helico:    {id:'helico', name:'Hélicoptère', type:'vehicule', cost:120, hp:4, move:4, range:3, vision:5, dmg:[0.5,1,1.5], desc:'Survole les obstacles, éclaire loin, rapide, mais fragile pour son prix.', capacity:'Vol : traverse rivière, rochers et ruines. 🔦 Éclairage 5.', fly:true},
  artillerie:{id:'artillerie', name:'Artillerie', type:'vehicule', cost:140, hp:3, move:1, range:6, minRange:2, vision:2, dmg:[1,1.5,2], desc:'Dégâts de zone énormes de très loin, très fragile et presque aveugle sans éclaireur.', capacity:'🎯 Attaque 2 à 6, 🔦 éclairage 2 : cible révélée par un allié requise. Ne peut pas tirer sur un ennemi collé à elle.', explosive:true, radius:1},
  drone:     {id:'drone', name:'Drone de reconnaissance', type:'vehicule', cost:60, hp:1, move:5, range:0, vision:7, desc:'Ne peut pas attaquer, mais survole tout le champ de bataille et révèle la vie précise des ennemis dans son éclairage.', capacity:'🛸 Vol : passe au-dessus de tous les obstacles. 🔦 Éclairage 7. ❤️ Révèle la vie exacte des ennemis éclairés. Aucune attaque.', fly:true, noAttack:true, revealHp:true},
  camion:    {id:'camion', name:'Camion de ravitaillement', type:'vehicule', cost:60, hp:3, move:3, range:1, vision:3, dmg:[0,0.5,0.5], unitIncome:5, desc:'Rapporte des pièces tant qu’il survit, facile à détruire.', capacity:'+5 pièces par tour tant qu’il est déployé.', },
  grenade:   {id:'grenade', name:'Grenade', type:'explosif', cost:35, range:4, vision:0, radius:1, dmg:[0.5,1,1.5], desc:'Explosion en zone, zone indiquée en violet.', capacity:'Dégâts à toutes les unités dans la zone, et à la base si elle y est.', explosive:true},
  mine:      {id:'mine', name:'Mine explosive', type:'explosif', cost:50, range:3, vision:0, radius:1, dmg:[1,1.5,2], desc:'Grosse explosion, plus courte portée.', capacity:'Dégâts à toutes les unités dans la zone, et à la base si elle y est.', explosive:true},
  usine:     {id:'usine', name:'Usine de pièces', type:'soutien', cost:80, range:0, vision:0, desc:'Investissement : rentable après 8 tours.', capacity:'+10 pièces supplémentaires par tour.', income:10},
};
const DEFAULT_DECK = ['soldat','eclaireur','elite','grenadier','medkit','ingenieur','drone','usine'];
const AI_DECKS = [
  ['soldat','eclaireur','elite','mitrailleuse','medkit','jeep','ingenieur','usine'],
  ['soldat','sniper','drone','grenadier','mitrailleuse','tankleger','mine','camion'],
  ['fusilier','medecin','elite','drone','helico','artillerie','ingenieur','soldat'],
  ['soldat','eclaireur','medkit','mitrailleuse','tank','jeep','ingenieur','usine'],
];

const rooms = new Map();
const hash = t => crypto.createHash('sha256').update(t).digest('hex');
const uid = () => crypto.randomBytes(8).toString('hex');
function roomCode(){ let c; do{ c=''; for(let i=0;i<6;i++) c+='ABCDEFGHJKLMNPQRSTUVWXYZ'[Math.floor(Math.random()*24)]; }while(rooms.has(c)); return c; }
function shuffle(a){ for(let i=a.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; }
function axial(col,row){ return {q: col - ((row - (row&1))>>1), r: row}; }
function dist(a,b){ const A=axial(a.col,a.row), B=axial(b.col,b.row); const dq=A.q-B.q, dr=A.r-B.r; return (Math.abs(dq)+Math.abs(dr)+Math.abs(dq+dr))/2; }
const isObstacle=(room,col,row)=>{const t=terrainAt(room,col,row); return !!(t&&TERRAIN_INFO[t].blocking);};
const isBaseCell=(room,col,row)=>mapOf(room).bases.some(b=>b.col===col&&b.row===row);
function diceDamage(roll,table){ const t=table||[0.5,1,1.5]; return roll<=2?t[0]:(roll<=5?t[1]:t[2]); }
function unitIncome(room,idx){ return room.units.filter(u=>u.owner===idx).reduce((n,u)=>n+(CATALOG[u.cardId].unitIncome||0),0); }
function rollDie(){ return 1+Math.floor(Math.random()*6); }
function setDice(room,roll,label,owner,damage){ room.diceSeq=(room.diceSeq||0)+1; room.lastDice={id:room.diceSeq,roll,damage,label,owner:owner==null?null:owner,t:Date.now()}; }

function validateDeck(deck){
  if(!Array.isArray(deck)||deck.length!==8) return 'Le deck doit contenir exactement 8 cartes.';
  if(new Set(deck).size!==deck.length) return 'Pas de carte en double dans le deck prototype.';
  let vehicles=0;
  for(const id of deck){ const c=CATALOG[id]; if(!c) return 'Carte inconnue : '+id; if(c.type==='vehicule') vehicles++; }
  if(vehicles>3) return 'Maximum 3 véhicules dans le deck.';
  return null;
}
function newPlayer(name,host,isAI){
  const token=uid()+uid();
  return {id:uid(), isAI:!!isAI, name:String(name||'Joueur').trim().slice(0,20)||'Joueur', host:!!host, tokenHash:hash(token), _token:token,
    deck:[...DEFAULT_DECK], hand:[], drawPile:[], coins:100, income:10, baseHp:25, ready:false};
}
function pushFx(room,type,data={}){ room.fxSeq=(room.fxSeq||0)+1; room.fxEvents=room.fxEvents||[]; room.fxEvents.push({id:room.fxSeq,type,t:Date.now(),...data}); room.fxEvents=room.fxEvents.slice(-30); }
function log(room,text){ room.journal.unshift({t:Date.now(),text}); room.journal=room.journal.slice(0,40); }
function startGame(room){
  room.phase='playing'; room.fxEvents=[]; room.fxSeq=0; room.turn=0; room.round=1; room.winner=null; room.units=[]; room.lastDice=null; room.emptyTurns=[0,0]; mapOf(room);
  room.players.forEach((p,i)=>{ p.coins=100; p.income=10; p.baseHp=25; p.drawPile=shuffle([...p.deck]); p.hand=p.drawPile.splice(0,4); });
  log(room,'La partie commence ! '+room.players[0].name+' joue en premier (verts).');
  checkElimination(room);
}
function unitAt(room,col,row){ return room.units.find(u=>u.col===col&&u.row===row); }
function spawnZone(room,playerIdx,col){ const cols=mapOf(room).cols; return playerIdx===0 ? (col===1||col===2) : (col===cols-3||col===cols-2); }
// Brouillard : portée d'attaque (range) et portée d'éclairage (vision) sont séparées.
// Seule la vision éclaire ; un sniper/artillerie a besoin d'un allié (éclaireur) pour révéler ses cibles lointaines.
function lightCells(room,me){
  const light={}; if(room.phase==='lobby') return light;
  const m=mapOf(room);
  const sources=[{col:m.bases[me].col,row:m.bases[me].row,vision:3},...room.units.filter(u=>u.owner===me).map(u=>({col:u.col,row:u.row,vision:CATALOG[u.cardId].vision||0}))];
  for(let col=0;col<m.cols;col++)for(let row=0;row<m.rows;row++){
    let best=0;
    for(const src of sources){ const d=dist(src,{col,row}); if(d<=src.vision) best=Math.max(best,1-(d/(src.vision+1))*0.5); }
    if(best>0) light[col+','+row]=Math.round(best*100)/100;
  }
  return light;
}
function visibleCells(room,me){ return new Set(Object.keys(lightCells(room,me))); }
function visibleFoes(room,me){ const vis=visibleCells(room,me); return room.units.filter(u=>u.owner!==me&&vis.has(u.col+','+u.row)); }
function isRevealed(room,me,cell){ return visibleCells(room,me).has(cell.col+','+cell.row); }
function hpRevealed(room,me,unit){ return room.units.some(u=>u.owner===me&&CATALOG[u.cardId].revealHp&&dist(u,unit)<=(CATALOG[u.cardId].vision||0)); }
function canSummon(room,p){ return p.hand.some(id=>{const c=CATALOG[id]; return (c.type==='soldat'||c.type==='vehicule')&&c.cost<=p.coins;}); }
function checkElimination(room){
  if(room.phase!=='playing'||room.winner!==null) return;
  if(room.mode==='base'){
    room.players.forEach((p,i)=>{ if(p.baseHp<=0){ room.winner=1-i; room.phase='ended'; pushFx(room,'victory',{owner:room.winner}); log(room,'Base détruite ! '+room.players[room.winner].name+' gagne.'); }});
    return;
  }
  // Match à mort : défaite gérée dans doEndTurn (0 unité pendant 2 tours consécutifs).
}
function armorAdjust(unit,amount,sourceExplosive,attackerCardId){
  if(amount<=0||CATALOG[unit.cardId].type!=='vehicule') return amount;
  const atk=attackerCardId?CATALOG[attackerCardId]:null;
  if(sourceExplosive||(atk&&atk.type==='vehicule')) return amount+0.5; // faible face véhicules/explosions
  if(atk&&atk.type==='soldat') return Math.max(0,amount-0.5); // blindé contre infanterie
  return amount;
}
function damageUnit(room,unit,amount,sourceExplosive,attackerIdx,attackerCardId){
  // Capacité du Soldat de premier régiment face aux grenades/explosions.
  if(sourceExplosive && CATALOG[unit.cardId].grenadeDodge){
    const roll=rollDie(); setDice(room,roll,'Plongeon de '+unit.name,unit.owner,0);
    if(roll>=5){
      const dir=unit.owner===0?-1:1; let nc=unit.col+2*dir;
      if(nc>0&&nc<mapOf(room).cols-1&&!isObstacle(room,nc,unit.row)&&!unitAt(room,nc,unit.row)&&!isBaseCell(room,nc,unit.row)){ unit.col=nc; }
      log(room,unit.name+' lance un '+roll+' et plonge de 2 cases, explosion évitée !');
      return;
    } else log(room,unit.name+' lance un '+roll+', plongeon raté.');
  }
  const beforeArmor=amount; amount=armorAdjust(unit,amount,sourceExplosive,attackerCardId);
  if(amount!==beforeArmor) log(room,unit.name+' 🛡️ blindage : '+(amount<beforeArmor?'résiste à l’infanterie (-½)':'faible face aux véhicules/explosions (+½)')+' → '+String(amount).replace('.',',')+' dégât(s).');
  const terr=terrainAt(room,unit.col,unit.row);
  if(terr&&TERRAIN_INFO[terr].cover&&amount>0&&!CATALOG[unit.cardId].fly){ amount=Math.max(0,amount-0.5); log(room,unit.name+' est à couvert ('+TERRAIN_INFO[terr].name+') : -½ dégât.'); }
  unit.hp-=amount;
  log(room,unit.name+' perd '+String(amount).replace('.',',')+' cœur(s).'); // vie restante jamais journalisée (brouillard)
  if(unit.hp<=0){ pushFx(room,'death',{owner:unit.owner,cardId:unit.cardId,name:unit.name,col:unit.col,row:unit.row}); room.units=room.units.filter(u=>u!==unit); log(room,unit.name+' est éliminé.'); }
}
function explode(room,center,ownerIdx,table,attackerCardId){
  const roll=rollDie(); const dmg=diceDamage(roll,table);
  setDice(room,roll,'Explosion',ownerIdx,dmg);
  room.lastExplosion={col:center.col,row:center.row,radius:1,t:Date.now()}; pushFx(room,'explosion',{owner:ownerIdx,col:center.col,row:center.row,damage:dmg,roll});
  log(room,'Explosion ! Dé '+roll+' → '+String(dmg).replace('.',',')+' dégât(s) en zone.');
  [...room.units].filter(u=>dist(u,center)<=1).forEach(u=>damageUnit(room,u,dmg,true,ownerIdx,attackerCardId));
  mapOf(room).bases.forEach((b,i)=>{ if(dist(b,center)<=1){ room.players[i].baseHp-=dmg; log(room,'La base de '+room.players[i].name+' perd '+String(dmg).replace('.',',')+' cœur(s), reste '+Math.max(0,room.players[i].baseHp)+'.'); }});
}
function publicState(room,meIdx){
  return {
    code:room.code, solo:!!room.solo, aiThinking:!!room.aiThinking, phase:room.phase, mode:room.mode, turn:room.turn, round:room.round, winner:room.winner,
    mapSize:mapOf(room).size, mapSizeName:mapOf(room).sizeName, mapSizes:MAP_SIZES, cols:mapOf(room).cols, rows:mapOf(room).rows, obstacles:mapOf(room).obstacles, terrain:mapOf(room).terrain, terrainInfo:TERRAIN_INFO, bases:mapOf(room).bases, catalog:CATALOG, journal:room.journal,
    lastDice:room.lastDice, you:meIdx,
    fxEvents:(room.fxEvents||[]).filter(e=>e.owner===meIdx||e.type==='endTurn'||e.type==='victory'||visibleCells(room,meIdx).has(e.col+','+e.row)||visibleCells(room,meIdx).has(e.toCol+','+e.toRow)).map(e=>{
      const vis=visibleCells(room,meIdx), out={...e};
      if(e.owner!==meIdx&&e.fromCol!=null&&!vis.has(e.fromCol+','+e.fromRow)){ delete out.fromCol; delete out.fromRow; }
      return out;
    }), emptyTurns:room.emptyTurns||[0,0],
    visibleCells:[...visibleCells(room,meIdx)], lightCells:lightCells(room,meIdx),
    lastExplosion:(room.lastExplosion&&visibleCells(room,meIdx).has(room.lastExplosion.col+','+room.lastExplosion.row))?room.lastExplosion:null,
    // Brouillard : ennemis hors vision absents ; vie ennemie envoyée seulement si un drone allié l'éclaire.
    units:room.units.filter(u=>u.owner===meIdx||visibleCells(room,meIdx).has(u.col+','+u.row)).map(u=>u.owner===meIdx?u:{id:u.id,owner:u.owner,cardId:u.cardId,name:u.name,col:u.col,row:u.row,...(hpRevealed(room,meIdx,u)?{hp:u.hp,maxHp:u.maxHp,hpRevealed:true}:{})}),
    players:room.players.map((p,i)=>({
      name:p.name, host:p.host, isAI:!!p.isAI, coins:p.coins, income:p.income+unitIncome(room,i), baseHp:p.baseHp,
      handCount:p.hand.length, deckCount:p.drawPile.length, deckReady:!validateDeck(p.deck),
      hand: i===meIdx ? p.hand : undefined,
      deck: i===meIdx ? p.deck : undefined,
    })),
  };
}
function auth(room,token){
  if(!room||!token) return -1;
  return room.players.findIndex(p=>p.tokenHash===hash(String(token)));
}
function err(res,code,msg){ res.writeHead(code,{'Content-Type':'application/json'}); res.end(JSON.stringify({error:msg})); }
function ok(res,obj){ res.writeHead(200,{'Content-Type':'application/json'}); res.end(JSON.stringify(obj)); }

const server=http.createServer((req,res)=>{
  const url=new URL(req.url,'http://x');
  if(url.pathname.startsWith('/api/')){
    let body=''; req.on('data',c=>{body+=c; if(body.length>1e6) req.destroy();});
    req.on('end',()=>{
      let data={}; try{ data=body?JSON.parse(body):{}; }catch(e){ return err(res,400,'Requête invalide.'); }
      try{ handleApi(url.pathname,data,res); }catch(e){ console.error(e); err(res,500,'Erreur serveur, réessaie.'); }
    });
    return;
  }
  const file=url.pathname==='/'?'index.html':url.pathname.slice(1);
  const fp=path.join(PUBLIC,file);
  if(!fp.startsWith(PUBLIC)||!fs.existsSync(fp)||fs.statSync(fp).isDirectory()){ res.writeHead(404); return res.end('Introuvable'); }
  const types={'.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css','.png':'image/png','.jpg':'image/jpeg','.svg':'image/svg+xml','.md':'text/plain; charset=utf-8'};
  const size=fs.statSync(fp).size, type=types[path.extname(fp)]||'application/octet-stream';
  const range=/^bytes=(\d*)-(\d*)$/.exec(req.headers.range||'');
  if(range){
    let start=range[1]===''?Math.max(0,size-Number(range[2]||0)):Number(range[1]);
    let end=range[1]===''?size-1:(range[2]===''?size-1:Math.min(size-1,Number(range[2])));
    if(!(start>=0&&end>=start&&start<size)){ res.writeHead(416,{'Content-Range':'bytes */'+size}); return res.end(); }
    res.writeHead(206,{'Content-Type':type,'Content-Length':end-start+1,'Content-Range':'bytes '+start+'-'+end+'/'+size,'Accept-Ranges':'bytes'});
    return fs.createReadStream(fp,{start,end}).pipe(res);
  }
  res.writeHead(200,{'Content-Type':type,'Content-Length':size,'Accept-Ranges':'bytes'});
  fs.createReadStream(fp).pipe(res);
});


// --- Actions internes réutilisées par les joueurs et par l'IA (mêmes règles) ---
function doPlayCard(room,me,data){
  const player=room.players[me];
  const idx=player.hand.indexOf(data.cardId);
  if(idx<0) return 'Carte pas dans ta main.';
  const card=CATALOG[data.cardId];
  if(player.coins<card.cost) return 'Pas assez de pièces ('+card.cost+' requis).';
  const col=Number(data.col), row=Number(data.row);
  if(card.type==='soldat'||card.type==='vehicule'){
    if(!spawnZone(room,me,col)||row<0||row>=mapOf(room).rows) return 'Invoque dans ta zone, près de ta base.';
    if(isObstacle(room,col,row)||isBaseCell(room,col,row)||unitAt(room,col,row)) return 'Case occupée ou bloquée par le terrain.';
    player.coins-=card.cost; player.hand.splice(idx,1);
    room.units.push({id:uid(),owner:me,cardId:card.id,name:card.name,col,row,hp:card.hp,maxHp:card.hp,moved:false,attacked:false,attackStage:0,grenadeCooldown:0,healCooldown:0});
    if(room.emptyTurns) room.emptyTurns[me]=0;
    pushFx(room,'deploy',{owner:me,cardId:card.id,col,row}); log(room,player.name+' invoque '+card.name+' pour '+card.cost+' pièces.');
  } else if(card.type==='explosif'){
    if(col<0||col>=mapOf(room).cols||row<0||row>=mapOf(room).rows) return 'Cible hors de la map.';
    if(dist(mapOf(room).bases[me],{col,row})>card.range+2) return 'Cible trop loin pour cette carte explosive.';
    if(!isRevealed(room,me,{col,row})) return 'Cible dans le brouillard : avance un éclaireur pour l’éclairer (🔦) avant de lancer.';
    player.coins-=card.cost; player.hand.splice(idx,1);
    pushFx(room,'throw',{owner:me,cardId:card.id,col,row}); log(room,player.name+' joue '+card.name+' !');
    explode(room,{col,row},me,card.dmg,card.id);
  } else if(card.type==='soutien'){
    player.coins-=card.cost; player.hand.splice(idx,1); player.income+=card.income;
    pushFx(room,'support',{owner:me,cardId:card.id}); log(room,player.name+' joue '+card.name+' : +'+card.income+' pièces par tour.');
  }
  checkElimination(room); return null;
}
function doMove(room,me,data){
  const u=room.units.find(x=>x.id===data.unitId&&x.owner===me);
  if(!u) return 'Unité introuvable.';
  if(u.moved) return 'Cette unité a déjà bougé ce tour.';
  const col=Number(data.col), row=Number(data.row), card=CATALOG[u.cardId];
  if(col<0||col>=mapOf(room).cols||row<0||row>=mapOf(room).rows||(!card.fly&&isObstacle(room,col,row))||isBaseCell(room,col,row)||unitAt(room,col,row)) return 'Case bloquée par le terrain ou occupée.';
  if(dist(u,{col,row})>card.move||dist(u,{col,row})===0) return 'Déplacement max : '+card.move+' case(s).';
  const fromCol=u.col,fromRow=u.row; u.col=col; u.row=row; u.moved=true; pushFx(room,'move',{owner:me,cardId:u.cardId,fromCol,fromRow,col,row}); log(room,u.name+' se déplace.'); return null;
}
function doAttack(room,me,data){
  const u=room.units.find(x=>x.id===data.unitId&&x.owner===me);
  if(!u) return 'Unité introuvable.';
  if(u.attacked) return 'Cette unité a déjà attaqué ce tour.';
  const card=CATALOG[u.cardId];
  const usePistol=!!card.doubleAttack&&data.attackType==='pistol';
  if(card.doubleAttack&&data.attackType==='pistol'&&(u.attackStage||0)!==1) return 'Le pistolet vient en deuxième attaque, après l’arme principale.';
  if(card.doubleAttack&&data.attackType!=='pistol'&&(u.attackStage||0)>=1) return 'Arme principale déjà utilisée : il reste le pistolet (deuxième attaque).';
  const attackRange=usePistol?(card.pistolRange||2):card.range;
  if(card.noAttack) return 'Le Drone ne peut pas attaquer : il sert uniquement à éclairer et révéler la vie des ennemis.';
  if(data.attackType==='heal'||(card.heal&&data.targetUnitId&&room.units.some(x=>x.id===data.targetUnitId&&x.owner===me))){
    if(!card.heal) return 'Cette unité ne peut pas soigner.';
    if(data.attackType!=='heal') return 'Choisis d’abord le mode Soigner, puis clique l’allié à soigner.';
    if((u.healCooldown||0)>0) return 'Soin en recharge : encore '+u.healCooldown+' tour(s).';
    const t=room.units.find(x=>x.id===data.targetUnitId&&x.owner===me);
    if(!t) return 'Cible de soin introuvable : choisis un allié.';
    const targetType=CATALOG[t.cardId].type;
    if(card.healTarget&&card.healTarget!=='tous'&&targetType!==card.healTarget)
      return card.healTarget==='vehicule'?'L’Ingénieur ne répare que les véhicules alliés.':'Le Medkit ne soigne que les soldats alliés.';
    if(dist(u,t)>card.range) return 'Allié hors de portée de soin.';
    if(t.hp>=t.maxHp) return t.name+' a déjà toute sa vie.';
    t.hp=Math.min(t.maxHp,t.hp+(card.healAmount||1)); u.attacked=true; u.healCooldown=card.healCooldownTurns||2;
    pushFx(room,'heal',{owner:me,cardId:u.cardId,fromCol:u.col,fromRow:u.row,col:t.col,row:t.row,damage:-(card.healAmount||1)});
    log(room,u.name+(card.healTarget==='vehicule'?' répare ':' soigne ')+t.name+' (+1 cœur, recharge 2 tours).'); return null;
  }
  if(card.stationary&&u.moved) return 'Le Sniper doit rester immobile pour tirer.';
  const useGrenade=!!card.grenadeCapacity&&data.attackType==='grenade';
  if(card.grenadeCapacity&&data.attackType==='grenade'&&u.grenadeCooldown>0)
    return 'Grenade en recharge : encore '+u.grenadeCooldown+' tour(s).';
  if(data.targetBase){
    const enemyBase=mapOf(room).bases[1-me];
    if(!card.explosive&&!useGrenade) return 'Seules les cartes/capacités explosives (étoile violette) peuvent blesser une base. Le Grenadier doit choisir sa grenade.';
    if(dist(u,enemyBase)>attackRange) return 'Base hors de portée d’attaque (🎯 '+attackRange+').';
    if(!isRevealed(room,me,enemyBase)) return 'Base dans le brouillard : il faut l’éclairer avec un allié (🔦) avant de tirer.';
    u.attacked=true; if(useGrenade) u.grenadeCooldown=3;
    pushFx(room,useGrenade?'throw':(card.id==='artillerie'?'artillery':'cannon'),{owner:me,cardId:u.cardId,fromCol:u.col,fromRow:u.row,col:enemyBase.col,row:enemyBase.row}); log(room,u.name+(useGrenade?' lance sa grenade sur la base ennemie !':' tire sur la base ennemie !'));
    explode(room,enemyBase,me,useGrenade?card.grenadeDmg:card.dmg,card.id); checkElimination(room); return null;
  }
  const t=room.units.find(x=>x.id===data.targetUnitId&&x.owner!==me);
  if(!t) return 'Cible introuvable.';
  if(dist(u,t)>attackRange) return 'Cible hors de portée d’attaque (🎯 '+attackRange+').';
  if(!isRevealed(room,me,t)) return 'Cible dans le brouillard : éclaire-la avec un allié (🔦 éclaireur) avant de tirer.';
  if(card.minRange&&dist(u,t)<card.minRange) return 'Trop près : portée minimum '+card.minRange+' cases.';
  if(card.doubleAttack&&!usePistol){ u.attackStage=1; u.attacked=false; } else { u.attackStage=card.doubleAttack?2:(u.attackStage||0); u.attacked=true; }
  if(useGrenade){ u.grenadeCooldown=3; pushFx(room,'throw',{owner:me,cardId:u.cardId,fromCol:u.col,fromRow:u.row,col:t.col,row:t.row}); log(room,u.name+' lance sa grenade sur '+t.name+' !'); explode(room,{col:t.col,row:t.row},me,useGrenade?card.grenadeDmg:card.dmg,card.id); }
  else if(card.explosive){ pushFx(room,card.id==='artillerie'?'artillery':'cannon',{owner:me,cardId:u.cardId,fromCol:u.col,fromRow:u.row,col:t.col,row:t.row}); log(room,u.name+' tire un explosif sur '+t.name+' !'); explode(room,{col:t.col,row:t.row},me,useGrenade?card.grenadeDmg:card.dmg,card.id); }
  else{
    const roll=rollDie(), dmg=diceDamage(roll,usePistol?card.pistolDmg:card.dmg);
    setDice(room,roll,u.name+(usePistol?' tire au pistolet':' attaque'),me,dmg);
    pushFx(room,'shot',{owner:me,cardId:u.cardId,fromCol:u.col,fromRow:u.row,col:t.col,row:t.row,damage:dmg,roll,pistol:usePistol}); log(room,u.name+(usePistol?' tire au pistolet sur ':' attaque ')+t.name+' : dé '+roll+' → '+String(dmg).replace('.',',')+' dégât(s).'+(card.doubleAttack&&!usePistol?' Il lui reste son pistolet.':''));
    damageUnit(room,t,dmg,false,me,u.cardId);
  }
  checkElimination(room); return null;
}
function doEndTurn(room){
  const ending=room.turn;
  if(room.mode==='mort'&&room.phase==='playing'&&room.winner===null){
    if(room.units.some(u=>u.owner===ending)) room.emptyTurns[ending]=0;
    else{
      room.emptyTurns[ending]=(room.emptyTurns[ending]||0)+1;
      log(room,room.players[ending].name+' termine son tour sans unité déployée ('+room.emptyTurns[ending]+'/2).');
      if(room.emptyTurns[ending]>=2){
        room.winner=1-ending; room.phase='ended'; pushFx(room,'victory',{owner:room.winner});
        log(room,room.players[ending].name+' a passé 2 tours sans unité : '+room.players[room.winner].name+' gagne le match à mort !');
        return;
      }
    }
  }
  room.turn=1-room.turn;
  if(room.turn===0) room.round++;
  const next=room.players[room.turn];
  const gain=next.income+unitIncome(room,room.turn); next.coins+=gain;
  if(next.drawPile.length) next.hand.push(next.drawPile.shift());
  room.units.forEach(u=>{ if(u.owner===room.turn){ u.moved=false; u.attacked=false; u.attackStage=0; if(u.grenadeCooldown>0) u.grenadeCooldown--; if(u.healCooldown>0) u.healCooldown--; }});
  pushFx(room,'endTurn',{owner:room.turn}); log(room,'Tour de '+next.name+' (+'+gain+' pièces).');
  checkElimination(room);
}
// --- IA solo : une action à la fois, mêmes règles, aucun bonus ---
function aiStep(room){
  const me=1, ai=room.players[me];
  if(room.phase!=='playing'||room.turn!==me||room.winner!==null) return false;
  const myUnits=room.units.filter(u=>u.owner===me);
  const foes=visibleFoes(room,me); // l'IA subit aussi le brouillard
  // 1) Usine tôt dans la partie
  if(ai.hand.includes('usine')&&ai.coins>=CATALOG.usine.cost&&room.round<=4&&ai.income<=10){
    return !doPlayCard(room,me,{cardId:'usine'});
  }
  // 2) Invoquer si peu d'unités ou beaucoup de pièces
  const summonable=ai.hand.filter(id=>{const c=CATALOG[id];return (c.type==='soldat'||c.type==='vehicule')&&c.cost<=ai.coins;});
  if(summonable.length&&(myUnits.length<3||ai.coins>=110)){
    summonable.sort((a,b)=>CATALOG[b].cost-CATALOG[a].cost);
    // Drone/éclaireur tôt : ils révèlent les cibles du sniper/artillerie (vision faible).
    const scout=(room.round<=2&&summonable.includes('drone')&&!myUnits.some(u=>u.cardId==='drone'))?'drone':(room.round<=2&&summonable.includes('eclaireur')&&!myUnits.some(u=>u.cardId==='eclaireur'))?'eclaireur':null;
    const pick=scout||summonable[Math.floor(Math.random()*Math.min(2,summonable.length))];
    const cells=[];
    for(const col of [mapOf(room).cols-3,mapOf(room).cols-2]) for(let row=0;row<mapOf(room).rows;row++)
      if(!isObstacle(room,col,row)&&!isBaseCell(room,col,row)&&!unitAt(room,col,row)) cells.push({col,row});
    cells.sort((a,b)=>Math.abs(a.row-mapOf(room).bases[1].row)-Math.abs(b.row-mapOf(room).bases[1].row)||a.col-b.col);
    if(cells.length&&!doPlayCard(room,me,{cardId:pick,...cells[0]})) return true;
  }
  // 3) Carte explosive : base en Destruction si à portée, sinon groupe d'ennemis
  const boom=ai.hand.find(id=>CATALOG[id].type==='explosif'&&CATALOG[id].cost<=ai.coins);
  if(boom){
    const card=CATALOG[boom];
    if(room.mode==='base'&&isRevealed(room,me,mapOf(room).bases[0])&&dist(mapOf(room).bases[me],mapOf(room).bases[0])<=card.range+2&&Math.random()<0.7){
      if(!doPlayCard(room,me,{cardId:boom,...mapOf(room).bases[0]})) return true;
    }
    let best=null,bestScore=1;
    for(const f of foes){ const score=foes.filter(x=>dist(x,f)<=1).length; if(score>bestScore&&dist(mapOf(room).bases[me],f)<=card.range+2){best=f;bestScore=score;} }
    if(best&&!doPlayCard(room,me,{cardId:boom,col:best.col,row:best.row})) return true;
  }
  // 4) Unités : soin, attaque, sinon avance vers l'ennemi/la base
  for(const u of myUnits){
    const card=CATALOG[u.cardId];
    if(!u.attacked&&card.heal&&!(u.healCooldown>0)){
      const hurt=myUnits.filter(x=>x.id!==u.id&&x.hp<x.maxHp&&dist(u,x)<=card.range&&(!card.healTarget||card.healTarget==='tous'||CATALOG[x.cardId].type===card.healTarget)).sort((a,b)=>a.hp-b.hp)[0];
      if(hurt&&!doAttack(room,me,{unitId:u.id,targetUnitId:hurt.id,attackType:'heal'})) return true;
    }
    if(!u.attacked&&room.mode==='base'&&isRevealed(room,me,mapOf(room).bases[0])&&dist(u,mapOf(room).bases[0])<=card.range&&(card.explosive||(card.grenadeCapacity&&u.grenadeCooldown===0))){
      if(!doAttack(room,me,{unitId:u.id,targetBase:true,attackType:card.grenadeCapacity?'grenade':'normal'})) return true;
    }
    if(!u.attacked){
      const aiRange=(card.doubleAttack&&(u.attackStage||0)===1)?(card.pistolRange||2):card.range;
      const targets=(card.stationary&&u.moved)?[]:foes.filter(f=>dist(u,f)<=aiRange&&(!card.minRange||dist(u,f)>=card.minRange)).sort((a,b)=>{const score=x=>x.hp-((CATALOG[x.cardId].type==='vehicule'&&(card.type==='vehicule'||card.explosive||card.grenadeCapacity))?1:0)+((CATALOG[x.cardId].type==='vehicule'&&card.type==='soldat'&&!card.grenadeCapacity)?1:0);return score(a)-score(b);});
      if(targets.length){
        // Grenadier IA : grenade seulement si prête et utile (groupe ou cible fragile), sinon tir normal.
        const zoneCount=foes.filter(f=>dist(f,targets[0])<=1).length;
        const useGrenade=card.grenadeCapacity&&u.grenadeCooldown===0&&(zoneCount>=2||targets[0].hp<=1);
        if(!doAttack(room,me,{unitId:u.id,targetUnitId:targets[0].id,attackType:useGrenade?'grenade':((card.doubleAttack&&(u.attackStage||0)===1)?'pistol':'normal')})) return true;
      }
    }
    if(card.doubleAttack&&(u.attackStage||0)===1&&u.moved&&!foes.some(f=>dist(u,f)<=(card.pistolRange||2))){ u.attacked=true; continue; }
    if(!u.moved&&card.revealHp){
      // Drone IA : se placer pour éclairer un maximum d'ennemis sans se coller à eux.
      let best=null,bestScore=-Infinity;
      for(let col=0;col<mapOf(room).cols;col++) for(let row=0;row<mapOf(room).rows;row++){
        if(isBaseCell(room,col,row)||unitAt(room,col,row)) continue;
        if(dist(u,{col,row})>card.move) continue;
        const seen=room.units.filter(f=>f.owner!==me&&dist({col,row},f)<=card.vision).length;
        const nearest=room.units.filter(f=>f.owner!==me).reduce((m,f)=>Math.min(m,dist({col,row},f)),99);
        const advance=(mapOf(room).cols-1-col); // l'IA part de la droite
        const score=seen*100+Math.min(nearest,4)*8+advance*2-Math.abs(row-mapOf(room).bases[0].row);
        if(score>bestScore){bestScore=score;best={col,row};}
      }
      if(best&&(best.col!==u.col||best.row!==u.row)&&!doMove(room,me,{unitId:u.id,...best})) return true;
      u.moved=true; u.attacked=true; continue;
    }
    if(!u.moved){
      const goal=foes.length?foes.slice().sort((a,b)=>dist(u,a)-dist(u,b))[0]:mapOf(room).bases[0];
      // Ne pas avancer si déjà à portée de tir
      if(foes.length&&dist(u,goal)<=((card.doubleAttack&&(u.attackStage||0)===1)?(card.pistolRange||2):card.range)) { u.moved=true; continue; }
      let best=null,bestD=dist(u,goal);
      for(let col=0;col<mapOf(room).cols;col++) for(let row=0;row<mapOf(room).rows;row++){
        if((!card.fly&&isObstacle(room,col,row))||isBaseCell(room,col,row)||unitAt(room,col,row)) continue;
        if(dist(u,{col,row})>card.move||dist(u,{col,row})===0) continue;
        const d=dist({col,row},goal);
        if(d<bestD){bestD=d;best={col,row};}
      }
      if(best&&!doMove(room,me,{unitId:u.id,...best})) return true;
      u.moved=true;
    }
  }
  // 5) Dernière invocation possible avant de passer, sinon fin du tour IA
  if(summonable.length&&myUnits.length<5){
    const cells=[];
    for(const col of [mapOf(room).cols-3,mapOf(room).cols-2]) for(let row=0;row<mapOf(room).rows;row++)
      if(!isObstacle(room,col,row)&&!isBaseCell(room,col,row)&&!unitAt(room,col,row)) cells.push({col,row});
    if(cells.length&&!doPlayCard(room,me,{cardId:summonable[0],...cells[0]})) return true;
  }
  return false;
}
function scheduleAI(room){
  if(!room.solo||room.aiTimer) return;
  room.aiThinking=true;
  const tick=()=>{
    room.aiTimer=null;
    if(room.phase!=='playing'||room.turn!==1||room.winner!==null){ room.aiThinking=false; return; }
    let more=false;
    try{ more=aiStep(room); }catch(e){ console.error('IA',e); more=false; }
    if(room.phase==='playing'&&room.turn===1&&room.winner===null&&more){
      room.aiTimer=setTimeout(tick,900);
    }else if(room.phase==='playing'&&room.turn===1&&room.winner===null){
      doEndTurn(room); room.aiThinking=false;
      log(room,'L’IA a fini son tour, à toi !');
    }else room.aiThinking=false;
  };
  room.aiTimer=setTimeout(tick,900);
}

function handleApi(pn,data,res){
  if(pn==='/api/create'){
    const host=newPlayer(data.name,true);
    const mapSize=MAP_SIZES[data.mapSize]?data.mapSize:'moyen'; const room={code:roomCode(),players:[host],phase:'lobby',mode:'mort',mapSize,map:buildMap(mapSize),diceSeq:0,turn:0,round:1,winner:null,units:[],journal:[],lastDice:null,lastExplosion:null,fxEvents:[],fxSeq:0};
    rooms.set(room.code,room); log(room,host.name+' a créé le salon.');
    return ok(res,{code:room.code,token:host._token,state:publicState(room,0)});
  }
  if(pn==='/api/solo'){
    const host=newPlayer(data.name,true);
    const ai=newPlayer('IA',false,true);
    ai.deck=[...AI_DECKS[Math.floor(Math.random()*AI_DECKS.length)]];
    const mode=['mort','base'].includes(data.mode)?data.mode:'mort';
    const mapSize=MAP_SIZES[data.mapSize]?data.mapSize:'moyen'; const room={code:roomCode(),solo:true,aiThinking:false,aiTimer:null,players:[host,ai],phase:'lobby',mode,mapSize,map:buildMap(mapSize),diceSeq:0,turn:0,round:1,winner:null,units:[],journal:[],lastDice:null,lastExplosion:null,fxEvents:[],fxSeq:0};
    rooms.set(room.code,room); log(room,host.name+' joue en solo contre l’IA.');
    return ok(res,{code:room.code,token:host._token,state:publicState(room,0)});
  }
  if(pn==='/api/join'){
    const room=rooms.get(String(data.code||'').trim().toUpperCase());
    if(!room) return err(res,404,'Salon introuvable, vérifie le code.');
    if(room.players.length>=2) return err(res,400,'Salon plein (2 joueurs maximum).');
    if(room.phase!=='lobby') return err(res,400,'La partie a déjà commencé.');
    const p=newPlayer(data.name,false); room.players.push(p); log(room,p.name+' a rejoint le salon.');
    return ok(res,{code:room.code,token:p._token,state:publicState(room,1)});
  }
  const room=rooms.get(String(data.code||'').trim().toUpperCase());
  if(!room) return err(res,404,'Salon introuvable.');
  const me=auth(room,data.token);
  if(me<0) return err(res,403,'Session invalide, rejoins le salon.');
  const player=room.players[me];
  const myTurn=room.phase==='playing'&&room.turn===me&&room.winner===null;

  if(pn==='/api/state') return ok(res,{state:publicState(room,me)});
  if(pn==='/api/mode'){
    if(!player.host) return err(res,403,'Seul l’hôte choisit le mode.');
    if(room.phase!=='lobby') return err(res,400,'Mode changeable seulement dans le salon.');
    if(!['mort','base'].includes(data.mode)) return err(res,400,'Mode inconnu.');
    room.mode=data.mode; return ok(res,{state:publicState(room,me)});
  }
  if(pn==='/api/mapSize'){
    if(!player.host) return err(res,403,'Seul l’hôte choisit la taille de la map.');
    if(room.phase!=='lobby') return err(res,400,'Taille changeable seulement dans le salon.');
    if(!MAP_SIZES[data.mapSize]) return err(res,400,'Taille de map inconnue.');
    room.mapSize=data.mapSize; room.map=buildMap(data.mapSize); return ok(res,{state:publicState(room,me)});
  }
  if(pn==='/api/deck'){
    if(room.phase!=='lobby') return err(res,400,'Deck modifiable seulement dans le salon.');
    const e=validateDeck(data.deck); if(e) return err(res,400,e);
    player.deck=[...data.deck]; return ok(res,{state:publicState(room,me)});
  }
  if(pn==='/api/start'){
    if(!player.host) return err(res,403,'Seul l’hôte peut lancer la partie.');
    if(room.players.length!==2) return err(res,400,'Il faut 2 joueurs pour lancer.');
    if(room.phase!=='lobby') return err(res,400,'Partie déjà lancée.');
    for(const p of room.players){ const e=validateDeck(p.deck); if(e) return err(res,400,'Deck de '+p.name+' invalide : '+e); }
    startGame(room); return ok(res,{state:publicState(room,me)});
  }
  if(pn==='/api/returnLobby'){
    if(!player.host) return err(res,403,'Seul l’hôte peut revenir au salon.');
    if(room.phase!=='ended') return err(res,400,'La partie n’est pas terminée.');
    room.phase='lobby'; room.units=[]; room.winner=null; room.lastDice=null; room.lastExplosion=null;
    log(room,'Retour au salon.');
    return ok(res,{state:publicState(room,me)});
  }
  if(!myTurn) return err(res,400,'Ce n’est pas ton tour.');

  if(pn==='/api/playCard'){ const e=doPlayCard(room,me,data); if(e) return err(res,400,e); return ok(res,{state:publicState(room,me)}); }
  if(pn==='/api/move'){ const e=doMove(room,me,data); if(e) return err(res,400,e); return ok(res,{state:publicState(room,me)}); }
  if(pn==='/api/attack'){ const e=doAttack(room,me,data); if(e) return err(res,400,e); return ok(res,{state:publicState(room,me)}); }
  if(pn==='/api/endTurn'){
    doEndTurn(room);
    if(room.solo&&room.phase==='playing'&&room.turn===1) scheduleAI(room);
    return ok(res,{state:publicState(room,me)});
  }
  return err(res,404,'Action inconnue.');
}
server.listen(PORT,()=>console.log('Mate of War sur http://localhost:'+PORT));
