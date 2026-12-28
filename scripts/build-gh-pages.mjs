#!/usr/bin/env node
/**
 * Builds a complete static export in ./out suitable for GitHub Pages hosting:
 * 1. Generates public/search-index.json so live search works without /api/search.
 * 2. Temporarily moves server-only dynamic routes (src/app/api, src/app/ads.txt)
 *    out of src/app during `GITHUB_PAGES=true next build` and always restores them.
 * 3. Writes out/.nojekyll so GitHub Pages serves /_next/static/* assets properly.
 */

import fs from "node:fs";
import path from "node:path";
import { execSync } from "node:child_process";

const ROOT = process.cwd();
const BASE_PATH = (process.env.NEXT_PUBLIC_BASE_PATH || "/Chipotle-guide").replace(/\/+$/, "");
const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || `https://webfluenceaaa.github.io${BASE_PATH}`
).replace(/\/+$/, "");

const STASH_DIR = path.join(ROOT, ".gh-pages-stash");
const SERVER_ONLY_ROUTES = [
  { src: path.join(ROOT, "src/app/api"), dst: path.join(STASH_DIR, "api") },
  { src: path.join(ROOT, "src/app/ads.txt"), dst: path.join(STASH_DIR, "ads.txt") },
];

const searchIndexPath = path.join(ROOT, "public/search-index.json");

function restoreRoutes() {
  for (const item of SERVER_ONLY_ROUTES) {
    if (fs.existsSync(item.dst) && !fs.existsSync(item.src)) {
      fs.renameSync(item.dst, item.src);
    }
  }
  if (fs.existsSync(STASH_DIR)) {
    fs.rmSync(STASH_DIR, { recursive: true, force: true });
  }
}

try {
  console.log(`\n=== Export statique GitHub Pages (basePath=${BASE_PATH}) ===\n`);

  // 1. Export static search index JSON
  execSync(
    `npx tsx -e "import fs from 'node:fs'; import { getSearchIndex } from './src/content/registry'; fs.writeFileSync('public/search-index.json', JSON.stringify(getSearchIndex()));"`,
    { cwd: ROOT, stdio: "inherit" }
  );

  // 2. Stash server-only dynamic routes that Next.js output:"export" cannot bundle
  fs.mkdirSync(STASH_DIR, { recursive: true });
  for (const item of SERVER_ONLY_ROUTES) {
    if (fs.existsSync(item.src)) {
      fs.renameSync(item.src, item.dst);
    }
  }

  // Clear stale Next.js generated types referencing stashed routes
  fs.rmSync(path.join(ROOT, ".next/types"), { recursive: true, force: true });

  // 3. Run static export build
  execSync("npx next build", {
    cwd: ROOT,
    stdio: "inherit",
    env: {
      ...process.env,
      GITHUB_PAGES: "true",
      NEXT_PUBLIC_STATIC_EXPORT: "true",
      NEXT_PUBLIC_BASE_PATH: BASE_PATH,
      NEXT_PUBLIC_SITE_URL: SITE_URL,
    },
  });

  // 4. Write .nojekyll so GitHub Pages serves /_next/* assets
  const outDir = path.join(ROOT, "out");
  fs.writeFileSync(path.join(outDir, ".nojekyll"), "");

  // 5. Sanity-check generated output
  const mustExist = [
    "index.html",
    ".nojekyll",
    "search-index.json",
    "images/hero-bowl.webp",
    "images/products/poulet-grille-chicken.webp",
    "calculateur-calories/index.html",
    "prix/index.html",
    "sitemap.xml",
    "robots.txt",
  ];
  for (const rel of mustExist) {
    const full = path.join(outDir, rel);
    if (!fs.existsSync(full)) {
      throw new Error(`Fichier attendu manquant dans out/: ${rel}`);
    }
  }

  const html = fs.readFileSync(path.join(outDir, "index.html"), "utf-8");
  if (!html.includes(`${BASE_PATH}/images/hero-bowl.webp`)) {
    throw new Error(`basePath manquant sur hero-bowl.webp dans out/index.html`);
  }

  console.log(`\n✅ Export statique GitHub Pages prêt dans ./out (${SITE_URL})\n`);
} finally {
  restoreRoutes();
  if (fs.existsSync(searchIndexPath)) {
    fs.rmSync(searchIndexPath, { force: true });
  }
}
