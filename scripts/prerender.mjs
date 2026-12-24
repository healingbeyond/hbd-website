import { readFile, writeFile, rm } from "node:fs/promises";
import assert from "node:assert/strict";
import { organization, pages, siteUrl, renderPublicPage } from "../.seo-build/render.js";

const template = await readFile("dist/index.html", "utf8");
const escape = (value) => String(value).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
const originalHead = /<!-- seo:start -->[\s\S]*?<!-- seo:end -->/;
assert.match(template, originalHead);
assert.ok(template.includes('<div id="root"></div>'));
const orcidUrl = "https://orcid.org/0009-0007-5415-3028";
const paperDoiUrl = "https://doi.org/10.5281/zenodo.25586475";
const paperTitle = "Beyond Improvement: Rethinking Recovery, Identity, and Personal Autonomy Following Life-Changing Conditions";
const paperSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": siteUrl + "/beyond-diagnosis-theory#webpage",
      url: siteUrl + "/beyond-diagnosis-theory",
      name: "Beyond Diagnosis Theory™",
      citation: { "@id": paperDoiUrl }
    },
    {
      "@type": "ScholarlyArticle",
      "@id": paperDoiUrl,
      url: paperDoiUrl,
      identifier: "10.5281/zenodo.25586475",
      headline: paperTitle,
      genre: "Working paper",
      creativeWorkStatus: "Conceptual working paper; not peer-reviewed or clinically validated",
      datePublished: "2026-12-23",
      version: "1.0",
      inLanguage: "en",
      isAccessibleForFree: true,
      author: { "@type": "Person", name: "Corey Furnival", url: siteUrl + "/about", sameAs: orcidUrl },
      publisher: { "@type": "Organization", name: "Zenodo", url: "https://zenodo.org/" },
      license: "https://creativecommons.org/licenses/by-nc-nd/4.0/",
    }
  ]
};
const organizationWithOrcid = { ...organization, founder: { ...organization.founder, sameAs: orcidUrl } };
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
    ...((path === "/" || path === "/about") ? [`<script id="hbdi-organization-schema" type="application/ld+json">${JSON.stringify(organizationWithOrcid).replaceAll("<","\\u003c")}</script>`] : []),
    ...(path === "/beyond-diagnosis-theory" ? [`<script id="hbdi-working-paper-schema" type="application/ld+json">${JSON.stringify(paperSchema).replaceAll("<","\\u003c")}</script>`] : []),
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
  if (path === "/beyond-diagnosis-theory") {
    assert.ok(html.includes(paperDoiUrl) && html.includes(orcidUrl));
    assert.ok(html.includes("hbdi-working-paper-schema") && html.includes(paperTitle));
    assert.ok(html.includes("not peer-reviewed or clinically validated"));
  }
  if (path === "/about") assert.ok(html.includes(orcidUrl) && html.includes(paperDoiUrl));
  const output = path === "/" ? "dist/index.html" : "dist" + path + ".html";
  await writeFile(output, html);
  urls.push(`  <url><loc>${siteUrl + path}</loc></url>`);
  console.log("SEO verified:", path, html.length, "characters");
}
await writeFile("dist/sitemap.xml", '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + urls.join("\n") + "\n</urlset>\n");
await writeFile("dist/robots.txt", "User-agent: *\nAllow: /\nSitemap: " + siteUrl + "/sitemap.xml\n");
await rm(".seo-build", { recursive: true, force: true });
console.log(`Verified ${urls.length} prerendered public pages, noindex SPA fallback, sitemap and robots.txt.`);
