// Copies the files that make up the site into dist/ (what Render publishes).
// Usage: npm run build. No dependencies; works on Windows, macOS and Linux.

const fs = require("fs");
const path = require("path");

const root = path.join(__dirname, "..");
const dist = path.join(root, "dist");

// Everything the site needs. Add new pages or folders here.
const SITE_FILES = ["index.html", "projects.html", "skills.html", "assets"];

fs.rmSync(dist, { recursive: true, force: true });
fs.mkdirSync(dist);

for (const entry of SITE_FILES) {
  fs.cpSync(path.join(root, entry), path.join(dist, entry), { recursive: true });
  console.log(`copied ${entry}`);
}
console.log(`Site ready in ${path.relative(root, dist)}/`);
