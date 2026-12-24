# Mate of War

Version publique exacte de la version Muse : client compilé servi tel quel
(HTML/CSS/JS/images identiques), logique de jeu portée telle quelle.
Lancer : `npm start` (port via `PORT`, 3000 par défaut).

Classement global : persisté côté serveur dans un fichier JSON
(`.mate-of-war-data.json` à côté de `server.js`, chemin modifiable via la
variable d'environnement `MATE_OF_WAR_DATA_FILE`), relu au démarrage et
réécrit atomiquement à chaque partie comptée. Sur un disque éphémère
(Render gratuit), il survit aux redémarrages du processus mais pas à un
redéploiement sur disque vierge ; pointer `MATE_OF_WAR_DATA_FILE` vers un
disque persistant pour le garder durablement. Les salons restent en mémoire.
