"use strict";
/* Vérifie que les prix/plateformes de lib/shop.js correspondent à public/assets/js/data.js */
const fs = require("node:fs"), path = require("node:path"), vm = require("node:vm");
const { products } = require("../lib/shop");
const ctx = { window: {}, localStorage: {}, document: {} }; ctx.self = ctx.globalThis = ctx;
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(__dirname, "../public/assets/js/data.js"), "utf8"), ctx);
const list = vm.runInContext("typeof GAMES!==\"undefined\"?GAMES:null", ctx);
if (!Array.isArray(list)) { console.error("Impossible de lire la liste des jeux dans data.js"); process.exit(2); }
let bad = 0;
for (const g of list) {
  const p = products[g.id];
  if (!p) { console.error("Manquant côté serveur :", g.id); bad++; continue; }
  if (Number(g.price) !== p.price) { console.error(`Prix différent pour ${g.id}: site ${g.price} / serveur ${p.price}`); bad++; }
  if (JSON.stringify(g.platforms) !== JSON.stringify(p.platforms)) { console.error(`Plateformes différentes pour ${g.id}`); bad++; }
}
for (const id of Object.keys(products)) if (!list.find(g => g.id === id)) { console.error("Absent du site :", id); bad++; }
console.log(bad ? `${bad} écart(s)` : `Catalogue OK (${list.length} jeux)`); process.exit(bad ? 1 : 0);
