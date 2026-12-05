// Minimal static file server for the portfolio, reachable from the local network.
// Usage: npm start, or node tools/serve.js [folder] [port]
// Default: folder = the project root, port = 8080 (or $PORT). No dependencies.

const http = require("http");
const fs = require("fs");
const path = require("path");
const os = require("os");

const root = path.resolve(process.argv[2] || path.join(__dirname, ".."));
const port = Number(process.argv[3] || process.env.PORT || 8080);

const TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".webp": "image/webp",
  ".ico": "image/x-icon"
};

const server = http.createServer((req, res) => {
  if (req.method !== "GET" && req.method !== "HEAD") {
    res.writeHead(405).end();
    return;
  }

  let urlPath;
  try {
    urlPath = decodeURIComponent(new URL(req.url, "http://localhost").pathname);
  } catch {
    res.writeHead(400).end("Bad request");
    return;
  }

  // Hidden files and folders (.git, .env, …) are never served.
  if (urlPath.split("/").some((part) => part.startsWith("."))) {
    res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" }).end("Not found");
    return;
  }

  // Resolve inside root only; anything that escapes it is refused.
  let file = path.join(root, urlPath);
  if (!file.startsWith(root + path.sep) && file !== root) {
    res.writeHead(403).end("Forbidden");
    return;
  }

  // Short addresses, like on Render: /skills serves skills.html, /skills/ redirects to /skills.
  if (urlPath.length > 1 && urlPath.endsWith("/") && fs.existsSync(file.replace(/[\\/]+$/, "") + ".html")) {
    res.writeHead(301, { Location: urlPath.slice(0, -1) }).end();
    return;
  }
  if (!path.extname(file) && fs.existsSync(file + ".html")) file += ".html";

  fs.stat(file, (err, stat) => {
    if (!err && stat.isDirectory()) file = path.join(file, "index.html");
    fs.readFile(file, (readErr, data) => {
      if (readErr) {
        res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" }).end("Not found");
        return;
      }
      res.writeHead(200, {
        "Content-Type": TYPES[path.extname(file).toLowerCase()] || "application/octet-stream",
        "Cache-Control": "no-cache"
      });
      res.end(req.method === "HEAD" ? undefined : data);
    });
  });
});

server.listen(port, "0.0.0.0", () => {
  console.log(`Serving ${root}`);
  console.log(`  This computer: http://localhost:${port}/`);
  for (const addrs of Object.values(os.networkInterfaces())) {
    for (const a of addrs || []) {
      if (a.family === "IPv4" && !a.internal) console.log(`  Local network: http://${a.address}:${port}/`);
    }
  }
});
