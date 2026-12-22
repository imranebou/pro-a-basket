#!/usr/bin/env python3
"""Génère ligues.js (NM1 et Wonderligue) depuis les sites officiels FFBB. Usage : python3 maj_ligues.py"""
import re, json, html, urllib.request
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
        tv = re.search(r'href="([^"]+)"[^>]*title="TV"', b); st = re.search(r'href="([^"]+)"[^>]*title="Live stats"', b)  # où regarder, statistiques en direct
        out.append([f"{an}-{d.group(2)}-{d.group(1)}", d.group(3), html.unescape(j.group(1)).replace("Group ", "Poule ") if j else "",
                    html.unescape(eq[0]), int(sc[0]) if len(sc) == 2 else None, int(sc[1]) if len(sc) == 2 else None, html.unescape(eq[1]),
                    html.unescape(tv.group(1)) if tv else "", html.unescape(st.group(1)) if st else ""])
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

ORIG = {}  # chemin local -> adresse d'origine (pour les portraits en grand format)

def photo_local(u, dossier, ident):
    """Copie la photo en local (réduite avec sips) ; renvoie le chemin, ou l'adresse d'origine si la copie échoue."""
    import os, subprocess
    os.makedirs(dossier, exist_ok=True)
    f = f"{dossier}/{ident}.png"
    ORIG[f] = u
    if not os.path.exists(f):
        try:
            open(f, "wb").write(urllib.request.urlopen(urllib.request.Request(u, headers={"User-Agent": "Mozilla/5.0"}), timeout=30).read())
            subprocess.run(["sips", "-Z", "160", f], capture_output=True)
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

def reseaux(u):
    """Facebook, Instagram et YouTube trouvés sur la page d'accueil du club (les liens vers des publications sont ignorés)."""
    try: h = get(u)
    except Exception: return {}
    out = {}
    for cle, motif in (("fb", r"https?://(?:www\.)?facebook\.com/(?!sharer|share|tr\?|plugins|dialog|ffbasketball)[^\"'<>\s?#]+"), ("ig", r"https?://(?:www\.)?instagram\.com/(?!p/|reel/|ffbb_officiel)[^\"'<>\s?#]+"), ("yt", r"https?://(?:www\.)?youtube\.com/(?:@|c/|channel/|user/)[^\"'<>\s?#]+")):
        m = re.search(motif, h)
        if m: out[cle] = m.group(0)
    return out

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
    dif = {}
    for tid in tids:  # le calendrier général n'affiche que quelques journées : on complète avec la page calendrier de chaque équipe
        for _ in range(3):
            ch, c = rendu(f"https://lnb.fr/fr/teams/details?tid={tid}&did=2&yid=2026&cid=318&tab=calendar")
            if "J1 |" in c: break
        # « Diffusé sur : » : un bloc par jour, avec les liens des diffuseurs (LNB TV, DAZN, BFM…)
        for sec in re.split(r'<section id="\d{4}-\d\d-\d\d"', ch)[1:]:
            ls = re.findall(r'href="(https://[^"]+)"[^>]*><img alt="Broadcaster Logo"', sec.split("Diffusé sur")[-1]) if "Diffusé sur" in sec else []
            tx = re.sub(r"<[^>]+>", " | ", sec)
            for a, b in re.findall(r"J\d+ \| ([^|\d][^|]*?) \| (?:(?:\d+ \| - \| \d+)|\d\d:\d\d) \| ([^|\d][^|]*?) \|", re.sub(r"\s*\|[\s|]*", " | ", html.unescape(tx))):
                if ls: dif[(a.strip(), b.strip())] = " ".join(dict.fromkeys(ls))
        for j, a, mid, b, d, mo, y, hr in re.findall(r"J(\d+) \| ([^|\d][^|]*?) \| ((?:\d+ \| - \| \d+)|\d\d:\d\d) \| ([^|\d][^|]*?) \| (\d+) (\w{3}) (\d{4}) \| (\d\d:\d\d)", c):
            sc = re.fullmatch(r"(\d+) \| - \| (\d+)", mid)
            ms.append([f"{y}-{MOIS[mo]:02d}-{int(d):02d}", hr, f"Journée {j}", a.strip(), int(sc.group(1)) if sc else None, int(sc.group(2)) if sc else None, b.strip()])
    ms = list({(m[2], m[3], m[6]): m for m in ms}.values())  # un match par journée et par affiche
    for m in ms: m += [" ".join(dif.get((m[3], m[6]), "") .split()), ""]  # m[7] : diffuseurs (liens), m[8] : vide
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
    for c in clubs_e2.values():
        if c["url"]: c.update(reseaux(c["url"]))
    logos_e2 = {html.unescape(a): "https://assets.altrstat.xyz/images/Basketball/Team/%s/logoBlack/sm.png" % i for a, i in re.findall(r'alt="([^"]+)"[^>]*?Team%2F(\d+)%2F', h0)}
    return {"nom": "Élite 2", "source": "https://lnb.fr", "classement": {"Classement": cl}, "matchs": ms, "joueurs": joueurs, "logos": logos_e2, "clubs": clubs_e2,
            "leaders": {}}

if __name__ == "__main__":
    from datetime import date
    res = {}
    for k, (nom, base) in SITES.items():
        res[k] = {"nom": nom, "source": base.split("/saison")[0], "classement": classement(base), "matchs": matchs(base), "joueurs": joueurs(base), "logos": logos(base), "leaders": leaders(base)}
        ch = re.search(r'href="(https://www\.youtube\.com/@[^"/]*TV[^"]*)"', get(base + "/calendrier")); res[k]["tv"] = ch.group(1) if ch else ""  # chaîne officielle de la ligue, si la page en cite une
        res[k]["clubs"], st = fiches(base)
        for j in res[k]["joueurs"]:
            v = st.get(j[3], {}).get(j[0]) or next((x[j[0]] for x in st.values() if j[0] in x), None)
            if v: j[9:10] = [v[0]]; j[5:8] = v[1:]
        r = res[k]
        print(k, {c: len(v) for c, v in r["classement"].items()}, len(r["matchs"]), "matchs", len(r["joueurs"]), "joueurs", {c: len(v) for c, v in r["leaders"].items()})
    res["elite2"] = elite2(); r = res["elite2"]; print("elite2", len(r["classement"]["Classement"]), "équipes", len(r["matchs"]), "matchs", len(r["joueurs"]), "joueurs")
    for k, r in res.items():  # garde-fou : si un site a changé de page, on garde l'ancien fichier
        if (len(r["joueurs"]) < 50) or not r["classement"] or not r["matchs"]:
            raise SystemExit("Données incomplètes pour " + k + " : ligues.js non modifié")
    import os, subprocess  # portrait en grand format du meilleur marqueur de chaque ligue (articles de l'accueil)
    os.makedirs("photos_hd", exist_ok=True)
    for k, r in res.items():
        js = sorted([j for j in r["joueurs"] if (j[9] if len(j) > 9 and j[9] else 99) >= 5 and j[8]], key=lambda j: -(j[5] or 0))
        r["hd"] = {}
        for i, j in enumerate(js[:3]):  # les trois meilleurs marqueurs : portrait grand format pour l'accueil de la ligue
            if not ORIG.get(j[8], "").startswith("http"): continue
            f = "photos_hd/%s%s.png" % (k, "" if i == 0 else "-%d" % i)
            try:
                open(f, "wb").write(urllib.request.urlopen(urllib.request.Request(ORIG[j[8]], headers={"User-Agent": "Mozilla/5.0"}), timeout=30).read())
                subprocess.run(["sips", "-Z", "480", f], capture_output=True)
                r["hd"][j[0]] = f
            except Exception:
                pass
    for r in res.values():  # logos : mêmes noms à la casse et à l'apostrophe près
        if not isinstance(r, dict): continue
        n = lambda x: x.lower().replace("’", "'")
        bas = {n(k): v for k, v in r["logos"].items()}
        for g in r["classement"].values():
            for x in g: r["logos"].setdefault(x[1], bas.get(n(x[1]), ""))

        r["logos"] = {k: v for k, v in r["logos"].items() if v}
    res["_maj"] = date.today().strftime("%d/%m/%Y")
    # réseaux des clubs : Facebook et Instagram listés sur la fiche du club (sans ceux de la fédération), chaîne YouTube vue sur ses matchs
    for k in ("nm1", "wonderligue"):
        for nom, c in res.get(k, {}).get("clubs", {}).items():
            try: h = get(c["url"]) if c.get("url") else ""
            except Exception: h = ""
            for cle, motif in (("fb", r"https://www\.facebook\.com/(?!ffbasketball|profile\.php)[^\"'<>\s?#]+"), ("ig", r"https://www\.instagram\.com/(?!ffbb_officiel)[^\"'<>\s?#]+")):
                m = re.search(motif, h)
                if m: c[cle] = m.group(0)
            yt = [m[7] for m in res[k]["matchs"] if m[3] == nom and len(m) > 7 and re.search(r"youtube\.com/(@[^/]+/streams|c/)", m[7] or "")]
            if yt: c["yt"] = yt[0]
    open("ligues.js", "w").write("const LIGUES = " + json.dumps(res, ensure_ascii=False, separators=(",", ":")) + ";\n")
