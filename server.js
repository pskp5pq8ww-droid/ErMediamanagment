// Minimal Node static server for Hostinger (mirrors the headlights deploy pattern).
// Hostinger runs `npm install` (no dependencies here) then `npm start` ->
// `node server.js`, which serves the prebuilt static site in /public.
// The Next.js source lives in /source; it is built locally/CI into /public.
const http = require("http");
const fs = require("fs");
const path = require("path");

const ROOT = path.join(__dirname, "public");
const PORT = process.env.PORT || 8080;

const TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".gif": "image/gif",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
  ".ttf": "font/ttf",
  ".txt": "text/plain; charset=utf-8",
  ".map": "application/json; charset=utf-8",
  ".xml": "application/xml",
};

function send(res, status, data, type) {
  res.writeHead(status, { "Content-Type": type || "application/octet-stream" });
  res.end(data);
}

// Try a list of file candidates in order; fall back to 404.html.
function tryFiles(candidates, res) {
  const next = (i) => {
    if (i >= candidates.length) {
      fs.readFile(path.join(ROOT, "404.html"), (e, d) =>
        e ? send(res, 404, "Not found", "text/plain") : send(res, 404, d, TYPES[".html"]),
      );
      return;
    }
    const f = candidates[i];
    fs.readFile(f, (err, data) => {
      if (err) return next(i + 1);
      send(res, 200, data, TYPES[path.extname(f).toLowerCase()] || "application/octet-stream");
    });
  };
  next(0);
}

http
  .createServer((req, res) => {
    let urlPath = decodeURIComponent((req.url || "/").split("?")[0]);
    if (urlPath.includes("\0")) return send(res, 400, "Bad request", "text/plain");

    const rel = urlPath.replace(/^\/+/, "");
    const base = path.join(ROOT, rel);
    if (!base.startsWith(ROOT)) return send(res, 403, "Forbidden", "text/plain");

    const candidates = [];
    if (urlPath === "/") {
      candidates.push(path.join(ROOT, "index.html"));
    } else if (urlPath.endsWith("/")) {
      candidates.push(path.join(base, "index.html")); // /portal/ -> portal/index.html
    } else {
      candidates.push(base); // exact file (assets, _next/...)
      candidates.push(base + ".html"); // /foo -> foo.html
      candidates.push(path.join(base, "index.html")); // /portal -> portal/index.html
    }

    tryFiles(candidates, res);
  })
  .listen(PORT, () => {
    console.log(`ERA Digital Management site running on http://localhost:${PORT}`);
  });
