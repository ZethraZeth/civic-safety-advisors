export interface Location {
  slug: string;
  name: string;
  abbreviation: string;
  description: string;
  /** Two-sentence direct answer shown first; written to be quoted by search and AI engines. */
  answer?: string;
  localContext: string;
  /** Meta description, 120-155 characters. */
  metaDescription: string;
  /** YYYY-MM-DD. Change this only when this page's visible content changes. The sitemap reads it. */
  lastModified: string;
  /** Transparent PNG of the state outline, navy fill with brass stroke. */
  image: string;
  whoWeServe: string[];
  /** Page body as H2 sections, specific to this state. Paragraphs and bullets may hold [text](url) links. Pages without sections use the older template layout. */
  sections?: Array<{ heading: string; paragraphs: string[]; bullets?: string[] }>;
  /** Date the state facts in sections were last checked against their sources, YYYY-MM-DD. */
  factsCheckedOn?: string;
  keyServices: Array<{
    title: string;
    description: string;
    serviceSlug: string;
  }>;
}

export const locations: Location[] = [
  {
    slug: "connecticut",
    answer: "Civic Safety Advisors is based in Branford, Connecticut and serves houses of worship, schools, property managers, and nonprofits across the state with on-site security assessments, emergency plans, and training. We prepare the vulnerability assessments that the federal Nonprofit Security Grant Program and the Connecticut NSGP require.",
    name: "Connecticut",
    abbreviation: "CT",
    description: "Connecticut is where we are based and where most of our work is. We work with municipalities, nonprofits, schools, houses of worship, and housing providers across the state.",
    localContext: "Connecticut runs its nonprofit security grants through DESPP's Division of Emergency Management and Homeland Security, and it relies on municipal police and fire departments whose resources and response times differ from New Haven and Hartford to the suburbs and small towns. We know those agencies and those programs, and we build plans around what your town will actually do when called.",
    image: "/assets/images/locations/connecticut.png",
    metaDescription: "Security assessments, emergency plans, and staff training for Connecticut houses of worship, schools, nonprofits, and housing providers. Based in Branford.",
    lastModified: "2026-11-10",
    whoWeServe: [
      "Connecticut municipalities and local government agencies",
      "Nonprofit organizations serving Connecticut communities",
      "K-12 schools, colleges, and universities in Connecticut",
      "Healthcare facilities and medical centers",
      "Faith-based organizations and houses of worship",
      "Community centers and social service agencies"
    ],
    keyServices: [
      {
        title: "Security Strategy & Public Safety Coordination",
        description: "We work out what your town's police, fire, and emergency management already provide and what you still need to arrange yourself.",
        serviceSlug: "security-strategy-coordination"
      },
      {
        title: "Emergency Response Planning",
        description: "We write response procedures for each type of incident, coordinated with your local departments and DEMHS guidance.",
        serviceSlug: "emergency-response-plans"
      },
      {
        title: "Threat & Vulnerability Assessment",
        description: "We write site assessments in the format the federal NSGP and the Connecticut NSGP require.",
        serviceSlug: "threat-vulnerability-assessment"
      },
      {
        title: "Staff Training Programs",
        description: "We deliver security awareness training to nonprofit, school, and municipal staff, on site anywhere in the state.",
        serviceSlug: "staff-training"
      },
      {
        title: "Policy & Procedure Review",
        description: "We read your policies, incident forms, and post orders against Connecticut law and how your building actually runs.",
        serviceSlug: "policy-procedure-review"
      }
    ]
  },
  {
    slug: "new-york",
    name: "New York",
    abbreviation: "NY",
    answer: "Civic Safety Advisors is a security consulting firm based in Branford, Connecticut. We do not have an office in New York. Seth Hershman travels to client sites there for assessments and training, and does document review and writing from Connecticut.",
    description: "This page covers the security grant programs open to New York nonprofits, the New York laws that most often shape a security plan, and how an engagement with us works from Connecticut.",
    localContext: "New York runs the federal Nonprofit Security Grant Program through the Division of Homeland Security and Emergency Services and its own Securing Communities Against Hate Crimes program through the Division of Criminal Justice Services.",
    image: "/assets/images/locations/new-york.png",
    metaDescription: "Security assessments, plans, and training for New York organizations, with notes on New York security grants, workplace violence law, and school safety plans.",
    lastModified: "2026-12-29",
    factsCheckedOn: "2026-12-29",
    whoWeServe: [
      "Houses of worship and faith communities",
      "Nonprofit organizations and community centers",
      "Nonpublic schools, school districts, and childcare programs",
      "Property managers and housing providers",
      "Employers with public-facing staff",
      "Municipalities and public agencies",
    ],
    sections: [
      {
        heading: "Security grants for New York nonprofits and houses of worship",
        paragraphs: [
          "New York nonprofits have two main sources of security funding, run by two different state agencies.",
          "The federal Nonprofit Security Grant Program (NSGP) is administered in New York by the Division of Homeland Security and Emergency Services (DHSES). DHSES states that nonprofit organizations must prequalify in the New York Statewide Financial System (SFS) to apply. Its program page also points applicants to a Unique Entity Identifier from SAM.gov and to registration with the Attorney General's Charities Bureau. Source: [DHSES Nonprofit Security Grant Program](https://www.dhses.ny.gov/nonprofit-programs).",
          "The state program is Securing Communities Against Hate Crimes, administered by the Division of Criminal Justice Services (DCJS). It serves nonprofit organizations at risk of hate crimes or attacks because of their ideology, beliefs, or mission. Grants can fund interior or exterior security improvements, security training, and cybersecurity. DCJS opens each round by posting a request for applications on its website. Source: [New York State: Securing Communities Against Hate Crimes](https://www.governor.ny.gov/apply-securing-communities-against-hate-crimes-grant-program).",
          "In the request for applications DCJS issued in January 2024, each facility needed its own vulnerability assessment, completed on the self-assessment tool attached to the request. An assessment completed within the past three years could be used if it still reflected the facility's current vulnerabilities. Applicants had to be prequalified in SFS by the due date. Read the current request before you apply, because each round sets its own rules, amounts, and deadline. Source: [DCJS request for applications, January 2024 (PDF)](https://www.criminaljustice.ny.gov/ofpa/pdfdocs/FINAL%20DCJS%20Securing%20Communities%20Against%20Hate%20Crimes%20RFA%201-25-24.pdf).",
          "Prequalification and registration take time and can be done before a round opens. The assessment can also be done ahead of time.",
        ],
      },
      {
        heading: "New York laws that affect security planning",
        paragraphs: [
          "These are the state requirements that come up most often in our kind of work. This page summarizes public sources and is not legal advice. Confirm how a rule applies to your organization with the agency or your attorney.",
        ],
        bullets: [
          "Retail employers: the Retail Worker Safety Act applies to employers with 10 or more employees working at retail stores in New York. Covered employers must adopt a retail workplace violence prevention policy and train employees. Starting January 1, 2027, retail employers with 500 or more employees in the state must also provide a silent response button. Source: [NY Department of Labor: Retail Worker Safety](https://dol.ny.gov/retail-worker-safety).",
          "Public employers: Labor Law section 27-b requires the state, its political subdivisions, and public authorities to evaluate their workplaces for factors that put employees at risk of assault. Those with 20 or more full-time permanent employees must keep a written workplace violence prevention program, and employees must be trained at initial assignment and each year after. Source: [Labor Law section 27-b](https://www.nysenate.gov/legislation/laws/LAB/27-B).",
          "Schools: Education Law section 2801-a requires every school district and board of cooperative educational services, and the chancellor in New York City, to adopt a district-wide school safety plan and building-level emergency response plans. Both are reviewed at least once a year. Building-level plans are filed with local law enforcement and the State Police and are confidential. Source: [Education Law section 2801-a](https://www.nysenate.gov/legislation/laws/EDN/2801-A).",
          "Security guards: under General Business Law Article 7-A, a security guard company includes an organization that employs its own guards as well as a company that supplies guards under contract. Guards who serve on a voluntary basis are outside the definition of security guard. Watch, guard, or patrol agency licenses are issued by the Department of State, Division of Licensing Services. Sources: [General Business Law section 89-f](https://nysenate.gov/legislation/laws/GBS/89-F) and [NY Department of State licensing page](https://dos.ny.gov/get-watch-guard-or-patrol-agency-license).",
        ],
      },
      {
        heading: "Which of our services apply in New York",
        paragraphs: [
          "We are consultants. We do not supply guards and we do not sell or install equipment.",
        ],
        bullets: [
          "[Threat and vulnerability assessment](/services/threat-vulnerability-assessment): a written, site-specific assessment for each facility. The findings are what a grant application's vulnerability section and budget are drawn from.",
          "[Security grant application support](/services/security-grant-application-support): the assessment, narrative, and budget lines for a federal NSGP application. Your organization registers, prequalifies, and files.",
          "[Workplace violence risk assessment](/services/workplace-violence-employee-safety): an assessment by site and role with a written prevention program, for employers who need a policy in writing.",
          "[Emergency response and operations plans](/services/emergency-response-plans): building-level procedures for nonpublic schools, houses of worship, and nonprofits, coordinated with local police and fire.",
          "[Hiring and managing security guards](/services/security-personnel-management): what to specify when you contract for guards and what New York requires when you employ your own.",
        ],
      },
      {
        heading: "How an engagement works from Connecticut",
        paragraphs: [
          "Work starts with a free 30-minute call. If we go ahead, you send your existing policies, plans, incident records, and floor plans, and we review them from Connecticut before the visit.",
          "The site work is done in person. Seth travels to New York for the walk-through and staff interviews, on dates agreed in advance. The number of days on site depends on how many buildings are in scope, and it is set in the proposal.",
          "The report is written in Connecticut and reviewed with you by video or in person. Assessments are usually finished within a month of kickoff. Training is delivered on site or by video.",
          "Any travel cost is stated in the proposal before work begins.",
        ],
      },
    ],
    keyServices: [
      {
        title: "Threat & Vulnerability Assessment",
        description: "A written, site-specific assessment for each facility.",
        serviceSlug: "threat-vulnerability-assessment"
      },
      {
        title: "Security Grant Application Support",
        description: "The assessment, narrative, and budget for a federal NSGP application.",
        serviceSlug: "security-grant-application-support"
      },
      {
        title: "Workplace Violence Risk Assessment",
        description: "An assessment by site and role with a written prevention program.",
        serviceSlug: "workplace-violence-employee-safety"
      },
      {
        title: "Emergency Response & Operations Plans",
        description: "Building-level procedures coordinated with local police and fire.",
        serviceSlug: "emergency-response-plans"
      },
      {
        title: "Hiring and Managing Security Guards",
        description: "What to specify in a guard contract and what the state requires.",
        serviceSlug: "security-personnel-management"
      },
    ]
  },
  {
    slug: "massachusetts",
    name: "Massachusetts",
    abbreviation: "MA",
    answer: "Civic Safety Advisors is a security consulting firm based in Branford, Connecticut. We do not have an office in Massachusetts. Seth Hershman travels to client sites there for assessments and training, and does document review and writing from Connecticut.",
    description: "This page covers the federal and state security grants open to Massachusetts nonprofits, the Massachusetts laws that most often shape a security plan, and how an engagement with us works from Connecticut.",
    localContext: "Massachusetts runs the federal Nonprofit Security Grant Program and two state-funded nonprofit security programs through the Office of Grants and Research.",
    image: "/assets/images/locations/massachusetts.png",
    metaDescription: "Security assessments, plans, and training for Massachusetts organizations, with notes on state nonprofit security grants and health care violence law.",
    lastModified: "2026-12-29",
    factsCheckedOn: "2026-12-29",
    whoWeServe: [
      "Houses of worship and faith communities",
      "Nonprofit organizations and community centers",
      "Schools and childcare programs",
      "Hospitals, clinics, and medical offices",
      "Property managers and housing providers",
      "Municipalities and public agencies",
    ],
    sections: [
      {
        heading: "Security grants for Massachusetts nonprofits and houses of worship",
        paragraphs: [
          "The Office of Grants and Research (OGR), part of the Executive Office of Public Safety and Security, runs three programs that Massachusetts nonprofits use for security.",
          "The federal Nonprofit Security Grant Program (NSGP) is for 501(c)(3) nonprofits at high risk of terrorist attack and pays for target hardening and other physical security improvements. In Massachusetts the application materials include an Investment Justification, a budget worksheet, and an OGR risk assessment form. Source: [Mass.gov: Nonprofit Security Grant Program](https://www.mass.gov/how-to/apply-for-a-nonprofit-security-grant).",
          "The Commonwealth Nonprofit Security Grant Program is state-funded. It pays for one-time security upgrades at nonprofits at high risk of terrorist attack or hate crime. The notice for state fiscal year 2027 listed locks and exterior doors, cameras, alarms, lighting, fencing, and access control among the allowable items, and listed salaries, grant writers, and most training as not allowable. Each location needed its own application. In that notice OGR strongly recommended a vulnerability or risk assessment by an outside independent security professional, and applications that included one received points for it in the review. That round closed in November 2026. Source: [OGR notice of availability of grant funds, SFY27 (download)](https://www.mass.gov/doc/fy27-commonwealth-nonprofit-security-grant-program-agf/download).",
          "The Commonwealth Nonprofit Security Personnel Grant Program helps with the cost of security personnel to protect against hate crimes or extremist attacks. It requires the nonprofit to match the state's contribution dollar for dollar. Source: [Mass.gov: Commonwealth Nonprofit Security Personnel Grant Program](https://www.mass.gov/info-details/community-nonprofit-security-personnel-grant-program).",
          "As of December 2026, OGR lists these programs as not currently accepting applications. Amounts, deadlines, and rules change with each round, so read the current notice on Mass.gov before you plan around one.",
        ],
      },
      {
        heading: "Massachusetts laws that affect security planning",
        paragraphs: [
          "These are the state requirements that come up most often in our kind of work. This page summarizes public sources and is not legal advice. Confirm how a rule applies to your organization with the agency or your attorney.",
        ],
        bullets: [
          "Health care employers: on December 17, 2026, the Governor signed An Act Requiring Health Care Employers to Develop and Implement Programs to Prevent Workplace Violence. According to the state's announcement, hospitals and certain other health care facilities will have to assess workplace safety risks every year, keep prevention plans that address staffing, security, employee training, and incident response, set up crisis response teams, and report incidents to the state. The announcement does not give the dates the requirements take effect. Source: [Mass.gov announcement, December 17, 2026](https://mass.gov/news/governor-healey-signs-legislation-to-protect-health-care-workers-and-prevent-workplace-violence).",
          "Schools: under Section 363 of Chapter 159 of the Acts of 2000, the superintendent of each school district meets with the fire chief before the school year to formulate a multi-hazard evacuation plan for each school building. The plan covers fires, hurricanes and other hazardous storms, and disasters in which bodily injury might occur. Each district reviews and updates it every year with the help of the local police and fire departments. Source: [Massachusetts fact sheet on multi-hazard evacuation plans (download)](https://www.mass.gov/doc/multi-hazard-evacuation-plans-in-schools-812012/download).",
          "Security guards: under General Laws chapter 147, section 23, no one may engage in the business of a watch, guard, or patrol agency without a license. Employees of a licensed agency are exempt from holding their own license. Applications go through the State Police Certification Unit. Sources: [M.G.L. c. 147, s. 23](https://malegislature.gov/Laws/GeneralLaws/PartI/TitleXX/Chapter147/Section23) and [Mass.gov: watch guard license](https://www.mass.gov/how-to/apply-for-or-renew-a-private-investigator-or-watch-guard-license).",
        ],
      },
      {
        heading: "Which of our services apply in Massachusetts",
        paragraphs: [
          "We are consultants. We do not supply guards and we do not sell or install equipment, so the assessment is independent of any vendor.",
        ],
        bullets: [
          "[Threat and vulnerability assessment](/services/threat-vulnerability-assessment): an independent written assessment of the kind OGR recommended in its SFY27 notice, with fixes ranked by priority and cost.",
          "[Access control, cameras, lighting and perimeter review](/services/building-access-control): a review of the same categories of equipment the state program funds, so a request is based on findings.",
          "[Workplace violence risk assessment](/services/workplace-violence-employee-safety): an assessment by site and role with a written prevention program, for clinics, medical offices, and other employers whose staff deal with the public.",
          "[Emergency response and operations plans](/services/emergency-response-plans): written procedures for each type of incident, coordinated with your local police and fire departments.",
          "[Staff, safety team and active shooter training](/services/staff-training): training built around your building and your plan.",
        ],
      },
      {
        heading: "How an engagement works from Connecticut",
        paragraphs: [
          "Work starts with a free 30-minute call. After that, the document review is done remotely: you send policies, emergency plans, incident history, and floor plans, and we read them before anyone travels.",
          "Seth then travels from Branford to your site for the walk-through and interviews with staff. The dates, the number of site days, and any travel cost are agreed in the proposal before work begins.",
          "The report is written after the visit and reviewed with you by video or in person. Assessments are usually finished within a month of kickoff. Training sessions are delivered on site or by video.",
        ],
      },
    ],
    keyServices: [
      {
        title: "Threat & Vulnerability Assessment",
        description: "An independent written assessment with fixes ranked by priority and cost.",
        serviceSlug: "threat-vulnerability-assessment"
      },
      {
        title: "Access Control, Cameras, Lighting & Perimeter Review",
        description: "A review of doors, cameras, lighting, and the perimeter.",
        serviceSlug: "building-access-control"
      },
      {
        title: "Workplace Violence Risk Assessment",
        description: "An assessment by site and role with a written prevention program.",
        serviceSlug: "workplace-violence-employee-safety"
      },
      {
        title: "Emergency Response & Operations Plans",
        description: "Written procedures coordinated with local police and fire.",
        serviceSlug: "emergency-response-plans"
      },
      {
        title: "Staff, Safety Team & Active Shooter Training",
        description: "Training built around your building and your plan.",
        serviceSlug: "staff-training"
      },
    ]
  },
  {
    slug: "rhode-island",
    name: "Rhode Island",
    abbreviation: "RI",
    answer: "Civic Safety Advisors is a security consulting firm based in Branford, Connecticut. We do not have an office in Rhode Island. Seth Hershman travels to client sites there for assessments and training, and does document review and writing from Connecticut.",
    description: "This page covers the security grant available to Rhode Island nonprofits, the Rhode Island laws that most often shape a security plan, and how an engagement with us works from Connecticut.",
    localContext: "In Rhode Island the federal Nonprofit Security Grant Program is handled by the Rhode Island Emergency Management Agency.",
    image: "/assets/images/locations/rhode-island.png",
    metaDescription: "Security assessments, plans, and training for Rhode Island organizations, with notes on the nonprofit security grant, school safety plans, and guard licensing.",
    lastModified: "2026-12-29",
    factsCheckedOn: "2026-12-29",
    whoWeServe: [
      "Houses of worship and faith communities",
      "Nonprofit organizations and community centers",
      "School districts and nonpublic schools",
      "Property managers and housing providers",
      "Employers with public-facing staff",
      "Municipalities and public agencies",
    ],
    sections: [
      {
        heading: "Security grants for Rhode Island nonprofits and houses of worship",
        paragraphs: [
          "The main source of security funding for Rhode Island nonprofits is the federal Nonprofit Security Grant Program (NSGP). The Rhode Island Emergency Management Agency (RIEMA) lists it among the non-disaster grants its Grants Division handles. Eligible nonprofit organizations, and consortia of nonprofits, apply as sub-applicants through the state.",
          "RIEMA posts each year's notice of funding opportunity and its roll-out presentation on its grants page, along with a nonprofit security self-assessment among the resources for sub-recipients. The page lists the Grants Division's phone number for questions. Source: [RIEMA non-disaster grants](https://riema.ri.gov/fiscal-branch/non-disaster-grants).",
          "The grant pays for physical security enhancements and other security-related activities at nonprofits at high risk of a terrorist attack. Source: [RIEMA announcement of NSGP awards](https://riema.ri.gov/press-releases/state-rhode-island-awards-federal-grant-money-nonprofits).",
          "RIEMA's grants page does not list a separate state-funded security grant for nonprofits, and we did not find one on other state pages. If your organization has heard of one, ask RIEMA's Grants Division to confirm it.",
          "We do not list a deadline here because each round sets its own. A written assessment of your building can be done before the notice comes out.",
        ],
      },
      {
        heading: "Rhode Island laws that affect security planning",
        paragraphs: [
          "These are the state rules that come up most often in our kind of work. This page summarizes public sources and is not legal advice. Confirm how a rule applies to your organization with the agency or your attorney.",
        ],
        bullets: [
          "Schools: General Laws section 16-21-23 requires each town, city, and regional school committee to adopt a comprehensive school safety plan. The plan is developed by a school safety team that includes representatives of the school committee, teachers, parents, students, school administration, and local law enforcement, fire, and emergency personnel. Each district also conducts a school safety assessment with local police, fire, and the school safety team every three years. Source: [R.I. Gen. Laws section 16-21-23](https://webserver.rilegislature.gov/Statutes/TITLE16/16-21/16-21-23.htm).",
          "Workplace violence: under General Laws section 28-52-2, an employer may ask a court for a temporary restraining order or injunction when an employee has suffered unlawful violence, has received a threat of violence that could be carried out at the worksite, or has been stalked or harassed at the worksite. The employer can do this in addition to, or instead of, filing criminal charges. Records of what happened and when are what such a request rests on, which is one reason to have an incident reporting procedure. Source: [R.I. Gen. Laws section 28-52-2](https://webserver.rilegislature.gov/Statutes/TITLE28/28-52/28-52-2.htm).",
          "Security guards: General Laws chapter 5-5.1 covers private security guard businesses, defined as businesses that furnish guards, watchmen, or patrol services for hire. License applications under the chapter are processed and decided by the Attorney General. If you contract for guards, ask the company for its license. Sources: [R.I. Gen. Laws section 5-5.1-2](https://webserver.rilegislature.gov/Statutes/TITLE5/5-5.1/5-5.1-2.htm) and [section 5-5.1-3](https://webserver.rilegislature.gov/Statutes/TITLE5/5-5.1/5-5.1-3.htm).",
        ],
      },
      {
        heading: "Which of our services apply in Rhode Island",
        paragraphs: [
          "We are consultants. We do not supply guards and we do not sell or install equipment.",
        ],
        bullets: [
          "[Threat and vulnerability assessment](/services/threat-vulnerability-assessment): a written, site-specific assessment with fixes ranked by priority and cost.",
          "[Security grant application support](/services/security-grant-application-support): the assessment, narrative, and budget lines for a federal NSGP application. Your organization registers and files with the state.",
          "[Review of policies, procedures and post orders](/services/policy-procedure-review): including the incident reporting form and escalation procedure that document threats and incidents.",
          "[Emergency response and operations plans](/services/emergency-response-plans): written procedures for nonpublic schools, houses of worship, and nonprofits, coordinated with local police and fire.",
          "[Staff, safety team and active shooter training](/services/staff-training): training for staff, volunteers, and safety teams.",
        ],
      },
      {
        heading: "How an engagement works from Connecticut",
        paragraphs: [
          "Work starts with a free 30-minute call. Next comes a remote review of your documents: policies, emergency plans, incident records, and floor plans.",
          "Rhode Island borders Connecticut, and Seth drives to your site for the walk-through and staff interviews. The number of site days and any travel cost are set in the proposal.",
          "The report is written afterward and reviewed with you by video or in person. Assessments are usually finished within a month of kickoff. Training is delivered at your site or by video.",
        ],
      },
    ],
    keyServices: [
      {
        title: "Threat & Vulnerability Assessment",
        description: "A written, site-specific assessment with fixes ranked by priority and cost.",
        serviceSlug: "threat-vulnerability-assessment"
      },
      {
        title: "Security Grant Application Support",
        description: "The assessment, narrative, and budget for a federal NSGP application.",
        serviceSlug: "security-grant-application-support"
      },
      {
        title: "Review of Policies, Procedures & Post Orders",
        description: "Policies, incident reporting, and escalation procedures.",
        serviceSlug: "policy-procedure-review"
      },
      {
        title: "Emergency Response & Operations Plans",
        description: "Written procedures coordinated with local police and fire.",
        serviceSlug: "emergency-response-plans"
      },
      {
        title: "Staff, Safety Team & Active Shooter Training",
        description: "Training for staff, volunteers, and safety teams.",
        serviceSlug: "staff-training"
      },
    ]
  }
];

export function getLocationBySlug(slug: string): Location | undefined {
  return locations.find((location) => location.slug === slug);
}

export const locationSummaries = locations.map(loc => ({
  slug: loc.slug,
  name: loc.name,
  abbreviation: loc.abbreviation,
  description: loc.description,
  image: loc.image
}));
