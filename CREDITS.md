# Origine des images et des données

Site personnel, indépendant, non affilié à la LNB. Les logos, photos et marques appartiennent à leurs ayants droit.

- Betclic Élite : données et photos de joueurs issues des pages publiques de la LNB ; logos des clubs dans `logos/`.
- Élite 2 : pages publiques de la LNB (classement, calendrier, effectifs, photos de joueurs).
- Coordonnées et réseaux des clubs (`coord.js`) : page d'accueil du site officiel de chaque club, via `maj_coord.py`. Un champ non publié reste absent.
- NM1 : pages publiques de la FFBB dédiées à la compétition (classement, calendrier, joueurs, fiches de clubs).
- Wonderligue : pages publiques de la ligue féminine (même organisation que NM1).
- Logo Inetum : site de l'entreprise. Logo Betclic : visuel partenaire de la LNB.
- Diffuseurs (`logos/diffuseurs/`) : DAZN, BeIN Sports, La Chaîne L'Équipe. Logo YouTube redessiné.
- Photos d'équipes (`equipes/`) et photos d'entraîneurs (`photos/`) : déposées à la main.
- Copies locales réduites : `photos_j/` (Betclic Élite), `photos_l/` (autres ligues), `photos_hd/` (meilleur marqueur de chaque ligue).

Mise à jour automatique : `maj.py` puis `maj_ligues.py` et `publier.sh`, chaque jour à 7h30 (agent `fr.proa.maj`).
