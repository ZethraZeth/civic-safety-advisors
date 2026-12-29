#!/usr/bin/env node
/**
 * Build check. Runs after `next build` and reads the built HTML and sitemap.
 * Fails the build when:
 *  - a page title is longer than 60 characters, or missing
 *  - a meta description is shorter than 110 or longer than 160 characters, or missing
 *  - the sitemap has a lastmod that is not a plain YYYY-MM-DD date (a timestamp means build time leaked in)
 *  - every sitemap lastmod is the same, or most of them are today's date
 *  - the sitemap and the built pages do not list the same URLs
 * Run with --report to print every title and description.
 */
import { readFileSync, readdirSync, statSync, existsSync } from "node:fs";
import { join, relative } from "node:path";

const APP = join(process.cwd(), ".next", "server", "app");
const TITLE_MAX = 60, DESC_MIN = 110, DESC_MAX = 160;
const report = process.argv.includes("--report");
const errors = [];

const decode = (s) => s.replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#x27;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">");
function walk(dir) {
  return readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? walk(p) : p.endsWith(".html") ? [p] : [];
  });
}

if (!existsSync(APP)) { console.error("check-seo: no build output found. Run next build first."); process.exit(1); }

const pages = [];
for (const file of walk(APP)) {
  let route = "/" + relative(APP, file).replace(/\.html$/, "");
  if (route === "/index") route = "/";
  if (route === "/_not-found") continue;
  const html = readFileSync(file, "utf8");
  const title = decode((html.match(/<title>([^<]*)<\/title>/) || [])[1] || "");
  const desc = decode((html.match(/<meta name="description" content="([^"]*)"/) || [])[1] || "");
  pages.push({ route, title, desc });
  if (!title) errors.push(`${route}: missing title`);
  else if (title.length > TITLE_MAX) errors.push(`${route}: title is ${title.length} characters (max ${TITLE_MAX}): ${title}`);
  if (!desc) errors.push(`${route}: missing meta description`);
  else if (desc.length < DESC_MIN || desc.length > DESC_MAX) errors.push(`${route}: description is ${desc.length} characters (allowed ${DESC_MIN}-${DESC_MAX})`);
}
pages.sort((a, b) => a.route.localeCompare(b.route));
if (report) for (const p of pages) console.log(`${p.route}\n  title (${p.title.length}): ${p.title}\n  description (${p.desc.length}): ${p.desc}`);

// Sitemap
const smPath = join(APP, "sitemap.xml.body");
if (!existsSync(smPath)) errors.push("sitemap.xml was not built");
else {
  const xml = readFileSync(smPath, "utf8");
  const entries = [...xml.matchAll(/<url>\s*<loc>([^<]+)<\/loc>(?:\s*<lastmod>([^<]*)<\/lastmod>)?/g)].map((m) => ({ loc: m[1], lastmod: m[2] }));
  const today = new Date().toISOString().slice(0, 10);
  for (const e of entries) {
    if (!e.lastmod) errors.push(`sitemap: ${e.loc} has no lastmod`);
    else if (!/^\d{4}-\d{2}-\d{2}$/.test(e.lastmod)) errors.push(`sitemap: ${e.loc} lastmod "${e.lastmod}" is not a plain date. Use the page's stored lastModified, never build time.`);
    else if (e.lastmod > today) errors.push(`sitemap: ${e.loc} lastmod ${e.lastmod} is in the future`);
  }
  const distinct = new Set(entries.map((e) => e.lastmod));
  if (entries.length > 1 && distinct.size === 1) errors.push(`sitemap: all ${entries.length} lastmod values are identical (${[...distinct][0]})`);
  const todayCount = entries.filter((e) => e.lastmod === today).length;
  if (entries.length > 4 && todayCount > entries.length / 2) errors.push(`sitemap: ${todayCount} of ${entries.length} lastmod values are today's date, which looks like build time`);
  const paths = new Set(entries.map((e) => new URL(e.loc).pathname));
  for (const p of pages) if (!paths.has(p.route)) errors.push(`sitemap: built page ${p.route} is missing from the sitemap`);
  const built = new Set(pages.map((p) => p.route));
  for (const p of paths) if (!built.has(p)) errors.push(`sitemap: ${p} is listed but was not built`);
  if (report) console.log(`\nsitemap: ${entries.length} URLs, ${distinct.size} distinct lastmod dates`);
}

if (errors.length) {
  console.error(`\ncheck-seo: ${errors.length} problem(s)\n` + errors.map((e) => " - " + e).join("\n"));
  process.exit(1);
}
console.log(`check-seo: ${pages.length} pages pass (titles <= ${TITLE_MAX}, descriptions ${DESC_MIN}-${DESC_MAX}, sitemap dates explicit and varied)`);
