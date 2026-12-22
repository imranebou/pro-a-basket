#!/usr/bin/env python3
"""Génère ligues.js (NM1 et Wonderligue) depuis les sites officiels FFBB. Usage : python3 maj_ligues.py"""
import re, json, html, os, subprocess, urllib.request
from datetime import datetime

SITES = {
    "nm1": ("NM1", "https://nm1.ffbb.com/saison-reguliere"),
    "wonderligue": ("Wonderligue", "https://basketlfb.com/laboulangerewonderligue/saison-reguliere"),
}

def get(u):
    r = urllib.request.Request(u, headers={"User-Agent": "Mozilla/5.0"})
    return urllib.request.urlopen(r, timeout=40).read().decode("utf8", "ignore")

def clean(h):
    h = re.sub(r"<script.*?</script>|<style.*?</style>", "", h, flags=re.S)
    return re.sub(r"\s+", " ", html.unescape(re.sub(r"<[^>]+>", " ", h)))

def classement(base):
    t = clean(get(base + "/classement"))
    out = {}
    for m in re.finditer(r"Classement (poule \w+|général)?\s*Position Equipe.*?Difference (.*?)(?=Classement |Officiel Formule|$)", t):
        nom = (m.group(1) or "Classement").capitalize()
        rows = re.findall(r"(\d+) (.+?) (\d+) (\d+) (\d+) (\d+) (\d+) (?:[\d.]+|-) (\d+) (?:[\d.]+|-) (-?\d+)", m.group(2))
        out[nom] = [[int(a), b, int(c), int(d), int(e), int(f), int(j)] for a, b, c, d, e, f, g, i, j in rows]
    return out

def matchs(base):
    h = get(base + "/calendrier")
    out = []
    for b in h.split('display-games__third-list__entry ')[1:]:
        d = re.search(r"(\d\d)/(\d\d)\s+(\d\d:\d\d)", b)
        j = re.search(r'game__day">\s*(.*?)\s*<', b, re.S)
        eq = re.findall(r'alt="([^"]*)"', b)[:2]
        sc = re.findall(r'team__score[^"]*">\s*(\d+)', b)
        if not (d and len(eq) == 2): continue
        mo = int(d.group(2)); an = 2026 if mo >= 7 else 2027
        out.append([f"{an}-{d.group(2)}-{d.group(1)}", d.group(3), html.unescape(j.group(1)) if j else "",
                    html.unescape(eq[0]), int(sc[0]) if len(sc) == 2 else None, int(sc[1]) if len(sc) == 2 else None, html.unescape(eq[1])])
    return out

def logos(base):
    return {html.unescape(a): u for u, a in re.findall(r'src="(https://www.proballers.com/media/team/\d+\.svg)" alt="([^"]*)"', get(base + "/calendrier"))}

def photo_ok(u):
    try:
        r = urllib.request.urlopen(urllib.request.Request(u, headers={"User-Agent": "Mozilla/5.0"}, method="HEAD"), timeout=20)
        return r.headers.get("content-type", "").startswith("image/png")
    except Exception:
        return False

def fiches(base):
    """Adresse, téléphone, staff de chaque club et statistiques de chaque joueur (pages équipe FFBB)."""
    from concurrent.futures import ThreadPoolExecutor
    site = re.match(r"https://[^/]+", base).group(0)
    eq = sorted(set(re.findall(r'href="(/[^"]*?/equipe/\d+-[^"]*)"[^>]*title="([^"]*)"', get(base + "/equipes"))))
    def une(e):
        t = clean(get(site + e[0]))
        a = re.search(r"Adresse : (.*?) Téléphone : (.*?) %", t); st = re.search(r"Composition du staff (.*?) Statistiques en", t)
        staff = re.findall(r"(.+?) (Entraîneur assistant|Entraîneur|Manager|Préparateur physique|Kiné|Médecin)(?= |$)", st.group(1)) if st else []
        stats = {}
        z = re.search(r"EVAL (.*)", t)
        for n, mj, mn, pts, reb, pds in re.findall(r"([^\d]+?) (\d+) (\d+) ([\d.]+) ([\d.]+) ([\d.]+) [\d.]+-", z.group(1) if z else ""):
            stats[n.strip()] = [int(mj), float(pts), float(reb), float(pds)]
        return e[1], {"adresse": a.group(1).strip() if a else "", "tel": a.group(2).strip() if a else "", "staff": [[n.strip(), r] for n, r in staff], "url": site + e[0]}, stats
    with ThreadPoolExecutor(8) as ex:
        res = list(ex.map(une, eq))
    return {c: i for c, i, _ in res}, {c: st for c, _, st in res}

def photo_local(u, dossier, ident):
    """Copie la photo en local (réduite avec sips) ; renvoie le chemin, ou l'adresse d'origine si la copie échoue."""
    import os, subprocess
    os.makedirs(dossier, exist_ok=True)
    f = f"{dossier}/{ident}.png"
    if not os.path.exists(f):
        try:
            open(f, "wb").write(urllib.request.urlopen(urllib.request.Request(u, headers={"User-Agent": "Mozilla/5.0"}), timeout=30).read())
            subprocess.run(["sips", "-Z", "240", f], capture_output=True)
        except Exception:
            return u
    return f

def joueurs(base):
    from concurrent.futures import ThreadPoolExecutor
    h = get(base + "/joueurs")
    out = []
    for tr in re.findall(r"<tr>(.*?)</tr>", h, re.S):
        td = [re.sub(r"\s+", " ", html.unescape(re.sub(r"<[^>]+>", " ", x))).strip() for x in re.findall(r"<td.*?</td>", tr, re.S)]
        pid = re.search(r"/joueu[rs]e?/(\d+)-", tr)
        if len(td) >= 5: out.append(td[:5] + [None, None, None, "https://www.proballers.com/media/cache/headshot_300/player/headshot/%s.png" % pid.group(1) if pid else None])
    with ThreadPoolExecutor(12) as ex:
        ok = list(ex.map(lambda j: j[8] and photo_ok(j[8]), out))
    for j, o in zip(out, ok):
        j[8] = photo_local(j[8], "photos_l/" + re.sub(r"\W", "", base)[:12], j[8].rsplit("/", 1)[-1][:-4]) if o else None
    return out

def leaders(base):
    t = clean(get(base + "/leaders/joueurs"))
    out = {}
    for cle, nom in (("points", "Points"), ("rebonds", "Rebonds"), ("passes", "Passes décisives")):
        m = re.search(nom + r" Nom Moyenne Total Matchs (.*?) Voir \+", t)
        if m:
            out[cle] = [[a.strip(), float(b), int(c), int(d)] for a, b, c, d in re.findall(r"(.+?) ([\d.]+) (\d+) (\d+)(?= |$)", m.group(1))]
    return out

CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
E2 = "https://lnb.fr/fr/%s?did=2&abbrev=E2&yid=2026&cid=318"
MOIS = {m: i + 1 for i, m in enumerate("Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec".split())}

def rendu(u):
    """Texte de la page après exécution du JavaScript (les données de lnb.fr sont chargées par le navigateur)."""
    import subprocess
    h = subprocess.run([CHROME, "--headless=new", "--disable-gpu", "--virtual-time-budget=30000", "--dump-dom", u], capture_output=True, text=True, timeout=180).stdout
    t = re.sub(r"<script.*?</script>|<style.*?</style>", "", h, flags=re.S)
    t = re.sub(r"\n\s*\n+", "\n", re.sub(r"<[^>]+>", "\n", html.unescape(t)))
    return h, " | ".join(x.strip() for x in t.split("\n") if x.strip())

def elite2():
    h0, t = rendu(E2 % "standings/elite2"); h = h0
    cl = [[int(a), b.strip(), None, int(c), int(d), int(e), int(g)] for a, b, c, d, e, g in
          re.findall(r"(?:^| \| )(\d+) \| ([^|]+?) \| (\d+) \| (\d+) - (\d+) \| \d+% \| \d+ - \d+ \| (-?\d+) \|", t)]
    tids = list(dict.fromkeys(re.findall(r'teams/details\?tid=([a-z0-9-]+)', h)))
    _, c = rendu(E2 % "calendar/elite2")
    ms = []
    for j, a, mid, b, d, mo, y, hr in re.findall(r"J(\d+) \| ([^|\d][^|]*?) \| ((?:\d+ \| - \| \d+)|\d\d:\d\d) \| ([^|\d][^|]*?) \| (\d+) (\w{3}) (\d{4}) \| (\d\d:\d\d)", c):
        sc = re.fullmatch(r"(\d+) \| - \| (\d+)", mid)
        ms.append([f"{y}-{MOIS[mo]:02d}-{int(d):02d}", hr, f"Journée {j}", a.strip(), int(sc.group(1)) if sc else None, int(sc.group(2)) if sc else None, b.strip()])
    joueurs = []; clubs_e2 = {}
    for tid in tids:
        for _ in range(3):  # la page se charge parfois trop lentement : on réessaie
            rh, r = rendu(f"https://lnb.fr/fr/teams/details?tid={tid}&did=2&yid=2026&cid=318&tab=roster")
            if "Taille - " in r: break
        cartes = {}
        for ch in rh.split("bg-primary group relative")[1:]:
            ph = re.search(r"PlayerRole%2F(\d+)%2Fphoto", ch); nm = re.search(r"uppercase[^>]*>([^<]+)</h3>", ch)
            if ph and nm: cartes[html.unescape(nm.group(1)).strip()] = photo_local("https://assets.altrstat.xyz/images/Basketball/PlayerRole/%s/photo/md.png" % ph.group(1), "photos_l/e2", ph.group(1))
        lien = re.search(r'href="([^"]+)"><span[^>]*>Visiter le site', rh); bil = re.search(r'href="([^"]+)"><span[^>]*>Acceder a la billetterie', rh)
        club = r.split("Recherches récentes | Accueil | ")[-1].split(" | ")[0] if "Recherches récentes" in r else tid
        clubs_e2[club] = {"adresse": "", "tel": "", "staff": [], "url": lien.group(1) if lien else "", "billetterie": bil.group(1) if bil else ""}
        for n, nom, pos, tl, age, ppm, rpm, pd in re.findall(r"(\d+) \| ([^|]+?) \| ([\d/ ]+ - [^|]+?) \| Taille - (\d*) \| Âge - (\d*) \| PPM \| ([\d.]+) \| RPM \| ([\d.]+) \| PdPM \| ([\d.]+)", r):
            joueurs.append([nom.strip(), "", f"{tl} cm" if tl else "", club, pos.split(" - ")[-1], float(ppm), float(rpm), float(pd), cartes.get(nom.strip())])
    logos_e2 = {html.unescape(a): "https://assets.altrstat.xyz/images/Basketball/Team/%s/logoBlack/sm.png" % i for a, i in re.findall(r'alt="([^"]+)"[^>]*?Team%2F(\d+)%2F', h0)}
    return {"nom": "Élite 2", "source": "https://lnb.fr", "classement": {"Classement": cl}, "matchs": ms, "joueurs": joueurs, "logos": logos_e2, "clubs": clubs_e2,
            "leaders": {}}

EU = {"euroleague": ("Euroleague", "E"), "eurocup": ("EuroCup", "U")}

def europe(code):
    """Euroleague et EuroCup : API publique api-live.euroleague.net (classement, calendrier, scores)."""
    api = "https://api-live.euroleague.net/v1/"
    saison = code + "2026"
    tag = lambda x, t: (re.search("<%s>(.*?)</%s>" % (t, t), x, re.S) or [None, ""])[1]
    st = get(api + "standings?seasoncode=" + saison)
    noms, classement = {}, {}
    sch = get(api + "schedules?seasoncode=" + saison)
    poule = {tag(i, "homecode"): tag(i, "group") for i in re.findall(r"<item>.*?</item>", sch, re.S)}  # EuroCup : poules A à D
    for g in re.findall(r'<group name="([^"]*)".*?>(.*?)</group>', st, re.S):
        rows = []
        for t in re.findall(r"<team>.*?</team>", g[1], re.S):
            noms[tag(t, "code")] = html.unescape(tag(t, "name"))
            rows.append([int(tag(t, "ranking")), noms[tag(t, "code")], None, int(tag(t, "totalgames")), int(tag(t, "wins")), int(tag(t, "losses")), int(tag(t, "difference"))])
        lettre = poule.get(re.search(r"<code>(.*?)</code>", g[1]).group(1), "")
        classement[("Poule " + lettre) if len(lettre) == 1 else g[0]] = rows
    scores = {}
    for g in re.findall(r"<game>.*?</game>", get(api + "results?seasoncode=" + saison), re.S):
        if tag(g, "played") == "true": scores[tag(g, "gamecode")] = (int(tag(g, "homescore")), int(tag(g, "awayscore")))
    clubs = {}
    for c in re.findall(r"<club .*?</club>", get(api + "teams?seasoncode=" + saison), re.S):
        ar = re.search(r'<arena name="([^"]*)"', c)
        clubs[html.unescape(tag(c, "name"))] = {"adresse": ((html.unescape(ar.group(1)).title() + ", ") if ar else "") + html.unescape(tag(c, "clubaddress")), "tel": "", "staff": [], "url": tag(c, "website"), "billetterie": tag(c, "ticketsurl"), "pays": html.unescape(tag(c, "countryname"))}
    logos = {}  # écussons : API v2, copie locale réduite dans logos_eu/
    os.makedirs("logos_eu", exist_ok=True)
    for c in json.loads(get("https://api-live.euroleague.net/v2/competitions/%s/seasons/%s/clubs" % (code, saison)))["data"]:
        u, f = (c.get("images") or {}).get("crest"), "logos_eu/%s.png" % c["code"]
        nom = html.unescape(c["name"])
        if u and nom in clubs:
            if not os.path.exists(f):
                open(f, "wb").write(urllib.request.urlopen(urllib.request.Request(u, headers={"User-Agent": "Mozilla/5.0"}), timeout=30).read())
                subprocess.run(["sips", "-Z", "120", f], capture_output=True)
            logos[nom] = f
            if c.get("president"): clubs[nom]["staff"] = [[c["president"], "Président"]]
            if c.get("phone"): clubs[nom]["tel"] = c["phone"]
    matchs = []
    for it in re.findall(r"<item>.*?</item>", sch, re.S):
        d = datetime.strptime(tag(it, "date"), "%b %d, %Y")
        sc = scores.get(tag(it, "gamecode"))
        nom = lambda c, n: noms.get(c) or n.title()
        matchs.append([d.strftime("%Y-%m-%d"), tag(it, "startime"), "Journée " + tag(it, "gameday") + ", " + tag(it, "group"), nom(tag(it, "homecode"), html.unescape(tag(it, "hometeam"))),
                       sc[0] if sc else None, sc[1] if sc else None, nom(tag(it, "awaycode"), html.unescape(tag(it, "awayteam"))), html.unescape(tag(it, "arenaname")).title()])
    matchs.sort(key=lambda m: (m[0], m[1]))
    return {"nom": EU_NOMS[code], "source": "https://www.euroleaguebasketball.net", "classement": classement, "matchs": matchs, "joueurs": [], "logos": logos, "leaders": {}, "clubs": clubs}

EU_NOMS = {"E": "Euroleague", "U": "EuroCup"}

if __name__ == "__main__":
    from datetime import date
    res = {}
    for k, (nom, base) in SITES.items():
        res[k] = {"nom": nom, "source": base.split("/saison")[0], "classement": classement(base), "matchs": matchs(base), "joueurs": joueurs(base), "logos": logos(base), "leaders": leaders(base)}
        res[k]["clubs"], st = fiches(base)
        for j in res[k]["joueurs"]:
            v = st.get(j[3], {}).get(j[0]) or next((x[j[0]] for x in st.values() if j[0] in x), None)
            if v: j[9:10] = [v[0]]; j[5:8] = v[1:]
        r = res[k]
        print(k, {c: len(v) for c, v in r["classement"].items()}, len(r["matchs"]), "matchs", len(r["joueurs"]), "joueurs", {c: len(v) for c, v in r["leaders"].items()})
    res["elite2"] = elite2(); r = res["elite2"]; print("elite2", len(r["classement"]["Classement"]), "équipes", len(r["matchs"]), "matchs", len(r["joueurs"]), "joueurs")
    for k, (n, c) in EU.items():
        res[k] = europe(c); print(k, {g: len(v) for g, v in res[k]["classement"].items()}, len(res[k]["matchs"]), "matchs", sum(m[4] is not None for m in res[k]["matchs"]), "joués")
    for k, r in res.items():  # garde-fou : si un site a changé de page, on garde l'ancien fichier
        if (len(r["joueurs"]) < 50 and k not in EU) or not r["classement"] or not r["matchs"]:
            raise SystemExit("Données incomplètes pour " + k + " : ligues.js non modifié")
    for r in res.values():  # logos : mêmes noms à la casse et à l'apostrophe près
        if not isinstance(r, dict): continue
        n = lambda x: x.lower().replace("’", "'")
        bas = {n(k): v for k, v in r["logos"].items()}
        for g in r["classement"].values():
            for x in g: r["logos"].setdefault(x[1], bas.get(n(x[1]), ""))

        r["logos"] = {k: v for k, v in r["logos"].items() if v}
    res["_maj"] = date.today().strftime("%d/%m/%Y")
    open("ligues.js", "w").write("const LIGUES = " + json.dumps(res, ensure_ascii=False, separators=(",", ":")) + ";\n")
