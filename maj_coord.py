#!/usr/bin/env python3
"""Génère coord.js : coordonnées et réseaux sociaux trouvés sur le site officiel de chaque club (Betclic Élite et Élite 2).
Seul ce que la page d'accueil du club publie est repris ; un champ introuvable reste absent. Usage : python3 maj_coord.py"""
import re, json, html, time, urllib.parse, urllib.request, concurrent.futures as cf

def get(u):
    for _ in range(2):
        try: return urllib.request.urlopen(urllib.request.Request(u, headers={"User-Agent": "Mozilla/5.0"}), timeout=20).read().decode("utf8", "ignore")
        except Exception: time.sleep(4)
    return ""

# sites officiels absents des données de la ligue (domaines relevés lors de recherches sur le nom du club)
AUTRES = {"elite|SLUC Nancy": "http://www.sluc-basket.fr", "elite2|Le Havre": "https://www.stblehavre.com/"}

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
    cle = lambda x: re.sub(r"[^a-z0-9]", "", x.lower())
    if nom:
        for k in ("ig", "fb"):  # le premier lien Facebook ou Instagram peut être celui d'un partenaire
            for m in re.finditer(R[k], h):
                if cle(nom)[:4] in cle(m.group(0).rsplit("/", 1)[-1] or m.group(0).rsplit("/", 2)[-2]): o[k] = m.group(0); break
    t = re.search(r'href="tel:([^"]+)"', h)
    if t:
        n = re.sub(r"[\s().-]|%20", "", urllib.parse.unquote(html.unescape(t.group(1))))
        o["tel"] = re.sub(r"^\+330", "+33", n)
    m = re.search(r'href="mailto:([^"?]+)', h)
    # seules les adresses génériques du club sont reprises (pas le courriel d'une personne)
    if m and re.match(r"(contact|info|infos|accueil|secretariat|billetterie|club|administration|direction|communication|marketing)[@.]", m.group(1).lower()): o["mail"] = html.unescape(m.group(1)).strip()
    # adresse postale déclarée en données structurées (schema.org)
    a = re.search(r'"streetAddress"\s*:\s*"([^"]+)"[^}]*?"postalCode"\s*:\s*"([^"]+)"[^}]*?"addressLocality"\s*:\s*"([^"]+)"', h)
    if a: o["adresse"] = html.unescape(", ".join(a.groups()))
    return o

# comptes officiels trouvés par recherche (et non sur le site du club, muet ou fermé aux robots) ; seuls les comptes clairement officiels sont repris
MANUEL = {
    "elite|SLUC Nancy": {"ig": "https://www.instagram.com/slucnancybasket/", "fb": "https://www.facebook.com/sluc.nancy.officiel"},
    "elite|Boulazac Basket": {"ig": "https://www.instagram.com/boulazacbasketofficiel/", "fb": "https://www.facebook.com/Boulazac.Basket.Officiel/"},
    "elite|BCM Gravelines-Dunkerque": {"ig": "https://www.instagram.com/bcmbasketball/", "fb": "https://www.facebook.com/BCMbasket/", "tt": "https://www.tiktok.com/@bcmbasket"},
    "elite2|SCABB Saint-Étienne Métropole": {"fb": "https://www.facebook.com/scabbasket/"},
    "elite2|Levallois": {"ig": "https://www.instagram.com/metropolitansbasketballclub/"},
    "elite2|Le Havre": {"fb": "https://www.facebook.com/stblehavre/"},
}

if __name__ == "__main__":
    d = open("data.js").read(); sites = json.loads(re.search(r"const SITES = (\{.*?\});", d).group(1))
    l = json.loads(open("ligues.js").read()[len("const LIGUES = "):].rsplit(";", 1)[0])
    cibles = {"elite|" + c: u for c, u in sites.items()}
    cibles.update({"elite2|" + c: v["url"] for c, v in l["elite2"]["clubs"].items() if v.get("url")})
    cibles.update(AUTRES)
    with cf.ThreadPoolExecutor(6) as ex:
        res = dict(zip(cibles, ex.map(fiche, cibles.values())))
    for k, v in MANUEL.items(): res.setdefault(k, {}).update({c: u for c, u in v.items() if c not in res.get(k, {})})
    for k, v in res.items(): print(k, sorted(v))
    open("coord.js", "w").write("const COORD = " + json.dumps(res, ensure_ascii=False, separators=(",", ":")) + ";\n")
