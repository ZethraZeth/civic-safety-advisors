/** Single source of truth for entity facts. Keep these identical everywhere (site, GBP, LinkedIn, directories). */
export const SITE_URL = "https://www.civicsafetyadvisors.com";
export const SITE_NAME = "Civic Safety Advisors";
export const TAGLINE = "Protecting What Matters Most";
export const PHONE = "(203) 676-8193";
export const PHONE_E164 = "+12036768193";
export const EMAIL = "info@civicsafetyadvisors.com";
export const CITY = "Branford";
export const STATE = "CT";
/** Office hours as shown on the contact page. Keep the two in step. */
export const OFFICE_HOURS = { days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "09:00", closes: "17:00" };
/** Public profiles for the business itself (Google Business Profile, company LinkedIn page, BBB, etc.). Add URLs here as they are created. */
export const ORG_PROFILES: string[] = [];
export const SERVICE_STATES = ["Connecticut", "New York", "Massachusetts", "Rhode Island"];
/** Public (teaser) assessment start page, served on this domain and proxied to the assessment app. */
export const ASSESS_URL = "/assessment/start";
/** Google Calendar appointment schedule: free 30-minute consultation. */
export const BOOKING_URL = "https://calendar.app.google/x4Cgc6t4JGdN3Ftu7";
export const OG_IMAGE = "/og.jpg";

export const FOUNDER = {
  name: "Seth Hershman",
  title: "Founder and Principal Consultant",
  credentials: "Former Yale University Police detective and Connecticut DESPP policy advisor; M.S. in Investigations, University of New Haven",
  shortCredentials: "Former Yale Police detective, former CT DESPP policy advisor",
  image: "/assets/images/team/seth-hershman.jpg",
  linkedin: "https://www.linkedin.com/in/seth-hershman-08606045/",
};

export const DESCRIPTION =
  "Civic Safety Advisors is a security consulting firm in Branford, Connecticut. We assess risk, write emergency plans, and train staff for houses of worship, schools, property managers, nonprofits, and public organizations in Connecticut, New York, Massachusetts, and Rhode Island.";

export function absoluteUrl(path: string): string {
  return path.startsWith("http") ? path : `${SITE_URL}${path.startsWith("/") ? "" : "/"}${path}`;
}

const TITLE_SUFFIX = ` | ${SITE_NAME}`;
/**
 * Title tag for a page. Adds " | Civic Safety Advisors" when the whole tag stays at 60 characters
 * or fewer, and leaves the site name off when it would not fit. Use for every page title.
 */
export function pageTitle(title: string): { absolute: string } {
  return { absolute: title.length + TITLE_SUFFIX.length <= 60 ? `${title}${TITLE_SUFFIX}` : title };
}
