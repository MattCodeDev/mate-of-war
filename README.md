# Mate of War

Version publique exacte de la version Muse : client compilé servi tel quel
(HTML/CSS/JS/images identiques), logique de jeu portée telle quelle
(`actions.mjs`), classement Neon porté tel quel (`privileged.mjs`).
Lancer : `npm install` puis `npm start` (port via `PORT`, 3000 par défaut).

## Classement durable (Neon) — activation sur Render

Sur Render gratuit, le disque du service est effacé à chaque
redéploiement : sans base externe, le classement repart à zéro à chaque
update. Pour qu'il survive :

1. Créer un projet gratuit sur https://neon.com et copier la chaîne de
   connexion Postgres de la base (format `postgresql://…`).
2. **Avant de redéployer cette version**, relever le classement public
   actuel (top 50) et le semer dans Neon en lignes « legacy » :
   `MATE_OF_WAR_LEADERBOARD_DATABASE_URL=postgresql://… npm run seed:legacy -- legacy.json`
   où `legacy.json` contient les entrées relevées
   (`{"entries":[{"name":"…","soloW":0,"soloL":0,"soloD":0,"multiW":0,"multiL":0,"multiD":0,"streak":0,"bestStreak":0}]}`).
   Quand chaque joueur revient avec le même pseudo, ses anciennes stats
   lui sont transférées une seule fois. Sans ce semis, le classement
   repart de zéro une dernière fois à la bascule, puis ne reset plus.
3. Dans le dashboard Render du service `mate-of-war` → Environment,
   ajouter `MATE_OF_WAR_LEADERBOARD_DATABASE_URL` avec la chaîne Neon.
   **Ne jamais mettre cette chaîne dans le code, GitHub ou le client.**
4. Redéployer. Les tables `mate_of_war_leaderboard_players` et
   `mate_of_war_leaderboard_games` sont créées automatiquement au
   premier usage. Vérifier dans les logs Render l'absence d'erreur
   « Classement externe injoignable », puis ouvrir le classement sur le
   site : les lignes legacy semées doivent apparaître.

Sans la variable, repli sur un fichier JSON local
(`.mate-of-war-data.json`, chemin via `MATE_OF_WAR_DATA_FILE`) : utile en
local, mais éphémère sur Render. Si la variable est définie mais Neon
injoignable, le classement renvoie une erreur explicite plutôt qu'un
classement vide qui ressemblerait à un reset. Les salons restent en
mémoire.
