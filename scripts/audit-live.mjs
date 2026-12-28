#!/usr/bin/env node
/**
 * Live post-build SEO, internal-linking, performance & indexation audit.
 * Crawls 100% of URLs from /sitemap.xml against a running production server
 * (default: http://127.0.0.1:3000 or AUDIT_BASE_URL) with zero external dependencies.
 */

import assert from "node:assert/strict";

const BASE_URL = (process.env.AUDIT_BASE_URL || "http://127.0.0.1:3000").replace(/\/+$/, "");
const EXPECTED_ORIGIN = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://chipotle-guide.example"
).replace(/\/+$/, "");

const LEGAL_PATHS = new Set([
  "/a-propos",
  "/contact",
  "/mentions-legales",
  "/conditions-generales-utilisation",
  "/politique-de-confidentialite",
  "/politique-de-cookies",
]);

const WEAK_ANCHORS = new Set([
  "cliquez ici",
  "ici",
  "en savoir plus",
  "voir plus",
  "découvrir",
  "lire",
  "voir",
  "plus d'infos",
]);

function decodeEntities(str) {
  return str
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&nbsp;/g, " ");
}

function stripTags(html) {
  return decodeEntities(
    html
      .replace(/<!--[\s\S]*?-->/g, "")
      .replace(/<script[\s\S]*?<\/script>/gi, " ")
      .replace(/<style[\s\S]*?<\/style>/gi, " ")
      .replace(/<[^>]+>/g, " ")
  )
    .replace(/\s+/g, " ")
    .trim();
}

async function fetchText(path) {
  const res = await fetch(`${BASE_URL}${path}`, {
    headers: { "Accept-Encoding": "gzip" },
    redirect: "manual",
  });
  const text = await res.text();
  return { status: res.status, headers: res.headers, text };
}

async function run() {
  console.log(`\n=== Audit SEO, Maillage & Performance en direct (${BASE_URL}) ===\n`);

  const idx = await fetchText("/sitemap.xml");
  assert.equal(idx.status, 200, "Le sitemap index /sitemap.xml doit répondre HTTP 200");
  const segMatches = [...idx.text.matchAll(/<loc>https?:\/\/[^/]+(\/[^<]+)<\/loc>/g)];
  assert(segMatches.length >= 4, "Le sitemap index doit référencer tous les segments");

  const paths = [];
  for (const [, segPath] of segMatches) {
    const seg = await fetchText(segPath);
    assert.equal(seg.status, 200, `Sitemap segment ${segPath} indisponible`);
    for (const [, locPath] of seg.text.matchAll(/<loc>https?:\/\/[^/]+([^<]*)<\/loc>/g)) {
      paths.push(locPath || "/");
    }
  }

  const pathSet = new Set(paths);
  const seenTitles = new Map();
  const seenDescs = new Map();
  const allAdj = new Map(paths.map((p) => [p, new Set()]));
  const mainIn = new Map(paths.map((p) => [p, new Set()]));
  const errors = [];

  for (const p of paths) {
    const { status, text: html } = await fetchText(p);
    if (status !== 200) {
      errors.push(`${p}: HTTP ${status} (attendu 200)`);
      continue;
    }

    // 1. Title & meta description
    const titleMatch = html.match(/<title>([\s\S]*?)<\/title>/i);
    const title = titleMatch ? decodeEntities(titleMatch[1]).trim() : "";
    if (!title || title.length > 68) {
      errors.push(`${p}: titre invalide ou > 68 car. (${title.length}): "${title}"`);
    }
    if ((title.match(/Chipotle Guide/gi) || []).length > 1) {
      errors.push(`${p}: doublon de marque dans le titre: "${title}"`);
    }
    if (seenTitles.has(title)) {
      errors.push(`${p}: titre dupliqué avec ${seenTitles.get(title)}: "${title}"`);
    }
    seenTitles.set(title, p);

    const descMatch = html.match(/<meta\s+name="description"\s+content="([^"]*)"/i);
    const desc = descMatch ? decodeEntities(descMatch[1]).trim() : "";
    if (desc.length < 100 || desc.length > 168) {
      errors.push(`${p}: méta-description hors plage 100-168 car. (${desc.length})`);
    }
    if (seenDescs.has(desc)) {
      errors.push(`${p}: méta-description dupliquée avec ${seenDescs.get(desc)}`);
    }
    seenDescs.set(desc, p);

    // 2. Canonical & robots indexation
    const canonMatch = html.match(/<link\s+rel="canonical"\s+href="([^"]*)"/i);
    const expectedCanon = p === "/" ? EXPECTED_ORIGIN : `${EXPECTED_ORIGIN}${p}`;
    if (!canonMatch || canonMatch[1] !== expectedCanon) {
      errors.push(`${p}: canonical "${canonMatch?.[1] ?? "ABSENT"}" != "${expectedCanon}"`);
    }
    if (/<meta\s+name="robots"\s+content="[^"]*noindex/i.test(html)) {
      errors.push(`${p}: directive noindex accidentelle détectée`);
    }

    // 3. JSON-LD structured data
    const ldBlocks = [
      ...html.matchAll(/<script\s+type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi),
    ];
    const ldTypes = [];
    for (const [, rawJson] of ldBlocks) {
      try {
        const parsed = JSON.parse(rawJson);
        if (parsed["@type"]) ldTypes.push(parsed["@type"]);
      } catch {
        errors.push(`${p}: JSON-LD invalide`);
      }
    }
    const primaryTypes = ldTypes.filter((t) => t !== "BreadcrumbList" && t !== "FAQPage");
    if (primaryTypes.length === 0) {
      errors.push(`${p}: schéma JSON-LD principal manquant (trouvés: ${ldTypes.join(", ")})`);
    }

    // 4. Main content checks (H1-H3, images, links)
    const mainMatch = html.match(/<main[^>]*>([\s\S]*?)<\/main>/i);
    const mainHtml = mainMatch ? mainMatch[1] : html;

    const headingLevels = [...mainHtml.matchAll(/<h([1-6])\b/gi)].map((m) => Number(m[1]));
    const h1Count = headingLevels.filter((lvl) => lvl === 1).length;
    if (h1Count !== 1) {
      errors.push(`${p}: attendu 1 H1, trouvé ${h1Count}`);
    }
    let prevLvl = 0;
    for (const lvl of headingLevels) {
      if (prevLvl && lvl > prevLvl + 1) {
        errors.push(`${p}: saut de niveau de titre H${prevLvl} -> H${lvl}`);
        break;
      }
      prevLvl = lvl;
    }

    // Images: zero legacy .jpg/.png, descriptive alt required
    for (const [imgTag] of mainHtml.matchAll(/<img\b[^>]*>/gi)) {
      const srcM = imgTag.match(/\bsrc="([^"]*)"/i);
      const altM = imgTag.match(/\balt="([^"]*)"/i);
      const src = srcM ? srcM[1] : "";
      const alt = altM ? decodeEntities(altM[1]).trim() : "";
      if (/\.(jpe?g|png)(\?|$)/i.test(src)) {
        errors.push(`${p}: image non WebP/AVIF détectée (${src})`);
      }
      if (alt.length < 15) {
        errors.push(`${p}: alt text trop court (${alt.length} car.) sur ${src}`);
      }
    }

    // Links across whole page (reachability) & inside <main> (contextual graph + anchors)
    for (const [, rawHref] of html.matchAll(/<a\b[^>]*\bhref="(\/[^"#?]*)"/gi)) {
      const dst = rawHref === "/" ? "/" : rawHref.replace(/\/+$/, "").toLowerCase();
      if (dst !== p && pathSet.has(dst)) {
        allAdj.get(p).add(dst);
      }
    }

    const mainWithoutBc = mainHtml.replace(
      /<nav[^>]*aria-label="Fil d(?:'|&#x27;)Ariane"[^>]*>[\s\S]*?<\/nav>/gi,
      ""
    );
    for (const [, rawHref, inner] of mainWithoutBc.matchAll(
      /<a\b[^>]*\bhref="(\/[^"#?]*)"[^>]*>([\s\S]*?)<\/a>/gi
    )) {
      const dst = rawHref === "/" ? "/" : rawHref.replace(/\/+$/, "").toLowerCase();
      const anchor = stripTags(inner);
      if (dst !== p && pathSet.has(dst)) {
        mainIn.get(dst).add(p);
      } else if (!pathSet.has(dst) && dst !== "/sitemap.xml" && dst !== "/robots.txt") {
        errors.push(`${p}: lien interne cassé ou hors sitemap -> ${dst}`);
      }
      const low = anchor.toLowerCase();
      if (WEAK_ANCHORS.has(low) || low.startsWith("/")) {
        errors.push(`${p}: texte d'ancre faible ou URL brute "${anchor}" -> ${dst}`);
      }
    }
  }

  // 5. BFS click depth from / and anti-isolation check
  const depth = new Map([["/", 0]]);
  const queue = ["/"];
  while (queue.length > 0) {
    const u = queue.shift();
    for (const v of allAdj.get(u) || []) {
      if (!depth.has(v)) {
        depth.set(v, depth.get(u) + 1);
        queue.push(v);
      }
    }
  }

  for (const p of paths) {
    if (!depth.has(p)) {
      errors.push(`${p}: page inaccessible depuis l'accueil`);
    } else if (depth.get(p) > 3) {
      errors.push(`${p}: profondeur de clic excessive (${depth.get(p)} > 3)`);
    }
    if (p !== "/" && !LEGAL_PATHS.has(p) && mainIn.get(p).size < 2) {
      errors.push(`${p}: page insuffisamment reliée (${mainIn.get(p).size} lien(s) entrant(s) dans <main>)`);
    }
  }

  if (errors.length > 0) {
    console.error(`❌ Échec de l'audit live (${errors.length} problème(s)):\n`);
    for (const err of errors.slice(0, 30)) {
      console.error(`  - ${err}`);
    }
    process.exit(1);
  }

  const maxDepth = Math.max(...depth.values());
  console.log(`✅ Audit live réussi sur ${paths.length}/${paths.length} pages :`);
  console.log(`   • 0 erreur HTTP / 0 canonical cassé / 0 noindex accidentel`);
  console.log(`   • 0 doublon de titre ou méta-description / 0 saut H1→H3`);
  console.log(`   • 0 image non-WebP / 0 alt manquant / 0 ancre générique`);
  console.log(`   • 0 lien interne cassé / 0 page isolée (profondeur max : ${maxDepth} clics)\n`);
}

run().catch((err) => {
  console.error("Erreur lors de l'audit live:", err);
  process.exit(1);
});
