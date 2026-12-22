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
// liens « où regarder » d'un match de ligue : m[7] = un ou plusieurs liens (séparés par un espace), m[8] = statistiques en direct
window.SOC = { yt: YT, fb: '<img class="yt" src="logos/reseaux/facebook.svg" alt="Facebook">', ig: '<img class="yt" src="logos/reseaux/instagram.svg" alt="Instagram">' };
window.SOC.x = '<img class="yt" src="logos/reseaux/x.svg" alt="X">'; window.SOC.tt = '<img class="yt" src="logos/reseaux/tiktok.svg" alt="TikTok">';
// bloc « coordonnées et réseaux » d'un club : f = {adresse, tel, mail, url (site du club), fiche (page de la ligue), billetterie, staff, yt, fb, ig, x, tt} ; seul ce qui existe est affiché
// fond d'écran d'une page de club : son logo, très discret
window.FOND = u => { if (!u) return; let b = document.getElementById("bgl"); if (!b) { b = document.createElement("div"); b.id = "bgl"; document.body.prepend(b); } b.style.backgroundImage = `url("${String(u).replace(/"/g, "%22")}")`; };
window.FICHE = f => {
  const e = x => String(x).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c])), lk = (u, t) => `<a href="${e(u)}" target="_blank" rel="noopener">${t}</a>`;
  const net = [["yt", "YouTube"], ["fb", "Facebook"], ["ig", "Instagram"], ["x", "X"], ["tt", "TikTok"]].filter(([c]) => f[c]).map(([c, t]) => lk(f[c], SOC[c] + t)).join(" ");
  const rows = [f.adresse ? ["Adresse", `${e(f.adresse)} <small>${lk("https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(f.adresse), "voir sur Google Maps")}</small>`] : null,
    f.tel ? ["Téléphone", `<a href="tel:${e(f.tel.replace(/\s/g, ""))}">${e(f.tel)}</a>`] : null,
    f.mail ? ["Courriel", `<a href="mailto:${e(f.mail)}">${e(f.mail)}</a>`] : null,
    f.url ? ["Site du club", lk(f.url, e(f.url.replace(/^https?:\/\/(www\.)?|\/$/g, "")))] : null,
    f.fiche ? ["Fiche officielle", lk(f.fiche, "Page du club sur le site de la ligue")] : null,
    f.billetterie ? ["Billetterie", lk(f.billetterie, "Acheter une place")] : null,
    net ? ["Réseaux", net] : null,
    f.staff && f.staff.length ? ["Staff et dirigeants", f.staff.map(s => e(s[0]) + " <small>" + e(s[1]) + "</small>").join("<br>")] : null].filter(Boolean);
  return rows.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join("") || "<dt>Informations</dt><dd>Coordonnées non publiées par le club.</dd>";
};
window.DIF = (m, ok, club) => {
  const nom = u => /lnb\.tv/.test(u) ? "LNB TV" : /dazn/.test(u) ? "DAZN" : /bfmtv\.com\/([^/]+)/.test(u) ? "BFM " + ({ "cote-d-azur": "Côte d’Azur", "grand-lille": "Grand Lille", "grand-littoral": "Grand Littoral", alsace: "Alsace", marseille: "Marseille", normandie: "Normandie", var: "Var" })[u.match(/bfmtv\.com\/([^/]+)/)[1]] || "régionale" : /youtube/.test(u) ? "YouTube" : "le site de diffusion";
  const l = (m[7] || "").split(" ").filter(Boolean).map(u => `<a href="${u}" target="_blank" rel="noopener">${/youtube/.test(u) ? YT + " " : ""}${ok ? "Revoir" : "Regarder"} sur ${nom(u)}</a>`).join("");
  // pas de lien pour ce match : réseaux du club qui reçoit (chaîne YouTube, Facebook, Instagram), s'ils sont connus
  const r = !l && club ? [["yt", YT + " Chaîne YouTube du club"], ["fb", SOC.fb + "Facebook du club"], ["ig", SOC.ig + "Instagram du club"]].filter(([c]) => club[c]).map(([c, t]) => `<a href="${club[c]}" target="_blank" rel="noopener">${t}</a>`).join("") : "";
  return l || r || m[8] ? `<span class="dif">${l}${r}${m[8] ? `<a href="${m[8]}" target="_blank" rel="noopener">Statistiques en direct</a>` : ""}</span>` : "";
};
window.BC = d => `<span class="bc"><a href="https://www.dazn.com/fr-FR/home" target="_blank" rel="noopener" title="Voir sur DAZN"><img src="logos/diffuseurs/dazn.svg" alt="DAZN"></a>${/^dim\. .* 19:00$/.test(d) ? `<a href="https://www.lequipe.fr/tv/" target="_blank" rel="noopener" title="Voir sur La Chaîne L'Équipe"><img src="logos/diffuseurs/lequipe.png" alt="La Chaîne L'Équipe"></a><em>en clair</em>` : ""}</span>`;
(function () {
  const d = document, h = d.head, root = d.documentElement;
  if (!d.querySelector('link[href="site.css"]')) h.insertAdjacentHTML("beforeend", '<link rel="stylesheet" href="site.css">');
  h.insertAdjacentHTML("beforeend", '<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Saira+Condensed:wght@800&family=Albert+Sans:wght@400;500&family=JetBrains+Mono:wght@500&display=swap" rel="stylesheet"><link rel="manifest" href="manifest.json"><meta name="theme-color" content="#0b1020">');
  const saved = localStorage.getItem("theme");
  root.classList.toggle("dark", saved ? saved === "dark" : matchMedia("(prefers-color-scheme: dark)").matches);
  let P = [["elite.html", "Accueil"], ["calendrier.html", "Calendrier"], ["live.html", "Direct"], ["diffusion.html", "Diffusion"], ["resultats.html", "Résultats"], ["classement.html", "Classement"], ["joueurs.html", "Joueurs"], ["clubs.html", "Clubs"], ["recherche.html", "Recherche"]];
  let M = [["stats.html", "Statistiques"], ["comparer.html", "Comparer"], ["favoris.html", "Favoris"]];
  const L = P.concat(M, [["archives.html", "Archives"], ["statut.html", "État des données"]]);
  let here = location.pathname.split("/").pop() || "index.html";
  if (here === "index.html") { here = ""; P = [["calendrier.html", "Calendrier"]]; M = []; } // accueil du site : pas d'onglets de section
  if (here === "ligue.html") { // page d'une autre ligue : ses propres onglets
    const k = new URLSearchParams(location.search).get("l") || "nm1", p = new URLSearchParams(location.search).get("p") || "accueil";
    P = [["accueil", "Accueil"], ["calendrier", "Calendrier"], ["classement", "Classement"]].concat(/^eur/.test(k) ? [] : [["joueurs", "Joueurs"]], [["equipes", "Clubs"]]).map(([x, t]) => [`ligue.html?l=${k}&p=${x}`, t]).concat([["recherche.html", "Recherche"]]);
    M = []; here = `ligue.html?l=${k}&p=${p}`;
  }
  const comp = here.startsWith("ligue.html") ? (new URLSearchParams(location.search).get("l") || "nm1") : here === "" ? "" : "elite";
  const nav = d.createElement("div"); nav.id = "nav";
  const A = ([u, t]) => `<a href="${u}"${u === here ? " aria-current=page" : ""}>${t}</a>`;
  nav.innerHTML = `<div class="comps"><a class="lnb l" href="https://lnb.fr" target="_blank" rel="noopener" title="Site de la LNB"><img src="logos/lnb.png" alt="LNB"></a>${here === "" ? `<b class="ah">Accueil</b>` : `<a class="home" href="index.html">Retour à l’accueil</a>`}${[["elite", "elite.html", "Betclic Élite"], ["elite2", "ligue.html?l=elite2", "Élite 2"], ["nm1", "ligue.html?l=nm1", "NM1"], ["wonderligue", "ligue.html?l=wonderligue", "Wonderligue"]].map(([k, u, t]) => `<a href="${u}" data-k="${k}"${k === comp ? " aria-current=true" : ""}>${LOGO_LIGUE[k] ? `<img src="${LOGO_LIGUE[k]}" alt="">` : ""}${t}</a>` ).join("")}<a class="lnb" href="https://lnb.fr" target="_blank" rel="noopener" title="Site de la LNB"><img src="logos/lnb.png" alt="LNB"></a></div><div class="tabs">` + P.map(A).join("") + (M.length ? `<details${M.some(m => m[0] === here) ? ' class="cur"' : ""}><summary>Plus</summary><div>${M.map(A).join("")}</div></details>` : "") + `</div>` + `<form class="sr" action="recherche.html"><input name="q" type="search" list="sg" autocomplete="off" placeholder="Joueur, coach, club" aria-label="Rechercher un joueur, un coach, un club"><datalist id="sg"></datalist><button class="lp" type="submit" aria-label="Lancer la recherche"><svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="8.5" cy="8.5" r="5.5"/><path d="M13 13l5 5"/></svg></button></form><button id="tg" type="button"></button>`;
  d.addEventListener("click", e => { nav.querySelectorAll("details").forEach(x => { if (!x.contains(e.target)) x.open = false; }); });
  d.body.prepend(nav);
  const cur = nav.querySelector(".comps > a[aria-current]"); if (cur) nav.querySelector(".comps").scrollLeft = cur.offsetLeft - 16; // mobile : l'onglet actif reste visible
  const lab = () => d.getElementById("tg").textContent = root.classList.contains("dark") ? "Mode clair" : "Mode sombre";
  lab();
  d.getElementById("tg").onclick = () => { localStorage.setItem("theme", root.classList.toggle("dark") ? "dark" : "light"); lab(); };
  const f = d.createElement("footer"); f.className = "site";
  f.innerHTML = `<div class="in"><div class="mark"><img src="logos/betclic.png" alt="Betclic"><img class="inetum" src="logos/inetum.svg" alt="Inetum"></div><nav>${L.map(([u, t]) => `<a href="${u}">${t}</a>`).join("")}<a href="#" id="sh">Partager cette page</a></nav><small>Site indépendant, non affilié à la LNB. Données mises à jour le <span id="ft-mj"></span>. Logos, photos et marques : propriété de leurs ayants droit, usage personnel.</small></div>`;
  d.body.append(f);
  // suggestions de recherche : les données sont chargées au premier clic dans le champ
  const sr = d.querySelector("#nav form.sr input");
  sr.addEventListener("focus", async () => {
    if (sr.dataset.ok) return; sr.dataset.ok = 1;
    const load = u => new Promise(r => { const s = d.createElement("script"); s.src = u; s.onload = s.onerror = r; d.head.append(s); });
    if (typeof CLUBS === "undefined") await load("data.js"); if (typeof STATS === "undefined") await load("stats.js"); if (typeof LIGUES === "undefined") await load("ligues.js");
    const noms = new Set();
    if (typeof CLUBS !== "undefined") Object.keys(CLUBS).forEach(c => noms.add(c));
    if (typeof STATS !== "undefined") Object.values(STATS).forEach(x => noms.add(x.n));
    if (typeof LIGUES !== "undefined") Object.values(LIGUES).forEach(l => l.classement && (Object.values(l.classement).flat().forEach(r => noms.add(r[1])), l.joueurs.forEach(j => noms.add(j[0]))));
    d.getElementById("sg").replaceChildren(...[...noms].sort().map(v => { const o = d.createElement("option"); o.value = v; return o; }));
  });
  d.getElementById("sh").onclick = e => { e.preventDefault(); const t = d.title, u = location.href, a = e.target;
    navigator.share ? navigator.share({ title: t, url: u }).catch(() => {}) : navigator.clipboard.writeText(u).then(() => { a.textContent = "Lien copié"; setTimeout(() => a.textContent = "Partager cette page", 2000); }); };
  // FORME(matchs, club, n) : pastilles V/D des n derniers résultats ; matchs = [date, heure, journée, domicile, score dom., score ext., extérieur]
  window.FORME = (ms, c, k = 5) => ms.filter(m => m[4] !== null && (m[3] === c || m[6] === c)).slice(-k).map(m => { const w = (m[3] === c) === (m[4] > m[5]); return `<span class="f${w ? "" : " d"}" title="${m[3]} ${m[4]}-${m[5]} ${m[6]}">${w ? "V" : "D"}</span>`; }).join("");
  // ICS("titre", "AAAA-MM-JJ", "hh:mm", "lieu") : fichier .ics à ouvrir dans l'agenda du téléphone
  window.ICS = (t, j, h, lieu) => { const s = new Date(j + "T" + h), z = x => x.getFullYear() + String(x.getMonth() + 1).padStart(2, "0") + String(x.getDate()).padStart(2, "0") + "T" + String(x.getHours()).padStart(2, "0") + String(x.getMinutes()).padStart(2, "0") + "00", e = new Date(+s + 72e5);
    const a = document.createElement("a"); a.download = "match.ics"; a.href = URL.createObjectURL(new Blob(["BEGIN:VCALENDAR\r\nVERSION:2.0\r\nBEGIN:VEVENT\r\nUID:" + z(s) + t.length + "@probasket\r\nDTSTAMP:" + z(new Date()) + "\r\nDTSTART:" + z(s) + "\r\nDTEND:" + z(e) + "\r\nSUMMARY:" + t + "\r\nLOCATION:" + (lieu || "") + "\r\nBEGIN:VALARM\r\nTRIGGER:-PT30M\r\nACTION:DISPLAY\r\nDESCRIPTION:" + t + " dans 30 minutes\r\nEND:VALARM\r\nEND:VEVENT\r\nEND:VCALENDAR\r\n"], { type: "text/calendar" })); a.click(); };
  d.getElementById("ft-mj").textContent = typeof LAST_UPDATE === "undefined" ? "—" : LAST_UPDATE;
  // transition de page : un rideau rouge (liseré bleu) balaie l'écran quand on change d'onglet
  const w = d.createElement("div"); w.id = "wipe"; d.body.append(w);
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  // contenu du rideau : logo de la ligue (grand si on change de ligue) et nom de l'onglet d'arrivée
  const show = o => { w.replaceChildren(); w.dataset.l = o.l || ""; if (o.l && LOGO_LIGUE[o.l]) { const im = new Image(); im.alt = ""; im.src = LOGO_LIGUE[o.l]; if (!o.t) im.className = "big"; w.append(im); } if (o.t) { const b = d.createElement("b"); b.textContent = o.t; w.append(b); } };
  const ws = sessionStorage.getItem("wipe");
  if (ws && !reduce) {
    sessionStorage.removeItem("wipe"); w.style.transition = "none"; w.classList.add("cover");
    let o = {}; try { o = JSON.parse(ws) || {}; } catch (e) {} show(o);
    void w.offsetWidth; setTimeout(() => { w.style.transition = ""; w.classList.remove("cover"); w.classList.add("out"); }, o.l || o.t ? 450 : 40);
  }
  addEventListener("pageshow", e => { if (e.persisted) { w.className = ""; sessionStorage.removeItem("wipe"); } });
  d.addEventListener("click", e => {
    const a = e.target.closest("#nav a, footer.site a"); if (!a || reduce || e.metaKey || e.ctrlKey || e.shiftKey || a.target || a.origin !== location.origin || a.pathname === location.pathname && a.search === location.search) return;
    e.preventDefault();
    // changement de ligue : grand logo de la ligue d'arrivée ; changement d'onglet : son nom ; l'accueil : « Accueil »
    const ligue = a.closest(".comps, .tuiles") && !a.classList.contains("home") ? (a.pathname.endsWith("ligue.html") ? new URLSearchParams(a.search).get("l") : "elite") : "";
    const o = ligue && ligue !== comp ? { l: ligue } : a.classList.contains("home") ? { t: "Accueil" } : { l: ligue || comp, t: a.textContent.trim() };
    sessionStorage.setItem("wipe", JSON.stringify(o)); w.className = "cover"; show(o); setTimeout(() => location.href = a.href, 650);
  });
  // hors ligne : on le dit, les données affichées sont celles du dernier passage
  const hl = d.createElement("p"); hl.id = "hl"; hl.setAttribute("role", "status"); hl.textContent = "Vous êtes hors ligne : les données affichées datent de votre dernière visite."; hl.hidden = navigator.onLine; d.body.prepend(hl);
  addEventListener("offline", () => hl.hidden = false); addEventListener("online", () => hl.hidden = true);
  if ("serviceWorker" in navigator && location.protocol.startsWith("http")) navigator.serviceWorker.register("sw.js");
})();
