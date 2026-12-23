// Mate of War — version autonome alignée sur la version Muse. Node zéro dépendance.
const http=require('http'),fs=require('fs'),path=require('path'),crypto=require('crypto');
const PORT=process.env.PORT||3000,PUBLIC=path.join(__dirname,'public');
const MAP_SIZES={petit:{id:'petit',name:'Petit',cols:9,rows:7},moyen:{id:'moyen',name:'Moyen',cols:13,rows:9},grand:{id:'grand',name:'Grand',cols:17,rows:11},bataille:{id:'bataille',name:'Champ de bataille',cols:23,rows:13}};
const TERRAIN_INFO={
 foret:{name:'Forêt',icon:'🌲',blocking:false,cover:true,cost:1,desc:'Passable. Couvert : −½ cœur de dégâts subis.'},
 rocher:{name:'Rochers',icon:'🪨',blocking:true,cover:false,cost:99,desc:'Bloque déplacement et invocation.'},
 tranchee:{name:'Tranchée',icon:'🕳️',blocking:false,cover:true,cost:1,desc:'Passable. Couvert : −½ cœur de dégâts subis.'},
 ruines:{name:'Ruines',icon:'🏚️',blocking:true,cover:false,cost:99,desc:'Bloque déplacement et invocation.'},
 riviere:{name:'Rivière',icon:'🌊',blocking:true,cover:false,cost:99,desc:'Infranchissable, sauf par un pont ou en volant.'},
 pont:{name:'Pont',icon:'🌉',blocking:false,cover:false,cost:1,desc:'Passable, traverse la rivière.'},
 barbeles:{name:'Barbelés',icon:'🪢',blocking:false,cover:false,cost:2,desc:'Traversée difficile : coûte 2 points de déplacement.'},
 caisses:{name:'Caisses',icon:'📦',blocking:true,cover:false,cost:99,desc:'Bloque déplacement et invocation.'},
 cratere:{name:'Cratère',icon:'💥',blocking:false,cover:true,cost:1,desc:'Passable. Couvert : −½ cœur de dégâts subis.'}};
function buildMap(sizeId){
 const cfg=MAP_SIZES[sizeId]||MAP_SIZES.moyen,cols=cfg.cols,rows=cfg.rows,mid=Math.floor(rows/2),center=Math.floor(cols/2),terrain={};
 for(let r=0;r<rows;r++)terrain[center+','+r]='riviere';
 terrain[center+','+mid]='pont';terrain[center+',1']='pont';terrain[center+','+(rows-2)]='pont';
 const put=(c,r,t)=>{if(c>=3&&c<center&&r>=0&&r<rows&&r!==mid){terrain[c+','+r]=t;terrain[(cols-1-c)+','+r]=t;}};
 const pattern=['foret','rocher','tranchee','caisses','foret','cratere','ruines','barbeles','tranchee','foret','rocher','caisses','barbeles','cratere'];
 let seed=cols*1009+rows*77;const rnd=()=>{seed=(seed*1103515245+12345)%2147483648;return seed/2147483648;};
 for(let c=3;c<center;c++)for(let r=0;r<rows;r++)if((c*3+r*5)%3===0)put(c,r,pattern[Math.floor(rnd()*pattern.length)]);
 // Garantir quelques couverts et barbelés symétriques sur toutes les tailles.
 put(3,1,'foret');put(3,rows-2,'tranchee');put(3,mid-1,'rocher');put(3,mid+1,'ruines');
 if(center>4){put(4,mid-2,'barbeles');put(4,mid+2,'cratere');put(4,1,'caisses');put(4,rows-2,'foret');}
 return{size:cfg.id,sizeName:cfg.name,cols,rows,terrain,bases:[{col:0,row:mid},{col:cols-1,row:mid}]};
}
const mapOf=room=>room.map||(room.map=buildMap(room.mapSize||'moyen'));
const terrainAt=(room,c,r)=>mapOf(room).terrain[c+','+r]||null;
// dmg = [dé 1-2, dé 3-5, dé 6], en cœurs. Catalogue exact de la version Muse (19 cartes).
const CATALOG={
 soldat:{id:'soldat',name:'Soldat de premier régiment',type:'soldat',icon:'🪖',cost:55,hp:3,move:2,range:2,vision:2,dmg:[.5,1,1.5],desc:'Polyvalent et fiable, le cœur de l’armée.',capacity:'Si une grenade est lancée sur lui, lance un dé : sur 5-6, il plonge de 2 cases en arrière pour éviter la grenade.',grenadeDodge:true},
 eclaireur:{id:'eclaireur',name:'Éclaireur',type:'soldat',icon:'🔭',cost:45,hp:2,move:3,range:1,vision:4,dmg:[.5,.5,1],desc:'Rapide, attaque courte, éclaire à 4 cases.',capacity:'🔦 Éclairage 4 : révèle les ennemis pour tes alliés, indispensable au sniper.'},
 sniper:{id:'sniper',name:'Sniper',type:'soldat',icon:'🎯',cost:85,hp:2,move:1,range:5,vision:1,dmg:[1.5,2,3],desc:'Dégâts énormes de très loin, fragile et presque aveugle.',capacity:'🎯 Attaque 5, 🔦 éclairage 1 : ne tire que sur une cible révélée par un allié.'},
 mitrailleuse:{id:'mitrailleuse',name:'Mitrailleuse',type:'soldat',icon:'💥',cost:80,hp:4,move:1,range:3,vision:2,dmg:[.5,1,2],desc:'Tir soutenu à moyenne portée, lente mais solide.',capacity:'Tir soutenu : gros dégâts sur un 6.'},
 elite:{id:'elite',name:'Soldat d’élite',type:'soldat',icon:'⭐',cost:115,hp:5,move:2,range:2,vision:2,dmg:[1,1.5,2],pistolDmg:[0,.5,.5],doubleAttack:true,desc:'Vétérant qui attaque deux fois par tour.',capacity:'Double attaque : arme principale, puis petit pistolet (dégâts du médecin). Cibles au choix, un dé par tir.'},
 grenadier:{id:'grenadier',name:'Grenadier',type:'soldat',icon:'🧨',cost:65,hp:3,move:1,range:3,vision:2,dmg:[.5,.5,1],grenadeDmg:[1,1.5,2.5],grenadeCapacity:true,radius:1,desc:'Tir normal faible, grenade en zone dévastatrice.',capacity:'★ Grenade au choix (recharge 3 tours) : zone violette, peut blesser les bases.'},
 medecin:{id:'medecin',name:'Médecin',type:'soldat',icon:'✚',cost:50,hp:2,move:2,range:2,vision:2,dmg:[0,.5,.5],heal:true,healTarget:'soldat',healAmount:1,healCooldownTurns:2,desc:'Soigne les soldats alliés, dégâts très faibles.',capacity:'Choix : attaquer ou soigner un soldat allié (+1 cœur, recharge 2 tours).'},
 ingenieur:{id:'ingenieur',name:'Ingénieur',type:'soldat',icon:'🔧',cost:60,hp:3,move:2,range:2,vision:2,dmg:[0,.5,1],heal:true,healTarget:'vehicule',healAmount:1,healCooldownTurns:2,desc:'Répare les véhicules alliés, dégâts faibles (1 cœur max).',capacity:'Choix : attaquer ou réparer un véhicule allié (+1 cœur, recharge 2 tours).'},
 medkit:{id:'medkit',name:'Medkit',type:'consommable',icon:'🧰',cost:30,hp:0,move:0,range:0,vision:0,dmg:null,healTarget:'soldat',healAmount:1,desc:'Consommable : +1 cœur à un soldat allié blessé.',capacity:'Se joue depuis la main sur un soldat allié, puis disparaît.'},
 lancerockettes:{id:'lancerockettes',name:'Lance-roquettes',type:'soldat',icon:'🚀',cost:85,hp:2,move:1,range:3,vision:2,dmg:[1,1.5,2.5],explosive:true,radius:1,desc:'Roquettes en zone, parfait contre véhicules et bases.',capacity:'★ Explosif : dégâts en zone violette, peut blesser les bases.'},
 kamikaze:{id:'kamikaze',name:'Kamikaze',type:'soldat',icon:'💣',cost:45,hp:1,move:3,range:1,vision:2,dmg:[1.5,2,3],explosive:true,radius:1,suicide:true,desc:'Rapide et fragile : il explose sur sa cible et meurt.',capacity:'★ Explosif : zone violette autour de la cible, puis le kamikaze meurt.'},
 mortier:{id:'mortier',name:'Mortier',type:'soldat',icon:'🎆',cost:90,hp:2,move:1,range:5,vision:2,dmg:[1,1.5,2],explosive:true,radius:1,desc:'Obus en zone de très loin, éclairage faible.',capacity:'★ Explosif : zone violette, cible révélée par un allié requise.'},
 jeep:{id:'jeep',name:'Jeep armée',type:'vehicule',icon:'🚙',cost:60,hp:3,move:4,range:1,vision:3,dmg:[.5,1,1.5],desc:'Très rapide, bonne reconnaissance, fragile.',capacity:'Blindée contre l’infanterie, faible contre véhicules et explosions.'},
 tankleger:{id:'tankleger',name:'Tank léger',type:'vehicule',icon:'🛡️',cost:105,hp:6,move:2,range:2,vision:2,dmg:[1,1.5,2],desc:'Blindé mobile au canon puissant.',capacity:'Blindé contre l’infanterie, faible contre véhicules et explosions.'},
 tanklourd:{id:'tanklourd',name:'Tank lourd',type:'vehicule',icon:'🦏',cost:140,hp:9,move:1,range:3,vision:2,dmg:[1.5,2,3],desc:'Monstre d’acier lent, très cher, dégâts lourds.',capacity:'Blindé contre l’infanterie, faible contre véhicules et explosions.'},
 helico:{id:'helico',name:'Hélicoptère',type:'vehicule',icon:'🚁',cost:110,hp:3,move:4,range:2,vision:4,dmg:[.5,1.5,2],fly:true,desc:'Survole tout, éclaire loin, rapide mais fragile.',capacity:'Vol : traverse rivière et obstacles. Blindé contre l’infanterie.'},
 drone:{id:'drone',name:'Drone',type:'vehicule',icon:'🛸',cost:50,hp:1,move:4,range:0,vision:5,dmg:null,fly:true,noAttack:true,revealHp:true,noArmor:true,desc:'N’attaque pas, survole tout et révèle la vie des ennemis.',capacity:'🔦 Éclairage 5, révèle la vie précise des ennemis éclairés. Aucun blindage.'},
 camion:{id:'camion',name:'Camion de ravitaillement',type:'vehicule',icon:'🚚',cost:45,hp:3,move:2,range:1,vision:2,dmg:[0,.5,.5],unitIncome:5,desc:'Rapporte des pièces tant qu’il survit.',capacity:'+5 pièces par tour. Blindé contre l’infanterie.'},
 usine:{id:'usine',name:'Usine',type:'soutien',icon:'🏭',cost:80,hp:5,move:0,range:0,vision:2,dmg:null,unitIncome:10,desc:'Bâtiment immobile qui produit des pièces.',capacity:'+10 pièces par tour tant qu’elle tient. 1 seule par deck.'}};
const DEFAULT_DECK=['soldat','eclaireur','sniper','mitrailleuse','elite','medecin','drone','tankleger'];
const AI_DECKS={mort:['soldat','eclaireur','sniper','mitrailleuse','elite','medecin','drone','tankleger'],
 base:['soldat','mitrailleuse','elite','grenadier','lancerockettes','mortier','sniper','drone']};
const rooms=new Map(),hash=t=>crypto.createHash('sha256').update(String(t)).digest('hex'),uid=()=>crypto.randomBytes(8).toString('hex');
function roomCode(){let c;do{c='';for(let i=0;i<6;i++)c+='ABCDEFGHJKLMNPQRSTUVWXYZ'[Math.floor(Math.random()*24)];}while(rooms.has(c));return c;}
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
function axial(c,r){return{q:c-((r-(r&1))>>1),r};}
function dist(a,b){const A=axial(a.col,a.row),B=axial(b.col,b.row),dq=A.q-B.q,dr=A.r-B.r;return(Math.abs(dq)+Math.abs(dr)+Math.abs(dq+dr))/2;}
function neighbors(c,r){const d=r&1?[[1,0],[-1,0],[1,-1],[0,-1],[1,1],[0,1]]:[[1,0],[-1,0],[0,-1],[-1,-1],[0,1],[-1,1]];return d.map(([dc,dr])=>({col:c+dc,row:r+dr}));}
const isBaseCell=(room,c,r)=>mapOf(room).bases.some(b=>b.col===c&&b.row===r);
const unitAt=(room,c,r)=>room.units.find(u=>u.col===c&&u.row===r);
const rollDie=()=>1+Math.floor(Math.random()*6);
const diceDamage=(roll,t)=>!t?0:(roll<=2?t[0]:roll<=5?t[1]:t[2]);
function setDice(room,roll,label,owner,damage){room.diceSeq=(room.diceSeq||0)+1;room.lastDice={id:room.diceSeq,roll,damage,label,owner:owner==null?null:owner,t:Date.now()};}
function log(room,text){room.journal.unshift({t:Date.now(),text});room.journal=room.journal.slice(0,50);}
function pushFx(room,type,data={}){room.fxSeq=(room.fxSeq||0)+1;room.fxEvents.push({id:room.fxSeq,type,t:Date.now(),...data});room.fxEvents=room.fxEvents.slice(-40);}
function validateDeck(deck){
 if(!Array.isArray(deck)||deck.length!==8)return'Le deck doit contenir exactement 8 cartes.';
 const counts={};let vehicles=0;
 for(const id of deck){const c=CATALOG[id];if(!c)return'Carte inconnue : '+id;counts[id]=(counts[id]||0)+1;if(c.type==='vehicule')vehicles++;}
 for(const[id,n]of Object.entries(counts)){if(id==='usine'&&n>1)return'Une seule Usine par deck.';if(n>2)return'Maximum 2 exemplaires de '+CATALOG[id].name+'.';}
 if(vehicles>3)return'Maximum 3 véhicules dans le deck.';
 return null;
}
function newPlayer(name,host,isAI){const token=uid()+uid();return{id:uid(),isAI:!!isAI,name:String(name||'Joueur').trim().slice(0,20)||'Joueur',host:!!host,tokenHash:hash(token),_token:token,deck:[...DEFAULT_DECK],hand:[],drawPile:[],coins:100,baseHp:12,ready:!!isAI};}
function unitIncome(room,idx){return room.units.filter(u=>u.owner===idx).reduce((n,u)=>n+(CATALOG[u.cardId].unitIncome||0),0);}
function startGame(room){
 room.phase='playing';room.turn=0;room.round=1;room.winner=null;room.units=[];room.lastDice=null;room.lastExplosion=null;room.fxEvents=[];room.fxSeq=0;room.emptyTurns=[0,0];mapOf(room);
 room.players.forEach(p=>{p.coins=100;p.baseHp=12;p.drawPile=shuffle([...p.deck]);p.hand=p.drawPile.splice(0,4);});
 log(room,'La partie commence ! '+room.players[0].name+' joue en premier.');
}
function spawnZone(room,me,col){const cols=mapOf(room).cols;return me===0?(col===1||col===2):(col===cols-3||col===cols-2);}
function lightCells(room,me){
 const light={};if(room.phase==='lobby')return light;const m=mapOf(room);
 const sources=[{...m.bases[me],vision:3},...room.units.filter(u=>u.owner===me).map(u=>({col:u.col,row:u.row,vision:CATALOG[u.cardId].vision||0}))];
 for(let c=0;c<m.cols;c++)for(let r=0;r<m.rows;r++){let best=0;for(const s of sources){const d=dist(s,{col:c,row:r});if(d<=s.vision)best=Math.max(best,1-d/(s.vision+1)*.55);}if(best>0)light[c+','+r]=Math.round(best*100)/100;}
 return light;
}
const visibleCells=(room,me)=>new Set(Object.keys(lightCells(room,me)));
const isRevealed=(room,me,cell)=>visibleCells(room,me).has(cell.col+','+cell.row);
const hpRevealed=(room,me,unit)=>room.units.some(u=>u.owner===me&&CATALOG[u.cardId].revealHp&&dist(u,unit)<=(CATALOG[u.cardId].vision||0));
function reachable(room,u){
 const card=CATALOG[u.cardId],m=mapOf(room),best={[u.col+','+u.row]:0},out={};let frontier=[{col:u.col,row:u.row,cost:0}];
 while(frontier.length){const next=[];for(const cur of frontier)for(const nb of neighbors(cur.col,cur.row)){
  if(nb.col<0||nb.col>=m.cols||nb.row<0||nb.row>=m.rows||isBaseCell(room,nb.col,nb.row))continue;
  const occ=unitAt(room,nb.col,nb.row);if(occ&&occ!==u)continue;
  const t=terrainAt(room,nb.col,nb.row);let step=1;
  if(!card.fly&&t){if(TERRAIN_INFO[t].blocking)continue;step=TERRAIN_INFO[t].cost;}
  const cost=cur.cost+step;if(cost>card.move)continue;const k=nb.col+','+nb.row;
  if(best[k]==null||cost<best[k]){best[k]=cost;out[k]=cost;next.push({col:nb.col,row:nb.row,cost});}
 }frontier=next;}
 return out;
}
function checkEnd(room){
 if(room.phase!=='playing'||room.winner!==null)return;
 if(room.mode==='base')room.players.forEach((p,i)=>{if(p.baseHp<=0){room.winner=1-i;room.phase='ended';pushFx(room,'victory',{owner:room.winner});log(room,'Base détruite ! '+room.players[room.winner].name+' gagne.');}});
}
function damageUnit(room,unit,amount,opts={}){
 const{explosive=false,attackerCardId=null,roll=null}=opts,card=CATALOG[unit.cardId];
 if(explosive&&card.grenadeDodge){
  const r=rollDie();setDice(room,r,'Plongeon de '+unit.name,unit.owner,0);
  if(r>=5){const dir=unit.owner===0?-1:1,nc=unit.col+2*dir,t=terrainAt(room,nc,unit.row);
   if(nc>0&&nc<mapOf(room).cols-1&&!isBaseCell(room,nc,unit.row)&&!unitAt(room,nc,unit.row)&&!(t&&TERRAIN_INFO[t].blocking))unit.col=nc;
   log(room,unit.name+' lance un '+r+' et plonge de 2 cases, explosion évitée !');pushFx(room,'dodge',{owner:unit.owner,col:unit.col,row:unit.row});return 0;}
  log(room,unit.name+' lance un '+r+', plongeon raté.');
 }
 let dmg=amount;const atk=attackerCardId?CATALOG[attackerCardId]:null;
 if(card.type==='vehicule'&&!card.noArmor&&dmg>0){
  if(explosive){dmg+=1;log(room,unit.name+' 🛡️ blindage percé par l’explosion : +1 dégât.');}
  else if(atk&&atk.type==='vehicule'){dmg+=.5;log(room,unit.name+' 🛡️ faible face aux véhicules : +½ dégât.');}
  else if(atk&&atk.type==='soldat'){dmg=Math.max(0,dmg-1);if(roll===6)dmg=Math.max(.5,dmg);log(room,unit.name+' 🛡️ blindage : l’infanterie fait −1 dégât'+(roll===6?' (critique : ½ minimum)':'')+'.');}
 }
 const t=terrainAt(room,unit.col,unit.row);
 if(t&&TERRAIN_INFO[t].cover&&dmg>0&&!card.fly){dmg=Math.max(0,dmg-.5);log(room,unit.name+' est à couvert ('+TERRAIN_INFO[t].name+') : −½ dégât.');}
 unit.hp-=dmg;log(room,unit.name+' perd '+String(dmg).replace('.',',')+' cœur(s).');
 pushFx(room,'hit',{owner:unit.owner,cardId:unit.cardId,col:unit.col,row:unit.row,damage:dmg});
 if(unit.hp<=0){pushFx(room,'death',{owner:unit.owner,cardId:unit.cardId,name:unit.name,col:unit.col,row:unit.row});room.units=room.units.filter(u=>u!==unit);log(room,unit.name+' est éliminé.');}
 return dmg;
}
function explode(room,center,owner,table,attackerCardId){
 const roll=rollDie(),dmg=diceDamage(roll,table);
 setDice(room,roll,'Explosion ★',owner,dmg);
 room.lastExplosion={col:center.col,row:center.row,radius:1,t:Date.now()};
 pushFx(room,'explosion',{owner,col:center.col,row:center.row,damage:dmg,roll});
 log(room,'Explosion ★ ! Dé '+roll+' → '+String(dmg).replace('.',',')+' dégât(s) en zone.');
 [...room.units].filter(u=>dist(u,center)<=1).forEach(u=>damageUnit(room,u,dmg,{explosive:true,attackerCardId,roll}));
 if(room.mode==='base')mapOf(room).bases.forEach((b,i)=>{if(dist(b,center)<=1){room.players[i].baseHp-=dmg;log(room,'La base de '+room.players[i].name+' perd '+String(dmg).replace('.',',')+' cœur(s), reste '+Math.max(0,room.players[i].baseHp)+'/12.');}});
 checkEnd(room);
}
function doPlayCard(room,me,data){
 const player=room.players[me],idx=player.hand.indexOf(data.cardId);
 if(idx<0)return'Carte pas dans ta main.';
 const card=CATALOG[data.cardId];if(player.coins<card.cost)return'Pas assez de pièces ('+card.cost+' requis).';
 if(card.type==='consommable'){ // Medkit : soldats alliés uniquement
  const t=room.units.find(x=>x.id===data.targetUnitId&&x.owner===me);
  if(!t)return'Choisis un soldat allié à soigner.';
  if(CATALOG[t.cardId].type!=='soldat')return'Le Medkit ne soigne que les soldats alliés.';
  if(t.hp>=t.maxHp)return t.name+' a déjà toute sa vie.';
  player.coins-=card.cost;player.hand.splice(idx,1);t.hp=Math.min(t.maxHp,t.hp+1);
  pushFx(room,'heal',{owner:me,cardId:card.id,col:t.col,row:t.row,damage:-1});
  log(room,player.name+' utilise un Medkit sur '+t.name+' (+1 cœur).');return null;
 }
 const col=Number(data.col),row=Number(data.row);
 if(!spawnZone(room,me,col)||row<0||row>=mapOf(room).rows)return'Invoque dans ta zone, près de ta base.';
 const t=terrainAt(room,col,row);
 if(isBaseCell(room,col,row)||unitAt(room,col,row)||(!card.fly&&t&&TERRAIN_INFO[t].blocking))return'Case occupée ou bloquée par le terrain.';
 player.coins-=card.cost;player.hand.splice(idx,1);
 room.units.push({id:uid(),owner:me,cardId:card.id,name:card.name,col,row,hp:card.hp,maxHp:card.hp,moved:false,attacked:false,attackStage:0,grenadeCooldown:0,healCooldown:0});
 if(room.emptyTurns)room.emptyTurns[me]=0;
 pushFx(room,'deploy',{owner:me,cardId:card.id,col,row});
 log(room,player.name+' invoque '+card.name+' pour '+card.cost+' pièces.');
 return null;
}
function doMove(room,me,data){
 const u=room.units.find(x=>x.id===data.unitId&&x.owner===me);if(!u)return'Unité introuvable.';
 if(u.moved)return'Cette unité a déjà bougé ce tour.';
 const col=Number(data.col),row=Number(data.row);
 if(reachable(room,u)[col+','+row]==null)return'Déplacement impossible (portée '+CATALOG[u.cardId].move+', barbelés = 2, terrain bloquant).';
 const fromCol=u.col,fromRow=u.row;u.col=col;u.row=row;u.moved=true;
 pushFx(room,'move',{owner:me,cardId:u.cardId,fromCol,fromRow,col,row});log(room,u.name+' se déplace.');return null;
}
function doAttack(room,me,data){
 const u=room.units.find(x=>x.id===data.unitId&&x.owner===me);if(!u)return'Unité introuvable.';
 const card=CATALOG[u.cardId];
 if(card.noAttack)return'Le Drone ne peut pas attaquer : il éclaire et révèle la vie des ennemis.';
 if(u.attacked)return'Cette unité a déjà attaqué ce tour.';
 if(data.attackType==='heal'){
  if(!card.heal)return'Cette unité ne peut pas soigner.';
  if((u.healCooldown||0)>0)return'Soin en recharge : encore '+u.healCooldown+' tour(s).';
  const t=room.units.find(x=>x.id===data.targetUnitId&&x.owner===me);
  if(!t)return'Choisis un allié à soigner.';
  if(CATALOG[t.cardId].type!==card.healTarget)return card.healTarget==='vehicule'?'L’Ingénieur ne répare que les véhicules alliés.':'Le Médecin ne soigne que les soldats alliés.';
  if(dist(u,t)>card.range)return'Allié hors de portée de soin.';
  if(t.hp>=t.maxHp)return t.name+' a déjà toute sa vie.';
  t.hp=Math.min(t.maxHp,t.hp+1);u.attacked=true;u.healCooldown=card.healCooldownTurns||2;
  pushFx(room,'heal',{owner:me,cardId:u.cardId,fromCol:u.col,fromRow:u.row,col:t.col,row:t.row,damage:-1});
  log(room,u.name+(card.healTarget==='vehicule'?' répare ':' soigne ')+t.name+' (+1 cœur, recharge 2 tours).');return null;
 }
 const usePistol=!!card.doubleAttack&&data.attackType==='pistol';
 if(card.doubleAttack&&usePistol&&(u.attackStage||0)!==1)return'Le pistolet vient en deuxième attaque, après l’arme principale.';
 if(card.doubleAttack&&!usePistol&&(u.attackStage||0)>=1)return'Arme principale déjà utilisée : il reste le pistolet.';
 const useGrenade=!!card.grenadeCapacity&&data.attackType==='grenade';
 if(useGrenade&&u.grenadeCooldown>0)return'Grenade en recharge : encore '+u.grenadeCooldown+' tour(s).';
 const explosive=!!card.explosive||useGrenade;
 const finishAttack=()=>{if(card.doubleAttack&&!usePistol){u.attackStage=1;u.attacked=false;}else{u.attackStage=card.doubleAttack?2:(u.attackStage||0);u.attacked=true;}if(useGrenade)u.grenadeCooldown=3;};
 if(data.targetBase){
  if(room.mode!=='base')return'En Match à mort, les bases ne peuvent pas être attaquées.';
  const base=mapOf(room).bases[1-me];
  if(!explosive)return'Seules les cartes/capacités explosives ★ peuvent blesser une base.';
  if(dist(u,base)>card.range)return'Base hors de portée d’attaque (🎯 '+card.range+').';
  if(!isRevealed(room,me,base))return'Base dans le brouillard : éclaire-la avec un allié (🔦) avant de tirer.';
  finishAttack();pushFx(room,'shot',{owner:me,cardId:u.cardId,fromCol:u.col,fromRow:u.row,col:base.col,row:base.row,explosive:true});
  log(room,u.name+' tire un explosif ★ sur la base ennemie !');
  explode(room,base,me,useGrenade?card.grenadeDmg:card.dmg,card.id);return null;
 }
 const t=room.units.find(x=>x.id===data.targetUnitId&&x.owner!==me);if(!t)return'Cible introuvable.';
 if(dist(u,t)>card.range)return'Cible hors de portée d’attaque (🎯 '+card.range+').';
 if(!isRevealed(room,me,t))return'Cible dans le brouillard : éclaire-la avec un allié (🔦 éclaireur/drone) avant de tirer.';
 finishAttack();
 if(explosive){
  pushFx(room,'shot',{owner:me,cardId:u.cardId,fromCol:u.col,fromRow:u.row,col:t.col,row:t.row,explosive:true});
  log(room,u.name+(useGrenade?' lance sa grenade ★ sur ':' tire un explosif ★ sur ')+t.name+' !');
  explode(room,{col:t.col,row:t.row},me,useGrenade?card.grenadeDmg:card.dmg,card.id);
 }else{
  const roll=rollDie(),dmg=diceDamage(roll,usePistol?card.pistolDmg:card.dmg);
  setDice(room,roll,u.name+(usePistol?' tire au pistolet':' attaque'),me,dmg);
  pushFx(room,'shot',{owner:me,cardId:u.cardId,fromCol:u.col,fromRow:u.row,col:t.col,row:t.row,damage:dmg,roll,pistol:usePistol});
  log(room,u.name+(usePistol?' tire au pistolet sur ':' attaque ')+t.name+' : dé '+roll+' → '+String(dmg).replace('.',',')+' dégât(s).'+(card.doubleAttack&&!usePistol?' Il lui reste son pistolet.':''));
  damageUnit(room,t,dmg,{attackerCardId:u.cardId,roll});
 }
 if(card.suicide&&room.units.includes(u)){room.units=room.units.filter(x=>x!==u);pushFx(room,'death',{owner:me,cardId:u.cardId,name:u.name,col:u.col,row:u.row});log(room,u.name+' meurt dans son explosion.');}
 checkEnd(room);return null;
}
function doEndTurn(room){
 const ending=room.turn;
 if(room.mode==='mort'&&room.phase==='playing'&&room.winner===null){
  if(room.units.some(u=>u.owner===ending))room.emptyTurns[ending]=0;
  else{room.emptyTurns[ending]=(room.emptyTurns[ending]||0)+1;
   log(room,room.players[ending].name+' termine son tour sans unité déployée ('+room.emptyTurns[ending]+'/2).');
   if(room.emptyTurns[ending]>=2){room.winner=1-ending;room.phase='ended';pushFx(room,'victory',{owner:room.winner});
    log(room,room.players[ending].name+' a passé 2 tours sans unité : '+room.players[room.winner].name+' gagne le match à mort !');return;}}
 }
 room.turn=1-room.turn;if(room.turn===0)room.round++;
 const next=room.players[room.turn],gain=10+unitIncome(room,room.turn);
 next.coins+=gain;if(next.drawPile.length)next.hand.push(next.drawPile.shift());
 room.units.forEach(u=>{if(u.owner===room.turn){u.moved=false;u.attacked=false;u.attackStage=0;if(u.grenadeCooldown>0)u.grenadeCooldown--;if(u.healCooldown>0)u.healCooldown--;}});
 pushFx(room,'endTurn',{owner:room.turn});
 log(room,'Tour de '+next.name+' (+'+gain+' pièces, pioche 1).');checkEnd(room);
}
// --- IA solo : mêmes règles, même brouillard, aucun bonus ---
function aiStep(room){
 const me=1,ai=room.players[me];
 if(room.phase!=='playing'||room.turn!==me||room.winner!==null)return false;
 const my=room.units.filter(u=>u.owner===me),vis=visibleCells(room,me);
 const foes=room.units.filter(u=>u.owner!==me&&vis.has(u.col+','+u.row));
 // Medkit IA
 if(ai.hand.includes('medkit')&&ai.coins>=30){const hurt=my.filter(u=>CATALOG[u.cardId].type==='soldat'&&u.hp<u.maxHp).sort((a,b)=>a.hp-b.hp)[0];
  if(hurt&&!doPlayCard(room,me,{cardId:'medkit',targetUnitId:hurt.id}))return true;}
 // Invocation : drone/éclaireur tôt, sinon plus chère abordable
 const summonable=ai.hand.filter(id=>CATALOG[id].type!=='consommable'&&CATALOG[id].cost<=ai.coins);
 if(summonable.length&&(my.length<3||ai.coins>=110||!my.length)){
  summonable.sort((a,b)=>CATALOG[b].cost-CATALOG[a].cost);
  const pick=(room.round<=2&&summonable.includes('drone')&&!my.some(u=>u.cardId==='drone'))?'drone'
   :(room.round<=2&&summonable.includes('eclaireur')&&!my.some(u=>u.cardId==='eclaireur'))?'eclaireur':summonable[0];
  const cells=[];for(const col of[mapOf(room).cols-3,mapOf(room).cols-2])for(let row=0;row<mapOf(room).rows;row++){
   const t=terrainAt(room,col,row);if(!isBaseCell(room,col,row)&&!unitAt(room,col,row)&&!(t&&TERRAIN_INFO[t].blocking))cells.push({col,row});}
  cells.sort((a,b)=>Math.abs(a.row-mapOf(room).bases[1].row)-Math.abs(b.row-mapOf(room).bases[1].row)||a.col-b.col);
  if(cells.length&&!doPlayCard(room,me,{cardId:pick,...cells[0]}))return true;
 }
 for(const u of my){
  const card=CATALOG[u.cardId];
  if(!u.attacked&&card.heal&&!(u.healCooldown>0)){
   const hurt=my.filter(x=>x.id!==u.id&&CATALOG[x.cardId].type===card.healTarget&&x.hp<x.maxHp&&dist(u,x)<=card.range).sort((a,b)=>a.hp-b.hp)[0];
   if(hurt&&!doAttack(room,me,{unitId:u.id,targetUnitId:hurt.id,attackType:'heal'}))return true;
  }
  if(!u.attacked&&room.mode==='base'&&(card.explosive||(card.grenadeCapacity&&u.grenadeCooldown===0))
     &&dist(u,mapOf(room).bases[0])<=card.range&&isRevealed(room,me,mapOf(room).bases[0])){
   if(!doAttack(room,me,{unitId:u.id,targetBase:true,attackType:card.grenadeCapacity?'grenade':'normal'}))return true;
  }
  if(!u.attacked&&!card.noAttack){
   const targets=foes.filter(f=>dist(u,f)<=card.range).sort((a,b)=>{
    const score=x=>x.hp-((CATALOG[x.cardId].type==='vehicule'&&(card.type==='vehicule'||card.explosive))?1:0)+((CATALOG[x.cardId].type==='vehicule'&&card.type==='soldat'&&!card.explosive)?1.5:0);
    return score(a)-score(b);});
   if(targets.length){
    const zone=foes.filter(f=>dist(f,targets[0])<=1).length;
    const useGrenade=card.grenadeCapacity&&u.grenadeCooldown===0&&(zone>=2||targets[0].hp<=1);
    if(!doAttack(room,me,{unitId:u.id,targetUnitId:targets[0].id,attackType:useGrenade?'grenade':((card.doubleAttack&&(u.attackStage||0)===1)?'pistol':'normal')}))return true;
   }
  }
  if(card.doubleAttack&&(u.attackStage||0)===1&&u.moved&&!foes.some(f=>dist(u,f)<=card.range)){u.attacked=true;continue;}
  if(!u.moved&&card.move>0){
   const goal=foes.length?foes.slice().sort((a,b)=>dist(u,a)-dist(u,b))[0]:mapOf(room).bases[0];
   if(foes.length&&dist(u,goal)<=card.range&&!card.revealHp){u.moved=true;continue;}
   let best=null,bestScore=-Infinity;
   for(const k of Object.keys(reachable(room,u))){
    const[col,row]=k.split(',').map(Number);
    let score=-dist({col,row},goal)*10;
    if(card.revealHp)score=room.units.filter(f=>f.owner!==me&&dist({col,row},f)<=card.vision).length*100
      +Math.min(4,room.units.filter(f=>f.owner!==me).reduce((m,f)=>Math.min(m,dist({col,row},f)),99))*8-col;
    if(score>bestScore){bestScore=score;best={col,row};}
   }
   if(best&&bestScore>-dist(u,goal)*10-1&&!doMove(room,me,{unitId:u.id,...best}))return true;
   u.moved=true;
  }
 }
 return false;
}
function scheduleAI(room){
 if(!room.solo||room.aiTimer)return;room.aiThinking=true;
 const tick=()=>{room.aiTimer=null;
  if(room.phase!=='playing'||room.turn!==1||room.winner!==null){room.aiThinking=false;return;}
  let more=false;try{more=aiStep(room);}catch(e){console.error('IA',e);}
  if(room.phase==='playing'&&room.turn===1&&room.winner===null&&more)room.aiTimer=setTimeout(tick,900);
  else if(room.phase==='playing'&&room.turn===1&&room.winner===null){doEndTurn(room);room.aiThinking=false;log(room,'L’IA a fini son tour, à toi !');}
  else room.aiThinking=false;};
 room.aiTimer=setTimeout(tick,900);
}
function publicState(room,me){
 const m=mapOf(room),vis=visibleCells(room,me);
 return{code:room.code,solo:!!room.solo,aiThinking:!!room.aiThinking,phase:room.phase,mode:room.mode,turn:room.turn,round:room.round,winner:room.winner,you:me,
  mapSize:m.size,mapSizeName:m.sizeName,mapSizes:MAP_SIZES,cols:m.cols,rows:m.rows,terrain:m.terrain,terrainInfo:TERRAIN_INFO,bases:m.bases,
  catalog:CATALOG,journal:room.journal,lastDice:room.lastDice,emptyTurns:room.emptyTurns||[0,0],
  visibleCells:[...vis],lightCells:lightCells(room,me),
  lastExplosion:(room.lastExplosion&&vis.has(room.lastExplosion.col+','+room.lastExplosion.row))?room.lastExplosion:null,
  fxEvents:(room.fxEvents||[]).filter(e=>e.owner===me||e.type==='endTurn'||e.type==='victory'||vis.has(e.col+','+e.row)||vis.has(e.toCol+','+e.toRow))
   .map(e=>{const o={...e};if(e.owner!==me&&e.fromCol!=null&&!vis.has(e.fromCol+','+e.fromRow)){delete o.fromCol;delete o.fromRow;}return o;}),
  units:room.units.filter(u=>u.owner===me||vis.has(u.col+','+u.row)).map(u=>u.owner===me?u:
   {id:u.id,owner:u.owner,cardId:u.cardId,name:u.name,col:u.col,row:u.row,...(hpRevealed(room,me,u)?{hp:u.hp,maxHp:u.maxHp,hpRevealed:true}:{})}),
  players:room.players.map((p,i)=>({name:p.name,host:p.host,isAI:!!p.isAI,ready:!!p.ready,coins:p.coins,income:10+unitIncome(room,i),
   baseHp:p.baseHp,handCount:p.hand.length,deckCount:p.drawPile.length,deckReady:!validateDeck(p.deck),
   hand:i===me?p.hand:undefined,deck:i===me?p.deck:undefined}))};
}
const auth=(room,token)=>!room||!token?-1:room.players.findIndex(p=>p.tokenHash===hash(token));
function err(res,code,msg){res.writeHead(code,{'Content-Type':'application/json'});res.end(JSON.stringify({error:msg}));}
function ok(res,obj){res.writeHead(200,{'Content-Type':'application/json'});res.end(JSON.stringify(obj));}
function newRoom(host,mode,mapSize,solo){
 const room={code:roomCode(),solo:!!solo,aiThinking:false,aiTimer:null,players:[host],phase:'lobby',
  mode:['mort','base'].includes(mode)?mode:'mort',mapSize:MAP_SIZES[mapSize]?mapSize:'moyen',
  diceSeq:0,turn:0,round:1,winner:null,units:[],journal:[],lastDice:null,lastExplosion:null,fxEvents:[],fxSeq:0,emptyTurns:[0,0]};
 room.map=buildMap(room.mapSize);rooms.set(room.code,room);return room;
}
function handleApi(pn,data,res){
 if(pn==='/api/create'){const host=newPlayer(data.name,true),room=newRoom(host,data.mode,data.mapSize,false);
  log(room,host.name+' a créé le salon.');return ok(res,{code:room.code,token:host._token,state:publicState(room,0)});}
 if(pn==='/api/solo'){const host=newPlayer(data.name,true),room=newRoom(host,data.mode,data.mapSize,true);
  const ai=newPlayer('IA',false,true);ai.deck=[...AI_DECKS[room.mode]];room.players.push(ai);
  log(room,host.name+' joue en solo contre l’IA.');return ok(res,{code:room.code,token:host._token,state:publicState(room,0)});}
 if(pn==='/api/join'){const room=rooms.get(String(data.code||'').trim().toUpperCase());
  if(!room)return err(res,404,'Salon introuvable, vérifie le code.');
  if(room.players.length>=2)return err(res,400,'Salon plein (2 joueurs maximum).');
  if(room.phase!=='lobby')return err(res,400,'La partie a déjà commencé.');
  const p=newPlayer(data.name,false);room.players.push(p);log(room,p.name+' a rejoint le salon.');
  return ok(res,{code:room.code,token:p._token,state:publicState(room,1)});}
 const room=rooms.get(String(data.code||'').trim().toUpperCase());
 if(!room)return err(res,404,'Salon introuvable.');
 const me=auth(room,data.token);if(me<0)return err(res,403,'Session invalide, rejoins le salon.');
 const player=room.players[me];
 if(pn==='/api/state')return ok(res,{state:publicState(room,me)});
 if(pn==='/api/mode'||pn==='/api/mapSize'){
  if(!player.host)return err(res,403,'Seul l’hôte choisit le mode et la taille de map.');
  if(room.phase!=='lobby')return err(res,400,'Réglage possible seulement dans le salon.');
  if(pn==='/api/mode'){if(!['mort','base'].includes(data.mode))return err(res,400,'Mode inconnu.');
   room.mode=data.mode;if(room.solo)room.players[1].deck=[...AI_DECKS[room.mode]];}
  else{if(!MAP_SIZES[data.mapSize])return err(res,400,'Taille de map inconnue.');
   room.mapSize=data.mapSize;room.map=buildMap(data.mapSize);}
  return ok(res,{state:publicState(room,me)});}
 if(pn==='/api/deck'){if(room.phase!=='lobby')return err(res,400,'Deck modifiable seulement dans le salon.');
  const e=validateDeck(data.deck);if(e)return err(res,400,e);
  player.deck=[...data.deck];player.ready=false;return ok(res,{state:publicState(room,me)});}
 if(pn==='/api/ready'){if(room.phase!=='lobby')return err(res,400,'Partie déjà lancée.');
  const e=validateDeck(player.deck);if(e)return err(res,400,e);
  player.ready=data.ready!==false;return ok(res,{state:publicState(room,me)});}
 if(pn==='/api/start'){
  if(!player.host)return err(res,403,'Seul l’hôte peut lancer la partie.');
  if(room.players.length!==2)return err(res,400,'Il faut 2 joueurs pour lancer.');
  if(room.phase!=='lobby')return err(res,400,'Partie déjà lancée.');
  for(const p of room.players){const e=validateDeck(p.deck);if(e)return err(res,400,'Deck de '+p.name+' invalide : '+e);
   if(!p.ready)return err(res,400,p.name+' n’est pas prêt.');}
  startGame(room);return ok(res,{state:publicState(room,me)});}
 if(pn==='/api/returnLobby'){
  if(!player.host)return err(res,403,'Seul l’hôte peut revenir au salon.');
  if(room.phase!=='ended')return err(res,400,'La partie n’est pas terminée.');
  room.phase='lobby';room.units=[];room.winner=null;room.lastDice=null;room.lastExplosion=null;
  room.players.forEach(p=>p.ready=!!p.isAI);log(room,'Retour au salon.');
  return ok(res,{state:publicState(room,me)});}
 if(room.phase!=='playing'||room.turn!==me||room.winner!==null)return err(res,400,'Ce n’est pas ton tour.');
 if(pn==='/api/playCard'){const e=doPlayCard(room,me,data);if(e)return err(res,400,e);return ok(res,{state:publicState(room,me)});}
 if(pn==='/api/move'){const e=doMove(room,me,data);if(e)return err(res,400,e);return ok(res,{state:publicState(room,me)});}
 if(pn==='/api/attack'){const e=doAttack(room,me,data);if(e)return err(res,400,e);return ok(res,{state:publicState(room,me)});}
 if(pn==='/api/endTurn'){doEndTurn(room);
  if(room.solo&&room.phase==='playing'&&room.turn===1)scheduleAI(room);
  return ok(res,{state:publicState(room,me)});}
 return err(res,404,'Action inconnue.');
}
const server=http.createServer((req,res)=>{
 const url=new URL(req.url,'http://x');
 if(url.pathname.startsWith('/api/')){let body='';
  req.on('data',c=>{body+=c;if(body.length>1e6)req.destroy();});
  req.on('end',()=>{let data={};try{data=body?JSON.parse(body):{};}catch(e){return err(res,400,'Requête invalide.');}
   try{handleApi(url.pathname,data,res);}catch(e){console.error(e);err(res,500,'Erreur serveur, réessaie.');}});
  return;}
 const file=url.pathname==='/'?'index.html':url.pathname.slice(1),fp=path.join(PUBLIC,file);
 if(!fp.startsWith(PUBLIC)||!fs.existsSync(fp)||fs.statSync(fp).isDirectory()){res.writeHead(404);return res.end('Introuvable');}
 const types={'.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css','.png':'image/png','.jpg':'image/jpeg','.svg':'image/svg+xml','.txt':'text/plain; charset=utf-8'};
 const size=fs.statSync(fp).size,type=types[path.extname(fp)]||'application/octet-stream';
 const range=/^bytes=(\d*)-(\d*)$/.exec(req.headers.range||'');
 if(range){let start=range[1]===''?Math.max(0,size-Number(range[2]||0)):Number(range[1]);
  let end=range[1]===''?size-1:(range[2]===''?size-1:Math.min(size-1,Number(range[2])));
  if(!(start>=0&&end>=start&&start<size)){res.writeHead(416,{'Content-Range':'bytes */'+size});return res.end();}
  res.writeHead(206,{'Content-Type':type,'Content-Length':end-start+1,'Content-Range':'bytes '+start+'-'+end+'/'+size,'Accept-Ranges':'bytes'});
  return fs.createReadStream(fp,{start,end}).pipe(res);}
 res.writeHead(200,{'Content-Type':type,'Content-Length':size,'Accept-Ranges':'bytes'});
 fs.createReadStream(fp).pipe(res);
});
server.listen(PORT,()=>console.log('Mate of War sur http://localhost:'+PORT));
