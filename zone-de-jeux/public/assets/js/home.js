/* Page d'accueil : hero, scroll horizontal, offres, catalogue */
(function () {
  const A = ZJ.animate, svg = ZJ.svg;

  /* ---------- Hero : pile de cartes interactive ---------- */
  const featured = ["hogwarts", "elden", "cyberpunk", "rdr2", "forza"].map(byId);
  const stack = $("#stack"), ambient = $("#ambient"), dots = $("#stackDots");
  const n = featured.length;
  stack.innerHTML = featured.map(g => `
    <article class="stack-card" data-id="${g.id}">
      <img src="${cover(g)}" alt="${g.title}">
      <span class="pill tag">${g.cat}</span>
      <div class="meta">
        <h3>${g.title}</h3>
        <div class="row"><div class="price${g.oldPrice ? " promo" : ""}"><strong>${fmt(g.price)}</strong>${g.oldPrice ? `<s>${fmt(g.oldPrice)}</s>` : ""}</div>
        <a class="go" href="game.html?id=${g.id}" aria-label="Voir ${g.title}">${svg("arrow")}</a></div>
      </div>
    </article>`).join("");
  ambient.innerHTML = featured.map(g => `<img src="${shot(g)}" alt="">`).join("");
  dots.innerHTML = featured.map((g, i) => `<button aria-label="${g.title}" data-i="${i}"><i></i></button>`).join("");
  const cards = $$(".stack-card", stack), amb = $$("img", ambient), dotEls = $$("button", dots);
  let active = 0, timer = null;

  function place() {
    cards.forEach((c, i) => {
      let d = i - active; if (d > n / 2) d -= n; if (d < -n / 2) d += n;
      const a = Math.abs(d);
      c.style.transform = `translate3d(${d * 118}px, ${a * 14}px, ${-a * 140}px) rotateY(${-d * 16}deg) rotateZ(${d * 3}deg) scale(${1 - a * 0.06})`;
      c.style.opacity = a > 2 ? 0 : 1 - a * 0.22;
      c.style.zIndex = 10 - a;
      c.style.filter = a ? `brightness(${1 - a * 0.22})` : "none";
      c.style.pointerEvents = a > 2 ? "none" : "auto";
      c.classList.toggle("front", d === 0);
    });
    amb.forEach((im, i) => im.classList.toggle("on", i === active));
    dotEls.forEach((b, i) => b.classList.toggle("on", i === active));
    restartTimer();
  }
  function go(i) { active = (i + n) % n; place(); }
  function restartTimer() {
    clearTimeout(timer);
    const bar = $(".on i", dots);
    if (A) { gsap.killTweensOf(dotEls.map(b => b.firstChild)); gsap.set(dotEls.map(b => b.firstChild), { scaleX: 0 }); }
    if (A && bar) gsap.to(bar, { scaleX: 1, duration: 5.5, ease: "none" });
    timer = setTimeout(() => go(active + 1), 5500);
  }
  cards.forEach((c, i) => c.addEventListener("click", e => { if (i !== active) { e.preventDefault(); go(i); } }));
  dotEls.forEach((b, i) => b.addEventListener("click", () => go(i)));
  const hero = $(".hero");
  hero.addEventListener("pointerenter", () => clearTimeout(timer));
  hero.addEventListener("pointerleave", restartTimer);
  place();

  ZJ.onReady(() => {
    $$("[data-count]").forEach(el => {
      const end = +el.dataset.count;
      if (!A) return (el.textContent = end);
      const o = { v: 0 };
      gsap.to(o, { v: end, duration: 2, delay: .6, ease: "power2.out", onUpdate: () => (el.textContent = Math.round(o.v)) });
    });
    if (!A) return;
    const tl = gsap.timeline({ defaults: { ease: "power4.out" } });
    tl.from(".hero-title .ln > span", { yPercent: 115, duration: 1.2, stagger: .12 })
      .from(".hero-kicker, .hero-desc, .hero-cta, .hero-metrics", { opacity: 0, y: 30, duration: 1, stagger: .1 }, "-=.9")
      .from(".stack-wrap", { y: 140, opacity: 0, duration: 1.4, ease: "power3.out" }, "-=1.2")
      .from(".stack-ui, .hero-foot", { opacity: 0, duration: 1 }, "-=.6");
    // Parallax du hero
    gsap.to(".hero-space", { yPercent: 14, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
    gsap.to(".hero-grid", { yPercent: -8, opacity: .25, ease: "none", scrollTrigger: { trigger: ".hero", start: "40% top", end: "bottom top", scrub: true } });
    // Parallaxe souris sur la pile
    if (matchMedia("(hover:hover) and (pointer:fine)").matches) {
      const rx = gsap.quickTo(stack, "rotationX", { duration: .8, ease: "power3" }), ry = gsap.quickTo(stack, "rotationY", { duration: .8, ease: "power3" });
      hero.addEventListener("pointermove", e => { ry((e.clientX / innerWidth - .5) * 10); rx((.5 - e.clientY / innerHeight) * 6); });
    }
  });

  /* ---------- Marquee ---------- */
  if (A) {
    gsap.to(".marquee-row.a", { xPercent: -25, ease: "none", scrollTrigger: { trigger: ".marquee", start: "top bottom", end: "bottom top", scrub: .6 } });
    gsap.fromTo(".marquee-row.b", { xPercent: -25 }, { xPercent: 0, ease: "none", scrollTrigger: { trigger: ".marquee", start: "top bottom", end: "bottom top", scrub: .6 } });
  }

  /* ---------- Tendances : scroll horizontal épinglé ---------- */
  const trendIds = ["elden", "rdr2", "cyberpunk", "horror", "forza"];
  const track = $("#trendTrack");
  track.innerHTML = trendIds.map((id, i) => {
    const g = byId(id);
    return `<a class="trend-card" href="game.html?id=${g.id}">
      <div class="trend-media"><img src="${shot(g)}" alt="${g.title}" loading="lazy"><span class="trend-num">0${i + 1}</span>
        <div class="trend-info"><small>${g.cat} · ${g.platforms[0]}</small><h3>${g.title}</h3>
          <div class="row"><span class="price"><strong>${fmt(g.price)}</strong></span><span class="btn btn-ghost" style="--h:42px;padding:0 1.1rem;font-size:.82rem">Découvrir ${svg("up")}</span></div></div>
      </div></a>`;
  }).join("");
  if (A) {
    gsap.matchMedia().add("(min-width: 901px)", () => {
        const dist = () => Math.max(0, track.scrollWidth - innerWidth + 40);
        const tween = gsap.to(track, { x: () => -dist(), ease: "none" });
        ScrollTrigger.create({
          animation: tween, trigger: ".trend", start: "top top", end: () => "+=" + dist(), pin: true, scrub: .8, invalidateOnRefresh: true,
          onUpdate: s => ($("#trendBar").style.transform = `scaleX(${s.progress})`)
        });
        $$(".trend-media img").forEach(im => gsap.fromTo(im, { xPercent: -8 }, { xPercent: 8, ease: "none", scrollTrigger: { trigger: im.closest(".trend-card"), containerAnimation: tween, start: "left right", end: "right left", scrub: true } }));
    });
  }

  /* ---------- Showcase : parallaxe ---------- */
  if (A) $$(".show-card img").forEach(im => gsap.fromTo(im, { yPercent: -5 }, { yPercent: 5, ease: "none", scrollTrigger: { trigger: im.parentElement, start: "top bottom", end: "bottom top", scrub: true } }));

  /* ---------- Offres ---------- */
  const deals = GAMES.filter(g => g.oldPrice).sort((a, b) => discount(b) - discount(a)).slice(0, 4);
  $("#dealList").innerHTML = deals.map(g => `
    <article class="deal" data-reveal>
      <a class="deal-media" href="game.html?id=${g.id}"><img src="${shot(g)}" alt="${g.title}" loading="lazy"><span class="deal-off">−${discount(g)}%</span></a>
      <div class="deal-body"><small>${g.genre}</small><h3>${g.title}</h3><p>${g.tagline}</p>
        <div class="row"><div class="price promo"><strong>${fmt(g.price)}</strong><s>${fmt(g.oldPrice)}</s></div>
        <button class="btn btn-primary" style="--h:48px" data-add="${g.id}">${svg("cart")} Ajouter</button></div></div>
    </article>`).join("");
  // Compte à rebours jusqu'à dimanche 23h59
  const end = new Date(); end.setDate(end.getDate() + ((7 - end.getDay()) % 7)); end.setHours(23, 59, 59, 0);
  const cd = { d: $("#cdD"), h: $("#cdH"), m: $("#cdM"), s: $("#cdS") };
  const tick = () => {
    let t = Math.max(0, end - Date.now()) / 1000;
    const p = v => String(Math.floor(v)).padStart(2, "0");
    cd.d.textContent = p(t / 86400); cd.h.textContent = p(t % 86400 / 3600); cd.m.textContent = p(t % 3600 / 60); cd.s.textContent = p(t % 60);
  };
  tick(); setInterval(tick, 1000);

  /* ---------- Catalogue : filtres + Flip ---------- */
  const grid = $("#gameGrid"), chips = $("#chips"), count = $("#count"), empty = $("#empty");
  grid.innerHTML = GAMES.map(cardHTML).join("");
  const cardEls = $$(".card", grid);
  chips.innerHTML = CATEGORIES.map((c, i) => `<button class="chip${i ? "" : " active"}" data-cat="${c}" aria-pressed="${!i}">${c}</button>`).join("");
  const st = { cat: "Tous", q: "", sort: "default" };
  function apply() {
    const flipState = A && window.Flip ? Flip.getState(cardEls) : null;
    let list = GAMES.filter(g => (st.cat === "Tous" || g.cat === st.cat) && (g.title + " " + g.genre + " " + g.cat).toLowerCase().includes(st.q));
    if (st.sort === "asc") list.sort((a, b) => a.price - b.price);
    if (st.sort === "desc") list.sort((a, b) => b.price - a.price);
    if (st.sort === "az") list.sort((a, b) => a.title.localeCompare(b.title));
    if (st.sort === "promo") list.sort((a, b) => discount(b) - discount(a));
    const ids = list.map(g => g.id);
    cardEls.forEach(c => (c.style.display = ids.includes(c.dataset.id) ? "" : "none"));
    ids.forEach(id => grid.appendChild(cardEls.find(c => c.dataset.id === id)));
    count.innerHTML = `<b>${list.length}</b> jeu${list.length > 1 ? "x" : ""} affiché${list.length > 1 ? "s" : ""}`;
    empty.classList.toggle("show", !list.length);
    if (flipState) Flip.from(flipState, { duration: .8, ease: "power3.inOut", absolute: true, scale: false, stagger: .03,
      onEnter: els => gsap.fromTo(els, { opacity: 0, scale: .8 }, { opacity: 1, scale: 1, duration: .6 }),
      onLeave: els => gsap.to(els, { opacity: 0, scale: .8, duration: .4 }) });
    window.ScrollTrigger && setTimeout(() => window.ScrollTrigger.refresh(), 900);
  }
  chips.addEventListener("click", e => {
    const b = e.target.closest(".chip"); if (!b) return;
    st.cat = b.dataset.cat;
    $$(".chip", chips).forEach(c => { c.classList.toggle("active", c === b); c.setAttribute("aria-pressed", c === b); });
    apply();
  });
  $("#search").addEventListener("input", e => { st.q = e.target.value.trim().toLowerCase(); apply(); });
  $("#sort").addEventListener("change", e => { st.sort = e.target.value; apply(); });
  $("#reset").addEventListener("click", () => { st.cat = "Tous"; st.q = ""; $("#search").value = ""; $$(".chip", chips).forEach((c, i) => c.classList.toggle("active", !i)); apply(); });
  apply();
  cardEls.forEach(c => { c.setAttribute("data-reveal", ""); });
  ZJ.bindFx(grid); syncWishUI();

  /* ---------- Titres de section : apparition ---------- */
  if (A) $$(".section-head").forEach(h => gsap.from(h.children, { opacity: 0, y: 50, duration: 1.1, stagger: .12, ease: "power3.out", scrollTrigger: { trigger: h, start: "top 88%", once: true } }));
})();
