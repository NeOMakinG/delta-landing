// Sync the Vite build output (site/dist) into the repo root, which GitHub
// Pages serves directly (legacy build: branch main, path "/").
// Usage: npm run build:pages  (from site/)
import { cpSync, existsSync, readdirSync, rmSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const site = dirname(fileURLToPath(import.meta.url));
const root = join(site, "..");
const dist = join(site, "dist");

if (!existsSync(join(dist, "index.html"))) {
  console.error("site/dist/index.html missing — run the build first.");
  process.exit(1);
}

// Remove previous build artifacts at the root (never touches site/ or .git).
for (const entry of ["index.html", "assets", "img", "favicon.ico", "favicon-16.png", "favicon-32.png", "apple-touch-icon.png", "site.webmanifest", "icon-192.png", "icon-512.png", "icon-512-maskable.png"]) {
  rmSync(join(root, entry), { recursive: true, force: true });
}

for (const entry of readdirSync(dist)) {
  cpSync(join(dist, entry), join(root, entry), { recursive: true });
}

console.log("Synced site/dist -> repo root for GitHub Pages.");
