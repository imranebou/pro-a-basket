// Articles : textes générés à partir des seules données du site (aucun fait inventé).
(() => {
  const e = x => String(x).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const num = x => parseFloat(String(x).replace(",", ".")) || 0, vir = x => String(x).replace(".", ",");
  const pad = n => String(n).padStart(2, "0"), dt = s => s.split("-").reverse().join("/");
  const EQ = { "ASVEL": "LDLC ASVEL", "Boulazac": "Boulazac Basket", "Bourg": "JL Bourg", "Chalon": "Élan Chalon", "Cholet": "Cholet Basket", "Dijon": "JDA Dijon", "Gravelines": "BCM Gravelines-Dunkerque", "Le Mans": "Le Mans Sarthe Basket", "Limoges": "Limoges CSP", "Nancy": "SLUC Nancy", "Nanterre": "Nanterre 92", "Paris": "Paris Basketball", "Pau": "Élan Béarnais", "Roanne": "Chorale Roanne", "Saint-Quentin": "Saint-Quentin BB", "Strasbourg": "SIG Strasbourg" };
  const logoB = t => typeof LOGOS !== "undefined" && LOGOS[t] ? "logos/" + LOGOS[t] : "";

  // tous les matchs, toutes ligues : [date, heure, ligue, domicile, score dom., score ext., extérieur, lien, logo dom., logo ext.]
  let J = null;
  window.TOUS = () => J || (J = (() => {
    const out = [], iso = d => { const m = /(\d\d)\/(\d\d)\/(\d{4})(?: (\d\d:\d\d))?/.exec(FR(d)); return m ? [m[3] + "-" + m[2] + "-" + m[1], m[4] || ""] : null; };
    const mu = (a, b) => "match.html?m=" + encodeURIComponent(a + "|" + b);
    MATCHS.forEach(([j, d, a, as, bs, b]) => { const i = iso(d); if (i) out.push([i[0], i[1], "Betclic Élite", a, as, bs, b, mu(a, b), logoB(a), logoB(b)]); });
    A_VENIR.forEach(([j, d, a, b]) => { const i = iso(d); if (i) out.push([i[0], i[1], "Betclic Élite", a, null, null, b, mu(a, b), logoB(a), logoB(b)]); });
    Object.entries(LIGUES).forEach(([k, l]) => k[0] !== "_" && l.matchs.forEach(m => out.push([m[0], m[1], l.nom, m[3], m[4], m[5], m[6], "duel.html?l=" + k + "&a=" + encodeURIComponent(m[3]) + "&b=" + encodeURIComponent(m[6]), l.logos[m[3]] || "", l.logos[m[6]] || ""])));
    return out;
  })());
  const aujourdhui = () => { const n = new Date(); return n.getFullYear() + "-" + pad(n.getMonth() + 1) + "-" + pad(n.getDate()); };
  const faits = () => TOUS().filter(m => m[4] !== null && m[0] <= aujourdhui()).sort((x, y) => (y[0] + y[1]).localeCompare(x[0] + x[1]));
  const ecart = m => Math.abs(m[4] - m[5]);
  const gagnant = m => m[4] > m[5] ? [m[3], m[6]] : [m[6], m[3]];

  // listes pour le corps des articles
  const li = m => `<li><a href="${m[7]}">${dt(m[0])}, ${e(m[3])} ${m[4] !== null ? `<b>${m[4]}-${m[5]}</b>` : "contre"} ${e(m[6])}</a></li>`;
  const forme = (lg, c, n) => faits().filter(m => m[2] === lg && (m[3] === c || m[6] === c)).slice(0, n);
  const suite = (lg, c, n) => TOUS().filter(m => m[2] === lg && m[4] === null && (m[3] === c || m[6] === c)).sort((x, y) => (x[0] + x[1]).localeCompare(y[0] + y[1])).slice(0, n);
  const bloc = (t, l) => l.length ? `<h3>${t}</h3><ul>${l.map(li).join("")}</ul>` : "";
  const club = (lg, c) => bloc("Derniers résultats de " + e(c), forme(lg, c, 5)) + bloc("Prochains matchs de " + e(c), suite(lg, c, 3));
  const serie = (lg, c) => { let s = 0, v = null; for (const m of forme(lg, c, 30).reverse()) { const g = gagnant(m)[0] === c; if (v === g) s++; else { v = g; s = 1; } } return [s, v]; };
  const rang = {}; Object.entries(CLUBS).forEach(([c, v]) => rang["Betclic Élite|" + c] = v.rank);
  Object.values(LIGUES).forEach(l => l.classement && Object.values(l.classement).forEach(rs => rs.forEach(r => rang[l.nom + "|" + r[1]] = r[0])));
  const tabl = rows => `<table>${rows.map(([a, b]) => `<tr><th>${a}</th><td>${b}</td></tr>`).join("")}</table>`;

  const photo = (u, nom, pt) => u ? `<img class="ph${pt ? " pt" : ""}" src="${e(u)}" alt="${e(nom)}" onerror="this.remove()">` : "";
  const logos = (...ls) => `<div class="lg">${ls.filter(Boolean).map(u => `<img src="${e(u)}" alt="">`).join("")}</div>`;

  let RN; const DEP = { IDF: "75 77 78 91 92 93 94 95", HDF: "02 59 60 62 80", NOR: "14 27 50 61 76", BRE: "22 29 35 56", PDL: "44 49 53 72 85", CVL: "18 28 36 37 41 45", BFC: "21 25 39 58 70 71 89 90", GES: "08 10 51 52 54 55 57 67 68 88", NAQ: "16 17 19 23 24 33 40 47 64 79 86 87", OCC: "09 11 12 30 31 32 34 46 48 65 66 81 82", ARA: "01 03 07 15 26 38 42 43 63 69 73 74", PACA: "04 05 06 13 83 84", COR: "20" };
  window.REGNOM = RN = { IDF: "Île-de-France", HDF: "Hauts-de-France", NOR: "Normandie", BRE: "Bretagne", PDL: "Pays de la Loire", CVL: "Centre-Val de Loire", BFC: "Bourgogne-Franche-Comté", GES: "Grand Est", NAQ: "Nouvelle-Aquitaine", OCC: "Occitanie", ARA: "Auvergne-Rhône-Alpes", PACA: "Provence-Alpes-Côte d’Azur", COR: "Corse" };
  const DR = {}; Object.entries(DEP).forEach(([r, ds]) => ds.split(" ").forEach(d => DR[d] = r));
  // clubs sans adresse dans les données : région à la main (ville du club)
  const REG = { "Paris Basketball": "IDF", "Nanterre 92": "IDF", "Le Mans Sarthe Basket": "PDL", "LDLC ASVEL": "ARA", "JDA Dijon": "BFC", "Chorale Roanne": "ARA", "SIG Strasbourg": "GES", "Cholet Basket": "PDL", "Élan Chalon": "BFC", "SLUC Nancy": "GES", "Boulazac Basket": "NAQ", "JL Bourg": "ARA", "Saint-Quentin BB": "HDF", "Élan Béarnais": "NAQ", "BCM Gravelines-Dunkerque": "HDF", "Limoges CSP": "NAQ",
    "Orléans": "CVL", "Antibes": "PACA", "Nantes": "PDL", "Hyères-Toulon": "PACA", "Blois": "CVL", "Denain": "HDF", "Châlons-Reims": "GES", "Quimper": "BRE", "Poitiers": "NAQ", "Vichy": "ARA", "Levallois": "IDF", "Rouen": "NOR", "Evreux": "NOR", "Caen": "NOR", "SCABB Saint-Étienne Métropole": "ARA", "Aix-Maurienne": "ARA", "Le Havre": "NOR", "Fos-sur-Mer": "PACA", "La Rochelle": "NAQ", "Gries-Souffel": "GES",
    "Tours": "CVL", "Val de Seine": "IDF", "Salon-De-Provence": "PACA", "Laval": "PDL", "Pôle France": "IDF", "Fougères": "BRE" };
  window.REGION = (lg, c) => { if (REG[c]) return REG[c]; const f = Object.values(LIGUES).map(l => l.clubs && l.clubs[c]).find(x => x && x.adresse), cp = f && /\b(\d{5})\b/.exec(f.adresse); return cp ? DR[cp[1].slice(0, 2)] : null; };

  // derbys : même région. Aujourd'hui, ou à défaut la prochaine journée de matchs qui en compte
  window.DERBYS = () => { const auj = aujourdhui(), up = TOUS().filter(m => m[4] === null && m[0] >= auj).sort((x, y) => (x[0] + x[1]).localeCompare(y[0] + y[1]));
    const d = up.map(m => [m, REGION(m[2], m[3]), REGION(m[2], m[6])]).filter(([, x, y]) => x && x === y); if (!d.length) return { jour: null, liste: [] };
    return { jour: d[0][0][0], liste: d.filter(([m]) => m[0] === d[0][0][0]).map(([m, r]) => ({ m, r })) }; };
  // image créée : bandeau bleu et rouge, les deux logos face à face
  const LK = n => ({ "Betclic Élite": "elite", "Élite 2": "elite2", "NM1": "nm1", "Wonderligue": "wonderligue" })[n] || "elite", LGN = (n, y = 28) => `<text x="320" y="${y}" text-anchor="middle" style="fill:var(--color-accent-ink);font:500 22px var(--font-body, sans-serif)">${e(n)}</text>`;
  const derbyImg = (m, r) => `<svg class="dby lg-${LK(m[2])}" viewBox="0 0 640 320" role="img" aria-label="Derby ${e(m[3])} contre ${e(m[6])}"><rect width="640" height="320" style="fill:var(--lgd)"/><polygon points="0,0 400,0 240,320 0,320" style="fill:var(--lgc)"/>${LGN(m[2])}
    <text x="320" y="82" text-anchor="middle" style="fill:var(--color-accent-ink);font:700 54px var(--font-display);text-transform:uppercase">Derby</text>
    <rect x="50" y="100" width="170" height="150" rx="12" style="fill:var(--color-tile)"/><rect x="420" y="100" width="170" height="150" rx="12" style="fill:var(--color-tile)"/>
    ${m[8] ? `<image href="${e(m[8])}" x="62" y="108" width="146" height="134" preserveAspectRatio="xMidYMid meet"/>` : ""}${m[9] ? `<image href="${e(m[9])}" x="432" y="108" width="146" height="134" preserveAspectRatio="xMidYMid meet"/>` : ""}
    <text x="320" y="196" text-anchor="middle" style="fill:var(--color-accent-ink);font:700 44px var(--font-display)">VS</text>
    <text x="320" y="294" text-anchor="middle" style="fill:var(--color-accent-ink);font:500 24px var(--font-body, sans-serif)">${e(RN[r] || "")}</text></svg>`;
  window.DERBYIMG = derbyImg;


  // images créées : le score en grand pour un écart, le chiffre de la série pour une série
  const svg = (titre, lg, corps) => `<svg class="dby lg-${LK(lg)}" viewBox="0 0 640 320" role="img" aria-label="${e(titre)}"><rect width="640" height="320" style="fill:var(--lgc)"/><polygon points="640,0 640,320 300,320 440,0" style="fill:var(--lgd)"/>${LGN(lg)}${corps}</svg>`;
  const tile = (u, x) => `<rect x="${x}" y="44" width="110" height="100" rx="10" style="fill:var(--color-tile)"/>` + (u ? `<image href="${e(u)}" x="${x + 8}" y="50" width="94" height="88" preserveAspectRatio="xMidYMid meet"/>` : "");
  const txt = (x, y, s, t, w = 700) => `<text x="${x}" y="${y}" text-anchor="middle" style="fill:var(--color-accent-ink);font:${w} ${s}px var(--font-display)">${t}</text>`;
  const scoreImg = (m, w, l, lw, ll) => svg(`${w} bat ${l}`, m[2], tile(lw, 40) + tile(ll, 490) + txt(320, 120, 50, "ÉCART") + txt(320, 250, 110, `${Math.max(m[4], m[5])}-${Math.min(m[4], m[5])}`) + txt(320, 300, 30, `+${ecart(m)}`, 500));
  const serieImg = (u, n, v, lg) => svg("Série", lg, tile(u, 265) + txt(320, 260, 120, n) + txt(320, 305, 30, `${v ? "victoires" : "défaites"} de suite`, 500));

  window.ARTICLES = () => {
    const out = [], A = (id, lg, titre, texte, url, img, corps) => out.push({ id, lg, titre, texte, url, img, corps: corps || "" });
    const F = faits();
    // derbys d'abord, avec une image créée
    DERBYS().liste.forEach(({ m, r }, n) => A("derby-" + n, m[2], `Derby : ${m[3]} – ${m[6]}`, `${m[3]} et ${m[6]} se retrouvent le ${dt(m[0])}${m[1] ? " à " + m[1] : ""}, deux clubs de ${RN[r]}, en ${m[2]}.`, m[7], derbyImg(m, r),
      `<p>${e(m[3])} est ${rang[m[2] + "|" + m[3]] || "?"}e du classement, ${e(m[6])} ${rang[m[2] + "|" + m[6]] || "?"}e.</p>` + club(m[2], m[3]) + club(m[2], m[6])));

    // Betclic Élite : meilleur marqueur
    const [bk, bp] = Object.entries(STATS).sort((x, y) => num(y[1].v[1]) - num(x[1].v[1]))[0] || [];
    if (bp) { const full = EQ[bp.t] || bp.t, R = [["Matchs joués", 0], ["Minutes", 5], ["Points", 1], ["Rebonds", 2], ["Passes décisives", 3], ["Évaluation", 4], ["% tirs", 8], ["% à 3 pts", 9], ["% lancers francs", 12]];
      A("marq-elite", "Betclic Élite", `${bp.n} en tête des marqueurs`, `${bp.n} (${bp.t}) est le meilleur marqueur de la Betclic Élite : ${bp.v[1]} points, ${bp.v[2]} rebonds et ${bp.v[3]} passes décisives de moyenne en ${bp.v[0]} matchs.`, "joueur.html?p=" + bk, photo(PHOTOS[bk], bp.n),
        `<p>Poste : ${e(bp.p || "non renseigné")}.</p><h3>Ses statistiques</h3>` + tabl(R.map(([t, i]) => [t, e(bp.v[i] || "—")])) + club("Betclic Élite", full)); }

    // Betclic Élite : le leader
    const c1 = Object.keys(CLUBS).find(c => CLUBS[c].rank === 1);
    if (c1) { let v = 0, d = 0; MATCHS.forEach(m => { if (m[2] === c1) m[3] > m[4] ? v++ : d++; else if (m[5] === c1) m[4] > m[3] ? v++ : d++; });
      const nx = suite("Betclic Élite", c1, 1)[0], n = nx && (nx[3] === c1 ? nx[6] : nx[3]), [s, sv] = serie("Betclic Élite", c1);
      A("tete-elite", "Betclic Élite", `${c1} garde la tête`, `${c1} occupe la première place du classement avec ${v} victoire${v > 1 ? "s" : ""} et ${d} défaite${d > 1 ? "s" : ""}.` + (nx ? ` Prochain match : ${nx[3] === c1 ? "contre" : "chez"} ${n}, le ${dt(nx[0])} à ${nx[1]}.` : ""), "equipe.html?team=" + encodeURIComponent(c1),
        `<img class="ph" src="equipes/${encodeURIComponent(c1)}.jpg" alt="" onerror="this.outerHTML='${logos(logoB(c1)).replace(/'/g, "&#39;").replace(/"/g, "&quot;")}'">`,
        `<p>Série en cours : ${s} ${sv ? "victoire" : "défaite"}${s > 1 ? "s" : ""} de suite.</p>` + (CLUBS[c1].coach ? `<p>Entraîneur : ${e(CLUBS[c1].coach)}. Salle : ${e(CLUBS[c1].salle)}.</p>` : "") + club("Betclic Élite", c1)); }

    // plus gros écart des 7 derniers jours, par ligue
    const lim = new Date(Date.now() - 7 * 864e5), l7 = lim.getFullYear() + "-" + pad(lim.getMonth() + 1) + "-" + pad(lim.getDate());
    ["Betclic Élite", ...Object.values(LIGUES).filter(l => l.nom).map(l => l.nom)].forEach(lg => {
      const m = F.filter(x => x[2] === lg && x[0] >= l7 && x[4] !== x[5]).sort((x, y) => ecart(y) - ecart(x))[0]; if (!m) return;
      const [w, l] = gagnant(m);
      A("ecart-" + lg, lg, `${w} s’impose largement`, `${w} l’emporte ${Math.max(m[4], m[5])} à ${Math.min(m[4], m[5])} face à ${l} le ${dt(m[0])}, soit ${ecart(m)} points d’écart, le plus gros écart de la semaine en ${lg}.`, m[7], scoreImg(m, w, l, w === m[3] ? m[8] : m[9], w === m[3] ? m[9] : m[8]),
        `<p>${e(w)} occupe la ${rang[lg + "|" + w] || "?"}e place, ${e(l)} la ${rang[lg + "|" + l] || "?"}e.</p>` + club(lg, w) + club(lg, l)); });

    // le match à suivre (Betclic Élite)
    const pr = TOUS().filter(m => m[2] === "Betclic Élite" && m[4] === null).sort((x, y) => (x[0] + x[1]).localeCompare(y[0] + y[1]))[0];
    if (pr) { const [d, h, lg, a, , , b, u, la, lb] = pr, ra = rang[lg + "|" + a], rb = rang[lg + "|" + b];
      A("suivre-elite", lg, `À suivre : ${a} – ${b}`, `${a} (${ra}e) reçoit ${b} (${rb}e) le ${dt(d)} à ${h}${CLUBS[a] && CLUBS[a].salle ? ", à " + CLUBS[a].salle : ""}.`, u, logos(la, lb),
        `<p>Diffusion : ${typeof BC === "function" ? BC(window.FR ? dt(d).replace(/^(\d\d)\/(\d\d)\/\d{4}/, "$1/$2") : "") : "à confirmer"}. À confirmer auprès de la ligue.</p>` + club(lg, a) + club(lg, b)); }

    // autres ligues : meilleur marqueur, leader, plus longue série
    Object.entries(LIGUES).forEach(([k, l]) => {
      if (k[0] === "_") return;
      const js = l.joueurs.filter(x => (x[9] || 0) >= 5 || x[9] === undefined).sort((x, y) => y[5] - x[5]), j = js[0], r = Object.values(l.classement)[0][0];
      if (j) A("marq-" + k, l.nom, `${j[0]} domine les marqueurs`, `${j[0]} (${j[3]}) tourne à ${vir(j[5])} points, ${vir(j[6])} rebonds et ${vir(j[7])} passes décisives par match.${j[9] ? ` Matchs joués : ${j[9]}.` : ""} En tête du classement : ${r[1]} (${r[4]} V, ${r[5]} D).`, "ligue.html?l=" + k + "&p=joueur&n=" + encodeURIComponent(j[0]), photo((l.hd && l.hd[j[0]]) || j[8], j[0], 1),
        `<p>${j[2] ? "Taille : " + e(j[2]) + ". " : ""}${j[4] ? "Poste ou nationalité : " + e(j[4]) + "." : ""}</p><h3>Les meilleurs marqueurs de la ligue</h3><ol>${js.slice(0, 5).map(x => `<li>${e(x[0])} (${e(x[3])}), ${vir(x[5])} points</li>`).join("")}</ol>` + club(l.nom, j[3]));
      // plus longue série en cours
      const eq = Object.values(l.classement).flat().map(x => x[1]).map(c => [c, ...serie(l.nom, c)]).sort((x, y) => y[1] - x[1])[0];
      if (eq && eq[1] >= 4) A("serie-" + k, l.nom, `${eq[0]} sur une série`, `${eq[0]} reste sur ${eq[1]} ${eq[2] ? "victoires" : "défaites"} de suite en ${l.nom}.`, "ligue.html?l=" + k + "&p=club&c=" + encodeURIComponent(eq[0]), serieImg(l.logos[eq[0]], eq[1], eq[2], l.nom), club(l.nom, eq[0]));
    });
    // série en cours en Betclic Élite
    const eb = Object.keys(CLUBS).map(c => [c, ...serie("Betclic Élite", c)]).sort((x, y) => y[1] - x[1])[0];
    if (eb && eb[1] >= 3) A("serie-elite", "Betclic Élite", `${eb[0]} sur une série`, `${eb[0]} reste sur ${eb[1]} ${eb[2] ? "victoires" : "défaites"} de suite en Betclic Élite.`, "equipe.html?team=" + encodeURIComponent(eb[0]), serieImg(logoB(eb[0]), eb[1], eb[2], "Betclic Élite"), club("Betclic Élite", eb[0]));
    return out;
  };
  window.CARTE = a => `<article class="art"><a href="article.html?id=${encodeURIComponent(a.id)}"><div class="im">${a.img}</div><small><b>${e(a.lg)}</b></small><h4>${e(a.titre)}</h4><p>${e(a.texte)}</p></a></article>`;

  // archives : un récapitulatif par journée de matchs (les 14 derniers jours)
  window.ARCHIVES = () => {
    const par = {}; faits().forEach(m => (par[m[0]] = par[m[0]] || []).push(m));
    return Object.keys(par).sort().reverse().slice(0, 14).map(d => { const ms = par[d], g = ms.slice().sort((x, y) => ecart(y) - ecart(x))[0], [w, l] = gagnant(g);
      return `<section><h3>${dt(d)}</h3><p>${ms.length} match${ms.length > 1 ? "s" : ""} joué${ms.length > 1 ? "s" : ""}. Le plus gros écart : ${e(w)} bat ${e(l)} ${Math.max(g[4], g[5])}-${Math.min(g[4], g[5])} (${e(g[2])}).</p><ul>${ms.map(li).join("")}</ul></section>`; }).join("");
  };
})();
