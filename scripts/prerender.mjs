import { readFile, writeFile, rm } from "node:fs/promises";
import assert from "node:assert/strict";
import { organization, pages, siteUrl, renderPublicPage } from "../.seo-build/render.js";

const template = await readFile("dist/index.html", "utf8");
const escape = (value) => String(value).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
const originalHead = /<!-- seo:start -->[\s\S]*?<!-- seo:end -->/;
assert.match(template, originalHead);
assert.ok(template.includes('<div id="root"></div>'));
function head(path, page) {
  const title = escape(page?.title ?? "Healing Beyond Diagnosis Initiative");
  const description = escape(page?.description ?? "Educational and reflective resources from Healing Beyond Diagnosis Initiative.");
  const url = page ? escape(siteUrl + path) : "";
  return [
    `<title>${title}</title>`,
    `<meta name="description" content="${description}" />`,
    `<meta name="robots" content="${page ? "index, follow" : "noindex, follow"}" />`,
    ...(page ? [`<link rel="canonical" href="${url}" />`, `<meta property="og:url" content="${url}" />`] : []),
    '<meta property="og:type" content="website" />',
    '<meta property="og:site_name" content="Healing Beyond Diagnosis Initiative" />',
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${description}" />`,
    `<meta property="og:image" content="${siteUrl}/logo.png" />`,
    '<meta property="og:image:alt" content="Healing Beyond Diagnosis Initiative logo" />',
    '<meta name="twitter:card" content="summary_large_image" />',
    `<meta name="twitter:title" content="${title}" />`,
    `<meta name="twitter:description" content="${description}" />`,
    `<meta name="twitter:image" content="${siteUrl}/logo.png" />`,
    ...((path === "/" || path === "/about") ? [`<script id="hbdi-organization-schema" type="application/ld+json">${JSON.stringify(organization).replaceAll("<","\\u003c")}</script>`] : []),
  ].join("\n    ");
}
const fallback = template.replace(originalHead, () => head(null, null));
assert.match(fallback, /noindex, follow/);
await writeFile("dist/app.html", fallback);
const urls = [];
for (const [path, page] of Object.entries(pages)) {
  const html = template.replace(originalHead, () => head(path, page))
    .replace('<div id="root"></div>', () => '<div id="root">' + renderPublicPage(path) + '</div>');
  assert.match(html, /<h1(?:\s|>)/);
  assert.ok(html.includes(escape(page.title)));
  assert.ok(html.includes('href="' + siteUrl + path + '"'));
  assert.ok(html.includes("index, follow") && !html.includes("noindex, follow"));
  assert.ok(html.includes("/_vercel/insights/script.js") && html.includes("colibIFrame"));
  const output = path === "/" ? "dist/index.html" : "dist" + path + ".html";
  await writeFile(output, html);
  urls.push(`  <url><loc>${siteUrl + path}</loc></url>`);
  console.log("SEO verified:", path, html.length, "characters");
}
await writeFile("dist/sitemap.xml", '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + urls.join("\n") + "\n</urlset>\n");
await writeFile("dist/robots.txt", "User-agent: *\nAllow: /\nSitemap: " + siteUrl + "/sitemap.xml\n");
await rm(".seo-build", { recursive: true, force: true });
console.log(`Verified ${urls.length} prerendered public pages, noindex SPA fallback, sitemap and robots.txt.`);
