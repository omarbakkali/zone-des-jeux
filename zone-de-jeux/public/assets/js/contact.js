/* Page Contact : validation + animation */
(function () {
  $$("[data-ic]").forEach(e => (e.innerHTML = ZJ.svg(e.dataset.ic)));
  const form = $("#contactForm");
  const rules = {
    nom: v => v.length >= 2 || "Veuillez saisir votre nom.",
    email: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) || "Adresse email invalide.",
    message: v => v.length >= 10 || "Votre message doit contenir au moins 10 caractères."
  };
  const check = el => {
    const r = rules[el.name](el.value.trim()), g = el.closest(".f-group");
    g.classList.toggle("err", r !== true); $(".f-err", g).textContent = r === true ? "" : r;
    return r === true;
  };
  $$("input,textarea", form).filter(el => rules[el.name]).forEach(el => { el.addEventListener("blur", () => check(el)); el.addEventListener("input", () => el.closest(".err") && check(el)); });
  form.addEventListener("submit", async e => {
    e.preventDefault();
    const ok = $$("input,textarea", form).filter(el => rules[el.name]).map(check).every(Boolean);
    if (!ok) return showToast("Merci de corriger les champs en rouge.");
    const button = form.querySelector('button[type="submit"]');
    const error = $("#contactError");
    error.textContent = "";
    button.disabled = true;
    try {
      const result = await ZJ.requestJson("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: $("#nom").value.trim(),
          email: $("#email").value.trim(),
          message: $("#message").value.trim(),
          company: $("#company").value.trim()
        })
      });
      if (result.demo !== true || result.sent !== false) {
        throw new Error(ZJ.t("Le serveur n’a pas confirmé le mode démo."));
      }
      form.reset(); form.style.display = "none"; $("#success").classList.add("show");
    } catch (err) {
      error.textContent = err.message || "Impossible d’envoyer le message. Réessayez.";
      button.disabled = false;
    }
  });
  $("#again").addEventListener("click", () => { $("#success").classList.remove("show"); form.style.display = ""; });
  ZJ.onReady(() => {
    if (!ZJ.animate) return;
    gsap.from(".ct-title .ln, .page-hero p, .page-hero .eyebrow", { yPercent: 50, opacity: 0, duration: 1.2, stagger: .12, ease: "power4.out" });
  });
})();
