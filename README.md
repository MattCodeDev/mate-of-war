# Mate of War

Jeu de cartes et plateau hexagonal **2 joueurs** : solo contre l’IA ou multijoueur
en salons privés par **code de 6 lettres**. Version autonome alignée sur la version Muse.

## Lancer en local

```bash
npm start
# puis ouvrir http://localhost:3000
```

Node 18+, zéro dépendance. Le serveur écoute sur `process.env.PORT` (3000 en local).

## Règles

- Deck de **8 cartes**, maximum **3 véhicules**, **2 exemplaires** par carte, **1 Usine**
  (validé côté serveur). Boutons Valider / Prêt / Lancer dans le salon.
- Départ : **100 pièces**, main de 4 cartes, puis **+10 pièces et pioche 1** par tour.
  Camion +5/tour, Usine +10/tour.
- **Match à mort** : défaite après 2 tours consécutifs sans unité déployée.
- **Destruction militaire** : bases à **12 ❤️**, blessées uniquement par les
  cartes/capacités explosives **★ violettes**.
- **🎯 Portée d’attaque ≠ 🔦 portée d’éclairage** : sniper 🎯5/🔦1, éclaireur 🎯1/🔦4,
  drone 🎯0/🔦5. On ne tire que sur une cible éclairée ; la vie ennemie reste cachée
  sauf sous un drone. Le drone survole tout et n’attaque pas.
- **Blindage** : les véhicules prennent −1 dégât de l’infanterie (critique ½ minimum),
  +½ des autres véhicules, +1 des explosions. Le drone n’a aucun blindage.
- **Soutien** : Medkit (consommable) et Médecin soignent les soldats, l’Ingénieur
  répare les véhicules (+1 ❤️, recharge 2 tours, dégâts max 1). Le Soldat d’élite
  attaque deux fois (arme principale puis pistolet). Le Soldat de premier régiment
  peut plonger de 2 cases sur un dé 5-6 face à une grenade.
- **Maps** : Petit 9×7, Moyen 13×9 (défaut), Grand 17×11, Champ de bataille 23×13.
  Rivière centrale et ponts, terrain symétrique : forêt, rochers, tranchée, ruines,
  barbelés (coût de déplacement 2), caisses, cratère. Forêt/tranchée/cratère = couvert −½.
- **Map déplaçable** au clic gauche maintenu (seuil 6 px, pas de clic après un glisser),
  zoom −/⤢/+, minimap repliable, fiche d’unité, main en éventail, journal et légende.
- Persos dessinés par Matt : versions **bleues** pour tes troupes, **grises inversées**
  pour l’ennemi (soldat, éclaireur, sniper, mitrailleuse agrandie).

## Musique et sons

Musique **originale synthétisée en WebAudio** (aucun fichier) : thème en ré mineur,
116 BPM, 8 mesures Dm–Bb–F–C–Dm–Bb–Gm–A, tambours de guerre, cuivres, cordes,
basse et chœur, en boucle. Démarre au premier clic, volume par défaut **95 %**,
effets à **80 %**, réglages séparés gardés dans le navigateur.

## Hébergement

`render.yaml` prêt pour Render (gratuit) : `npm install` puis `npm start`.
Limites : salons en mémoire, perdus si le serveur redémarre ou s’endort ;
premier chargement lent sur l’offre gratuite.
