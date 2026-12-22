// animation « les meilleurs marqueurs tirent au panier » pour la page d'accueil d'une ligue.
// STAGE(zone, [{n, txt, img}]) : insère le décor dans `zone` et lance l'animation (même décor que elite.html).
window.STAGE = (zone, shooters) => {
  const $ = id => zone.querySelector("#" + id);
  if (!shooters.length) return;
  zone.innerHTML = `    <div class="stage" id="stage" aria-label="Les meilleurs marqueurs de la saison à l'entraînement au tir">
      <div class="tag" id="tag"><b></b><span></span></div>
      <svg class="court" id="hoop" viewBox="0 0 600 520" preserveAspectRatio="xMaxYMin meet" fill="none" stroke="currentColor" stroke-width="3" aria-hidden="true">
        <rect x="470" y="70" width="96" height="70" rx="2"/><rect x="498" y="104" width="40" height="30" rx="1" stroke-width="2"/><line x1="518" y1="140" x2="518" y2="150"/>
        <g class="ring" id="ring"><ellipse cx="518" cy="156" rx="30" ry="7" stroke="var(--color-accent)" stroke-width="5"/><path d="M488 158l10 46M504 160l5 48M518 163v50M532 160l-5 48M548 158l-10 46M494 182h48M500 202h36" stroke-width="2"/></g>
        <line x1="518" y1="150" x2="518" y2="156" stroke-width="0"/>
      </svg>
      <svg class="ball" id="ball" viewBox="0 0 28 28" aria-hidden="true"><circle cx="14" cy="14" r="13" fill="var(--color-ball)"/><path d="M14 1v26M1 14h26M4 5c6 5 6 13 0 18M24 5c-6 5-6 13 0 18" stroke="var(--color-ball-seam)" stroke-width="1.6" fill="none"/></svg>
    </div>
`;
  const stage = $("stage"), ball = $("ball"), tag = $("tag"), ring = $("ring");
  if (!shooters.length) { stage.remove(); return; }
  const imgs = shooters.map((x, i) => { const im = new Image(); im.className = "pl"; im.alt = ""; im.src = x.img; im.style.left = (2 + i * 24) + "%"; stage.prepend(im); return im; });
  const show = i => { imgs.forEach((m, j) => m.classList.toggle("on", j === i)); const x = shooters[i]; tag.querySelector("b").textContent = x.n; tag.querySelector("span").textContent = x.txt;
    const r = imgs[i].getBoundingClientRect(), s = stage.getBoundingClientRect(); tag.style.transform = `translate(${Math.max(0, r.left - s.left)}px, ${Math.max(0, r.top - s.top - 58)}px)`; };
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let i = 0;
  const shoot = () => {
    const s = stage.getBoundingClientRect(), r = imgs[i].getBoundingClientRect(), rim = ring.getBoundingClientRect();
    if (!r.width) { setTimeout(shoot, 300); return; }
    show(i);
    const x0 = r.left - s.left + r.width * .72, y0 = r.top - s.top + r.height * .12, x1 = rim.left - s.left + rim.width / 2 - 14, y1 = rim.top - s.top + 4 - 14, up = 150 + Math.abs(y1 - y0) * .2;
    const k = []; for (let t = 0; t <= 1.001; t += 1 / 28) k.push({ transform: `translate(${x0 + (x1 - x0) * t}px, ${y0 + (y1 - y0) * t - 4 * up * t * (1 - t)}px) rotate(${t * 540}deg)`, opacity: 1 });
    ball.animate(k, { duration: 1300, easing: "linear", fill: "forwards" }).onfinish = () => {
      ring.classList.remove("swish"); void ring.getBoundingClientRect(); ring.classList.add("swish");
      ball.animate([{ transform: `translate(${x1}px, ${y1}px)`, opacity: 1 }, { transform: `translate(${x1}px, ${y1 + 90}px)`, opacity: 0 }], { duration: 450, easing: "ease-in", fill: "forwards" });
      i = (i + 1) % shooters.length; setTimeout(shoot, 1100);
    };
  };
  imgs[imgs.length - 1].addEventListener("load", () => { show(0); if (!reduce) setTimeout(shoot, 600); });
  if (imgs[imgs.length - 1].complete) { show(0); if (!reduce) setTimeout(shoot, 600); }
  if (reduce) ball.style.display = "none";
};
