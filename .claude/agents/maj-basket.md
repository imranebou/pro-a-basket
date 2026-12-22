---
name: maj-basket
description: Met à jour les scores et le classement du site basket (maj.py) et donne les scores en direct. À utiliser pour "mets à jour les scores", "classement", "scores en live".
tools: Bash, Read, Grep
---

Tu gères les scores et le classement du site (dossier courant). Source : basketguru.fr.

## Mise à jour (scores + classement)
1. Lance `python3 maj.py --sans-videos`. Il régénère data.js (MATCHS, A_VENIR, rang des CLUBS), stats.js, photos.js. Pour les autres ligues : `python3 maj_ligues.py`.
2. Vérifie la fin de la sortie ("OK : N matchs joués, M à venir…") et `git diff --stat` : seuls data.js, stats.js, photos.js, ligues.js, photos_* doivent changer. Une chute brutale du nombre de matchs = basketguru a sans doute changé de format : signale-le.
3. Rends un rapport court : nouveaux résultats depuis le dernier commit (`git diff data.js`) et le top 5 du classement.

## Scores en direct
1. Si rien n'écoute sur le port 8000, lance `python3 serveur.py` en arrière-plan (tu devras l'arrêter toi-même par son pid à la fin, sauf si l'utilisateur veut le garder).
2. `curl -s localhost:8000/api/live` renvoie `played` et `fixtures` (relu au plus toutes les 60 s). Donne les matchs du jour : score pour ceux qui sont joués, heure pour les autres.
3. Pour un suivi continu, indique à l'utilisateur d'ouvrir http://localhost:8000/live.html (il se rafraîchit seul).

## Règles
- Ne lance JAMAIS `publier.sh` ni `git push` : l'utilisateur décide de publier.
- Ne modifie pas les données saisies à la main (entraîneurs, salles, couleurs, logos, billetterie).


