export type ServiceCategory = "strategy" | "policy" | "physical" | "emergency";

export interface Service {
  slug: string;
  title: string;
  shortDescription: string;
  /** Title tag when it should differ from the page heading. See pageTitle() in lib/site.ts. */
  metaTitle?: string;
  /** Meta description, 120-155 characters. */
  metaDescription: string;
  /** YYYY-MM-DD. Change this only when this page's visible content changes. The sitemap reads it. */
  lastModified: string;
  /** Two-sentence direct answer shown first on the page; written to be quoted by search and AI engines. */
  answer?: string;
  fullDescription: string;
  icon: "Network" | "FileText" | "Users" | "Shield" | "Cctv" | "Siren" | "GraduationCap" | "Scale" | "ClipboardCheck" | "Building" | "Video" | "AlertTriangle" | "Briefcase" | "UserCheck";
  category: ServiceCategory;
  deliverables: string[];
  process: string[];
  relatedServices: string[]; // slugs
  /** Page body as H2 sections. Paragraphs may hold [text](/path) links. Pages without sections show fullDescription. */
  sections?: Array<{ heading: string; paragraphs: string[]; bullets?: string[] }>;
}

export const services: Service[] = [
  // CATEGORY 0: STRATEGY & COORDINATION
  {
    slug: "security-strategy-coordination",
    metaDescription: "We compare what local police, fire, and emergency management already provide with what you pay for privately, and write a plan for who does what.",
    lastModified: "2026-11-07",
    answer: "Security strategy coordination is a review of what your local police, fire, and emergency management agencies already provide, matched against what you are paying for privately. The result is a written plan that removes overlap, fills real gaps, and names who does what before, during, and after an incident.",
    title: "Security Strategy & Public Safety Coordination",
    shortDescription: "Find out what local police, fire, and emergency management already provide, decide what private security you still need, and settle who does what during an incident.",
    fullDescription: "Most organizations pay for some security privately without knowing what their local public safety agencies already provide for free. We map the two against each other: which services police, fire, and emergency management will deliver, where private security is worth the cost, and how to coordinate both so nothing is duplicated and nothing falls through. You end up with a written pathway for incident response, follow-up, and the next budget cycle.",
    icon: "Network",
    category: "strategy",
    deliverables: [
      "Public Safety Liaison: When and how to bring in law enforcement and emergency services, support during an incident and in the follow-up, help obtaining reports and required records",
      "Public–Private Role Definition: Who is responsible for what among staff, private security, and public responders, so you are not paying twice for the same thing",
      "Security Spend Review: A look at your existing security contracts and services, where they overlap with public resources, and recommendations sized to your budget and your risk",
      "Incident Pathway Design: Step-by-step response pathways for common scenarios, with escalation thresholds and decision points for staff and leadership"
    ],
    process: [
      "Assessment of current public safety relationships and private security arrangements",
      "Analysis of available public resources and response capabilities",
      "Identification of gaps, overlaps, and places to coordinate",
      "Written response pathways and role definitions",
      "Implementation support and ongoing advisory"
    ],
    relatedServices: ["policy-procedure-review", "threat-vulnerability-assessment", "emergency-response-plans"]
  },
  {
    slug: "security-grant-application-support",
    metaDescription: "We prepare the vulnerability assessment, narrative, and budget for a federal or Connecticut Nonprofit Security Grant application. Your team files it.",
    lastModified: "2026-12-12",
    answer: "Security grant application support prepares the material a Nonprofit Security Grant Program application asks for: the site-specific vulnerability assessment, the threat and vulnerability narrative, the budget lines, and complete answers for the self-assessment survey. Your organization registers, certifies, and files the application. We prepare the documents for a flat fee that does not depend on an award.",
    title: "Security Grant Application Support",
    shortDescription: "The vulnerability assessment, narrative, and budget for a federal or Connecticut Nonprofit Security Grant application, prepared so your team can file it.",
    fullDescription: "The federal Nonprofit Security Grant Program and Connecticut's state program both require a written vulnerability assessment, and both ask you to connect every item you request to a documented threat or weakness. We walk the site, write the assessment, and turn the findings into the pieces the application needs: a narrative, a budget with one line per item, and a list of what each grant will and will not pay for. Your organization stays the applicant. You register in the state's EM Grants system, certify the answers, and submit. Neither grant pays for application help or for the assessment, so this is paid from your own funds, and no one can promise an award. The work is most useful when it starts before a round opens, because the 2026 federal window in Connecticut was about three weeks.",
    icon: "FileText",
    category: "strategy",
    deliverables: [
      "Written, site-specific vulnerability assessment that meets the federal and Connecticut requirement, one per building",
      "Threat and vulnerability narrative drafted to each application's format and length limits",
      "Budget lines for each recommended item with a description, quantity, and estimated unit price",
      "A marked list showing which recommendations the federal grant covers, which the state grant covers, and which neither covers",
      "Prepared answers for the online security self-assessment survey, for your staff to review and certify",
      "A registration checklist: EM Grants account, Unique Entity ID from SAM.gov, mission statement on letterhead, and proof of 501(c)(3) status"
    ],
    process: [
      "Eligibility check: 501(c)(3) status, who owns the building, past awards, and how many addresses",
      "Site visit and review of incidents, threats, and existing procedures",
      "Written vulnerability assessment",
      "Draft narrative, budget lines, and survey answers",
      "Review with your team, then you file the application in EM Grants"
    ],
    relatedServices: ["threat-vulnerability-assessment", "building-access-control", "emergency-response-plans"]
  },
  // CATEGORY 1: POLICY & COMPLIANCE
  {
    slug: "workplace-violence-employee-safety",
    metaDescription: "A workplace violence risk assessment by site and by role, including lone-worker exposure, with a written prevention program and reporting process.",
    lastModified: "2026-11-10",
    answer: "A workplace violence and employee safety assessment identifies where your staff are exposed to aggression from the public, clients, or residents, including lone work, home visits, and front-desk interactions. You get written procedures, a reporting process, and training priorities that satisfy OSHA's general duty expectations and your insurer's questions.",
    title: "Workplace Violence Risk Assessment & Employee Safety",
    shortDescription: "A workplace violence risk assessment by site and by role, including lone-worker exposure, with the written prevention program to manage what it finds.",
    fullDescription: "Most security assessments focus on the building. This one focuses on the people who work in it. We evaluate how your staff interact with the public, clients, residents, and applicants; where and when they work alone; what happens after hours; how incidents are reported and escalated; and what training and procedures exist today. The result is a written workplace violence prevention program sized to your organization, with recommendations ranked by cost and impact, written so it can be shared with leadership, your board, and your insurance broker.",
    icon: "UserCheck",
    category: "policy",
    deliverables: [
      "Workplace violence risk assessment by site and by role",
      "Lone-worker and field-staff exposure evaluation with specific controls",
      "Review of incident reporting procedures and escalation thresholds",
      "Written workplace violence prevention program and policy templates",
      "30-60-90 day action list ranked by cost and impact",
      "Leadership or board readout"
    ],
    process: [
      "Scoping call to confirm sites, roles, known concerns, and timeline",
      "Review of policies, incident history, staffing patterns, and site layouts",
      "Site visits and interviews with front-line staff, managers, and leadership",
      "Analysis and recommendations",
      "Report delivery, readout, and optional training"
    ],
    relatedServices: ["threat-vulnerability-assessment", "policy-procedure-review", "staff-training"]
  },
  {
    slug: "policy-procedure-review",
    title: "Review of Policies, Procedures & Post Orders",
    metaDescription: "We review your security policies, incident forms, and post orders against how your building operates, and write procedures for your safety team.",
    lastModified: "2026-12-29",
    answer: "A policy and procedure review reads your existing security policies, incident reporting forms, and post orders against how your building actually operates. We return a marked-up set with the gaps closed and the language made usable by the people who have to follow it, and we write the procedures for a volunteer or staff safety team.",
    shortDescription: "Evaluate and strengthen your security policies, incident reporting procedures, post orders, and safety team procedures.",
    fullDescription: "We read every security-related policy, procedure, incident reporting form, escalation procedure, and post order you have, and compare them with how your building actually operates and with what comparable organizations do. We also write the standard operating procedures for a safety team.",
    icon: "FileText",
    category: "policy",
    sections: [
      {
        heading: "What we review",
        paragraphs: [
          "We read every security-related policy, procedure, incident reporting form, escalation procedure, and post order you have, and compare them with how your building actually operates and with what comparable organizations do. The review finds gaps, contradictions between documents, and language nobody follows, and returns a marked-up set your staff can use.",
        ],
        bullets: [
          "Written assessment report with prioritized recommendations",
          "Gap analysis against current standards and comparable organizations",
          "Updated policy templates",
        ],
      },
      {
        heading: "Post orders and incident reporting",
        paragraphs: [
          "Where post orders are missing or out of date, we develop and refine them. We also write the incident reporting form and the escalation procedure that goes with it.",
        ],
      },
      {
        heading: "Safety team procedures",
        paragraphs: [
          "Safety team procedures define the team's authority, positions, communication, and response steps in writing so volunteers act consistently and within the law.",
          "We write the standard operating procedures for your safety team: when the team activates, how members communicate, what equipment they carry and how they use it, how incidents get documented, and how they hand off to police, fire, and EMS. These are the procedures the team is trained on; see [safety team training](/services/staff-training).",
        ],
        bullets: [
          "Safety team procedures manual",
          "Standard operating procedures",
          "Communication and coordination protocols",
          "Equipment and resource guidelines",
          "Incident documentation requirements",
        ],
      },
    ],
    deliverables: [
      "Written assessment report with prioritized recommendations",
      "Gap analysis against current standards and comparable organizations",
      "Updated policy templates",
      "Post order development and refinement",
      "Incident reporting form and escalation procedure",
      "Safety team procedures manual",
    ],
    process: [
      "Document collection and review",
      "Stakeholder interviews",
      "Gap analysis and review of peer procedures",
      "Draft recommendations and procedures, with team review and feedback",
      "Final report delivery, consultation, and training",
    ],
    relatedServices: [
      "security-personnel-management",
      "staff-training",
      "workplace-violence-employee-safety",
    ]
  },
  {
    slug: "security-personnel-management",
    title: "Hiring and Managing Security Guards & State Licensing",
    metaTitle: "Security Guard Hiring, Management & State Licensing",
    metaDescription: "Help specifying, hiring, supervising, and evaluating security guards, and guidance on which security activities your state requires to be licensed.",
    lastModified: "2026-12-29",
    answer: "Security personnel management covers how to specify, hire, supervise, and evaluate guards, whether contracted or in-house, and which security activities your state requires to be licensed. We write the post orders and performance standards so the guard contract delivers what you are paying for.",
    shortDescription: "We help you specify, hire, supervise, and evaluate security staff, contracted or in-house, and stay within state licensing rules.",
    fullDescription: "We help you build and run a security team: job descriptions, interview questions, performance standards, supervision, and the documentation to terminate someone properly when that becomes necessary. We also tell you which security activities need a license in your state.",
    icon: "Users",
    category: "policy",
    sections: [
      {
        heading: "Hiring and supervising security guards",
        paragraphs: [
          "We help you build and run a security team: job descriptions, interview questions, performance standards, supervision, and the documentation to terminate someone properly when that becomes necessary. Everything is written to comply with the employment and licensing laws in your state.",
        ],
        bullets: [
          "Job descriptions and qualification standards",
          "Interview process and evaluation tools",
          "Performance standards and review process",
          "Termination procedures and documentation",
        ],
      },
      {
        heading: "Contracted or in-house guards",
        paragraphs: [
          "The work applies whether your guards are employed by a contractor or by you. For a guard contract, we write the post orders and performance standards so the contract delivers what you are paying for.",
        ],
      },
      {
        heading: "State licensing and permit requirements",
        paragraphs: [
          "State licensing guidance tells you which security activities in Connecticut, New York, Massachusetts, and Rhode Island require licensed personnel or registered companies, and how to stay compliant when you hire guards or run your own safety team.",
          "We identify the state and local rules that apply to your security program, explain what has to be licensed or registered, and set up the documentation that proves you are compliant. This matters most when you hire a guard company or ask staff or volunteers to take on security duties. It prevents the common mistake of paying for a service the vendor is not licensed to provide.",
        ],
        bullets: [
          "Compliance checklist and action plan",
          "Regulatory requirement documentation",
          "Permit application assistance",
          "Ongoing compliance guidance",
        ],
      },
    ],
    deliverables: [
      "Security personnel management guide",
      "Job descriptions and qualification standards",
      "Interview process and evaluation tools",
      "Performance standards and review process",
      "Termination procedures and documentation",
      "Licensing compliance checklist and action plan",
    ],
    process: [
      "Staffing needs assessment and jurisdiction analysis",
      "Licensing requirement identification and compliance gap assessment",
      "Hiring criteria, interview, and evaluation process design",
      "Performance standards and review process",
      "Documentation, training delivery, and implementation support",
    ],
    relatedServices: [
      "policy-procedure-review",
      "building-access-control",
      "security-strategy-coordination",
    ]
  },
  // CATEGORY 2: PHYSICAL SECURITY ASSESSMENT
  {
    slug: "threat-vulnerability-assessment",
    title: "Threat & Vulnerability Assessment",
    metaDescription: "A site-specific review of the threats you face and the weaknesses that expose you, with a physical security review and a prioritized list of fixes.",
    lastModified: "2026-12-29",
    answer: "A threat and vulnerability assessment is a site-specific review of the threats your organization faces and the physical, procedural, and staffing weaknesses that would let them succeed. It produces a prioritized, costed list of fixes and satisfies the assessment requirement for federal and Connecticut Nonprofit Security Grant Program applications.",
    shortDescription: "A site-specific review of threats and weaknesses, including a walk-through of doors, locks, lighting, cameras, and alarms, with fixes ranked by priority.",
    fullDescription: "We walk the site, review your procedures and incident history, and identify the threats that apply to you and the weaknesses that would let them succeed. The assessment includes a physical security review and produces a ranked list of fixes with cost estimates.",
    icon: "Shield",
    category: "physical",
    sections: [
      {
        heading: "What the assessment covers",
        paragraphs: [
          "We walk the site, review your procedures and incident history, and identify the threats that apply to you and the weaknesses that would let them succeed. You get a ranked list of fixes with cost estimates and a report written for your board, insurer, or grant reviewer.",
          "Assessments are usually finished within a month of kickoff.",
        ],
      },
      {
        heading: "The physical security review",
        paragraphs: [
          "Every assessment includes a full review of the physical measures protecting your building. We walk through doors, locks, lighting, cameras, alarms, the perimeter, and the layout, and note where the structure itself could be hardened. Each item is scored against your actual risks.",
          "The physical security review can also be done on its own, without the threat analysis and the review of procedures and incident history.",
        ],
        bullets: [
          "Access control, cameras, lighting, and the perimeter",
          "Alarms and where the building could be hardened",
          "Technology and procedure recommendations",
        ],
      },
      {
        heading: "How the findings are ranked",
        paragraphs: [
          "Findings are ranked so you know what to do first and what can wait for the next budget. The report includes a risk prioritization matrix, a prioritized improvement roadmap, and budget planning guidance.",
        ],
      },
      {
        heading: "What the report is used for",
        paragraphs: [
          "The report is the foundation for grant applications, insurance conversations, and capital planning. It satisfies the assessment requirement for federal and Connecticut Nonprofit Security Grant Program applications. If you are applying, see [security grant application support](/services/security-grant-application-support).",
        ],
      },
      {
        heading: "Organizations with more than one site",
        paragraphs: [
          "For organizations with multiple sites, we assess a representative sample or the full portfolio and report findings by property with portfolio-wide recommendations.",
        ],
      },
    ],
    deliverables: [
      "Written threat assessment and physical security report",
      "Vulnerability identification and analysis",
      "Risk prioritization matrix",
      "Mitigation recommendations for technology and procedures, with cost estimates",
      "Prioritized improvement roadmap and budget planning guidance",
      "Executive summary for leadership",
    ],
    process: [
      "Initial consultation and scope definition",
      "On-site facility assessment and documentation",
      "Review of systems, procedures, and incident history",
      "Threat and vulnerability analysis and risk prioritization",
      "Report delivery, consultation, and action planning",
    ],
    relatedServices: [
      "building-access-control",
      "workplace-violence-employee-safety",
      "emergency-response-plans",
    ]
  },
  {
    slug: "building-access-control",
    title: "Building Access Control, Cameras, Lighting & Perimeter Review",
    metaTitle: "Building Access Control, Cameras, Lighting & Perimeter",
    metaDescription: "A review of doors, keys, visitor check-in, security cameras, parking lot lighting, and the perimeter, with fixes ranked for your building.",
    lastModified: "2026-12-29",
    answer: "This review covers the ways people get into and move through your building and the systems around it: doors, keys, codes, visitor check-in, security cameras, parking lot lighting, and the perimeter. Most findings are procedural and cost little; hardware recommendations come only where they change the outcome.",
    shortDescription: "We review doors, keys, codes, visitor check-in, cameras, parking lot lighting, and the perimeter.",
    fullDescription: "We look at every way people get into and move through your building, the cameras that cover it, and the parking areas, lighting, and perimeter outside. The recommendations keep the building usable for the people who work there while closing the ways in that nobody is watching.",
    icon: "Building",
    category: "physical",
    sections: [
      {
        heading: "Access control: doors, keys, codes, and visitors",
        paragraphs: [
          "We look at every way people get into and move through your building: entry points, key and code control, visitor check-in, and which interior areas are secured. The recommendations keep the building usable for the people who work there while closing the ways in that nobody is watching.",
        ],
        bullets: [
          "Entry point security evaluation",
          "Key control and access management recommendations",
          "Visitor management procedure design",
          "Technology integration options",
        ],
      },
      {
        heading: "Security cameras and video systems",
        paragraphs: [
          "We review your existing cameras: what they cover, how well they record, how long footage is kept, who can export it, and whether anyone monitors or reviews it. You get a list of coverage gaps and a recommendation on what to fix or add, and whether the system should tie into your alarms and access control.",
          "The review tells you what to fix before you add more cameras.",
        ],
        bullets: [
          "Current system inventory and coverage gap analysis",
          "Recording and retention policy review",
          "Technology upgrade recommendations",
          "System integration roadmap",
        ],
      },
      {
        heading: "Parking lots, lighting, and the perimeter",
        paragraphs: [
          "We assess the outside of your facility: parking areas, lighting levels, sightlines, camera coverage, access points, the perimeter, and the routes people walk between cars and doors, especially for staff leaving after dark. Lighting is assessed by day and at night.",
          "Most of the fixes are lighting, landscaping, and procedure rather than hardware. Lighting and landscaping fixes usually do more than cameras.",
        ],
        bullets: [
          "Lighting adequacy evaluation",
          "Surveillance coverage analysis",
          "Traffic flow and pedestrian safety review",
          "Perimeter security plan",
        ],
      },
      {
        heading: "One part or all three",
        paragraphs: [
          "Each part can be reviewed on its own. When we review them together, the findings go into one report. For a review of the whole site against the threats you face, see the [threat and vulnerability assessment](/services/threat-vulnerability-assessment).",
        ],
      },
    ],
    deliverables: [
      "Access control improvement plan",
      "Video system assessment report with coverage gaps",
      "Exterior security recommendations for parking, lighting, and the perimeter",
      "Procedures for visitor management, key control, and footage retention",
      "Implementation roadmap",
    ],
    process: [
      "Current system assessment and inventory",
      "Site walk-through, by day and at night",
      "Entry point, camera coverage, and lighting evaluation",
      "Gap identification and procedure development",
      "Recommendation delivery and implementation roadmap",
    ],
    relatedServices: [
      "threat-vulnerability-assessment",
      "policy-procedure-review",
      "security-personnel-management",
    ]
  },
  // CATEGORY 3: EMERGENCY PREPAREDNESS & TRAINING
  {
    slug: "emergency-response-plans",
    title: "Emergency Response & Operations Plans",
    metaDescription: "Emergency response plans for the first minutes of an incident and emergency operations plans for what follows, written for your building and staff.",
    lastModified: "2026-12-29",
    answer: "An emergency response plan says who does what in the first minutes of a specific incident: fire, medical emergency, hostile intruder, severe weather, bomb threat, or utility failure. An emergency operations plan covers how your organization keeps running or recovers afterward. We write plans your staff can follow under stress and coordinate them with local police and fire.",
    shortDescription: "Incident-specific response procedures for your facility, and a plan for how the organization keeps running afterward.",
    fullDescription: "We write the emergency response plan for your building and the emergency operations plan that covers what happens after the incident, and we line both up with what local police and fire will do when they arrive.",
    icon: "Siren",
    category: "emergency",
    sections: [
      {
        heading: "Emergency response plans: the first minutes",
        paragraphs: [
          "We write the emergency response plan for your building: what staff do in the first minutes of a fire, medical emergency, hostile intruder, severe weather, bomb threat, or utility failure, how they communicate, and how the plan lines up with what local police and fire will do when they arrive.",
        ],
        bullets: [
          "Incident-specific response procedures",
          "Communication protocols and chains of command",
          "Coordination procedures with emergency services",
          "Drill schedule and test plan",
        ],
      },
      {
        heading: "Emergency operations plans: after the incident",
        paragraphs: [
          "An evacuation plan ends when everyone is outside. An emergency operations plan covers what happens next: which functions have to keep running, who has authority to decide, where people relocate, how you communicate, and how you get back to normal. It fills the gap between an evacuation plan and the next business day.",
          "We write it with the people who would have to carry it out.",
        ],
        bullets: [
          "Continuity of operations planning",
          "Resource allocation and logistics plans",
          "Recovery procedures",
          "Stakeholder communication strategies",
        ],
      },
      {
        heading: "How the two plans fit together",
        paragraphs: [
          "The response plan covers the incident itself. The operations plan starts where the response plan stops. We write either one or both.",
        ],
      },
      {
        heading: "Testing the plan",
        paragraphs: [
          "Each plan comes with a drill schedule and a test plan. We test the plan with your staff and revise it based on what the test shows. For training on the finished plan, see [staff, safety team and active shooter training](/services/staff-training).",
        ],
      },
    ],
    deliverables: [
      "Written emergency response plan",
      "Emergency operations plan document",
      "Communication protocols, chains of command, and decision authority",
      "Coordination procedures with emergency services",
      "Drill schedule and test plan",
    ],
    process: [
      "Risk and scenario identification",
      "Essential function identification and resource assessment",
      "Response and recovery procedure development",
      "Stakeholder consultation and communication protocol design",
      "Plan testing, refinement, and training",
    ],
    relatedServices: [
      "staff-training",
      "security-strategy-coordination",
      "threat-vulnerability-assessment",
    ]
  },
  {
    slug: "staff-training",
    title: "Staff, Safety Team & Active Shooter Training",
    metaDescription: "Security awareness training for staff and volunteers, training for a safety team, and active shooter training, built around your building and plan.",
    lastModified: "2026-12-29",
    answer: "We train three groups: all staff and volunteers in security awareness, a volunteer or staff safety team in its roles, and staff in active threat response. Sessions are short, practical, and built around your building and your procedures, not a generic curriculum.",
    shortDescription: "Security awareness training for staff and volunteers, safety team training, and active shooter training.",
    fullDescription: "Security awareness training for every employee and volunteer, training for a volunteer or staff safety team, and active threat response training, each built around your building and your emergency plan.",
    icon: "GraduationCap",
    category: "emergency",
    sections: [
      {
        heading: "Security awareness training for staff and volunteers",
        paragraphs: [
          "Security awareness training is for every employee and volunteer, not just the safety team. Sessions cover what each role is responsible for, how to spot concerning behavior, how to report a concern, how to handle an aggressive visitor, and the basics of your emergency plan, at a level that makes sense for people whose job is not security.",
          "Training is delivered in person or virtually.",
        ],
        bullets: [
          "Role-specific security responsibilities",
          "Reporting procedures and communication",
          "De-escalation and conflict resolution training",
          "Training completion documentation",
        ],
      },
      {
        heading: "Safety team training",
        paragraphs: [
          "Safety team training prepares a volunteer or staff team to observe, de-escalate, direct people, and work with responders during an incident. We help you decide how the team is structured, what each position does, and what members need to know, then build the training around your building and your emergency plan.",
          "The program includes a schedule for refreshers so the training holds up after the first year. The team's written procedures are covered under [policies, procedures and post orders](/services/policy-procedure-review).",
        ],
        bullets: [
          "Team structure and role definitions",
          "Training curriculum and materials",
          "Skills checklists for each role",
          "Ongoing training schedules",
        ],
      },
      {
        heading: "Active shooter training",
        paragraphs: [
          "Active threat training is built on current law enforcement guidance and delivered without theatrics. It teaches staff the run, hide, fight decision, how lockdown and lockout differ, and what to expect from arriving police.",
          "We adapt Run-Hide-Fight to your actual building, walk through scenarios in the spaces where they would happen, and prepare people for what arriving police will do and expect. The training is honest about how rare these events are and takes them seriously anyway.",
        ],
        bullets: [
          "Response protocols based on current law enforcement guidance",
          "Facility-specific scenario planning",
          "Hands-on drills and exercises",
          "Psychological preparedness resources",
          "After-action review and improvement",
        ],
      },
    ],
    deliverables: [
      "Training program and materials for each group trained",
      "Team structure, role definitions, and skills checklists",
      "Facility-specific scenarios, drills, and exercises",
      "Training completion documentation",
      "Refresher schedule",
    ],
    process: [
      "Training needs assessment",
      "Role definition and curriculum development",
      "Training delivery, in person or virtual",
      "Drills, skills practice, and after-action review",
      "Follow-up and refresher planning",
    ],
    relatedServices: [
      "emergency-response-plans",
      "policy-procedure-review",
      "workplace-violence-employee-safety",
    ]
  }
];


// Services shown on the home page, in order.
const HOME_SLUGS = ["security-strategy-coordination", "workplace-violence-employee-safety", "security-personnel-management", "building-access-control", "threat-vulnerability-assessment", "emergency-response-plans"];
export const homeServices = HOME_SLUGS.map((slug) => services.find((s) => s.slug === slug)!);

/** Service pages merged into another page on 2026-12-29. next.config.mjs redirects each one permanently. Do not reuse these slugs. */
export const retiredServices: Record<string, string> = {
  "physical-security-review": "threat-vulnerability-assessment",
  "video-systems-review": "building-access-control",
  "parking-lot-security": "building-access-control",
  "emergency-operations-plans": "emergency-response-plans",
  "safety-team-training": "staff-training",
  "active-shooter-training": "staff-training",
  "safety-team-procedures": "policy-procedure-review",
  "state-licensing": "security-personnel-management",
};

// Helper functions
export function getServiceBySlug(slug: string): Service | undefined {
  return services.find((service) => service.slug === slug);
}

export function getServicesByCategory(category: ServiceCategory): Service[] {
  return services.filter((service) => service.category === category);
}

export function getRelatedServices(serviceSlug: string): Service[] {
  const service = getServiceBySlug(serviceSlug);
  if (!service) return [];

  return service.relatedServices
    .map((slug) => getServiceBySlug(slug))
    .filter((s): s is Service => s !== undefined);
}

export const categoryLabels: Record<ServiceCategory, string> = {
  strategy: "Security Strategy & Coordination",
  policy: "Policy & Compliance",
  physical: "Physical Security Assessment",
  emergency: "Emergency Preparedness & Training",
};
