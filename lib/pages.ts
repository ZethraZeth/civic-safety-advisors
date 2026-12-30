/**
 * Title, meta description and last-modified date for every fixed page (pages that are not
 * generated from lib/services.ts, lib/industries.ts, lib/locations.ts or lib/blog.ts).
 *
 * lastModified is YYYY-MM-DD. Change it only when that page's visible content changes.
 * The sitemap reads it, and Google ignores sitemap dates that are not accurate.
 * Titles: 60 characters or fewer for the whole tag. Descriptions: 120-155 characters.
 * `npm run build` runs scripts/check-seo.mjs, which fails the build when these limits are broken.
 */
export interface PageMeta {
  path: string;
  /** Short title. pageTitle() adds the site name when the result fits in 60 characters. */
  title: string;
  description: string;
  lastModified: string;
}

export const PAGES = {
  home: {
    path: "/",
    title: "Security Consulting in Connecticut",
    description: "Security assessments, emergency plans, and staff training for houses of worship, schools, property managers, and nonprofits in CT, NY, MA, and RI.",
    lastModified: "2026-12-27",
  },
  about: {
    path: "/about",
    title: "About Seth Hershman",
    description: "Seth Hershman, a former Yale University Police detective and Connecticut DESPP policy advisor, founded Civic Safety Advisors in Branford, Connecticut.",
    lastModified: "2026-12-27",
  },
  assessment: {
    path: "/assessment",
    title: "Free Security Self-Assessment",
    description: "A free 20-minute security self-assessment. You get a score for each area, a prioritized action list, and a PDF for your board, insurer, or grant file.",
    lastModified: "2026-12-27",
  },
  blog: {
    path: "/blog",
    title: "Security Planning Blog",
    description: "Security planning articles for houses of worship, schools, housing providers, nonprofits, and employers in Connecticut and nearby states.",
    lastModified: "2026-11-07",
  },
  grantGuide: {
    path: "/connecticut-nonprofit-security-grant",
    title: "Connecticut Nonprofit Security Grant Program (NSGP) Guide",
    description: "A guide to the federal and Connecticut Nonprofit Security Grant Programs: who qualifies, timelines, the required assessment, and what the money can buy.",
    lastModified: "2026-12-12",
  },
  contact: {
    path: "/contact",
    title: "Contact Us | Branford, CT",
    description: "Call Civic Safety Advisors in Branford, Connecticut at (203) 676-8193, send a message, or schedule a free 30-minute consultation.",
    lastModified: "2026-12-27",
  },
  industries: {
    path: "/industries",
    title: "Industries We Serve",
    description: "Security consulting for houses of worship, schools, property managers, housing providers, nonprofits, and municipalities in CT, NY, MA, and RI.",
    lastModified: "2026-11-10",
  },
  locations: {
    path: "/locations",
    title: "Service Areas: CT, NY, MA and RI",
    description: "Civic Safety Advisors is based in Branford, Connecticut and works on site with organizations in Connecticut, New York, Massachusetts, and Rhode Island.",
    lastModified: "2026-11-10",
  },
  privacy: {
    path: "/privacy",
    title: "Privacy Policy",
    description: "The privacy policy for civicsafetyadvisors.com: what information Civic Safety Advisors collects through this website and how it is used.",
    lastModified: "2026-12-30",
  },
  resources: {
    path: "/resources",
    title: "Free Security Resources",
    description: "Free tools from Civic Safety Advisors: a 20-minute security self-assessment and a guide to the federal and Connecticut Nonprofit Security Grant Programs.",
    lastModified: "2026-11-07",
  },
  services: {
    path: "/services",
    title: "Security Consulting Services",
    description: "Security assessments, policy review, emergency planning, workplace violence prevention, and staff training for organizations in CT, NY, MA, and RI.",
    lastModified: "2026-11-07",
  },
  terms: {
    path: "/terms",
    title: "Terms of Service",
    description: "The terms of service for civicsafetyadvisors.com: the conditions for using this website and the information Civic Safety Advisors publishes on it.",
    lastModified: "2026-11-07",
  },
} satisfies Record<string, PageMeta>;

/** Latest of several YYYY-MM-DD dates. */
export function latestDate(...dates: string[]): string {
  return dates.reduce((a, b) => (b > a ? b : a));
}
