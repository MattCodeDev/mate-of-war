# Mate of War — prototype

Jeu de cartes plateau multijoueur **2 joueurs**, salons privés par **code de 6 lettres**.
Prototype avec cartes et persos de substitution : les vrais dessins viendront après.

## Lancer en local

```bash
npm start
# puis ouvrir http://localhost:3000
```

Node 18+, zéro dépendance.

## Règles du prototype

- Chaque joueur compose un **deck de 8 cartes, maximum 3 véhicules** (validé côté serveur).
- Départ : **100 pièces**, puis **+10 pièces par tour** (des cartes peuvent produire plus).
- Map **hexagonale** avec obstacles, bases aux deux extrémités.
- Modes : **Match à mort** (dernier joueur avec des soldats) et **Destruction militaire**
  (bases à **25 cœurs**, dégâts à la base uniquement par cartes/capacités **explosives ★**).
- Cartes : vie en cœurs (les cœurs perdus sont couverts par des **gommettes** 🩶),
  dégâts au dé **[1-2] = ½ cœur, [3-5] = 1 cœur, [6] = 1½ cœur**,
  déplacement, range, description/capacités, coût d'invocation en pièces.
- Explosifs : la **zone d'explosion** (étoile violette) est indiquée sur la map.
- Exemple : **Soldat de premier régiment** — vie 3, déplacement 1, range 2, coût 50,
  si une grenade est lancée sur lui, dé 5-6 = il plonge de 2 cases en arrière.
- Tour par tour : invoquer en payant dans sa zone, déplacer, attaquer à portée
  (dé animé), explosifs en zone, fin du tour, journal de partie.

## Remplacer les dessins

Dans `public/index.html`, objet `CARD_IMAGES` en haut du script :
mets le chemin de chaque dessin, par exemple `soldat:'assets/soldat.png'`,
et dépose les fichiers dans `public/assets/`. Sans image, un emoji de substitution s'affiche.

- **Mitrailleuse** (bleue pour toi, grise pour l’ennemi) : 85 pièces, 3 ❤️, déplacement 1, 🎯3, 🔦3, dégâts ½/1½/2, doit rester immobile pour tirer.

## Musique et sons
Musique **originale 100 % WebAudio synthétisée** (aucun fichier MP3) : boucle épique militaire de 8 mesures à 112 BPM, tambours de guerre, cuivres et cordes, composée pour Mate of War. Elle démarre au premier clic ou à la première touche, tourne en boucle dans le menu et pendant la partie, volume par défaut à 95 %. Bouton ▶️/⏸️ explicite ; volumes musique et FX séparés dans l'en-tête, mute indépendant, préférences gardées dans le navigateur. La musique baisse brièvement pendant les tirs et explosions.

## Hébergement

`render.yaml` prêt pour Render (gratuit) : service web Node, `npm install` puis `npm start` (`node server.js`), le serveur écoute sur `process.env.PORT` fourni par Render (3000 en local). Limites : salons en mémoire,
perdus si le serveur redémarre ou s'endort ; premier chargement lent sur l'offre gratuite.

## Mode solo contre l'IA
Bouton « Solo contre l'IA » dans le menu : choix Match à mort ou Destruction militaire, composition du deck (8 cartes, max 3 véhicules), puis lancement. L'IA joue côté serveur après ton tour, action par action avec délai visible dans le journal, mêmes règles et mêmes pièces que toi. Revanche ou retour au menu en fin de partie.

## Map et terrain
- Tailles au choix à la création (solo/salon) et dans le salon par l'hôte : Petit 9×5, Moyen 13×7, Grand 17×9, Champ de bataille 23×11.
- **Déplacer la map** : maintiens le clic gauche et glisse (curseur main) ; tactile : 1 doigt pour déplacer, 2 doigts en pinçant pour zoomer, ou boutons +/−. Un glisser ne clique pas la case relâchée.
- Terrain symétrique : forêts, rochers, tranchées, ruines, rivière + ponts, barbelés, caisses, cratères. Forêt/tranchée/cratère = couvert -½ dégât ; rochers/ruines/rivière/barbelés/caisses bloquent.
- **Medkit 💚 / Ingénieur 🔧** : le Medkit soigne uniquement les soldats alliés (+1 cœur), l’Ingénieur répare uniquement les véhicules alliés (+1 cœur). Choix attaquer ou soigner, dégâts faibles (1 cœur maximum), soin en recharge 2 tours après usage. Le Médecin de terrain suit les mêmes règles et peut soigner soldats et véhicules.
- **Drone de reconnaissance 🛸** : véhicule fragile (60 pièces, 1 cœur, déplacement 5), aucune attaque, survole tous les obstacles, éclairage 🔦7 et révèle la vie précise des ennemis dans son éclairage.
- **Portée d’attaque 🎯 et portée d’éclairage 🔦 séparées** sur chaque carte : le sniper attaque à 6 mais n’éclaire qu’à 2, l’artillerie pareil ; l’éclaireur n’attaque qu’à 1 mais éclaire à 4 cases et révèle les cibles pour les alliés. Impossible de tirer sur une cible dans le brouillard. Hélicoptère 🔦5, jeep 🔦4, tanks lourds 🔦2. Brouillard en fondu lumineux/sombre ; dé animé ; bannière TON TOUR / TOUR ENNEMI.

- **Soldat d’élite ⭐** : 90 pièces, 4 ❤️, déplacement 2, 🎯3, 🔦3. Double attaque : arme principale (dégâts ½/1/2), puis pistolet 🎯2 aux dégâts du médecin (0/½/1, max 1 cœur), cibles au choix et un dé par tir.
