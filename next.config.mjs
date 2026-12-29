/** @type {import('next').NextConfig} */
const ASSESS_ORIGIN = "https://assess.civicsafetyadvisors.com";

// Service pages merged into another page on 2026-12-29. Keep in step with retiredServices in lib/services.ts.
const RETIRED_SERVICES = {
  "physical-security-review": "threat-vulnerability-assessment",
  "video-systems-review": "building-access-control",
  "parking-lot-security": "building-access-control",
  "emergency-operations-plans": "emergency-response-plans",
  "safety-team-training": "staff-training",
  "active-shooter-training": "staff-training",
  "safety-team-procedures": "policy-procedure-review",
  "state-licensing": "security-personnel-management",
};

const nextConfig = {
  // Permanent (308) redirects, one hop, from each retired service URL to the page that absorbed it.
  async redirects() {
    return Object.entries(RETIRED_SERVICES).map(([from, to]) => ({
      source: `/services/${from}`,
      destination: `/services/${to}`,
      permanent: true,
    }));
  },
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [640, 750, 828, 1080, 1200, 1600, 2000],
  },
  // /assessment is this site's landing page. Everything under it (/assessment/start, /assessment/assess/REF,
  // /assessment/api/*, /assessment/_next/*) is the assessment app, served by the proxy below.
  // ?via=site tells the app the request came through the main site, which puts it in teaser mode.
  async rewrites() {
    return {
      afterFiles: [
        { source: "/assessment/:path+", destination: `${ASSESS_ORIGIN}/assessment/:path+?via=site` },
      ],
    };
  },
};

export default nextConfig;
