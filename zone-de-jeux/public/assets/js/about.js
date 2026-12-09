/* Page À propos */
(function () {
  const A = ZJ.animate;
  $$("[data-ic]").forEach(e => (e.innerHTML = ZJ.svg(e.dataset.ic)));
  const vals = { sGames: GAMES.length, sCats: new Set(GAMES.map(g => g.cat)).size, sPlat: new Set(GAMES.flatMap(g => g.platforms)).size };
  ZJ.onReady(() => {
    Object.entries(vals).forEach(([id, v]) => {
      const el = document.getElementById(id), pad = x => String(x).padStart(2, "0");
      if (!A) return (el.textContent = pad(v));
      const o = { n: 0 };
      gsap.to(o, { n: v, duration: 1.8, ease: "power2.out", scrollTrigger: { trigger: el, start: "top 90%", once: true }, onUpdate: () => (el.textContent = pad(Math.round(o.n))) });
    });
    if (!A) return;
    gsap.from(".ah-title .ln, .about-hero p, .about-hero .btn, .about-hero .eyebrow", { yPercent: 40, opacity: 0, duration: 1.2, stagger: .12, ease: "power4.out" });
    $$(".about-art img, .manifesto-img img").forEach(im => gsap.fromTo(im, { yPercent: -6 }, { yPercent: 6, ease: "none", scrollTrigger: { trigger: im.parentElement, start: "top bottom", end: "bottom top", scrub: true } }));
    gsap.to(".about-hero-bg", { yPercent: 12, ease: "none", scrollTrigger: { trigger: ".about-hero", start: "top top", end: "bottom top", scrub: true } });
    $$(".section-head").forEach(h => gsap.from(h.children, { opacity: 0, y: 50, duration: 1.1, stagger: .12, ease: "power3.out", scrollTrigger: { trigger: h, start: "top 88%", once: true } }));
  });
})();
