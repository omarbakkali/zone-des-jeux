/* Fiche jeu : game.html?id=... */
(function () {
  const A = ZJ.animate, svg = ZJ.svg;
  const root = $("#gameRoot");
  const g = byId(new URLSearchParams(location.search).get("id"));

  if (!g) {
    root.innerHTML = `<section class="page-hero"><div class="container"><span class="eyebrow">Erreur 404</span><h1 class="section-title" style="margin-top:1rem">Jeu <em>introuvable.</em></h1><p>Ce jeu n'existe pas ou a été retiré du catalogue.</p><a class="btn btn-primary btn-lg" style="margin-top:2rem" href="index.html#catalogue">Retour au catalogue</a></div></section>`;
    return;
  }
  document.title = `${g.title} — ${ZJ.language === "ar" ? "ألعاب الفيديو" : ZJ.language === "en" ? "Gaming store" : "Zone de Jeux"}`;
  const pageDescription = document.querySelector('meta[name="description"]');
  if (pageDescription) pageDescription.content = `${g.title} : ${g.tagline}`;
  const ogTitle = document.querySelector('meta[property="og:title"]');
  if (ogTitle) ogTitle.content = document.title;
  const ogDescription = document.querySelector('meta[property="og:description"]');
  if (ogDescription) ogDescription.content = `${g.title} : ${g.tagline}`;
  const off = discount(g);
  const words = g.title.split(" ").map(w => `<span class="w"><span>${w}</span></span>`).join("");
  const shots = [shot(g), cover(g)];
  const similar = GAMES.filter(x => x.id !== g.id).sort((a, b) => (b.cat === g.cat) - (a.cat === g.cat)).slice(0, 3);
  let plat = g.platforms[0];

  root.innerHTML = `
  <section class="p-hero">
    <div class="p-hero-bg"><img src="${shot(g)}" alt=""></div>
    <div class="container p-hero-inner">
      <nav class="crumbs" aria-label="Fil d'Ariane"><a href="index.html">Accueil</a><i>/</i><a href="index.html#catalogue">Jeux</a><i>/</i><span>${g.title}</span></nav>
      <h1 class="p-title">${words}</h1>
      <p class="p-tag">${g.tagline}</p>
      <div class="p-pills">
        <span class="pill mint">${g.cat}</span>${off ? `<span class="pill hot">−${off}%</span>` : ""}${g.isNew ? `<span class="pill">Nouveau</span>` : ""}
        <span class="pill">${g.release}</span>
      </div>
    </div>
  </section>

  <div class="container p-layout">
    <div class="p-main">
      <div class="gallery-main" id="galMain" data-reveal><img id="galImg" src="${shots[0]}" alt="${g.title} — capture d'écran"></div>
      <div class="gallery-thumbs" id="galThumbs">${shots.map((s, i) => `<button class="g-thumb${i ? "" : " active"}" data-src="${s}" aria-label="Image ${i + 1}"><img src="${s}" alt=""></button>`).join("")}</div>
      <div class="p-block" data-reveal><h2>À propos du jeu</h2><p>${g.desc}</p></div>
      <div class="p-block" data-reveal><h2>Informations</h2>
        <div class="specs">
          <div class="spec"><small>Genre</small><b>${g.genre}</b></div>
          <div class="spec"><small>Mode</small><b>${g.mode}</b></div>
          <div class="spec"><small>Date de sortie</small><b>${g.release}</b></div>
          <div class="spec"><small>Plateformes</small><b>${g.platforms.join(", ")}</b></div>
        </div>
      </div>
    </div>

    <aside class="buy-card" data-reveal>
      <div class="buy-price"><strong>${fmt(g.price)}</strong>${g.oldPrice ? `<s>${fmt(g.oldPrice)}</s><span class="pill hot">−${off}%</span>` : ""}</div>
      ${g.priceNote ? `<p class="note-small" style="text-align:left;margin-top:-.6rem">${g.priceNote}</p>` : ""}
      <div><p class="buy-label">Plateforme</p><div class="plat-options" id="plats">${g.platforms.map((p, i) => `<button class="plat${i ? "" : " active"}" data-p="${p}">${p}</button>`).join("")}</div></div>
      <div class="buy-actions"><button class="btn btn-primary btn-lg magnetic" id="buy">${svg("cart")} Ajouter au panier</button><button class="wish-btn" data-wish="${g.id}" aria-label="Ajouter aux favoris">${svg("heart")}</button></div>
      <ul class="buy-perks">
        <li>${svg("bolt")} Accès rapide après commande</li>
        <li>${svg("shield")} Boutique de démonstration sécurisée</li>
        <li>${svg("gift")} Code promo ZONE10 : −10 %</li>
      </ul>
    </aside>
  </div>

  <section class="section related">
    <div class="container">
      <div class="section-head"><div><span class="eyebrow">À découvrir aussi</span><h2 class="section-title" style="margin-top:1rem">Vous aimerez <em>aussi.</em></h2></div></div>
      <div class="grid" id="relGrid">${similar.map(cardHTML).join("")}</div>
    </div>
  </section>

  <div class="sticky-buy" id="stickyBuy"><div class="in"><b>${g.title}</b><div class="sp"><span class="price${g.oldPrice ? " promo" : ""}"><strong>${fmt(g.price)}</strong></span><button class="btn btn-primary" data-add="${g.id}" id="stickyBtn">Ajouter au panier</button></div></div></div>`;

  // Galerie
  $("#galThumbs").addEventListener("click", e => {
    const b = e.target.closest(".g-thumb"); if (!b) return;
    $$(".g-thumb").forEach(x => x.classList.toggle("active", x === b));
    const im = $("#galImg");
    if (A) gsap.to(im, { opacity: 0, duration: .25, onComplete: () => { im.src = b.dataset.src; gsap.to(im, { opacity: 1, duration: .5 }); } });
    else im.src = b.dataset.src;
  });
  // Plateformes + achat
  $("#plats").addEventListener("click", e => {
    const b = e.target.closest(".plat"); if (!b) return;
    plat = b.dataset.p; $$(".plat").forEach(x => x.classList.toggle("active", x === b));
    $("#stickyBtn").dataset.plat = plat;
  });
  $("#buy").addEventListener("click", () => addToCart(g.id, plat));
  $("#stickyBtn").dataset.plat = plat;
  // Barre d'achat collante
  const sticky = $("#stickyBuy");
  new IntersectionObserver(([en]) => sticky.classList.toggle("show", !en.isIntersecting && en.boundingClientRect.top < 0), { threshold: 0 }).observe($("#buy"));
  const relCards = $$(".card", $("#relGrid")); relCards.forEach(c => c.setAttribute("data-reveal", ""));

  $$("[data-reveal]").forEach(e => e.removeAttribute("data-rv"));
  ZJ.bindFx(root); syncWishUI();

  ZJ.onReady(() => {
    if (!A) return;
    gsap.from(".p-title .w > span", { yPercent: 115, duration: 1.2, stagger: .1, ease: "power4.out" });
    gsap.from(".crumbs, .p-tag, .p-pills", { opacity: 0, y: 30, duration: 1, stagger: .1, delay: .3, ease: "power3.out" });
    gsap.to(".p-hero-bg", { yPercent: 12, ease: "none", scrollTrigger: { trigger: ".p-hero", start: "top top", end: "bottom top", scrub: true } });
  });
})();
