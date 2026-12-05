// Copies the files that make up the site into dist/ (what Render publishes).
// Usage: npm run build. No dependencies; works on Windows, macOS and Linux.
//
// Every .html file in the project root is a page and is copied automatically,
// together with the assets/ folder. Each page except index.html also needs a
// short-address rule in render.yaml (/page -> /page.html); the build stops if one is missing.

const fs = require("fs");
const path = require("path");

const root = path.join(__dirname, "..");
const dist = path.join(root, "dist");

const pages = fs.readdirSync(root).filter((f) => f.endsWith(".html"));

// Check render.yaml has a rewrite for every page, so /page works online too.
const yaml = fs.readFileSync(path.join(root, "render.yaml"), "utf8");
const missing = pages
  .filter((p) => p !== "index.html")
  .filter((p) => !yaml.includes(`destination: /${p}`));
if (missing.length) {
  console.error(`render.yaml has no short-address rule for: ${missing.join(", ")}`);
  console.error("Copy the projects block in render.yaml and change the names.");
  process.exit(1);
}

fs.rmSync(dist, { recursive: true, force: true });
fs.mkdirSync(dist);

for (const entry of [...pages, "assets"]) {
  fs.cpSync(path.join(root, entry), path.join(dist, entry), { recursive: true });
  console.log(`copied ${entry}`);
}
console.log(`Site ready in ${path.relative(root, dist)}/`);
