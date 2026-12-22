#!/usr/bin/env python3
"""Met à jour le site depuis basketguru.fr : python3 maj.py [--sans-videos]

Régénère dans data.js : MATCHS, A_VENIR, VIDEOS, JOUEURS, STATUTS, LAST_UPDATE et le rang de CLUBS.
Régénère aussi stats.js et photos.js.
Ne touche PAS (saisis à la main) : entraîneurs, capitaines, propriétaires, salles, liens de billetterie,
couleurs, logos, sites officiels.
"""
import json, re, sys, time, unicodedata, datetime, os, urllib.request, urllib.parse as u
from html.parser import HTMLParser

HERE = os.path.dirname(os.path.abspath(__file__))
UA = {"User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/120 Safari/537.36",
      "Accept-Language": "fr-FR,fr;q=0.9"}
CACHE = os.path.join(HERE, ".cache_maj.json")
# numéros corrigés à la main (la fiche basketguru se trompe ; vérifié sur la page officielle du club)
NUMEROS = {"frank-ntilikina": "5"}
# joueurs partis du club mais encore listés par basketguru (exclus des effectifs)
EXCLUS = {"t-j-warren"}  # quitte Paris le 19/12/2026

TEAM = {"Paris": "Paris Basketball", "Le Mans": "Le Mans Sarthe Basket", "Nanterre": "Nanterre 92", "Lyon-Villeurbanne": "LDLC ASVEL",
        "ASVEL": "LDLC ASVEL", "Dijon": "JDA Dijon", "Roanne": "Chorale Roanne", "Strasbourg": "SIG Strasbourg",
        "Cholet": "Cholet Basket", "Chalon/Saône": "Élan Chalon", "Chalon": "Élan Chalon", "Nancy": "SLUC Nancy",
        "Boulazac": "Boulazac Basket", "Bourg-en-Bresse": "JL Bourg", "Bourg": "JL Bourg", "Saint-Quentin": "Saint-Quentin BB",
        "Pau-Lacq-Orthez": "Élan Béarnais", "Pau": "Élan Béarnais", "Gravelines-Dunkerque": "BCM Gravelines-Dunkerque",
        "Gravelines": "BCM Gravelines-Dunkerque", "Limoges": "Limoges CSP"}
KW = {"Paris Basketball": ["paris"], "Le Mans Sarthe Basket": ["mans"], "Nanterre 92": ["nanterre"],
      "LDLC ASVEL": ["lyon", "asvel", "villeurbanne"], "JDA Dijon": ["dijon"], "Chorale Roanne": ["roanne"],
      "SIG Strasbourg": ["strasbourg"], "Cholet Basket": ["cholet"], "Élan Chalon": ["chalon"], "SLUC Nancy": ["nancy"],
      "Boulazac Basket": ["boulazac"], "JL Bourg": ["bourg"], "Saint-Quentin BB": ["quentin"], "Élan Béarnais": ["pau"],
      "BCM Gravelines-Dunkerque": ["gravelines"], "Limoges CSP": ["limoges"]}


def get(url, retries=4):
    for k in range(retries):
        time.sleep(1.5)
        try:
            return urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=30).read().decode("utf-8", "ignore")
        except Exception as e:
            print("  erreur", url, e)
            time.sleep(8 * (k + 1))
    raise RuntimeError("échec " + url)


def photos_locales(photos):
    """Télécharge les photos une fois (photos_j/) pour que le site marche hors ligne et sans dépendre du CDN."""
    d = os.path.join(HERE, "photos_j"); os.makedirs(d, exist_ok=True)
    for slug, url in list(photos.items()):
        f = os.path.join(d, slug + ".png")
        if not os.path.exists(f) or os.path.getsize(f) == 0:
            try:
                time.sleep(0.3)
                open(f, "wb").write(urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=30).read())
            except Exception as e:
                print("  photo non téléchargée", slug, e); continue
        if os.path.getsize(f) == 0: del photos[slug]; os.remove(f); continue  # image vide : pas de photo plutôt qu'une image cassée
        photos[slug] = "photos_j/" + slug + ".png"
    return photos


def norm(s):
    return re.sub(r"[^a-z]", "", unicodedata.normalize("NFD", s.lower()).encode("ascii", "ignore").decode())


def text_tokens(h):
    t = re.sub(r"<script[\s\S]*?</script>|<style[\s\S]*?</style>", "", h)
    t = re.sub(r"<[^>]+>", "|", t)
    t = t.replace("\xa0", " ").replace("\u202f", " ")
    return [x.strip() for x in re.sub(r"\|+", "|", t).split("|") if x.strip()]


def read_const(data, name):
    m = re.search(r"^const %s = (.*);\n" % name, data, re.M)
    return json.loads(m.group(1)) if m else None


def set_const(data, name, value):
    line = "const %s = %s;\n" % (name, json.dumps(value, ensure_ascii=False))
    pat = re.compile(r"^const %s = .*;\n" % name, re.M)
    return pat.sub(lambda _: line, data) if pat.search(data) else data + line


# ---------- calendrier : résultats + matchs à venir ----------
DATE = re.compile(r"^(lun|mar|mer|jeu|ven|sam|dim)\. (\d+(?:er)?) (\S+?) · (\d\d:\d\d)$")
APPROX = re.compile(r"^(vers le .+?) · horaire à confirmer$")


def calendrier():
    tk = text_tokens(get("https://basketguru.fr/calendrier"))
    played, fixtures, j, i = [], [], None, 0
    while i < len(tk):
        t = tk[i]
        if t == "Journée" and i + 1 < len(tk) and re.fullmatch(r"\d+\.", tk[i + 1]):
            j = int(tk[i + 1][:-1]); i += 2; continue
        m, ap = DATE.match(t), APPROX.match(t)
        if j and (m or ap) and i + 3 < len(tk):
            home = TEAM.get(tk[i + 1])
            if home and re.fullmatch(r"\d+", tk[i + 2]) and tk[i + 3] == "—" and i + 5 < len(tk):
                away = TEAM.get(tk[i + 5])
                if away:
                    d = "%s. %s %s" % (m[1], m[2], m[3]) if m else ap[1]
                    played.append([j, d, home, int(tk[i + 2]), int(tk[i + 4]), away, True]); i += 6; continue
            if home:
                k = i + 2
                while k < len(tk) and tk[k] in ("Prono →", "Pronostic →"): k += 1
                away = TEAM.get(tk[k]) if k < len(tk) else None
                if away:
                    d = "%s. %s %s %s" % (m[1], m[2], m[3], m[4]) if m else ap[1] + " (horaire à confirmer)"
                    fixtures.append([j, d, home, away]); i = k + 1; continue
        i += 1
    return played, fixtures


# ---------- joueurs ----------
class Rows(HTMLParser):
    def __init__(s):
        super().__init__(); s.rows = []; s.r = None; s.c = None

    def handle_starttag(s, t, a):
        a = dict(a)
        if t == "tr": s.r = []
        elif t in ("td", "th") and s.r is not None: s.c = {"t": [], "alts": []}
        elif t == "img" and s.c is not None:
            s.c["alts"].append(a.get("alt", ""))
            m = re.search(r"url=(https%3A%2F%2Fassets\.altrstat\.xyz[^&]+)", a.get("src", ""))
            if m: s.c["photo"] = u.unquote(m.group(1))
        elif t == "a" and s.c is not None and "href" not in s.c: s.c["href"] = a.get("href")

    def handle_endtag(s, t):
        if t in ("td", "th") and s.c is not None and s.r is not None: s.r.append(s.c); s.c = None
        elif t == "tr" and s.r is not None:
            if s.r: s.rows.append(s.r)
            s.r = None

    def handle_data(s, d):
        if s.c is not None and d.strip(): s.c["t"].append(d.strip())


def joueurs(cache, data):
    p = Rows(); p.feed(get("https://basketguru.fr/players"))
    stats, photos = {}, {}
    for r in p.rows[1:]:
        j = r[1]
        if not j.get("href"): continue
        slug = j["href"].split("/")[-1]; t = j["t"]
        team = j["alts"][-1] if j["alts"] else ""
        v = [c["t"][0] if c["t"] else "" for c in r[2:]]
        if len(v) != 20 or team not in TEAM: continue
        rank = r[0]["t"][0]
        stats[slug] = {"n": t[1], "t": team, "p": t[2] if len(t) > 2 else "", "r": rank if rank.isdigit() else "", "v": v}
        if j.get("photo"): photos[slug] = j["photo"]
    # numéros : cache, sinon fiche du joueur
    nums = cache.setdefault("numeros", {})
    for slug, x in stats.items():
        if slug in nums: continue
        try:
            tk = text_tokens(get("https://basketguru.fr/player/" + slug))
            m = re.search(r"Nº\s*(\d+)", " ".join(tk))
            nums[slug] = m.group(1) if m else "—"
        except RuntimeError:
            nums[slug] = "—"
        print("  numéro", x["n"], nums[slug], flush=True)
    nums.update(NUMEROS)
    rosters = {}
    for slug, x in sorted(stats.items(), key=lambda kv: -float((kv[1]["v"][5] or "0").replace(",", "."))):
        if slug in EXCLUS: continue
        club = TEAM[x["t"]]
        pos = re.sub(r"\s*/\s*", " / ", x["p"]) or "—"
        rosters.setdefault(club, []).append([x["n"], pos, nums[slug]])
    out = {c: {"label": "2026-2027 (basketguru, classé par minutes jouées)", "p": ps} for c, ps in rosters.items()}
    return stats, photos, out


# ---------- classement (pourcentage de victoires, puis confrontations directes, puis écart) ----------
def classement(played):
    teams = sorted({m[2] for m in played} | {m[5] for m in played})
    W = {t: 0 for t in teams}; G = {t: 0 for t in teams}; D = {t: 0 for t in teams}
    H = {}
    for _, _, h, hs, a_, a, _ in played:
        for t, pf, pa in ((h, hs, a_), (a, a_, hs)):
            G[t] += 1; D[t] += pf - pa; W[t] += pf > pa
        H.setdefault((h, a), []).append(hs - a_); H.setdefault((a, h), []).append(a_ - hs)
    def key(t, group):
        w = sum(1 for o in group if o != t for d in H.get((t, o), []) if d > 0)
        g = sum(len(H.get((t, o), [])) for o in group if o != t)
        diff = sum(sum(H.get((t, o), [])) for o in group if o != t)
        return (w / g if g else 0, diff, D[t])
    order = []
    for pct in sorted({W[t] / G[t] for t in teams}, reverse=True):
        grp = [t for t in teams if W[t] / G[t] == pct]
        order += sorted(grp, key=lambda t: key(t, grp), reverse=True)
    return order


# ---------- vidéos ----------
def video_pos(title, team):
    t = norm(title) if False else re.sub(r"[^a-z ]", "", unicodedata.normalize("NFD", title.lower()).encode("ascii", "ignore").decode())
    r = [t.find(k) for k in KW[team] if k in t]
    return min(r) if r else -1


def yt_search(q):
    h = get("https://www.youtube.com/results?search_query=" + u.quote(q))
    m = re.search(r"var ytInitialData = (\{.*?\});</script>", h, re.S)
    out = []
    def walk(o):
        if isinstance(o, dict):
            if "videoRenderer" in o: out.append(o["videoRenderer"])
            for v in o.values(): walk(v)
        elif isinstance(o, list):
            for v in o: walk(v)
    if m: walk(json.loads(m.group(1)))
    return [(v["videoId"], v["title"]["runs"][0]["text"], v.get("ownerText", {}).get("runs", [{}])[0].get("text", "")) for v in out]


def videos(played, known):
    V = dict(known)
    for _, _, h, _, _, a, _ in played:
        key = "%s|%s" % (h, a)
        if key in V: continue
        for q in ("%s - %s Betclic Élite 2026 - 2027 DAZN Highlights" % (KW[h][0], KW[a][0]),
                  "Résumé %s - %s Betclic Elite 26-27 DAZN" % (KW[h][0], KW[a][0])):
            try: res = yt_search(q)
            except RuntimeError: continue
            hit = next((vid for vid, t, ch in res
                        if ("daz" in ch.lower() or "lnb" in ch.lower()) and re.search(r"betclic", t, re.I)
                        and re.search(r"26-27|2026 - 2027", t) and 0 <= video_pos(t, h) < video_pos(t, a)
                        and video_pos(t, a) >= 0), None)
            if hit: V[key] = hit; print("  vidéo", key, hit, flush=True); break
    return V


def main():
    sans_videos = "--sans-videos" in sys.argv
    rapide = "--rapide" in sys.argv
    cache = json.load(open(CACHE)) if os.path.exists(CACHE) else {}
    data = open(os.path.join(HERE, "data.js"), encoding="utf-8").read()
    avant = data

    print("Calendrier et résultats…")
    played, fixtures = calendrier()
    assert len(played) >= 90 and len(fixtures) >= 100, "page inattendue : %d joués, %d à venir" % (len(played), len(fixtures))
    played.sort(key=lambda m: m[0])
    data = set_const(data, "MATCHS", played); data = set_const(data, "A_VENIR", fixtures)

    order = classement(played)
    mc = re.search(r"^const CLUBS = (\{[\s\S]*?\n\});\n", data, re.M)
    clubs = json.loads(mc.group(1))
    # CLUBS est écrit sur plusieurs lignes : on le réécrit en entier
    for t, c in clubs.items(): c["rank"] = order.index(t) + 1
    data = data[:mc.start()] + "const CLUBS = " + json.dumps(clubs, ensure_ascii=False, indent=1) + ";\n" + data[mc.end():]

    if rapide:  # direct : scores et classement seulement, écrit uniquement si quelque chose a changé
        if data != avant: open(os.path.join(HERE, "data.js"), "w", encoding="utf-8").write(data)
        print("Direct :", "mis à jour" if data != avant else "rien de nouveau")
        return

    print("Joueurs…")
    stats, photos, rosters = joueurs(cache, data)
    data = set_const(data, "JOUEURS", rosters); data = set_const(data, "STATUTS", {})
    open(os.path.join(HERE, "stats.js"), "w", encoding="utf-8").write("const STATS = " + json.dumps(stats, ensure_ascii=False, separators=(",", ":")) + ";\n")
    photos = photos_locales(photos)
    open(os.path.join(HERE, "photos.js"), "w", encoding="utf-8").write("const PHOTOS = " + json.dumps(photos, separators=(",", ":")) + ";\n")

    if not sans_videos:
        print("Vidéos…")
        data = set_const(data, "VIDEOS", videos(played, read_const(data, "VIDEOS") or {}))

    data = set_const(data, "LAST_UPDATE", datetime.date.today().strftime("%d/%m/%Y"))
    open(os.path.join(HERE, "data.js"), "w", encoding="utf-8").write(data)
    json.dump(cache, open(CACHE, "w"))
    print("OK : %d matchs joués, %d à venir, %d joueurs." % (len(played), len(fixtures), len(stats)))
    print("Classement :", ", ".join(order))


if __name__ == "__main__":
    if "--rapide" in sys.argv:  # lancé toutes les 3 min par launchd (fr.proa.direct) ; hors 12h-23h on ne fait rien
        if 12 <= datetime.datetime.now().hour <= 23:
            main(); sys.stdout.flush(); os.execv(os.path.join(HERE, "publier.sh"), ["publier.sh"])
        sys.exit(0)
    main()
    # autres ligues, puis mise en ligne : une erreur ici ne bloque pas la mise à jour principale
    import subprocess
    for cmd in ([sys.executable, os.path.join(HERE, "maj_ligues.py")], [sys.executable, os.path.join(HERE, "maj_coord.py")], [os.path.join(HERE, "publier.sh")]):
        try:
            r = subprocess.run(cmd, cwd=HERE, timeout=1800)
            if r.returncode: raise RuntimeError("code %d" % r.returncode)
        except Exception as e:
            print("Échec :", cmd[-1], e)
            # prévient sur l'écran du Mac : sinon l'échec n'est visible que dans maj.log
            subprocess.run(["osascript", "-e", 'display notification "La mise à jour du site a échoué (voir maj.log)" with title "Pro A"'])
