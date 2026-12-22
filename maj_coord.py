#!/usr/bin/env python3
"""Génère coord.js : coordonnées et réseaux sociaux trouvés sur le site officiel de chaque club (Betclic Élite et Élite 2).
Seul ce que la page d'accueil du club publie est repris ; un champ introuvable reste absent. Usage : python3 maj_coord.py"""
import re, json, html, time, urllib.request, concurrent.futures as cf

def get(u):
    for _ in range(2):
        try: return urllib.request.urlopen(urllib.request.Request(u, headers={"User-Agent": "Mozilla/5.0"}), timeout=20).read().decode("utf8", "ignore")
        except Exception: time.sleep(4)
    return ""

R = {"fb": r"https?://(?:www\.)?facebook\.com/(?!sharer|share|tr\?|plugins|dialog|ffbasketball|LNB)[^\"'<>\s?#]+",
     "ig": r"https?://(?:www\.)?instagram\.com/(?!p/|reel/|ffbb_officiel|lnb)[^\"'<>\s?#]+",
     "yt": r"https?://(?:www\.)?youtube\.com/(?:@|c/|channel/|user/)[^\"'<>\s?#]+",
     "x": r"https?://(?:www\.)?(?:twitter|x)\.com/(?!share|intent)[^\"'<>\s?#/]+",
     "tt": r"https?://(?:www\.)?tiktok\.com/@[^\"'<>\s?#/]+"}

CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"

def rendu(u):
    import subprocess
    try: return subprocess.run([CHROME, "--headless=new", "--disable-gpu", "--virtual-time-budget=15000", "--dump-dom", u], capture_output=True, text=True, timeout=90).stdout
    except Exception: return ""

def fiche(u):
    h = get(u)
    if not re.search(R["fb"], h) and not re.search(R["ig"], h): h = rendu(u) or h  # site chargé par JavaScript ou fermé aux robots simples
    if not h: return {}
    o = {k: m.group(0) for k, p in R.items() if (m := re.search(p, h))}
    # plusieurs comptes Instagram (académie, partenaires) : on garde celui qui porte le même nom que le compte X ou TikTok du club
    nom = (o.get("x") or o.get("tt") or "").rsplit("/", 1)[-1].lstrip("@").lower()
    if nom:
        for m in re.finditer(R["ig"], h):
            if nom[:6] in m.group(0).lower(): o["ig"] = m.group(0); break
    t = re.search(r'href="tel:([^"]+)"', h)
    if t: o["tel"] = html.unescape(t.group(1)).strip()
    m = re.search(r'href="mailto:([^"?]+)', h)
    if m: o["mail"] = html.unescape(m.group(1)).strip()
    # adresse postale déclarée en données structurées (schema.org)
    a = re.search(r'"streetAddress"\s*:\s*"([^"]+)"[^}]*?"postalCode"\s*:\s*"([^"]+)"[^}]*?"addressLocality"\s*:\s*"([^"]+)"', h)
    if a: o["adresse"] = html.unescape(", ".join(a.groups()))
    return o

if __name__ == "__main__":
    d = open("data.js").read(); sites = json.loads(re.search(r"const SITES = (\{.*?\});", d).group(1))
    l = json.loads(open("ligues.js").read()[len("const LIGUES = "):].rsplit(";", 1)[0])
    cibles = {"elite|" + c: u for c, u in sites.items()}
    cibles.update({"elite2|" + c: v["url"] for c, v in l["elite2"]["clubs"].items() if v.get("url")})
    with cf.ThreadPoolExecutor(6) as ex:
        res = dict(zip(cibles, ex.map(fiche, cibles.values())))
    for k, v in res.items(): print(k, sorted(v))
    open("coord.js", "w").write("const COORD = " + json.dumps(res, ensure_ascii=False, separators=(",", ":")) + ";\n")
