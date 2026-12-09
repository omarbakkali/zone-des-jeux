"use strict";
/* Serveur local (npm start). Sur Vercel, ce fichier n'est pas utilisé : public/ est servi
   statiquement et api/*.js sont les fonctions serverless. */
const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");

// Mini chargeur .env (sans dépendance)
try {
  for (const line of fs.readFileSync(path.join(__dirname, ".env"), "utf8").split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)\s*$/);
    if (!m || process.env[m[1]] !== undefined) continue;
    process.env[m[1]] = m[2].replace(/^(['"])(.*)\1$/, "$2");
  }
} catch { /* pas de .env : normal */ }

const shop = require("./lib/shop");
const PUBLIC = path.join(__dirname, "public");
const HOST = process.env.HOST || "127.0.0.1";
const PORT = Number(process.env.PORT || 3000);
const TYPES = {
  ".html": "text/html; charset=utf-8", ".css": "text/css; charset=utf-8", ".js": "text/javascript; charset=utf-8",
  ".json": "application/json", ".png": "image/png", ".jpg": "image/jpeg", ".webp": "image/webp", ".svg": "image/svg+xml",
  ".ico": "image/x-icon", ".woff2": "font/woff2", ".woff": "font/woff", ".ttf": "font/ttf", ".txt": "text/plain; charset=utf-8", ".xml": "application/xml"
};
const API = { "/api/orders": shop.orders, "/api/contact": shop.contact, "/admin": shop.admin };

const server = http.createServer(async (req, res) => {
  const pathname = decodeURIComponent(new URL(req.url, "http://x").pathname.replace(/%00/g, ""));
  if (API[pathname]) return API[pathname](req, res);
  if (req.method !== "GET" && req.method !== "HEAD") { res.writeHead(405, { Allow: "GET, HEAD" }); return res.end(); }
  const rel = pathname === "/" ? "/index.html" : pathname;
  const file = path.join(PUBLIC, rel);
  if (!file.startsWith(PUBLIC + path.sep)) { res.writeHead(403); return res.end("Forbidden"); }
  fs.readFile(file, (err, data) => {
    if (err) { res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" }); return res.end("Page introuvable"); }
    res.writeHead(200, { "Content-Type": TYPES[path.extname(file).toLowerCase()] || "application/octet-stream", "X-Content-Type-Options": "nosniff", "Referrer-Policy": "strict-origin-when-cross-origin" });
    res.end(req.method === "HEAD" ? undefined : data);
  });
});

let port = PORT;
const allowFallback = !process.env.PORT;
server.on("error", error => {
  if (error.code === "EADDRINUSE" && allowFallback && port < PORT + 10) { port += 1; return server.listen(port, HOST); }
  console.error(error.message); process.exit(1);
});
server.listen(port, HOST, () => console.log(`Zone de Jeux : http://${HOST}:${port}`));
