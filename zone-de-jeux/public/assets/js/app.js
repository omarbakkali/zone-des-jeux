/* ============================================================
   ZONE DE JEUX — Moteur commun
   Header, footer, panier, favoris, scroll fluide, animations
   ============================================================ */
(function () {
  "use strict";
  const doc = document.documentElement;
  const page = document.body.dataset.page || "";
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const hasGsap = typeof window.gsap !== "undefined" && typeof window.ScrollTrigger !== "undefined";
  const animate = hasGsap && !reduced;
  if (!animate) doc.classList.remove("anim");
  if (hasGsap) {
    gsap.registerPlugin(ScrollTrigger);
    if (window.Flip) gsap.registerPlugin(Flip);
  }

  /* ---------- Icônes ---------- */
  const I = {
    cart: '<path d="M1 1h4l2.7 13.4a2 2 0 0 0 2 1.6h9.7a2 2 0 0 0 2-1.6L23 6H6"/><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>',
    heart: '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21.2l7.8-7.7 1-1.1a5.5 5.5 0 0 0 0-7.8z"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    close: '<path d="M18 6 6 18M6 6l12 12"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    up: '<path d="M7 17 17 7M8 7h9v9"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>',
    bolt: '<path d="M13 2 3 14h9l-1 8 10-12h-9z"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
    gift: '<path d="M20 12v10H4V12M2 7h20v5H2zM12 22V7M12 7H7.5a2.5 2.5 0 1 1 0-5C11 2 12 7 12 7zM12 7h4.5a2.5 2.5 0 1 0 0-5C13 2 12 7 12 7z"/>',
    pad: '<path d="M6 12h4M8 10v4M15 13h.01M18 11h.01"/><path d="M17.3 5H6.7A4.7 4.7 0 0 0 2 9.7v4.6A3.7 3.7 0 0 0 8.3 17L10 15h4l1.7 2a3.7 3.7 0 0 0 6.3-2.7V9.7A4.7 4.7 0 0 0 17.3 5z"/>',
    pin: '<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/>',
    phone: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/>',
    mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/>',
    spark: '<path d="M12 3l1.9 5.6L19.5 10l-5.6 1.9L12 17.5l-1.9-5.6L4.5 10l5.6-1.4z"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h10"/>',
    layers: '<path d="m12 2 10 5-10 5L2 7zM2 12l10 5 10-5M2 17l10 5 10-5"/>'
  };
  const svg = (n, extra = "") => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${extra}>${I[n]}</svg>`;
  window.ZJ = { svg, icons: I };
  if (window.ZJLocale) ZJLocale.localizeGames(GAMES);
  ZJ.requestJson = async (url, options) => {
    let response;
    try {
      response = await fetch(url, options);
    } catch {
      throw new Error(ZJ.t ? ZJ.t("Le serveur de commande est inaccessible. Lancez « npm start », puis ouvrez http://127.0.0.1:3000.") : "Le serveur de commande est inaccessible. Lancez « npm start », puis ouvrez http://127.0.0.1:3000.");
    }
    const body = await response.text();
    let result;
    try {
      result = JSON.parse(body);
    } catch {
      throw new Error(ZJ.t ? ZJ.t("Cette page est ouverte sans le serveur de commande. Lancez « npm start », puis ouvrez http://127.0.0.1:3000.") : "Cette page est ouverte sans le serveur de commande. Lancez « npm start », puis ouvrez http://127.0.0.1:3000.");
    }
    if (!response.ok) throw new Error(result.error || (ZJ.t && ZJ.t("Une erreur est survenue. Veuillez réessayer.")) || "Une erreur est survenue. Veuillez réessayer.");
    return result;
  };

  /* ---------- Layout : header, menu mobile, panier, footer ---------- */
  const navLinks = [
    ["index.html", "Accueil", "home"],
    ["index.html#catalogue", "Jeux", ""],
    ["index.html#offres", "Offres", ""],
    ["about.html", "À propos", "about"],
    ["contact.html", "Contact", "contact"]
  ];
  const logo = `<a class="brand" href="index.html" aria-label="${window.ZJLocale ? ZJLocale.translateValue("Zone de Jeux — accueil") : "Zone de Jeux — accueil"}"><span class="brand-mark"><svg viewBox="0 0 64 64" aria-hidden="true"><defs><linearGradient id="lg" x1="10" y1="8" x2="54" y2="56" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#d4ff5c"/><stop offset=".55" stop-color="#a6ff1f"/><stop offset="1" stop-color="#2cffc4"/></linearGradient></defs><path d="M17 18H46L18 46H47V35" fill="none" stroke="url(#lg)" stroke-width="7" stroke-linejoin="miter" stroke-linecap="square"/></svg></span><span class="brand-word"><strong>ZONE <b>DE</b> JEUX</strong><small>Gaming store</small></span></a>`;

  document.getElementById("site-header").outerHTML = `
  <header class="site-header" id="siteHeader">
    ${logo}
    <nav class="nav" aria-label="Navigation principale">${navLinks.map(([h, l, k]) => `<a href="${h}"${page === k && k ? ' class="active" aria-current="page"' : ""}>${l}</a>`).join("")}</nav>
    <div class="header-actions">
      <label class="sr-only" for="languageSelect">Langue</label><select class="language-select" id="languageSelect" aria-label="Langue"><option value="fr">FR</option><option value="en">EN</option><option value="ar">ع</option></select>
      <button class="icon-btn" id="openCart" aria-label="Ouvrir le panier">${svg("cart")}<span class="badge-count" id="cartCount">0</span></button>
      <button class="icon-btn burger" id="burger" aria-label="Ouvrir le menu" aria-expanded="false">${svg("menu")}</button>
    </div>
  </header>
  <div class="mobile-menu" id="mobileMenu" aria-hidden="true">
    <nav>${navLinks.map(([h, l]) => `<a href="${h}">${l}</a>`).join("")}</nav>
    <p>Quartier Wilaya, Tétouan 93000<br>obakkali241@gmail.com</p>
  </div>
  <div class="scroll-progress" id="progress"></div>
  <div class="overlay" id="overlay"></div>
  <aside class="drawer" id="drawer" aria-label="Panier" aria-hidden="true">
    <div class="drawer-head"><h3>Panier <span id="drawerCount"></span></h3><button class="icon-btn" id="closeCart" aria-label="Fermer le panier">${svg("close")}</button></div>
    <div class="drawer-body" id="cartItems"></div>
    <div class="drawer-foot" id="cartFoot"></div>
  </aside>
  <div class="toasts" id="toasts" aria-live="polite"></div>`;

  document.getElementById("site-footer").outerHTML = `
  <footer class="site-footer">
    <div class="container">
      <div class="foot-grid">
        <div>${logo}<p>Un prototype portfolio pour découvrir un catalogue gaming et tester un checkout simulé.</p>
        </div>
      <div><h4>Boutique</h4><ul><li><a href="index.html#catalogue">Catalogue</a></li><li><a href="index.html#offres">Offres du moment</a></li><li><a href="index.html#tendances">Tendances</a></li></ul></div>
        <div><h4>Zone de Jeux</h4><ul><li><a href="about.html">À propos</a></li><li><a href="contact.html">Contact</a></li></ul></div>
        <div><h4>Contact</h4><ul><li>Quartier Wilaya, Tétouan 93000</li><li><a href="tel:+212771739224">+212 7 71 73 92 24</a></li><li><a href="mailto:obakkali241@gmail.com">obakkali241@gmail.com</a></li></ul></div>
      </div>
        <div class="legal-links"><a href="mentions-legales.html">Mentions légales de la démo</a><a href="cgv.html">Conditions de la démo</a><a href="confidentialite.html">Politique de confidentialité</a></div>
      <div class="foot-bottom"><span>© ${new Date().getFullYear()} Zone de Jeux — ${window.ZJLocale ? ZJLocale.translateValue("Tous droits réservés.") : "Tous droits réservés."}</span><span>${window.ZJLocale ? ZJLocale.translateValue("Play beyond limits.") : "Play beyond limits."}</span></div>
    </div>
    <div class="foot-word" aria-hidden="true">Zone de jeux</div>
  </footer>`;

  /* ---------- Utilitaires ---------- */
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  window.$ = $; window.$$ = $$;
  const header = $("#siteHeader");
  if (window.ZJLocale) {
    ZJ.language = ZJLocale.language;
    ZJ.t = key => ZJLocale.translateValue(key);
    ZJLocale.apply(document);
    const languageSelect = $("#languageSelect");
    languageSelect.value = ZJ.language;
    languageSelect.addEventListener("change", () => ZJLocale.setLanguage(languageSelect.value));
  }

  /* ---------- Scroll fluide (Lenis) ---------- */
  let lenis = null;
  if (animate && typeof Lenis !== "undefined") {
    lenis = new Lenis({ lerp: 0.085, wheelMultiplier: 0.95, smoothWheel: true });
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(t => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  }
  window.ZJ.lenis = lenis;
  const scrollToTarget = (target, offset = -70) => {
    if (lenis) lenis.scrollTo(target, { offset, duration: 1.6, easing: t => 1 - Math.pow(1 - t, 4) });
    else (typeof target === "number" ? window.scrollTo({ top: target, behavior: "smooth" }) : target.scrollIntoView({ behavior: "smooth" }));
  };
  window.ZJ.scrollTo = scrollToTarget;
  // Liens d'ancre internes (#catalogue, index.html#offres sur la page d'accueil)
  document.addEventListener("click", e => {
    const a = e.target.closest("a[href]"); if (!a) return;
    const url = new URL(a.href, location.href);
    if (!url.hash || url.pathname !== location.pathname) return;
    const el = document.querySelector(url.hash);
    if (!el) return;
    e.preventDefault(); closeMenu(); scrollToTarget(el); history.replaceState(null, "", url.hash);
  });

  /* ---------- Header : état au scroll, masquage, progression ---------- */
  let lastY = 0, menuOpen = false, drawerOpen = false;
  const progress = $("#progress");
  const onScroll = () => {
    const y = window.scrollY;
    header.classList.toggle("scrolled", y > 30);
    header.classList.toggle("hide", y > 500 && y > lastY + 4 && !drawerOpen && !menuOpen);
    if (y < lastY - 4) header.classList.remove("hide");
    lastY = y;
    const max = doc.scrollHeight - innerHeight;
    progress.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
  };
  addEventListener("scroll", onScroll, { passive: true }); onScroll();

  /* ---------- Menu mobile ---------- */
  const menu = $("#mobileMenu"), burger = $("#burger");
  function closeMenu() { if (!menuOpen) return; menuOpen = false; menu.classList.remove("open"); burger.setAttribute("aria-expanded", "false"); lenis && lenis.start(); }
  burger.addEventListener("click", () => {
    menuOpen = !menuOpen; menu.classList.toggle("open", menuOpen);
    burger.setAttribute("aria-expanded", menuOpen); menu.setAttribute("aria-hidden", !menuOpen);
    header.classList.remove("hide");
    lenis && (menuOpen ? lenis.stop() : lenis.start());
  });
  $$("a", menu).forEach(a => a.addEventListener("click", () => { if (!a.hash || new URL(a.href).pathname !== location.pathname) return; }));

  /* ---------- Toasts ---------- */
  window.showToast = msg => {
    const t = document.createElement("div");
    t.className = "toast"; t.innerHTML = `<i>${svg("check")}</i><span>${msg}</span>`;
    $("#toasts").appendChild(t);
    setTimeout(() => { t.classList.add("out"); setTimeout(() => t.remove(), 450); }, 2600);
  };

  /* ---------- Panier ---------- */
  const KEY = "zj-cart-v2", WKEY = "zj-wish-v2", PKEY = "zj-promo";
  const read = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
  const write = (k, v) => {
    try { localStorage.setItem(k, JSON.stringify(v)); return true; }
    catch {
      showToast("Le stockage local est indisponible. Votre panier ne sera pas conservé après fermeture du navigateur.");
      return false;
    }
  };
  const savedCart = read(KEY, []);
  let cart = Array.isArray(savedCart) ? savedCart.filter(i =>
    i && typeof i.id === "string" && byId(i.id) &&
    typeof i.plat === "string" && byId(i.id).platforms.includes(i.plat) &&
    Number.isInteger(i.qty) && i.qty > 0 && i.qty <= 20
  ) : [];
  const savedWish = read(WKEY, []);
  let wish = Array.isArray(savedWish) ? savedWish.filter(id => typeof id === "string" && byId(id)) : [];
  const savedPromo = read(PKEY, "");
  let promo = typeof savedPromo === "string" && savedPromo === "ZONE10" ? savedPromo : "";
  const PROMOS = { ZONE10: 0.1 };

  const drawer = $("#drawer"), overlay = $("#overlay");
  function openDrawer() { drawerOpen = true; drawer.classList.add("open"); overlay.classList.add("show"); drawer.setAttribute("aria-hidden", "false"); lenis && lenis.stop(); }
  function closeDrawer() { drawerOpen = false; drawer.classList.remove("open"); overlay.classList.remove("show"); drawer.setAttribute("aria-hidden", "true"); lenis && lenis.start(); }
  $("#openCart").addEventListener("click", openDrawer);
  $("#closeCart").addEventListener("click", closeDrawer);
  overlay.addEventListener("click", closeDrawer);
  addEventListener("keydown", e => { if (e.key === "Escape") { closeDrawer(); closeMenu(); } });

  function renderCart() {
    const lines = cart.map(i => ({ ...i, g: byId(i.id) }));
    const count = lines.reduce((s, l) => s + l.qty, 0);
    const sub = lines.reduce((s, l) => s + l.qty * l.g.price, 0);
    const rate = PROMOS[promo] || 0;
    const disc = sub * rate;
    const badge = $("#cartCount");
    badge.textContent = count; badge.classList.toggle("show", count > 0);
    $("#drawerCount").textContent = count ? `(${count})` : "";
    $("#cartItems").innerHTML = lines.length ? lines.map(l => `
      <div class="cart-item" data-key="${l.id}|${l.plat}">
        <img src="${cover(l.g)}" alt="">
        <div>
          <div class="ci-top"><div><div class="ci-title">${l.g.title}</div><div class="ci-plat">${l.plat}</div></div><button class="ci-remove" data-rm aria-label="Retirer ${l.g.title}">${svg("close")}</button></div>
          <div class="ci-bottom"><div class="qty"><button data-dec aria-label="Moins">−</button><span>${l.qty}</span><button data-inc aria-label="Plus">+</button></div><span class="ci-price">${fmt(l.qty * l.g.price)}</span></div>
        </div>
      </div>`).join("") : `<div class="cart-empty">${svg("cart")}<h4>Votre panier est vide</h4><p>Ajoutez un jeu pour commencer l'aventure.</p></div>`;
    $("#cartFoot").innerHTML = lines.length ? `
      <form class="promo-form" id="promoForm"><input id="promoInput" placeholder="Code promo" value="${promo}" aria-label="Code promo"><button type="submit">Appliquer</button></form>
      <div class="sum-row"><span>Sous-total</span><span>${fmt(sub)}</span></div>
      ${rate ? `<div class="sum-row disc"><span>Code ${promo} (−${rate * 100}%)</span><span>−${fmt(disc)}</span></div>` : ""}
      <div class="sum-row total"><span>Total</span><span>${fmt(sub - disc)}</span></div>
      <a class="btn btn-primary btn-block" id="checkout" href="checkout.html">Passer commande ${svg("arrow")}</a>
      <p class="note-small">Votre panier est enregistré dans le stockage local de ce navigateur.</p>` : "";
    syncWishUI();
  }
  const save = () => { write(KEY, cart); renderCart(); };
  window.addToCart = (id, plat) => {
    const g = byId(id); if (!g) return;
    plat = plat || g.platforms[0];
    if (!g.platforms.includes(plat)) return;
    const l = cart.find(i => i.id === id && i.plat === plat);
    if (l && l.qty >= 20) return showToast("La quantité maximale par article est de 20.");
    if (!l && cart.length >= 30) return showToast("Le panier ne peut pas contenir plus de 30 articles.");
    l ? l.qty++ : cart.push({ id, plat, qty: 1 });
    save(); showToast(`${g.title} ajouté au panier`);
    if (animate) gsap.fromTo("#cartCount", { scale: 1.8 }, { scale: 1, duration: 0.7, ease: "elastic.out(1,.4)" });
  };
  $("#cartItems").addEventListener("click", e => {
    const row = e.target.closest(".cart-item"); if (!row) return;
    const [id, plat] = row.dataset.key.split("|");
    const l = cart.find(i => i.id === id && i.plat === plat); if (!l) return;
    if (e.target.closest("[data-inc]")) {
      if (l.qty >= 20) return showToast("La quantité maximale par article est de 20.");
      l.qty++;
    }
    else if (e.target.closest("[data-dec]")) l.qty = Math.max(1, l.qty - 1);
    else if (e.target.closest("[data-rm]")) cart = cart.filter(i => i !== l);
    else return;
    save();
  });
  $("#cartFoot").addEventListener("submit", e => {
    e.preventDefault();
    const v = $("#promoInput").value.trim().toUpperCase();
    if (PROMOS[v]) { promo = v; write(PKEY, v); showToast("Code promo appliqué"); }
    else { promo = ""; write(PKEY, ""); showToast("Code promo invalide"); }
    renderCart();
  });
  $("#cartFoot").addEventListener("click", e => {
    if (e.target.closest("#checkout")) closeDrawer();
  });
  window.ZJ.cart = {
    items: () => cart.map(i => ({ ...i, game: byId(i.id) })),
    promo: () => promo,
    promoRate: () => PROMOS[promo] || 0,
    setPromo: value => {
      const code = String(value || "").trim().toUpperCase();
      promo = PROMOS[code] ? code : "";
      write(PKEY, promo);
      renderCart();
      return Boolean(promo);
    },
    clear: () => { cart = []; promo = ""; write(KEY, cart); write(PKEY, ""); renderCart(); }
  };

  /* ---------- Favoris ---------- */
  function syncWishUI() { $$("[data-wish]").forEach(b => b.classList.toggle("on", wish.includes(b.dataset.wish))); }
  window.syncWishUI = syncWishUI;

  /* ---------- Délégation globale : ajout panier, favoris ---------- */
  document.addEventListener("click", e => {
    const add = e.target.closest("[data-add]");
    if (add) { e.preventDefault(); addToCart(add.dataset.add, add.dataset.plat); return; }
    const w = e.target.closest("[data-wish]");
    if (w) {
      e.preventDefault(); const id = w.dataset.wish;
      wish = wish.includes(id) ? wish.filter(x => x !== id) : [...wish, id];
      write(WKEY, wish); syncWishUI();
      showToast(wish.includes(id) ? "Ajouté aux favoris" : "Retiré des favoris");
    }
  });

  /* ---------- Carte jeu (partagée) ---------- */
  window.cardHTML = (g, i = 0) => {
    const off = discount(g);
    return `
    <article class="card" data-id="${g.id}" data-cat="${g.cat}">
      <div class="card-tilt">
        <a class="card-media" href="game.html?id=${g.id}" aria-label="Voir ${g.title}">
          <img src="${cover(g)}" alt="Visuel de ${g.title}" loading="lazy">
          <span class="badges">${off ? `<span class="pill hot">−${off}%</span>` : ""}${g.isNew ? `<span class="pill mint">Nouveau</span>` : ""}</span>
        </a>
        <button class="wish" data-wish="${g.id}" aria-label="Ajouter ${g.title} aux favoris">${svg("heart")}</button>
        <div class="card-body">
          <p class="card-genre">${g.genre}</p>
          <h3 class="card-title"><a href="game.html?id=${g.id}">${g.title}</a></h3>
          <div class="card-plat">${g.platforms.slice(0, 3).map(p => `<span>${p}</span>`).join("")}${g.platforms.length > 3 ? `<span>+${g.platforms.length - 3}</span>` : ""}</div>
          <div class="card-foot">
            <div class="price${g.oldPrice ? " promo" : ""}">${g.priceNote ? `<small>${g.priceNote}</small>` : ""}<strong>${fmt(g.price)}</strong>${g.oldPrice ? `<s>${fmt(g.oldPrice)}</s>` : ""}</div>
            <button class="btn-add" data-add="${g.id}" aria-label="Ajouter ${g.title} au panier">${svg("plus")}</button>
          </div>
        </div>
      </div>
    </article>`;
  };

  /* ---------- Effets : tilt, magnétique, curseur, reveal ---------- */
  const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  window.ZJ.bindFx = (root = document) => {
    if (!animate) return;
    if (fine) {
      $$(".card:not([data-fx])", root).forEach(c => {
        c.dataset.fx = 1;
        const t = $(".card-tilt", c);
        c.addEventListener("pointermove", e => {
          const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
          t.style.transform = `rotateY(${(x - .5) * 9}deg) rotateX(${(.5 - y) * 9}deg) translateZ(0)`;
          t.style.setProperty("--mx", x * 100 + "%"); t.style.setProperty("--my", y * 100 + "%");
          t.style.transition = "transform .12s linear, border-color .4s, box-shadow .6s";
        });
        c.addEventListener("pointerleave", () => { t.style.transition = ""; t.style.transform = ""; });
      });
      $$(".magnetic:not([data-fx])", root).forEach(b => {
        b.dataset.fx = 1;
        const mx = gsap.quickTo(b, "x", { duration: .5, ease: "power3" }), my = gsap.quickTo(b, "y", { duration: .5, ease: "power3" });
        b.addEventListener("pointermove", e => { const r = b.getBoundingClientRect(); mx((e.clientX - r.left - r.width / 2) * .25); my((e.clientY - r.top - r.height / 2) * .35); });
        b.addEventListener("pointerleave", () => { mx(0); my(0); });
      });
    }
    // Révélations au scroll
    const els = $$("[data-reveal]:not([data-rv])", root);
    els.forEach(e => e.dataset.rv = 1);
    if (els.length) ScrollTrigger.batch(els, {
      start: "top 90%", once: true,
      onEnter: b => gsap.to(b, { opacity: 1, y: 0, duration: 1.1, ease: "power3.out", stagger: .09, overwrite: true })
    });
  };
  /* ---------- Préloader + démarrage ---------- */
  const readyCbs = []; let isReady = false;
  window.ZJ.onReady = fn => (isReady ? fn() : readyCbs.push(fn));
  const start = () => {
    if (isReady) return; isReady = true;
    doc.classList.remove("preloading");
    ZJ.bindFx();
    readyCbs.forEach(f => f());
    renderCart();
    setTimeout(() => window.ScrollTrigger && window.ScrollTrigger.refresh(), 400);
  };
  const pre = $("#preloader");
  const seen = (() => { try { return sessionStorage.getItem("zj-seen"); } catch { return 1; } })();
  if (pre && animate && !seen) {
    doc.classList.add("preloading");
    try { sessionStorage.setItem("zj-seen", "1"); } catch {}
    const bar = $(".preloader-bar i", pre), num = $(".preloader-count", pre);
    const o = { v: 0 };
    const tl = gsap.timeline({ onComplete: () => gsap.to(pre, { yPercent: -100, duration: .9, ease: "power4.inOut", onComplete: () => { pre.remove(); } }) || start() });
    tl.from(".preloader-logo span", { yPercent: 110, duration: .8, ease: "power4.out", stagger: .08 })
      .to(o, { v: 100, duration: 1.1, ease: "power2.inOut", onUpdate: () => { bar.style.transform = `scaleX(${o.v / 100})`; num.textContent = String(Math.round(o.v)).padStart(3, "0"); } }, .2)
      .add(() => setTimeout(start, 350), "+=0.05");
    setTimeout(start, 4500); // sécurité
  } else {
    if (pre) pre.remove();
    renderCart();
    (document.readyState === "complete" ? start : () => addEventListener("load", start))();
    if (document.readyState === "complete") start();
  }

  window.ZJ.animate = animate;
  renderCart();
})();
