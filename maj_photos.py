#!/usr/bin/env python3
"""Complète photos.js (Betclic Élite) avec les portraits des pages d'effectif de la LNB pour les joueurs sans photo.
Les noms sont rapprochés de stats.js sans accents ni majuscules ; un joueur non trouvé reste sans photo. Usage : python3 maj_photos.py"""
import re, json, html, os, subprocess, unicodedata, urllib.request
import maj_ligues as ml

def norm(s): return re.sub(r"[^a-z]", "", unicodedata.normalize("NFD", html.unescape(s)).lower())

if __name__ == "__main__":
    s = open("stats.js").read(); stats = json.loads(s[s.index("{"):s.rindex("}") + 1])
    p = open("photos.js").read(); photos = json.loads(p[p.index("{"):p.rindex("}") + 1])
    manque = {norm(v["n"]): k for k, v in stats.items() if k not in photos}
    h, _ = ml.rendu("https://lnb.fr/fr/standings/betclic-elite?did=1&abbrev=BE&yid=2026&cid=317")
    tids = list(dict.fromkeys(re.findall(r"teams/details\?tid=([a-z0-9-]+)", h)))
    os.makedirs("photos_j", exist_ok=True); n = 0
    for tid in tids:
        rh = ""
        for _ in range(3):
            rh, r = ml.rendu(f"https://lnb.fr/fr/teams/details?tid={tid}&did=1&yid=2026&cid=317&tab=roster")
            if "Taille - " in r: break
        for c in rh.split("bg-primary group relative")[1:]:
            ph = re.search(r"PlayerRole%2F(\d+)%2Fphoto", c); nm = re.search(r"uppercase[^>]*>([^<]+)</h3>", c)
            if not (ph and nm): continue
            slug = manque.get(norm(nm.group(1)))
            if not slug: continue
            f = "photos_j/%s.png" % slug
            try:
                open(f, "wb").write(urllib.request.urlopen(urllib.request.Request("https://assets.altrstat.xyz/images/Basketball/PlayerRole/%s/photo/md.png" % ph.group(1), headers={"User-Agent": "Mozilla/5.0"}), timeout=30).read())
                subprocess.run(["sips", "-Z", "160", f], capture_output=True)
                photos[slug] = f; manque.pop(norm(nm.group(1))); n += 1
            except Exception as e:
                print("  photo non téléchargée", slug, e)
        print(tid, n, flush=True)
    open("photos.js", "w").write("const PHOTOS = " + json.dumps(photos, separators=(",", ":")) + ";\n")
    print("ajoutées :", n, "; encore sans photo :", len(manque))
