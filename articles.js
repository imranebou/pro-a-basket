// Articles du jour : textes générés à partir des seules données du site (aucun fait inventé).
window.ARTICLES = () => {
  const e = x => String(x).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const num = x => parseFloat(String(x).replace(",", ".")) || 0, vir = x => String(x).replace(".", ",");
  const logo = t => LOGOS[t] ? "logos/" + LOGOS[t] : "";
  const out = [];
  const A = (lg, titre, texte, url, img) => out.push(`<article class="art"><a href="${url}"><div class="im">${img}</div><small><b>${e(lg)}</b></small><h4>${e(titre)}</h4><p>${e(texte)}</p></a></article>`);
  const photo = (u, nom, pt) => u ? `<img class="ph${pt ? " pt" : ""}" src="${e(u)}" alt="${e(nom)}" onerror="this.remove()">` : "";
  const logos = (...ls) => `<div class="lg">${ls.filter(Boolean).map(u => `<img src="${e(u)}" alt="">`).join("")}</div>`;

  // Betclic Élite : meilleur marqueur
  const [bk, bp] = Object.entries(STATS).sort((x, y) => num(y[1].v[1]) - num(x[1].v[1]))[0] || [];
  if (bp) A("Betclic Élite", `${bp.n} en tête des marqueurs`, `${bp.n} (${bp.t}) est le meilleur marqueur de la Betclic Élite : ${bp.v[1]} points, ${bp.v[2]} rebonds et ${bp.v[3]} passes décisives de moyenne en ${bp.v[0]} matchs.`, "joueur.html?p=" + bk, photo(PHOTOS[bk], bp.n));

  // Betclic Élite : le leader
  const c1 = Object.keys(CLUBS).find(c => CLUBS[c].rank === 1);
  if (c1) {
    let v = 0, d = 0; MATCHS.forEach(m => { if (m[2] === c1) m[3] > m[4] ? v++ : d++; else if (m[5] === c1) m[4] > m[3] ? v++ : d++; });
    const nx = A_VENIR.find(m => m[2] === c1 || m[3] === c1), n = nx && (nx[2] === c1 ? nx[3] : nx[2]);
    A("Betclic Élite", `${c1} garde la tête`, `${c1} occupe la première place du classement avec ${v} victoire${v > 1 ? "s" : ""} et ${d} défaite${d > 1 ? "s" : ""}.` + (nx ? ` Prochain match : ${nx[2] === c1 ? "contre" : "chez"} ${n}, le ${FR(nx[1])}.` : ""), "equipe.html?team=" + encodeURIComponent(c1),
      `<img class="ph" src="equipes/${encodeURIComponent(c1)}.jpg" alt="" onerror="this.outerHTML='${logos(logo(c1)).replace(/'/g, "&#39;").replace(/"/g, "&quot;")}'">`);
  }

  // Betclic Élite : plus large victoire parmi les derniers matchs
  const fin = MATCHS.slice(-8).sort((x, y) => Math.abs(y[3] - y[4]) - Math.abs(x[3] - x[4]))[0];
  if (fin) { const g = fin[3] > fin[4], w = g ? fin[2] : fin[5], l = g ? fin[5] : fin[2];
    A("Betclic Élite", `${w} s’impose largement`, `${w} l’emporte ${Math.max(fin[3], fin[4])} à ${Math.min(fin[3], fin[4])} face à ${l} lors de la journée ${fin[0]}, soit ${Math.abs(fin[3] - fin[4])} points d’écart.`, "match.html?m=" + encodeURIComponent(fin[2] + "|" + fin[5]), logos(logo(w), logo(l))); }

  // Betclic Élite : le match à suivre
  const pr = A_VENIR[0];
  if (pr) { const [, d, a, b] = pr, ra = CLUBS[a] && CLUBS[a].rank, rb = CLUBS[b] && CLUBS[b].rank;
    A("Betclic Élite", `À suivre : ${a} – ${b}`, `${a} (${ra}e) reçoit ${b} (${rb}e) le ${FR(d)}, ${CLUBS[a].salle ? "à " + CLUBS[a].salle : "dans sa salle"}.`, "match.html?m=" + encodeURIComponent(a + "|" + b), logos(logo(a), logo(b))); }

  // autres ligues : meilleur marqueur et leader
  Object.entries(LIGUES).forEach(([k, l]) => {
    if (k[0] === "_") return;
    const j = l.joueurs.filter(x => (x[9] || 0) >= 5 || x[9] === undefined).sort((x, y) => y[5] - x[5])[0], r = Object.values(l.classement)[0][0];
    if (j) A(l.nom, `${j[0]} domine les marqueurs`, `${j[0]} (${j[3]}) tourne à ${vir(j[5])} points, ${vir(j[6])} rebonds et ${vir(j[7])} passes décisives par match.${j[9] ? ` Matchs joués : ${j[9]}.` : ""} En tête du classement : ${r[1]} (${r[4]} V, ${r[5]} D).`, "ligue.html?l=" + k + "&p=joueur&n=" + encodeURIComponent(j[0]), photo(j[8], j[0], 1));
  });
  return out.join("");
};
