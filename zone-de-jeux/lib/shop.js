"use strict";
/* Logique serveur partagée : même code pour server.js (local) et api/*.js (Vercel). */
const crypto = require("node:crypto");
const store = require("./store");

const MAX_BODY = 16 * 1024;
/* Catalogue de référence côté serveur (prix recalculés ici, jamais depuis le navigateur).
   À garder identique à public/assets/js/data.js — vérifier avec : npm test */
const products = {
  hogwarts: { title: "Hogwarts Legacy", price: 69.99, platforms: ["PC", "PS5", "Xbox Series", "Switch"] },
  zombie: { title: "Zombie Invasion", price: 24.99, platforms: ["PC", "PS5", "Xbox"] },
  fortnite: { title: "Fortnite", price: 9.99, platforms: ["PC", "PS5", "Xbox", "Switch", "Mobile"] },
  cod: { title: "Call of Duty: Modern Warfare", price: 69.99, platforms: ["PC", "PS5", "Xbox Series"] },
  pubg: { title: "PUBG: Battlegrounds", price: 19.99, platforms: ["PC", "PS5", "Xbox", "Mobile"] },
  gta5: { title: "Grand Theft Auto V", price: 29.99, platforms: ["PC", "PS5", "Xbox Series"] },
  fifa24: { title: "FIFA 24", price: 79.99, platforms: ["PC", "PS5", "Xbox Series"] },
  forza: { title: "Forza Horizon 5", price: 59.99, platforms: ["PC", "Xbox Series X/S", "Xbox One"] },
  course: { title: "Course Extrême", price: 19.99, platforms: ["PC", "PS5", "Xbox"] },
  elden: { title: "Elden Ring", price: 59.99, platforms: ["PC", "PS5", "Xbox Series"] },
  rdr2: { title: "Red Dead Redemption 2", price: 49.99, platforms: ["PC", "PS4", "Xbox One"] },
  cyberpunk: { title: "Cyberpunk 2077", price: 39.99, platforms: ["PC", "PS5", "Xbox Series"] },
  horror: { title: "Resident Evil: Biohazard", price: 29.99, platforms: ["PC", "PS5", "Xbox"] }
};
const PROMOS = { ZONE10: 0.1 };

const clean = v => (typeof v === "string" ? v.trim() : "");
const cleanLine = v => clean(v).replace(/[\u0000-\u001f\u007f]+/g, " ").replace(/\s+/g, " ");
const isEmail = v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) && v.length <= 254;

function send(res, status, body, headers = {}) {
  res.writeHead(status, { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff", ...headers });
  res.end(JSON.stringify(body));
}
const clientIp = req => String(req.headers["x-real-ip"] || (req.headers["x-forwarded-for"] || "").split(",")[0].trim() || (req.socket && req.socket.remoteAddress) || "unknown");

async function readJson(req) {
  if (req.body !== undefined && req.body !== null) {            // Vercel a déjà analysé le corps
    let b = req.body;
    if (Buffer.isBuffer(b)) b = b.toString("utf8");
    if (typeof b === "string") { try { b = JSON.parse(b); } catch { throw Object.assign(new Error("Invalid JSON body"), { status: 400 }); } }
    if (JSON.stringify(b).length > MAX_BODY) throw Object.assign(new Error("Request body is too large"), { status: 413 });
    return b;
  }
  const chunks = []; let size = 0;
  for await (const chunk of req) {
    size += chunk.length;
    if (size > MAX_BODY) throw Object.assign(new Error("Request body is too large"), { status: 413 });
    chunks.push(chunk);
  }
  try { return JSON.parse(Buffer.concat(chunks).toString("utf8")); }
  catch { throw Object.assign(new Error("Invalid JSON body"), { status: 400 }); }
}

async function limited(req, res, name, limit, windowSec) {
  const n = await store.incr(`zj:rl:${name}:${clientIp(req)}`, windowSec);
  if (n > limit) { send(res, 429, { error: "Trop de demandes. Réessayez dans une minute." }); return true; }
  return false;
}

/* ---------- POST /api/contact (mode démo : valide puis supprime) ---------- */
async function contactRoute(req, res) {
  if (req.method !== "POST") return send(res, 405, { error: "Méthode non autorisée." }, { Allow: "POST" });
  if (await limited(req, res, "contact", 8, 60)) return;
  const body = await readJson(req);
  if (!body || typeof body !== "object" || Array.isArray(body)) return send(res, 400, { error: "Message invalide." });
  const name = clean(body.name), email = clean(body.email), message = clean(body.message);
  if (clean(body.company)) return send(res, 400, { error: "Message invalide." });
  if (name.length < 2 || name.length > 100 || !isEmail(email) || message.length < 10 || message.length > 5000) {
    return send(res, 400, { error: "Veuillez vérifier les champs du formulaire." });
  }
  send(res, 200, { demo: true, sent: false });
}

/* ---------- POST /api/orders ---------- */
async function ordersRoute(req, res) {
  if (req.method !== "POST") return send(res, 405, { error: "Méthode non autorisée." }, { Allow: "POST" });
  if (await limited(req, res, "orders", 8, 60)) return;
  const body = await readJson(req);
  if (!body || typeof body !== "object" || Array.isArray(body)) return send(res, 400, { error: "La commande est invalide." });
  const customer = body.customer || {};
  const name = cleanLine(customer.name), email = cleanLine(customer.email), phone = cleanLine(customer.phone), address = cleanLine(customer.address);
  if (name.length < 2 || name.length > 100 || !isEmail(email) || phone.length < 7 || phone.length > 40 || address.length < 8 || address.length > 500) {
    return send(res, 400, { error: "Veuillez vérifier vos coordonnées." });
  }
  if (!["cash_on_delivery", "bank_transfer"].includes(body.payment) || !Array.isArray(body.items) || body.items.length < 1 || body.items.length > 30) {
    return send(res, 400, { error: "La commande ou le moyen de paiement est invalide." });
  }
  if (body.termsAccepted !== true) return send(res, 400, { error: "L’acceptation des conditions générales est requise." });
  const items = []; let subtotal = 0;
  for (const item of body.items) {
    if (!item || typeof item !== "object" || Array.isArray(item) || typeof item.id !== "string" || !Object.hasOwn(products, item.id)) {
      return send(res, 400, { error: "Un article de la commande est invalide." });
    }
    const product = products[item.id];
    if (!product.platforms.includes(item.platform) || !Number.isInteger(item.quantity) || item.quantity < 1 || item.quantity > 20) {
      return send(res, 400, { error: "Un article de la commande est invalide." });
    }
    subtotal += product.price * item.quantity;
    items.push({ id: item.id, title: product.title, platform: item.platform, quantity: item.quantity, unitPrice: product.price });
  }
  const promo = clean(body.promo).toUpperCase();
  const rate = PROMOS[promo] || 0;
  if (promo && !rate) return send(res, 400, { error: "Code promo invalide." });
  const roundedSubtotal = Number(subtotal.toFixed(2));
  const total = Number((roundedSubtotal * (1 - rate)).toFixed(2));
  const discount = Number((roundedSubtotal - total).toFixed(2));
  const now = new Date().toISOString();
  const orderId = crypto.randomUUID().slice(0, 8).toUpperCase();
  const record = {
    id: orderId, receivedAt: now, customer: { name, email, phone, address },
    items: items.map(({ id, platform, quantity, unitPrice }) => ({ id, platform, quantity, unitPrice })),
    promo: promo || null, subtotal: roundedSubtotal, discount, total,
    payment: body.payment, paymentStatus: "pending", termsAcceptedAt: now
  };
  try { await store.saveOrder(record); }
  catch (error) {
    console.error("Unable to save order:", error.message);
    if (error instanceof store.StorageNotConfigured) return send(res, 503, { error: "Le stockage des commandes n’est pas configuré sur ce serveur." });
    return send(res, 500, { error: "Impossible d’enregistrer la commande. Réessayez plus tard." });
  }
  const emailed = await notifyByEmail(record, items);
  send(res, 201, { saved: true, emailed, orderId });
}

/* ---------- E-mail de notification (optionnel, via Resend) ---------- */
async function notifyByEmail(record, items) {
  const apiKey = clean(process.env.RESEND_API_KEY), recipient = clean(process.env.ORDER_NOTIFICATION_EMAIL), from = clean(process.env.RESEND_FROM_EMAIL);
  if (!apiKey || !isEmail(recipient) || !from || /[\r\n]/.test(from)) return false;
  const paymentLabel = record.payment === "cash_on_delivery" ? "Paiement à la livraison" : "Virement bancaire";
  const text = [
    "NOUVELLE COMMANDE — ZONE DE JEUX", "",
    `Référence : ${record.id}`, `Nom : ${record.customer.name}`, `E-mail client : ${record.customer.email}`,
    `Téléphone : ${record.customer.phone}`, `Adresse : ${record.customer.address}`, `Mode de paiement souhaité : ${paymentLabel}`, "",
    "Articles :", ...items.map(i => `- ${i.title} | ${i.platform} | quantité ${i.quantity} | ${i.unitPrice.toFixed(2)} EUR`), "",
    `Sous-total : ${record.subtotal.toFixed(2)} EUR`, `Code promo : ${record.promo || "Aucun"}`,
    `Réduction : ${record.discount.toFixed(2)} EUR`, `Total : ${record.total.toFixed(2)} EUR`
  ].join("\n");
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json", "Idempotency-Key": record.id },
      body: JSON.stringify({ from, to: [recipient], reply_to: record.customer.email, subject: `Nouvelle commande ${record.id}`, text }),
      signal: AbortSignal.timeout(10000)
    });
    if (!response.ok) { console.error(`Resend rejected the notification (HTTP ${response.status}); the order is saved anyway.`); return false; }
    return true;
  } catch { console.error("Notification e-mail failed; the order is saved anyway."); return false; }
}

/* ---------- GET /admin : liste des commandes (mot de passe ADMIN_PASSWORD) ---------- */
const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const sha = v => crypto.createHash("sha256").update(String(v)).digest();
function adminAuthorized(req) {
  const header = req.headers.authorization || "";
  if (!header.startsWith("Basic ")) return false;
  const decoded = Buffer.from(header.slice(6), "base64").toString("utf8");
  const i = decoded.indexOf(":");
  if (i < 0) return false;
  const user = process.env.ADMIN_USER || "admin";
  return crypto.timingSafeEqual(sha(decoded.slice(0, i)), sha(user)) & crypto.timingSafeEqual(sha(decoded.slice(i + 1)), sha(process.env.ADMIN_PASSWORD));
}
async function adminRoute(req, res) {
  const html = (status, body, headers = {}) => {
    res.writeHead(status, { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store", "X-Robots-Tag": "noindex", "Content-Security-Policy": "default-src 'none'; style-src 'unsafe-inline'", "X-Content-Type-Options": "nosniff", ...headers });
    res.end(body);
  };
  const plain = msg => `<!doctype html><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1"><body style="font:16px system-ui;padding:2rem">${msg}</body>`;
  if (req.method !== "GET") return html(405, plain("Méthode non autorisée."), { Allow: "GET" });
  if (!clean(process.env.ADMIN_PASSWORD)) return html(503, plain("Page d’administration désactivée : définissez ADMIN_PASSWORD (variable d’environnement) puis redéployez / redémarrez."));
  const failKey = `zj:rl:adminfail:${clientIp(req)}`;
  if (await store.peek(failKey, 900) >= 10) return html(429, plain("Trop de tentatives. Réessayez dans quelques minutes."));
  if (!adminAuthorized(req)) {
    await store.incr(failKey, 900);
    return html(401, plain("Authentification requise."), { "WWW-Authenticate": 'Basic realm="Zone de Jeux - commandes", charset="UTF-8"' });
  }
  await store.reset(failKey);
  let orders;
  try { orders = await store.readOrders(); }
  catch (error) { return html(503, plain("Stockage des commandes indisponible : " + esc(error.message))); }
  const eur = n => Number(n).toLocaleString("fr-FR", { style: "currency", currency: "EUR" });
  const pay = { cash_on_delivery: "Paiement à la livraison", bank_transfer: "Virement bancaire" };
  const sum = orders.reduce((s, o) => s + (Number(o.total) || 0), 0);
  const rows = orders.map(o => { const c = o.customer || {}; return `<article>
    <header><strong>#${esc(o.id)}</strong><time>${esc(new Date(o.receivedAt).toLocaleString("fr-FR", { timeZone: "Africa/Casablanca" }))}</time><b>${esc(eur(o.total))}</b></header>
    <p><b>${esc(c.name)}</b><br><a href="mailto:${esc(c.email)}">${esc(c.email)}</a> · <a href="tel:${esc(c.phone)}">${esc(c.phone)}</a><br>${esc(c.address)}</p>
    <ul>${(o.items || []).map(i => `<li>${esc((products[i.id] && products[i.id].title) || i.id)} — ${esc(i.platform)} × ${esc(i.quantity)} <span>${esc(eur(i.unitPrice))}</span></li>`).join("")}</ul>
    <footer>${esc(pay[o.payment] || o.payment)} · paiement : ${esc(o.paymentStatus || "pending")}${o.promo ? ` · code ${esc(o.promo)}` : ""}</footer></article>`; }).join("");
  html(200, `<!doctype html><html lang="fr"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Commandes — Zone de Jeux</title>
<style>body{margin:0;background:#06070b;color:#f3f5f9;font:16px/1.5 system-ui,Segoe UI,sans-serif;padding:2rem 1rem}main{max-width:900px;margin:auto}h1{margin:0 0 .3rem}.sub{color:#aab4cc;margin:0 0 1.5rem}article{background:#10131c;border:1px solid #232a3b;border-radius:14px;padding:1.1rem 1.3rem;margin-bottom:1rem}header{display:flex;gap:1rem;align-items:baseline;flex-wrap:wrap}header time{color:#aab4cc;font-size:.9rem;flex:1}header b{color:#a6ff1f;font-size:1.2rem}a{color:#a6ff1f}ul{padding-left:1.1rem}li span{color:#aab4cc}footer{color:#aab4cc;font-size:.9rem;border-top:1px solid #232a3b;padding-top:.6rem}</style>
<main><h1>Commandes</h1><p class="sub">${orders.length} commande(s) · total ${esc(eur(sum))} · les plus récentes en premier</p>${rows || "<p>Aucune commande pour le moment.</p>"}</main></html>`);
}

/* Enveloppe commune : erreurs → JSON propre */
const safe = handler => async (req, res) => {
  try { await handler(req, res); }
  catch (error) {
    if (res.headersSent) return res.end();
    if (error && error.status) return send(res, error.status, { error: error.message });
    console.error("Request processing failed:", error);
    send(res, 500, { error: "Une erreur serveur est survenue." });
  }
};

module.exports = { products, send, contact: safe(contactRoute), orders: safe(ordersRoute), admin: safe(adminRoute) };
