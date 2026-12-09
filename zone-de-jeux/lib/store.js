"use strict";
/* Stockage des commandes et limitation de débit.
   - Sur Vercel (ou si des variables Redis sont définies) : Redis via l'API REST d'Upstash.
   - En local : fichier server-data/orders.jsonl (jamais sur Vercel : disque non persistant). */
const fs = require("node:fs");
const path = require("node:path");

const REDIS_URL = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL || "";
const REDIS_TOKEN = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN || "";
const useRedis = () => Boolean(REDIS_URL && REDIS_TOKEN);
const onVercel = Boolean(process.env.VERCEL);
const ORDERS_KEY = "zj:orders";
const DATA_DIR = path.join(__dirname, "..", "server-data");
const ORDERS_FILE = path.join(DATA_DIR, "orders.jsonl");

class StorageNotConfigured extends Error {}

async function redis(command) {
  const response = await fetch(REDIS_URL, {
    method: "POST",
    headers: { Authorization: `Bearer ${REDIS_TOKEN}`, "Content-Type": "application/json" },
    body: JSON.stringify(command),
    signal: AbortSignal.timeout(8000)
  });
  const body = await response.json().catch(() => ({}));
  if (!response.ok || body.error) throw new Error(body.error || `Redis HTTP ${response.status}`);
  return body.result;
}

let fileQueue = Promise.resolve();
async function saveOrder(record) {
  if (useRedis()) { await redis(["LPUSH", ORDERS_KEY, JSON.stringify(record)]); return; }
  if (onVercel) throw new StorageNotConfigured("Redis n'est pas connecté à ce projet Vercel.");
  fileQueue = fileQueue.catch(() => {}).then(async () => {
    await fs.promises.mkdir(DATA_DIR, { recursive: true });
    await fs.promises.appendFile(ORDERS_FILE, JSON.stringify(record) + "\n", { mode: 0o600 });
  });
  return fileQueue;
}

async function readOrders(limit = 500) {
  let lines;
  if (useRedis()) lines = (await redis(["LRANGE", ORDERS_KEY, 0, limit - 1])) || [];
  else if (onVercel) throw new StorageNotConfigured("Redis n'est pas connecté à ce projet Vercel.");
  else lines = (await fs.promises.readFile(ORDERS_FILE, "utf8").catch(() => "")).split("\n").filter(Boolean).reverse().slice(0, limit);
  return lines.map(line => { try { return typeof line === "string" ? JSON.parse(line) : line; } catch { return null; } }).filter(Boolean);
}

/* Compteur à fenêtre fixe : renvoie le nombre d'appels dans la fenêtre (y compris celui-ci). */
const memory = new Map();
async function incr(key, windowSec) {
  if (useRedis()) {
    try {
      const n = await redis(["INCR", key]);
      if (n === 1) await redis(["EXPIRE", key, windowSec]);
      return Number(n);
    } catch { /* repli sur la mémoire locale */ }
  }
  const now = Date.now();
  const hits = (memory.get(key) || []).filter(t => now - t < windowSec * 1000);
  hits.push(now); memory.set(key, hits);
  return hits.length;
}
async function peek(key, windowSec) {
  if (useRedis()) { try { return Number(await redis(["GET", key])) || 0; } catch { /* mémoire */ } }
  const now = Date.now();
  return (memory.get(key) || []).filter(t => now - t < windowSec * 1000).length;
}
async function reset(key) {
  memory.delete(key);
  if (useRedis()) { try { await redis(["DEL", key]); } catch {} }
}

module.exports = { saveOrder, readOrders, incr, peek, reset, StorageNotConfigured, useRedis };
