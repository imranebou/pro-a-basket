// Chrome commun : menu, pied de page, mode sombre, PWA. Inclus en fin de <body>.
window.LOGO_LIGUE = { elite: "logos/ligue.svg", elite2: "logos/elite2.svg", nm1: "logos/nm1.png", wonderligue: "logos/wonderligue.svg" };
const MOIS_FR = ["janv", "févr", "mars", "avr", "mai", "juin", "juil", "août", "sept", "oct", "nov", "déc"];
// "dim. 27 déc. 19:00" -> "27/12/2026 19:00" (saison 2026-2027 : de juillet à décembre 2026, ensuite 2027)
window.FR = d => { const m = /(\d+)(?:er)?\s+(janv|févr|mars|avr|mai|juin|juil|août|sept|oct|nov|déc)/.exec(d); if (!m) return d; const mo = MOIS_FR.indexOf(m[2]) + 1, t = /(\d\d:\d\d)/.exec(d);
  return (/^vers le/.test(d) ? "vers le " : "") + m[1].padStart(2, "0") + "/" + String(mo).padStart(2, "0") + "/" + (mo >= 7 ? 2026 : 2027) + (t ? " " + t[1] : "") + (/horaire/.test(d) ? " (horaire à confirmer)" : ""); };
window.MAPURL = (salle, club) => "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(salle + " " + (club || ""));
window.MAPS = (salle, club) => `<a href="${MAPURL(salle, club)}" target="_blank" rel="noopener">${salle}</a> <small><a href="${MAPURL(salle, club)}" target="_blank" rel="noopener">voir sur Google Maps</a></small>`;
window.MAPLINK = (h) => `<a href="${MAPURL(CLUBS[h].salle, h)}" target="_blank" rel="noopener">${CLUBS[h].salle}, Google Maps</a>`;
window.YT = '<img class="yt" src="logos/diffuseurs/youtube.svg" alt="YouTube">';
window.BC = d => `<span class="bc"><a href="https://www.dazn.com/fr-FR/home" target="_blank" rel="noopener" title="Voir sur DAZN"><img src="logos/diffuseurs/dazn.svg" alt="DAZN"></a>${/^dim\. .* 19:00$/.test(d) ? `<a href="https://www.lequipe.fr/tv/" target="_blank" rel="noopener" title="Voir sur La Chaîne L'Équipe"><img src="logos/diffuseurs/lequipe.png" alt="La Chaîne L'Équipe"></a><em>en clair</em>` : ""}</span>`;
(function () {
  const d = document, h = d.head, root = d.documentElement;
  if (!d.querySelector('link[href="site.css"]')) h.insertAdjacentHTML("beforeend", '<link rel="stylesheet" href="site.css">');
  h.insertAdjacentHTML("beforeend", '<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Saira+Condensed:wght@800&family=Albert+Sans:wght@400;500&family=JetBrains+Mono:wght@500&display=swap" rel="stylesheet"><link rel="manifest" href="manifest.json"><meta name="theme-color" content="#0b1020">');
  const saved = localStorage.getItem("theme");
  root.classList.toggle("dark", saved ? saved === "dark" : matchMedia("(prefers-color-scheme: dark)").matches);
  let P = [["elite.html", "Accueil"], ["live.html", "Direct"], ["diffusion.html", "Diffusion"], ["resultats.html", "Résultats"], ["classement.html", "Classement"], ["joueurs.html", "Joueurs"], ["clubs.html", "Clubs"], ["recherche.html", "Recherche"]];
  let M = [["calendrier.html", "Calendrier"], ["stats.html", "Statistiques"], ["comparer.html", "Comparer"], ["favoris.html", "Favoris"]];
  const L = P.concat(M);
  let here = location.pathname.split("/").pop() || "index.html";
  if (here === "index.html") { here = ""; P = []; M = []; } // accueil du site : pas d'onglets de section
  if (here === "ligue.html") { // page d'une autre ligue : ses propres onglets
    const k = new URLSearchParams(location.search).get("l") || "nm1", p = new URLSearchParams(location.search).get("p") || "accueil";
    P = [["accueil", "Accueil"], ["calendrier", "Calendrier"], ["classement", "Classement"], ["joueurs", "Joueurs"], ["equipes", "Clubs"]].map(([x, t]) => [`ligue.html?l=${k}&p=${x}`, t]);
    M = []; here = `ligue.html?l=${k}&p=${p}`;
  }
  const comp = here.startsWith("ligue.html") ? (new URLSearchParams(location.search).get("l") || "nm1") : here === "" ? "" : "elite";
  const nav = d.createElement("div"); nav.id = "nav";
  const A = ([u, t]) => `<a href="${u}"${u === here ? " aria-current=page" : ""}>${t}</a>`;
  const ALL = [["elite.html", "Accueil"], ["live.html", "Direct"], ["diffusion.html", "Diffusion"], ["resultats.html", "Résultats"], ["calendrier.html", "Calendrier"], ["classement.html", "Classement"], ["joueurs.html", "Joueurs"], ["clubs.html", "Clubs"], ["stats.html", "Statistiques"], ["comparer.html", "Comparer"], ["recherche.html", "Recherche"], ["favoris.html", "Favoris"]];
  nav.innerHTML = `<div class="comps">${[["elite", "elite.html", "Betclic Élite"], ["elite2", "ligue.html?l=elite2", "Élite 2"], ["nm1", "ligue.html?l=nm1", "NM1"], ["wonderligue", "ligue.html?l=wonderligue", "Wonderligue"]].map(([k, u, t]) => `<a href="${u}"${k === comp ? " aria-current=true" : ""}><img src="${LOGO_LIGUE[k]}" alt="">${t}</a>` + (k === "elite" ? `<details class="lig"><summary aria-label="Menu de la Betclic Élite"></summary><div>${ALL.map(([u2, t2]) => `<a href="${u2}">${t2}</a>`).join("")}</div></details>` : "")).join("")}</div>` + P.map(A).join("") + (M.length ? `<details${M.some(m => m[0] === here) ? ' class="cur"' : ""}><summary>Plus</summary><div>${M.map(A).join("")}</div></details>` : "") + `<button id="tg" type="button"></button>`;
  d.addEventListener("click", e => { nav.querySelectorAll("details").forEach(x => { if (!x.contains(e.target)) x.open = false; }); });
  d.body.prepend(nav);
  const lab = () => d.getElementById("tg").textContent = root.classList.contains("dark") ? "Mode clair" : "Mode sombre";
  lab();
  d.getElementById("tg").onclick = () => { localStorage.setItem("theme", root.classList.toggle("dark") ? "dark" : "light"); lab(); };
  const f = d.createElement("footer"); f.className = "site";
  f.innerHTML = `<div class="in"><div class="mark"><img src="logos/ligue.svg" alt="Betclic Élite"></div><nav>${L.map(([u, t]) => `<a href="${u}">${t}</a>`).join("")}<a href="https://lnb.fr" target="_blank" rel="noopener">lnb.fr</a><a href="https://basketguru.fr" target="_blank" rel="noopener">basketguru.fr</a></nav><small>Site indépendant, non affilié à la LNB. Données : basketguru.fr (mise à jour <span id="ft-mj"></span>). Logos, photos et marques : propriété de leurs ayants droit, usage personnel.</small></div>`;
  d.body.append(f);
  d.getElementById("ft-mj").textContent = typeof LAST_UPDATE === "undefined" ? "—" : LAST_UPDATE;
  // transition de page : un rideau rouge (liseré bleu) balaie l'écran quand on change d'onglet
  const w = d.createElement("div"); w.id = "wipe"; d.body.append(w);
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (sessionStorage.getItem("wipe") && !reduce) {
    sessionStorage.removeItem("wipe"); w.style.transition = "none"; w.classList.add("cover");
    void w.offsetWidth; setTimeout(() => { w.style.transition = ""; w.classList.remove("cover"); w.classList.add("out"); }, 40);
  }
  addEventListener("pageshow", e => { if (e.persisted) { w.className = ""; sessionStorage.removeItem("wipe"); } });
  d.addEventListener("click", e => {
    const a = e.target.closest("#nav a, footer.site a"); if (!a || reduce || e.metaKey || e.ctrlKey || e.shiftKey || a.target || a.origin !== location.origin || a.pathname === location.pathname && a.search === location.search) return;
    e.preventDefault(); sessionStorage.setItem("wipe", "1"); w.className = "cover"; setTimeout(() => location.href = a.href, 380);
  });
  if ("serviceWorker" in navigator && location.protocol.startsWith("http")) navigator.serviceWorker.register("sw.js");
})();
