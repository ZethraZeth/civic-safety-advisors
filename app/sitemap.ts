import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { PAGES, latestDate } from "@/lib/pages";
import { services } from "@/lib/services";
import { recentPosts } from "@/lib/blog";
import { locations } from "@/lib/locations";
import { industries } from "@/lib/industries";

/**
 * Every lastModified here is a stored YYYY-MM-DD date that belongs to the page's own content.
 * Never use new Date() or build time: Google ignores lastmod once it sees it is not accurate.
 * scripts/check-seo.mjs fails the build if a timestamp or a single repeated date appears.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const postDate = (p: (typeof recentPosts)[number]) => p.updatedAt ?? p.publishedAt;
  // Index pages change when an item they list changes.
  const indexDates: Record<string, string> = {
    [PAGES.home.path]: latestDate(PAGES.home.lastModified, ...recentPosts.map(postDate)),
    [PAGES.blog.path]: latestDate(PAGES.blog.lastModified, ...recentPosts.map(postDate)),
    [PAGES.services.path]: latestDate(PAGES.services.lastModified, ...services.map((s) => s.lastModified)),
    [PAGES.industries.path]: latestDate(PAGES.industries.lastModified, ...industries.map((i) => i.lastModified)),
    [PAGES.locations.path]: latestDate(PAGES.locations.lastModified, ...locations.map((l) => l.lastModified)),
  };
  const fixed = Object.values(PAGES).map((p) => ({ url: `${SITE_URL}${p.path}`, lastModified: indexDates[p.path] ?? p.lastModified }));
  const svc = services.map((s) => ({ url: `${SITE_URL}/services/${s.slug}`, lastModified: s.lastModified }));
  const ind = industries.map((i) => ({ url: `${SITE_URL}/industries/${i.slug}`, lastModified: i.lastModified }));
  const loc = locations.map((l) => ({ url: `${SITE_URL}/locations/${l.slug}`, lastModified: l.lastModified }));
  const posts = recentPosts.map((p) => ({ url: `${SITE_URL}/blog/${p.slug}`, lastModified: postDate(p) }));
  return [...fixed, ...svc, ...ind, ...loc, ...posts];
}
