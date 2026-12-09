(function () {
  "use strict";
  const form = $("#checkoutForm");
  const itemsEl = $("#checkoutItems");
  const money = n => fmt(n);
  const escapeHtml = value => String(value).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  function draw() {
    const items = ZJ.cart.items();
    const subtotal = items.reduce((sum, item) => sum + item.game.price * item.qty, 0);
    const rate = ZJ.cart.promoRate();
    const discountValue = subtotal * rate;
    itemsEl.innerHTML = items.length ? items.map(item => `
      <div class="order-line"><span>${escapeHtml(item.game.title)} × ${item.qty}<small>${escapeHtml(item.plat)}</small></span><strong>${money(item.game.price * item.qty)}</strong></div>`).join("") : `<p class="note-small">${ZJ.t("Votre panier est vide.")}</p><a class="btn btn-ghost btn-block" href="index.html#catalogue">${ZJ.t("Retourner au catalogue")}</a>`;
    $("#orderSubtotal").textContent = money(subtotal);
    $("#orderTotal").textContent = money(subtotal - discountValue);
    const discountRow = $("#orderDiscount");
    discountRow.hidden = !rate;
    discountRow.innerHTML = rate ? `<span>${escapeHtml(ZJ.cart.promo())} (−${rate * 100}%)</span><span>−${money(discountValue)}</span>` : "";
    $("#checkoutPromoCode").value = ZJ.cart.promo();
    const submit = form.querySelector('button[type="submit"]');
    if (submit) submit.disabled = !items.length;
  }

  $("#checkoutPromo").addEventListener("submit", event => {
    event.preventDefault();
    const valid = ZJ.cart.setPromo($("#checkoutPromoCode").value);
    showToast(ZJ.t(valid ? "Merci ! Le code promo a été appliqué." : "Code promo invalide."));
    draw();
  });

  form.addEventListener("submit", async event => {
    event.preventDefault();
    const message = $("#checkoutMessage");
    message.textContent = "";
    if (!form.reportValidity()) return;
    if (!form.elements.terms.checked) {
      message.textContent = ZJ.t("Veuillez accepter les CGV pour continuer.");
      return;
    }
    const payload = {
      customer: {
        name: form.elements.name.value.trim(),
        email: form.elements.email.value.trim(),
        phone: form.elements.phone.value.trim(),
        address: form.elements.address.value.trim()
      },
      items: ZJ.cart.items().map(item => ({ id: item.id, platform: item.plat, quantity: item.qty })),
      promo: ZJ.cart.promo(),
      payment: form.elements.payment.value,
      termsAccepted: form.elements.terms.checked
    };
    const button = form.querySelector('button[type="submit"]');
    button.disabled = true;
    try {
      const result = await ZJ.requestJson("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      if (result.saved !== true || typeof result.orderId !== "string") {
        throw new Error(ZJ.t("Le serveur n’a pas confirmé l’enregistrement de la commande."));
      }
      ZJ.cart.clear();
      form.innerHTML = `<div class="order-success"><h2>${ZJ.t("Commande enregistrée")}</h2><p>${ZJ.t("Votre commande a été effectuée.")}</p><p class="note-small">${ZJ.t("Référence")} : ${escapeHtml(result.orderId)}</p><a class="btn btn-primary" href="index.html">${ZJ.t("Retourner au catalogue")}</a></div>`;
      draw();
    } catch (error) {
      message.textContent = error.message || ZJ.t("Impossible d’envoyer la commande. Réessayez dans quelques instants.");
      button.disabled = false;
    }
  });
  draw();
})();
