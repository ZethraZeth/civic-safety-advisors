export type BlogCategory =
  | "houses-of-worship"
  | "schools-education"
  | "physical-security"
  | "emergency-preparedness"
  | "training-tips"
  | "industry-news";

export const categoryLabels: Record<BlogCategory, string> = {
  "houses-of-worship": "Houses of Worship",
  "schools-education": "Schools & Education",
  "physical-security": "Physical Security",
  "emergency-preparedness": "Emergency Preparedness",
  "training-tips": "Training Tips",
  "industry-news": "Industry News",
};

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  /** Title tag when the headline is too long. Whole tag must be 60 characters or fewer; see pageTitle() in lib/site.ts. */
  metaTitle?: string;
  /** Meta description, 120-155 characters, when the excerpt is outside that range. */
  metaDescription?: string;
  /** Two-sentence direct answer shown under the title. */
  summary?: string;
  updatedAt?: string; // ISO date, when materially revised
  content: string; // Full HTML content
  featuredImage: string;
  category: BlogCategory;
  publishedAt: string; // ISO date
  readTime?: number; // minutes
  /** Questions people search for; rendered at the end of the post and emitted as FAQPage schema. */
  faqs?: Array<{ question: string; answer: string }>;
}

export const recentPosts: BlogPost[] = [
  {
    slug: "property-manager-staff-safety-survey-what-to-do",
    metaTitle: "Property Staff Safety: 2026 Survey Numbers and What to Do",
    metaDescription: "Two 2026 surveys found most property management staff worry about their safety at work. The numbers, the tasks that feel unsafe, and six steps to take.",
    title: "Most Property Management Staff Feel Unsafe at Times: What Two 2026 Surveys Found and What to Do",
    summary: "In a July 2026 Portland State University survey of 321 property management professionals, 69.5% said they sometimes face situations that make them concerned for their personal safety, and 58.3% had avoided a tenant interaction because of it. An owner or housing authority can lower that risk with written entry procedures, a rule for working alone, a simple incident log, and training in handling aggressive behavior.",
    excerpt:
      "What two 2026 surveys of property managers and rental staff found about threats and safety at work, which tasks feel least safe, and six steps an owner or housing authority can take.",
    featuredImage: "/assets/images/blog/cameras-apartment-building.jpg",
    category: "training-tips",
    publishedAt: "2026-12-30",
    readTime: 5,
    faqs: [
      { question: "How many property managers feel unsafe at work?", answer: "In a July 2026 survey of 321 property management professionals by the Center for Real Estate at Portland State University, 69.5% said they sometimes encounter situations that make them concerned for their personal safety. In an August 2026 member survey by the Southern California Rental Housing Association, 64% of respondents said rental staff often or sometimes feel unsafe." },
      { question: "Which property management tasks feel least safe to staff?", answer: "In the Portland State survey, maintenance requests and unit upgrades or renovations had the highest shares of staff who said they never feel safe doing them, at 19.1% and 25.8%. Most respondents said they feel safe most of the time giving tours and collecting rent." },
      { question: "What can a housing provider do to protect maintenance and office staff?", answer: "Write down how staff enter an occupied unit, set a rule for when a job needs two people, give staff a way to call for help, log every threat and incident in one place, train staff to handle aggressive behavior, and review the buildings and offices where staff work. Most of these steps cost staff time, not equipment." },
      { question: "Should maintenance staff enter an apartment alone?", answer: "It depends on the unit and the history. Many properties allow solo entry for routine work and require a second person, or the resident at home, when there has been a threat or an accusation involving that unit. The rule should be written down so each staff member is not left to decide alone." },
    ],
    content: `
      <p>Two surveys published in 2026 asked people who manage rental housing how safe they feel at work. Both were done on the West Coast. The jobs they describe are the same jobs done in Connecticut: entering units, enforcing the lease, working the office alone, and walking the property after hours.</p>

      <h2>What the surveys found</h2>
      <p>The Center for Real Estate at Portland State University surveyed 321 property management professionals in July 2026. About a third worked in affordable housing. The <a href="https://katu.com/resources/pdf/d6e4c34d-fec1-4463-bb20-2d4a64128297-PSUSafetyandSecuritySurvey2026_Final.pdf">survey results</a> were released in September.</p>
      <table>
        <thead><tr><th>Question</th><th>Result</th></tr></thead>
        <tbody>
          <tr><td>Sometimes face situations that make them concerned for their personal safety</td><td>69.5%</td></tr>
          <tr><td>Have avoided a tenant interaction because of safety concerns</td><td>58.3%</td></tr>
          <tr><td>Verbally abused "sometimes" in the past 12 months</td><td>60.2%</td></tr>
          <tr><td>Verbally abused half the time or more</td><td>20.3%</td></tr>
          <tr><td>Intimidated "sometimes" in the past 12 months</td><td>50.8%</td></tr>
          <tr><td>Physically assaulted at least sometimes in the past 12 months</td><td>About 12%</td></tr>
          <tr><td>Have asked security or police for help at work</td><td>75.7%</td></tr>
          <tr><td>Dissatisfied with the police response</td><td>47.1%</td></tr>
          <tr><td>Say safety concerns affect their stress somewhat or very much</td><td>70.7%</td></tr>
        </tbody>
      </table>
      <p>The Southern California Rental Housing Association surveyed 133 of its member businesses and <a href="https://www.socalrha.org/news/survey-of-southern-california-housing-providers-highlights-growing-safety-concerns">published the results</a> in August 2026. In that survey, 76% reported threats, harassment, intimidation, or violence in the past five years, and 64% said rental staff often or sometimes feel unsafe. Of the incidents reported, 93% involved verbal harassment or threats, 25% involved physical violence, and police were called in 45%.</p>
      <p>Read both with their limits in mind. Neither is a random national sample. One covers a single metro area, and the other is a trade association asking its own members. They agree with each other on the main point: threats toward property staff are common, and physical violence is less common but real.</p>

      <h2>Which tasks feel least safe</h2>
      <p>The Portland State survey asked about specific tasks. Most respondents said they feel safe most of the time giving tours and collecting rent. The tasks with the highest shares of staff who said they never feel safe were unit upgrades and renovations (25.8%) and maintenance requests (19.1%).</p>
      <p>Those are the tasks that put one staff member inside someone's home or in a dispute with them. That is where written procedures help most.</p>

      <h2>Six steps an owner or housing authority can take</h2>
      <ol>
        <li><strong>Write down how staff enter an occupied unit.</strong> Notice given, knock and announce, door left open, what to do when the resident objects, and what gets recorded on the work order. Staff who follow a written procedure are easier to defend when a resident makes an accusation.</li>
        <li><strong>Set a rule for working alone.</strong> List the situations that need two people or the resident at home: a unit with a prior threat, an accusation against staff, a lease enforcement visit. Leave routine work to one person.</li>
        <li><strong>Give staff a way to call for help.</strong> A check-in call, a radio, or a phone app with a panic function. Decide who answers and what they do.</li>
        <li><strong>Log every threat and incident in one place.</strong> Date, unit, what was said or done, who was told. A log shows which units and which tasks produce the trouble, and it supports a lease action or a police report later.</li>
        <li><strong>Train staff to handle aggressive behavior.</strong> How to end a conversation, when to leave, and when to call the police. Include maintenance staff, who are often left out of office training.</li>
        <li><strong>Review the places staff work.</strong> The office counter, the back door, the maintenance shop, parking, and lighting on the routes staff walk.</li>
      </ol>

      <h2>Where cameras fit</h2>
      <p>Respondents in the Portland State survey asked for on-site security, among other things. Cameras help with common areas and with settling disputes after the fact. They do not replace an entry procedure or a rule for working alone. Decide who reviews footage, how long it is kept, and what staff and residents are told before buying anything. Our post on <a href="/blog/before-you-buy-cameras-apartment-buildings">what to decide before you buy cameras for an apartment building</a> covers this.</p>

      <h2>Where to start</h2>
      <p>Ask your staff the survey's first question: do you sometimes face situations that make you concerned for your safety, and doing what? Their answers tell you which of the six steps comes first. Our <a href="/assessment">free security self-assessment</a> takes about 20 minutes and covers buildings and procedures. For a written review of staff safety with procedures and training, see our <a href="/services/workplace-violence-employee-safety">workplace violence and employee safety</a> service. Related reading: <a href="/blog/workplace-violence-risk-assessment">what a workplace violence risk assessment covers</a> and <a href="/blog/cost-of-workplace-assault-connecticut-employer">what a workplace assault costs a Connecticut employer</a>.</p>
    `,
  },
  {
    slug: "library-staff-safety-aggressive-patrons-what-to-do",
    metaTitle: "Library Staff Safety: Study Numbers and Steps to Take",
    metaDescription: "A national study found 68.5% of urban library workers had faced violent or aggressive patrons. What the study says and six steps a library can take.",
    title: "Library Staff Safety: What the Urban Library Trauma Study Found and Six Steps a Library Can Take",
    summary: "In the Urban Library Trauma Study, 68.5% of urban library workers surveyed said they had experienced violent or aggressive behavior from patrons, and many said the way their library handled incidents made things worse. A library director or board can respond with a short written code of conduct applied the same way every time, an incident report that gets a reply, training, and a review of the service desks and exits.",
    excerpt:
      "What a national study of urban library workers found about aggressive patrons and management response, and six steps a library director or board can take.",
    featuredImage: "/assets/images/blog/inspection-checklist.jpg",
    category: "training-tips",
    publishedAt: "2026-12-27",
    readTime: 4,
    faqs: [
      { question: "How common is aggressive behavior toward library staff?", answer: "In the Urban Library Trauma Study, released in 2022 and based on a 2021 survey of more than 435 urban library workers, 68.5% said they had experienced violent or aggressive behavior from patrons. The study covered urban public libraries, so the share in a small-town library may differ." },
      { question: "What did library workers say about how management handled incidents?", answer: "The study reported that staff often felt unsupported or not believed, that communication after incidents was poor, and that policies were applied inconsistently. It concluded that much of the harm came from how incidents were handled inside the library." },
      { question: "Does a library need a security guard?", answer: "Not always. A guard helps in a branch with frequent incidents, and a guard costs far more than the other steps. Start with a written code of conduct, an incident log, staff training, and a review of the desks and exits. The incident log will show whether a guard is needed and at which hours." },
      { question: "What should a library's incident report include?", answer: "The date and time, the location in the building, what happened, who was involved, what staff did, whether police were called, and what follow-up the staff member needs. A supervisor should reply to every report so staff know it was read." },
    ],
    content: `
      <p>Library staff deal with the public all day, with no appointment and no screening at the door. A national study asked them what that is like. The most quoted number is that about two in three had faced violent or aggressive behavior from patrons. The finding that matters more for a director or a board is what staff said happened afterward.</p>

      <h2>What the study found</h2>
      <p>The Urban Library Trauma Study was run by Urban Librarians Unite with the New York Library Association and St. John's University, and funded by the federal Institute of Museum and Library Services. It surveyed more than 435 urban library workers in August and September 2021 and was released at the American Library Association's annual conference in 2022. <a href="https://www.publishersweekly.com/pw/by-topic/industrynews/libraries/article/89798-groundbreaking-new-study-explores-trauma-stress-in-frontline-library-workers.html">Publishers Weekly summarized the findings</a>.</p>
      <table>
        <thead><tr><th>Finding</th><th>Result</th></tr></thead>
        <tbody>
          <tr><td>Experienced violent or aggressive behavior from patrons</td><td>68.5%</td></tr>
          <tr><td>Experienced violent or aggressive behavior from coworkers</td><td>22%</td></tr>
          <tr><td>Said their library offers workplace mental health resources</td><td>64%</td></tr>
          <tr><td>Respondents who said they had used those resources</td><td>20 people</td></tr>
        </tbody>
      </table>
      <p>The study also reported that library administrations often did not address these incidents well. Staff described not being supported, not being believed, poor communication, and policies applied differently from one day to the next. The report says much of the harm came from how incidents were handled inside the library.</p>
      <p>Two limits apply. The survey covered urban public libraries, and the people who chose to answer may be those with the strongest experiences. It still tells a board what to ask its own staff.</p>

      <h2>Six steps a library can take</h2>
      <ol>
        <li><strong>Write a short code of conduct and apply it the same way every time.</strong> One page that patrons can read. Staff need to know that a supervisor will back them when they enforce it.</li>
        <li><strong>Set the steps for a disruptive patron.</strong> Who speaks to the patron, when a second staff member joins, when the patron is asked to leave, and when staff call the police. Write down how a suspension from the building works and who decides.</li>
        <li><strong>Use one incident report, and reply to every one.</strong> The study's main complaint was about what happened after an incident. A supervisor who answers each report within a few days fixes much of that.</li>
        <li><strong>Train staff to handle aggressive behavior.</strong> Include part-time staff, pages, and custodians. Cover how to end a conversation, when to step away, and how to call for help from the desk.</li>
        <li><strong>Review the building.</strong> Can desk staff see the entrance and the restrooms? Do they have a way out from behind the desk? Do staff-only doors lock? Is anyone ever alone in the building at opening or closing?</li>
        <li><strong>Check in after an incident.</strong> Ask the staff member what they need, and tell them what was done about the patron.</li>
      </ol>

      <h2>For library boards</h2>
      <p>A board can ask the director for three things: the code of conduct, the count of incident reports for the past year, and the date of the last staff training. If any of the three does not exist, that is the place to start. Connecticut public libraries are run by towns or by library associations, and none of these three items needs a capital request.</p>

      <h2>Where to start</h2>
      <p>Our <a href="/assessment">free security self-assessment</a> takes about 20 minutes and covers the building and the procedures. For written procedures and staff training, see our <a href="/services/workplace-violence-employee-safety">workplace violence and employee safety</a> service. Related reading: <a href="/blog/workplace-violence-risk-assessment">what a workplace violence risk assessment covers</a> and <a href="/blog/front-desk-safety-medical-dental-offices-connecticut">front desk safety</a>, which was written for medical offices and applies to any public service desk.</p>
    `,
  },
  {
    slug: "how-to-get-security-assessment-connecticut-free-paid-options",
    metaTitle: "Security Assessment in Connecticut: Free and Paid Options",
    metaDescription: "Six ways to get a security assessment in Connecticut, what each costs and produces, how to request the free ones, and when a free one is enough.",
    title: "How to Get a Security Assessment in Connecticut: Free and Paid Options Compared",
    summary: "A Connecticut organization can get a security assessment from an online self-assessment, its local police department, a federal CISA advisor, a community security program, an equipment vendor, or an independent consultant. The free options cost nothing but run on the provider's schedule and scope, so start with a self-assessment today and hire a consultant when you need a full written report by a set date.",
    excerpt:
      "Six ways to get a security assessment in Connecticut, what each one costs and produces, how to request the free ones, and how to tell when a free assessment is enough.",
    featuredImage: "/assets/images/blog/site-plan-building-model.jpg",
    category: "physical-security",
    publishedAt: "2026-12-24",
    readTime: 5,
    faqs: [
      { question: "Can I get a security assessment for free in Connecticut?", answer: "Yes. You can complete an online self-assessment yourself, ask your local police department whether it offers security surveys, or ask the federal Cybersecurity and Infrastructure Security Agency (CISA) for a visit from a Protective Security Advisor. Jewish organizations can also ask their Jewish Federation about its security advisor. The free options differ in depth and in how soon someone can come." },
      { question: "How long does it take to get a free security assessment?", answer: "A self-assessment can be done the same day. For a police or CISA visit, none of the providers we checked publishes a wait time, and scheduling depends on the workload of the officer or advisor who covers your area. Ask for a visit date and a report date when you make the request, and make the request well ahead of any grant deadline." },
      { question: "Does a free assessment count for the Nonprofit Security Grant Program?", answer: "It can. For the federal program, Connecticut accepts a written assessment from the past three years by local law enforcement or a security contractor, or the printed result of the CISA Houses of Worship Security Self-Assessment. The state program also requires a written assessment. Confirm the current rules with the Division of Emergency Management and Homeland Security when a round opens." },
      { question: "What should a security assessment report include?", answer: "A description of the site and how it is used, the threats that apply to it, each weakness found, a recommended fix for each weakness, a rough cost, and a priority order. A report in that form can be handed to a board, an insurer, or a grant reviewer without being rewritten." },
    ],
    content: `
      <p>There is more than one way to get a security assessment in Connecticut, and several of them are free. They differ in who does the work, how deep it goes, what you receive in writing, and how soon it can happen. Here are the options in the order we would try them.</p>

      <h2>The options side by side</h2>
      <table>
        <thead><tr><th>Option</th><th>Cost</th><th>Who does the work</th><th>What you get</th><th>How soon</th></tr></thead>
        <tbody>
          <tr><td>Online self-assessment</td><td>Free</td><td>You</td><td>Scores and a list of fixes based on your answers</td><td>Today</td></tr>
          <tr><td>Local police security survey</td><td>Free where offered</td><td>A crime prevention or community officer</td><td>A walk-through and advice, sometimes in writing</td><td>Depends on the department</td></tr>
          <tr><td>CISA Protective Security Advisor</td><td>Free</td><td>A federal advisor assigned to the region</td><td>A short report of strengths, weaknesses, and options</td><td>Depends on the advisor's schedule</td></tr>
          <tr><td>Community security program</td><td>Ask</td><td>A security advisor serving one community</td><td>Varies by program</td><td>Ask</td></tr>
          <tr><td>Equipment vendor or installer</td><td>Often free</td><td>A salesperson or technician</td><td>A proposal for that vendor's products</td><td>Often fast</td></tr>
          <tr><td>Independent consultant</td><td>Paid</td><td>A consultant you hire</td><td>A full written report to an agreed scope</td><td>A date you agree on</td></tr>
        </tbody>
      </table>

      <h2>1. Start with a self-assessment</h2>
      <p>A self-assessment costs nothing and can be finished in one sitting. Our <a href="/assessment">free security self-assessment</a> takes about 20 minutes and about 25 questions. It scores eight areas and shows your ten highest-priority fixes as soon as you finish. CISA publishes a <a href="https://www.cisa.gov/protecting-houses-worship">Houses of Worship Security Self-Assessment</a> as well.</p>
      <p>The limit is that a self-assessment records what you believe about your building. Nobody has walked it. Use the result to decide what to ask the next person, and bring it to any visit that follows.</p>

      <h2>2. Ask your local police department</h2>
      <p>Some Connecticut departments offer free security surveys, and the offer varies by town. Glastonbury, for example, lists <a href="https://glastonburyct.gov/departments/department-directory-i-z/police/safety-prevention-programs/crime-prevention-assessments">free crime prevention assessments</a> for residents and businesses that cover lighting, visibility, doors, windows, locks, and alarm systems. Some towns describe home inspections only.</p>
      <p>Call the non-emergency number and ask for the crime prevention or community outreach officer. Ask three things: whether the department assesses organizations as well as homes, whether you will receive anything in writing, and when someone can come. Even without a formal survey, the visit introduces your building to the officers who would respond to it.</p>

      <h2>3. Ask CISA for a Protective Security Advisor visit</h2>
      <p>CISA is the federal Cybersecurity and Infrastructure Security Agency. Its Protective Security Advisors conduct the <a href="https://www.cisa.gov/resources-tools/services/security-assessment-first-entry">Security Assessment at First Entry</a>, known as SAFE. CISA describes it as free and built for facilities with little or no security program, such as houses of worship, schools, and community facilities. The assessment is designed to be completed, report included, in under two hours. The report lists what you already do well, the weaknesses found, and voluntary options for each.</p>
      <p>To request one, contact the advisor for your area through the <a href="https://www.cisa.gov/region-1">CISA Region 1</a> office, which covers Connecticut, at CISARegion1@cisa.dhs.gov. A two-hour visit is a good first look. It does not produce cost estimates, vendor quotes, or a grant narrative.</p>

      <h2>4. Check for a program that serves your community</h2>
      <p>Jewish organizations in Connecticut should ask their Jewish Federation. The Jewish Federation of Greater New Haven, working with the Secure Community Network, has a regional security advisor who conducts facility assessments, trains staff, and advises on grant applications. The Federation <a href="https://jewishnewhaven.org/press-releases/our-regional-security-initiative-year-one">reported 43 facility assessments</a> in the program's first full year.</p>
      <p>Other organizations can ask their denomination, their national association, and their insurance agent whether a similar service comes with membership or with the policy.</p>

      <h2>5. Be careful with a vendor's free assessment</h2>
      <p>Camera, alarm, and access control companies often walk a building for free. What you receive is a proposal for the equipment that company sells. That is useful once you know what you need. It is a poor way to find out what you need, because the answer will tend to be equipment, and many fixes are procedures, door hardware, or lighting.</p>

      <h2>6. Hire an independent consultant</h2>
      <p>A paid assessment is the same kind of work as the free visits, with more time on site and a longer report. A consultant walks the site, interviews staff, reviews procedures and incident history, and writes up each weakness with a fix, a rough cost, and a priority. You set the scope, the visit date, and the report date in the agreement. Look for one who does not sell equipment or guard services. We do not sell either.</p>

      <h2>When a free assessment is enough, and when it is not</h2>
      <p>For one small building with no deadline, a self-assessment followed by a police or CISA visit may be all you need this year. Consider paying for an assessment when one of these is true:</p>
      <ul>
        <li>You need the written report by a date, such as a board meeting, an insurance renewal, or a grant round. The 2026 federal Nonprofit Security Grant window in Connecticut lasted about three weeks.</li>
        <li>You asked for a free visit and have no date yet.</li>
        <li>You have several buildings, or staff who work in the community, and need more than a two-hour review.</li>
        <li>You need costs, a budget, and a narrative for a grant application or a capital request.</li>
        <li>Nobody on staff has the time to do the self-assessment or to turn a list of findings into finished work.</li>
        <li>You want one person who learns your organization and stays with you through the fixes.</li>
      </ul>
      <p>The options also work together. A CISA or police visit and a paid assessment do not cancel each other, and a consultant can start from whatever the free visit found.</p>

      <h2>Where to start</h2>
      <p>Take the <a href="/assessment">free self-assessment</a> today, then call your police department and email CISA so both requests are already made. If you would prefer not to do it yourself, the free options do not go far enough, or you cannot wait for a date, our <a href="/services/threat-vulnerability-assessment">threat and vulnerability assessment</a> is the paid version, with the visit and report dates agreed before we start. For grant timing, read <a href="/blog/prepare-connecticut-nonprofit-security-grant-next-round">how to prepare for the next Connecticut security grant round</a>. Houses of worship can see what an assessor looks at first in our <a href="/blog/5-security-priorities-houses-of-worship">five security priorities</a>, and employers concerned about aggression toward staff can read <a href="/blog/workplace-violence-risk-assessment">what a workplace violence risk assessment covers</a>.</p>
    `,
  },
  {
    slug: "church-security-plan-survey-what-small-churches-can-do",
    metaTitle: "Church Security Plans: Survey Numbers and First Steps",
    metaDescription: "A survey of 1,000 Protestant pastors found 57% have an active shooter plan and 17% have no security measures. The numbers by church size and first steps.",
    title: "How Many Churches Have a Security Plan? Survey Numbers and First Steps for a Small Congregation",
    summary: "In a Lifeway Research survey of 1,000 Protestant pastors, 57% said their church has an intentional plan for an active shooter, 54% rely on armed church members, and 17% use none of the seven measures asked about. Among churches with fewer than 50 people in attendance, 29% use none, and a small congregation can start with a written plan, a decision about weapons, and trained greeters.",
    excerpt:
      "What a survey of 1,000 pastors shows about church security plans, armed members, and small congregations, with five first steps that cost little.",
    featuredImage: "/assets/images/blog/brick-synagogue-stained-glass.jpg",
    category: "houses-of-worship",
    publishedAt: "2026-12-18",
    updatedAt: "2026-12-30",
    readTime: 5,
    faqs: [
      { question: "What percentage of churches have a security plan?", answer: "In a Lifeway Research phone survey of 1,000 U.S. Protestant pastors conducted in September 2022, 57% said their church has an intentional plan for an active shooter situation. That was down from 62% in the same organization's 2019 survey. In 2022, 81% used at least one of the seven security measures asked about." },
      { question: "How many churches have armed members as part of security?", answer: "In the 2022 Lifeway Research survey, 54% of Protestant pastors said armed church members are part of their security, up from 45% in 2019. Among churches with 250 or more in attendance the share was 74%. In the 2019 survey the share was lower in the Northeast, at 33%." },
      { question: "Do small churches need a security plan?", answer: "Yes. A small church has the same building risks as a large one and fewer people to handle them. In the 2022 survey, 29% of churches with fewer than 50 in attendance used none of the security measures asked about. A plan for a small church can be two pages: who does what in a medical emergency, a fire, a disruptive person, and a violent intruder." },
      { question: "Should a church allow armed volunteers?", answer: "Each congregation decides for itself, in writing, after asking its insurer, its attorney, and its police department. We follow the Secure Community Network's guidance: if a congregation wants armed security, a law enforcement officer who is on duty, off duty, or recently retired with current training is the recommended choice, and armed volunteers are the weakest option because a carry permit is not training to confront an attacker. A church that does rely on armed members should set who is approved, what training is required, and how they identify themselves to police." },
    ],
    content: `
      <p>Pastors and church boards often ask whether other congregations have a security plan. A national survey gives a direct answer, and it shows how much the answer depends on the size of the church.</p>

      <h2>What the survey found</h2>
      <p>Lifeway Research surveyed 1,000 U.S. Protestant pastors by phone in September 2022 and <a href="https://news.lifeway.com/2023/06/06/planning-and-armed-congregants-top-church-security-measures/">published the results in June 2023</a>. It asked similar questions <a href="https://news.lifeway.com/2020/01/28/most-churches-plan-for-potential-gunman-divided-over-armed-congregants/">in 2019</a>. The survey covers Protestant churches only.</p>
      <table>
        <thead><tr><th>Security measure</th><th>2019</th><th>2022</th></tr></thead>
        <tbody>
          <tr><td>Intentional plan for an active shooter situation</td><td>62%</td><td>57%</td></tr>
          <tr><td>Armed church members</td><td>45%</td><td>54%</td></tr>
          <tr><td>Radio communication among security personnel</td><td>28%</td><td>26%</td></tr>
          <tr><td>No-firearms policy for the building</td><td>27%</td><td>21%</td></tr>
          <tr><td>Armed private security on site</td><td>23%</td><td>20%</td></tr>
          <tr><td>Uniformed police officers on site</td><td>6%</td><td>5%</td></tr>
          <tr><td>Metal detectors at entrances</td><td>3%</td><td>1%</td></tr>
          <tr><td>None of these</td><td>18%</td><td>17%</td></tr>
        </tbody>
      </table>
      <p>Between the two surveys, the share of churches with a plan went down and the share relying on armed members went up. A church can have armed members in the pews and nothing in writing about what they or anyone else should do.</p>

      <h2>Small churches are the least prepared</h2>
      <p>In 2022, 29% of churches with fewer than 50 people in attendance used none of the seven measures. Among churches with 250 or more, 74% had a plan, 74% had armed members, and 27% had uniformed police on site. In 2019, 45% of the smallest churches had a plan, compared with 77% of the largest.</p>
      <p>Region matters too. In the 2019 survey, 33% of pastors in the Northeast reported armed members, compared with 51% in the South. A Connecticut congregation may be less likely than the national figure suggests to have armed members, which makes the written plan more important.</p>

      <h2>Five first steps for a small congregation</h2>
      <ol>
        <li><strong>Write a two-page plan.</strong> Cover four situations: a medical emergency, a fire, a disruptive person, and a violent intruder. For each, name who calls 911, who speaks to the congregation, and where people go.</li>
        <li><strong>Decide the weapons question in writing.</strong> Allowed or not allowed, and if allowed, who is approved and what training is required. Ask your insurer and your attorney before you decide. An unwritten arrangement leaves the board with no say in who carries or how they are trained. Our view is in the next section.</li>
        <li><strong>Use one main entrance during services, with greeters.</strong> Lock the other doors from the outside once the service starts. Greeters are well placed to notice a problem early.</li>
        <li><strong>Protect children's programs.</strong> A check-in and pickup procedure, and two adults with any group of children.</li>
        <li><strong>Meet your police department.</strong> Invite an officer to walk the building, and give the department a floor plan and a contact list.</li>
      </ol>
      <p>None of the five needs new equipment. Our post on <a href="/blog/5-security-priorities-houses-of-worship">five security priorities for a house of worship</a> goes further on each.</p>

      <h2>Our view on armed volunteers</h2>
      <p>We follow the position the Secure Community Network set out in its 2020 paper, <a href="https://securecommunitynetwork.org/resources/firearms-and-the-faithful">Firearms and the Faithful</a>. It was written for Jewish congregations, and its reasoning applies to any house of worship.</p>
      <ul>
        <li>An armed person is one part of a security plan and does not replace the plan. The assessment, the locked doors, the training, and the relationship with the police come first.</li>
        <li>If a congregation decides to have armed security, the recommended choice is a law enforcement officer: on duty, off duty, or recently retired with current certification and training. A uniformed officer is the option most likely to deter an attacker and to be recognized by responding police.</li>
        <li>Armed volunteers are the weakest of the options. A permit to carry is not training to confront an attacker in a crowded room. Volunteers are also unlikely to have training in when not to use force, in handling a person in a mental health crisis, or in working with arriving officers, who may not be able to tell a volunteer from the attacker.</li>
        <li>Whatever the decision, tell your police department, check your insurance coverage, ask your attorney about liability, and tell the congregation what was decided and why.</li>
      </ul>
      <p>The survey shows that many churches have chosen armed members. A congregation that has done so should put the arrangement in writing, set a training standard, and tell the police who those members are. A congregation that cannot pay for an officer every week can ask its police department about coverage for its largest services and events.</p>

      <h2>Where to start</h2>
      <p>Our <a href="/assessment">free security self-assessment</a> takes about 20 minutes and shows where a congregation stands. If you want help writing the plan, see our <a href="/services/emergency-response-plans">emergency response plans</a> service. Related reading: <a href="/blog/emergency-response-plan-where-to-start">where to start on an emergency response plan</a> and <a href="/blog/how-to-get-security-assessment-connecticut-free-paid-options">free and paid ways to get a security assessment in Connecticut</a>.</p>
    `,
  },
  {
    slug: "prepare-connecticut-nonprofit-security-grant-next-round",
    metaTitle: "Prepare for the Next Connecticut Nonprofit Security Grant",
    metaDescription: "What to do now for the state and federal Nonprofit Security Grant: EM Grants and SAM.gov registration, documents to gather, the assessment, and quotes.",
    title: "How to Prepare for the Next Connecticut Nonprofit Security Grant Round",
    summary: "No round of the state or federal Nonprofit Security Grant Program is open in Connecticut right now, and the 2026 federal window lasted about three weeks. An organization can finish the registrations, the vulnerability assessment, the vendor quotes, and most of the writing before the next notice comes out.",
    excerpt:
      "What to do now for the state CT-NSGP and the federal NSGP: EM Grants and SAM.gov registration step by step, the documents to gather, the assessment, quotes, and what has to wait for the notice.",
    featuredImage: "/assets/images/blog/img-2.jpg",
    category: "industry-news",
    publishedAt: "2026-12-12",
    readTime: 6,
    faqs: [
      { question: "When does the next Connecticut Nonprofit Security Grant round open?", answer: "No date has been announced. The state program opens when the State Bond Commission releases money, which last happened on June 9, 2026. FEMA has not published fiscal year 2027 dates for the federal program. To hear when either one opens, email DEMHS.CT-NSGP@ct.gov and DEMHS.NSGP-S@ct.gov and ask to join the distribution lists." },
      { question: "Does a Connecticut nonprofit need a SAM.gov registration to apply?", answer: "The state CT-NSGP does not require a Unique Entity ID. The federal NSGP does: FEMA's fiscal year 2026 notice calls for a Unique Entity ID, an EIN, and an active SAM.gov registration, while FEMA's earlier guides for nonprofit subapplicants asked only for the ID. Get the ID now, since it is free, and ask DEMHS whether it wants the full registration for the next round." },
      { question: "Who can write the vulnerability assessment for the grant?", answer: "For the federal program, the Connecticut Division of Emergency Management and Homeland Security accepts a written assessment from within the past three years by local law enforcement or a security contractor, or the printed result of the CISA self-assessment. The state program also requires a written assessment as an upload." },
      { question: "Does the grant pay for the assessment or for help with the application?", answer: "Plan to pay for both yourself. Pre-award costs are not reimbursed under the federal program, and the state program reimburses security improvements to the building, not administrative costs." },
    ],
    content: `
      <p>Both Nonprofit Security Grant programs in Connecticut are closed. The state round stopped taking applications on September 14, 2026, and the federal round closed here on July 15, 2026. Neither has a date for the next one, which makes this the time to prepare.</p>
      <p>Timing is the reason. FEMA posted the 2026 federal notice on June 24, and Connecticut applications were due July 15. Three weeks is not enough time to get a site assessed, collect quotes, register in two systems, and write the application.</p>

      <h2>Decide which program you are preparing for</h2>
      <p>You can apply to both, but not for the same item. Our <a href="/connecticut-nonprofit-security-grant">Connecticut grant guide</a> compares them in full. The differences that affect preparation are these.</p>
      <table>
        <thead><tr><th></th><th>State CT-NSGP</th><th>Federal NSGP</th></tr></thead>
        <tbody>
          <tr><td>Building</td><td>You must own it</td><td>Owned or leased</td></tr>
          <tr><td>Maximum</td><td>$50,000 per site</td><td>$200,000 per site, up to three sites</td></tr>
          <tr><td>Unique Entity ID from SAM.gov</td><td>Not required</td><td>Required</td></tr>
          <tr><td>Main written piece</td><td>Threat and vulnerability narrative typed into the application</td><td>Investment Justification form, one per site</td></tr>
          <tr><td>Other required pieces</td><td>Online self-assessment survey, written vulnerability assessment, budget by building</td><td>Online self-assessment survey, written vulnerability assessment, mission statement on letterhead</td></tr>
          <tr><td>Opens when</td><td>The State Bond Commission releases funds</td><td>FEMA publishes its annual notice</td></tr>
        </tbody>
      </table>

      <h2>Registrations to finish now</h2>
      <h3>EM Grants (both programs)</h3>
      <p>Connecticut takes both applications through its EM Grants system at <a href="https://emgrants.despp.ct.gov">emgrants.despp.ct.gov</a>.</p>
      <ol>
        <li>Choose the person who will file. Use an email address the organization controls, so the account does not leave with a volunteer.</li>
        <li>Register the organization on the EM Grants site.</li>
        <li>Wait for the state to approve the account. Allow a few days.</li>
        <li>Log in once to confirm the account works. When a round opens, the state program appears as SSBF and the federal program as NSGP-S.</li>
      </ol>
      <p>Questions about the system go to DEMHS.EMgrants@ct.gov.</p>

      <h3>SAM.gov Unique Entity ID (federal program)</h3>
      <p>The Unique Entity ID is a 12-character identifier that the federal government assigns through <a href="https://sam.gov">SAM.gov</a>. It is free. Sites that charge a fee to obtain one are not the government.</p>
      <ol>
        <li>Create a Login.gov account. SAM.gov uses it for sign-in.</li>
        <li>Sign in at SAM.gov and choose to get a Unique Entity ID. SAM.gov offers the ID alone or a full entity registration.</li>
        <li>Enter the legal name and physical address exactly as they appear on your IRS and state records. A mismatch can send the request to manual review, where you are asked to upload documents.</li>
        <li>Save the ID where the next treasurer or administrator can find it.</li>
      </ol>
      <p>Whether you also need the full, active registration is something to ask the state. FEMA's <a href="https://www.fema.gov/grants/preparedness/nonprofit-security">fiscal year 2026 notice</a> says organizations must have a Unique Entity ID, an EIN, and an active SAM registration, and warns that registration can take several weeks. FEMA's earlier guides for nonprofit subapplicants said the ID was enough. Email DEMHS.NSGP-S@ct.gov and ask which applies to Connecticut subapplicants. If you do register, the registration has to be renewed every year.</p>

      <h2>Documents to gather</h2>
      <ul>
        <li>IRS determination letter showing 501(c)(3) status. Houses of worship that never applied for one should ask the state what it accepts instead.</li>
        <li>EIN.</li>
        <li>Proof of who owns the building and the land. The state program requires ownership at application and through the end of the project.</li>
        <li>The year each building was built. Per the state's 2026 program webinar, a building more than 50 years old needs a historic preservation review after an award.</li>
        <li>The street address of each building. The state caps awards per address.</li>
        <li>Any past state or federal security grant awards, with years and amounts.</li>
        <li>For the federal program, a mission statement on letterhead.</li>
      </ul>

      <h2>Keep a threat and incident file</h2>
      <p>Both applications ask what threats the organization faces. The answer is stronger with dates and documents. Start one folder and add to it as things happen:</p>
      <ul>
        <li>Police reports and case numbers</li>
        <li>Threatening letters, emails, voicemails, and social media posts, saved as received</li>
        <li>Vandalism, trespassing, and break-ins, with photos and repair invoices</li>
        <li>Insurance claims</li>
        <li>Incidents at similar organizations nearby</li>
      </ul>

      <h2>Get the vulnerability assessment done</h2>
      <p>Both programs require a written assessment of the specific site. For the federal program it must be from the past three years. Connecticut accepts one from local police or a security contractor, or the printed result of the CISA Houses of Worship Security Self-Assessment, which is linked inside the application.</p>
      <p>Whoever writes it, ask for each finding in the same form: the weakness, the fix, and a rough cost. Those three things become your narrative and your budget lines. Ask for every eligible fix to be listed. The state's 2026 webinar said items cannot be added after an award.</p>
      <p>The online self-assessment survey inside the application is a separate step. The state ranks applications on demonstrated need, so answer every question fully for each building.</p>

      <h2>Collect quotes</h2>
      <p>The budget needs a description, a quantity, and a unit price for each item. Get quotes ahead of time so the budget is ready when a round opens.</p>
      <ul>
        <li>Ask for cameras that comply with the National Defense Authorization Act. The state's 2026 webinar listed that as a condition for surveillance cameras.</li>
        <li>Keep each quote tied to one building.</li>
        <li>Both programs reimburse you after you pay. Check that the organization can carry the cost. In 2026 the state offered an advance of up to 50% with signed vendor contracts.</li>
      </ul>

      <h2>Write what you can before the notice</h2>
      <table>
        <thead><tr><th>Can be drafted now</th><th>Has to wait for the notice</th></tr></thead>
        <tbody>
          <tr><td>Description of the organization, the site, and who uses it</td><td>The current year's forms and templates</td></tr>
          <tr><td>Threats and incidents, from your file</td><td>Length limits and any new questions</td></tr>
          <tr><td>Vulnerabilities, from the assessment</td><td>The deadline</td></tr>
          <tr><td>The project and its budget</td><td>Any change to what is eligible</td></tr>
          <tr><td>A timeline with milestones</td><td>The survey link</td></tr>
        </tbody>
      </table>
      <p>In 2026 the state application allowed 8,000 characters each for threats and vulnerabilities. Write to that length now and trim later if the limit changes.</p>

      <h2>First-time applicants</h2>
      <p>If your organization has never received an award, say so clearly in the application. FEMA's 2026 notice added 15 points for organizations that had never received federal NSGP funding. The state said in its 2026 webinar that first-time applicants get priority.</p>

      <h2>How to hear when a round opens</h2>
      <p>Email DEMHS.CT-NSGP@ct.gov for the state program and DEMHS.NSGP-S@ct.gov for the federal program, and ask to be added to each distribution list. The state's <a href="https://portal.ct.gov/demhs/grants/nonprofit-security-grant-program-overview/connecticut-nonprofit-security-grant-program">program page</a> posts updates as well.</p>

      <h2>Where to start</h2>
      <p>Register in EM Grants and request the Unique Entity ID this week. Both are free. Then take our <a href="/assessment">free security self-assessment</a>, which takes about 20 minutes and gives you a first list of weaknesses to work from. If you want the written assessment, the narrative, and the budget prepared for you, that is our <a href="/services/security-grant-application-support">security grant application support</a>. Houses of worship can also read our <a href="/blog/5-security-priorities-houses-of-worship">five security priorities</a> for an idea of what an assessor looks at first.</p>
    `,
  },
  {
    slug: "flagging-violent-patients-connecticut-working-group",
    metaTitle: "Flagging Violent Patients: What Connecticut Is Studying",
    metaDescription: "What Connecticut's working group was asked to study, the questions a flagging system must answer, and how to set up a safety flag in your own practice.",
    title: "Flagging Patients With a History of Violence: What Connecticut Is Studying",
    summary: "A Connecticut working group is studying whether providers should report patient violence through the State-wide Health Information Exchange so that other providers are alerted before a visit. Its report is due to the legislature by January 1, 2027; nothing is required of providers yet, and a practice can put the same protection in its own records now.",
    excerpt:
      "What the working group was asked to study, the questions any flagging system has to answer, and how to set up a safety flag in your own practice without waiting for the state.",
    featuredImage: "/assets/images/blog/nurses-hospital-corridor.jpg",
    category: "industry-news",
    publishedAt: "2026-12-08",
    readTime: 5,
    faqs: [
      { question: "Does Connecticut require providers to flag violent patients?", answer: "No. Section 3 of Public Act 26-12 created a working group to study the idea and report to the Public Health Committee by January 1, 2027. A requirement would need a new law." },
      { question: "Can a medical practice put a safety alert on a patient's chart?", answer: "Most electronic health record systems support a behavioral or safety alert. A practice should have a short written policy on what earns a flag, who can add one, and how often flags are reviewed, and should check privacy rules with its attorney or compliance officer before sharing a flag outside the organization." },
    ],
    content: `
      <p>When a patient assaults a nurse at one practice, the next practice to see that patient has no way of knowing. Connecticut is looking at whether that should change.</p>

      <h2>What the state is studying</h2>
      <p>Section 3 of <a href="https://www.cga.ct.gov/2026/act/pa/pdf/2026PA-00012-R00HB-05003-PA.pdf">Public Act 26-12</a> set up a working group to study two things:</p>
      <ol>
        <li>A way for providers whose electronic health records connect to the State-wide Health Information Exchange to report incidents of patient violence against a provider.</li>
        <li>An alert to a provider on that system when they accept a new patient, or schedule a visit with an existing one, who has a documented history of such incidents.</li>
      </ol>
      <p>The members are appointed by the chairs and ranking members of the legislature's Public Health Committee, and the report goes back to that committee by January 1, 2027. This is a feasibility study. It does not require anything of providers, and any requirement would take a new bill.</p>

      <h2>The hard questions</h2>
      <p>The idea is simple. The details are harder, and the report is worth reading for how it answers these:</p>
      <ul>
        <li>What counts as an incident? A physical assault only, or threats and verbal abuse as well?</li>
        <li>Who decides to record it, and on what evidence?</li>
        <li>Who sees the flag, and how much detail does it carry?</li>
        <li>How does a patient find out about a flag and contest one that is wrong?</li>
        <li>How long does a flag last?</li>
        <li>How do you keep a flag from turning into worse care for that patient?</li>
      </ul>

      <h2>You do not have to wait for the state</h2>
      <p>A statewide alert, if it happens, will take time. Your own staff can be warned this month. Most electronic health record systems already allow a behavioral or safety alert on a chart. What is usually missing is the policy around it.</p>
      <ol>
        <li>Write down what earns a flag, who can add one, and who reviews it. One page is enough.</li>
        <li>Record incidents the same way each time: date, what happened, who was involved, what staff did. Facts only.</li>
        <li>Attach a plan to every flag. Two staff in the room, a room near the exit, a visit booked when the office is fully staffed, or a telehealth visit.</li>
        <li>Make checking for flags part of rooming a patient and part of preparing for a home visit.</li>
        <li>Review flags on a schedule and remove the ones that no longer apply.</li>
        <li>Before you share a flag with anyone outside your organization, ask your attorney or compliance officer.</li>
      </ol>
      <p>A flag with no plan attached does not protect anyone. Staff see the warning and then have to work out for themselves what to do about it.</p>

      <h2>Why practices are paying attention now</h2>
      <p>The same act raised the workers' compensation benefit for health care staff injured in an assault to 100% of average weekly earnings, with no weekly cap, as of October 1, 2026. We covered that in <a href="/blog/connecticut-public-act-26-12-assault-workers-comp">what Public Act 26-12 changed</a>. Knowing which patients have been violent before is one of the few prevention steps that costs nothing but staff time.</p>
      <p>We will update this post when the working group's report is out. If you want help writing a flag policy or the visit plans that go with it, that is part of our <a href="/services/workplace-violence-employee-safety">workplace violence and employee safety</a> work.</p>
      <p><em>This is general information, not legal advice.</em></p>
    `,
  },
  {
    slug: "connecticut-security-guard-contractor-change-90-day-rule",
    metaTitle: "Changing Guard Companies in Connecticut After July 1, 2027",
    title: "Changing Security Guard Companies in Connecticut After July 1, 2027",
    summary: "Starting July 1, 2027, when a covered Connecticut building changes security guard companies, the new company must offer jobs to the outgoing company's guards and keep them for at least 90 days. The building owner or manager must give written notice at least 15 days before the change, so a contractor switch has to be planned further ahead.",
    excerpt:
      "Which buildings are covered, the notice and job-offer deadlines, the penalties, and what to do about a guard contract that is not working.",
    featuredImage: "/assets/images/blog/security-guard-at-entrance.jpg",
    category: "industry-news",
    publishedAt: "2026-12-04",
    readTime: 7,
    faqs: [
      { question: "Does the Connecticut worker retention law apply to security guards?", answer: "Yes. Section 9 of Public Act 26-12, effective July 1, 2027, covers security guards, front-desk workers, janitors, maintenance employees, concierges, door attendants, and building superintendents who work at a covered location at least 16 hours a week and have been there at least 60 days." },
      { question: "Which buildings are covered?", answer: "Apartment buildings or complexes with 50 or more units, commercial centers and office buildings over 75,000 square feet, municipal buildings, public and nonpublic schools, independent colleges, museums, arenas and performance halls, shopping malls, bank branches, industrial sites, pharmaceutical labs, warehouses, airports, and train stations." },
      { question: "Can the new guard company refuse to keep a guard?", answer: "Only in limited cases. It does not have to keep a worker whose attendance and performance records under the old contract would lead a reasonably prudent employer to terminate them, and if it needs fewer people it keeps workers by seniority. During the 90 days it cannot fire a retained worker without just cause." },
    ],
    content: `
      <p>If you manage a building and you are unhappy with your contract guards, the usual move is to change companies. Starting July 1, 2027, that comes with a new rule in Connecticut: the next company has to keep the current guards for 90 days.</p>
      <p>The rule is in Section 9 of <a href="https://www.cga.ct.gov/2026/act/pa/pdf/2026PA-00012-R00HB-05003-PA.pdf">Public Act 26-12</a>. It covers building service workers generally, and security guards and front-desk staff are named in it.</p>

      <h2>Where it applies</h2>
      <ul>
        <li>Apartment buildings or complexes with 50 or more units</li>
        <li>Commercial centers and office buildings over 75,000 square feet</li>
        <li>Municipal office buildings and facilities</li>
        <li>Public and nonpublic schools, and independent colleges and universities</li>
        <li>Museums, convention centers, arenas, and performance halls</li>
        <li>Shopping malls and bank branches</li>
        <li>Industrial sites, pharmaceutical labs, and warehouses</li>
        <li>Airports and train stations</li>
      </ul>
      <p>A worker is covered after 60 days at the site at 16 or more hours a week. Managers and supervisors are not. The federal government, the state, and the Connecticut Airport Authority are excluded. Towns and cities are not.</p>
      <p>Three things trigger it: a service contract ends or is not renewed, the building takes the work in-house, or the property is sold.</p>

      <h2>The deadlines</h2>
      <table>
        <thead><tr><th>When</th><th>Who</th><th>What</th></tr></thead>
        <tbody>
          <tr><td>At least 15 days before the change</td><td>Building owner or manager</td><td>Written notice to the outgoing contractor, each affected worker, and any union, and posted at the site. Include the new employer's name, phone, and address if known.</td></tr>
          <tr><td>Within 3 days of that notice</td><td>Outgoing contractor</td><td>Gives the new employer each worker's name, hire date, and job classification</td></tr>
          <tr><td>At least 5 days before the old contract ends, or 15 days before the new one starts, whichever is later</td><td>New employer</td><td>Hand-delivers a written job offer to each worker in a language the worker is fluent in. The worker gets at least 10 days to accept.</td></tr>
          <tr><td>First 90 days</td><td>New employer</td><td>Keeps the workers. No firing without just cause.</td></tr>
          <tr><td>After 90 days</td><td>New employer</td><td>Written performance evaluation for each worker, and an offer of continued employment if the work was satisfactory</td></tr>
        </tbody>
      </table>
      <p>If the new employer needs fewer people than the old one had, it keeps workers by seniority within each job classification and hires from a preferential list if positions open during the 90 days.</p>

      <h2>Penalties</h2>
      <ul>
        <li>A new employer that fails to retain a worker, or fires one in violation of the rule, pays $500 to $1,000 per worker for each day the violation continues.</li>
        <li>A building owner, manager, or outgoing contractor that misses the notice requirements pays $50 to $200 per worker per day.</li>
        <li>Workers can sue the owner, the outgoing contractor, or the new employer, or file with the Labor Commissioner, for back pay, reinstatement, damages, and attorney's fees.</li>
      </ul>

      <h2>What this means if you manage a building</h2>
      <p><strong>If the problem is the people on post, a new company no longer fixes it for the first three months.</strong> The same guards will be at the same desk. The one exception is a worker whose attendance and performance records would lead a reasonably prudent employer to let them go. That means records. If a guard is sleeping on post or missing rounds, write it up now and send it to the current contractor in writing. Complaints made by phone will not help you later.</p>
      <p><strong>If the problem is the company</strong> (supervision, billing, no-shows, no reports), a switch still makes sense. Build the time in. Count back at least 15 days from the changeover for the notice, plus however long your selection takes.</p>
      <p><strong>Put the rule in your bid documents.</strong> Ask each bidder to confirm it will make the offers and carry the staff for 90 days, and how it will supervise and retrain them. Our <a href="/blog/security-guard-contract-checklist">guard contract checklist</a> covers the rest of what to get in writing.</p>
      <p><strong>Bringing security in-house counts.</strong> If you end the contract and hire your own guards, you are the successor employer and the retention rule applies to you.</p>
      <p><strong>Ask whether you need guards for those hours at all.</strong> A contract change is the natural point to look at this. For a lot of buildings, working door hardware, cameras someone reviews, and a procedure for front-desk staff cover more hours for less money. We laid out the comparison in <a href="/blog/security-guards-vs-cameras">guards vs. cameras</a>.</p>

      <h2>Before July</h2>
      <p>If your guard contract comes up for renewal in the second half of 2027, decide in the spring whether you are renewing, rebidding, or changing the approach. We help property managers and facilities directors scope the work, write the request for proposals, and review bids through our <a href="/services/security-personnel-management">security personnel management</a> service.</p>
      <p><em>This is general information, not legal advice. Have your attorney review your contracts and notices.</em></p>
    `,
  },
  {
    slug: "cost-of-workplace-assault-connecticut-employer",
    metaDescription: "Where the costs of a workplace assault land, who pays each one, a worksheet for estimating a single incident, and a worked example for Connecticut.",
    title: "What a Workplace Assault Costs a Connecticut Employer",
    summary: "An assault on an employee costs the employer workers' compensation, salary, shift coverage, management time, and usually higher insurance costs later. For Connecticut health care providers and school districts the bill went up on October 1, 2026, when assault claims began paying 100% of average weekly earnings with no weekly cap.",
    excerpt:
      "Where the costs land, who pays each one, a worksheet for estimating a single incident, and a worked example.",
    featuredImage: "/assets/images/blog/bills-and-cash.jpg",
    category: "emergency-preparedness",
    publishedAt: "2026-12-01",
    readTime: 6,
    faqs: [
      { question: "Who pays when an employee is assaulted at work in Connecticut?", answer: "Workers' compensation benefits are paid by the employer's insurer, its risk pool, or the employer itself if self-insured. The employer pays for shift coverage, management time, and any salary it owes above the comp award, and its future premiums or pool contributions may rise with its claim history." },
      { question: "What is the workers' compensation rate for an assault on a health care worker in Connecticut?", answer: "Since October 1, 2026, a covered health care or school employee who cannot work because of an on-the-job assault receives 100% of average weekly earnings with no weekly cap, under Public Act 26-12. The standard rate for other injuries is 75% of after-tax average weekly earnings up to the state maximum." },
    ],
    content: `
      <p>The emergency room bill is the cost people think of first when an employee is assaulted. It is one line out of seven.</p>

      <h2>Where the money goes</h2>
      <table>
        <thead><tr><th>Cost</th><th>Who pays</th><th>What drives it</th></tr></thead>
        <tbody>
          <tr><td>Weekly workers' comp benefit</td><td>Insurer, risk pool, or a self-insured employer</td><td>Weeks out of work and the benefit rate</td></tr>
          <tr><td>Medical care</td><td>Insurer, pool, or self-insured employer</td><td>Severity of the injury</td></tr>
          <tr><td>Salary above the comp award</td><td>Employer</td><td>Covered health care and school employers must continue full salary</td></tr>
          <tr><td>Covering the shift</td><td>Employer</td><td>Overtime, agency staff, or substitutes</td></tr>
          <tr><td>Manager and HR time</td><td>Employer</td><td>Investigation, reports, claim paperwork, return-to-work planning</td></tr>
          <tr><td>Future premiums or pool contributions</td><td>Employer, in later years</td><td>Coverage is usually priced partly on the employer's own claim history</td></tr>
          <tr><td>Turnover</td><td>Employer</td><td>Recruiting and training a replacement if the employee does not return, or if coworkers leave</td></tr>
        </tbody>
      </table>

      <h2>What changed for health care and schools</h2>
      <p>Since October 1, 2026, <a href="https://www.cga.ct.gov/2026/act/pa/pdf/2026PA-00012-R00HB-05003-PA.pdf">Public Act 26-12</a> pays covered health care and school employees 100% of average weekly earnings when an assault at work leaves them unable to work, with no weekly cap. The standard rate is 75% of after-tax earnings up to the state maximum. The employee also keeps full salary while out, less the comp award, and the absence cannot be charged to sick, vacation, or personal leave. The details and the list of covered employers are in <a href="/blog/connecticut-public-act-26-12-assault-workers-comp">our explainer on the act</a>.</p>
      <p>One part of the same statute applies to every employer: an injury caused by a cited safety violation that was not corrected by the citation's deadline is paid at 100% of average weekly earnings.</p>

      <h2>Worksheet: one incident</h2>
      <ol>
        <li>Employee's average weekly earnings: $____</li>
        <li>Weeks out of work: ____</li>
        <li>Comp benefit (line 1 × line 2): $____</li>
        <li>Weekly cost to cover the shift: $____</li>
        <li>Coverage cost (line 4 × line 2): $____</li>
        <li>Hours of manager and HR time × hourly cost: $____</li>
        <li>Medical bills, repairs, and other costs: $____</li>
        <li><strong>Total (lines 3 + 5 + 6 + 7): $____</strong></li>
      </ol>

      <h2>An example</h2>
      <p>These figures are made up to show the arithmetic. A medical assistant at a covered practice earns $900 a week and is out for 4 weeks after a patient assaults her. The practice covers her shifts with an agency temp at $1,800 a week. The office manager and HR spend 10 hours on it at $60 an hour.</p>
      <table>
        <thead><tr><th>Item</th><th>Amount</th><th>Paid by</th></tr></thead>
        <tbody>
          <tr><td>Comp benefit: $900 × 4 weeks</td><td>$3,600</td><td>Insurer</td></tr>
          <tr><td>Agency temp: $1,800 × 4 weeks</td><td>$7,200</td><td>Practice</td></tr>
          <tr><td>Manager and HR time: 10 hours × $60</td><td>$600</td><td>Practice</td></tr>
          <tr><td><strong>Total before medical bills</strong></td><td><strong>$11,400</strong></td><td></td></tr>
        </tbody>
      </table>
      <p>The practice pays $7,800 of that directly. Medical bills and any later change in its premium are on top.</p>

      <h2>Compare that with the fix</h2>
      <p>Run the worksheet with your own numbers, then price the controls that address how the incident happened: a duress button at the front desk, a check-in procedure for staff who work alone, de-escalation training, a waiting room rearranged so staff can get out. Most of the findings in a <a href="/blog/workplace-violence-risk-assessment">workplace violence risk assessment</a> cost staff time and nothing else.</p>
      <p>Start with your own history. Pull two years of incident reports, including threats and near misses, and mark where and when each one happened. If you have no reports, ask staff. The gap between what was written down and what people tell you is usually the first finding. The free <a href="/assessment">security self-assessment</a> covers this area if you want a quick read on where you stand.</p>
      <p><em>This is general information, not legal or insurance advice. Talk to your insurer, pool, or broker about your own coverage.</em></p>
    `,
  },
  {
    slug: "home-visit-safety-connecticut-home-health-agencies",
    title: "Home Visit Safety for Connecticut Home Health Agencies",
    summary: "Home health aides and nurses work alone in homes the agency does not control, and since October 1, 2026 Connecticut pays them 100% of average weekly earnings in workers' compensation when they are assaulted on the job. A written home-visit protocol with intake screening, check-ins, and a missed-check-out procedure is the main protection for staff and for the agency.",
    excerpt:
      "Screening questions to ask before the first visit, what staff should do during it, and a timed procedure for when someone does not check out.",
    featuredImage: "/assets/images/blog/home-health-visit.jpg",
    category: "training-tips",
    publishedAt: "2026-11-25",
    readTime: 6,
    faqs: [
      { question: "Are home health aides covered by Connecticut's assault workers' comp law?", answer: "Yes. Public Act 26-12 names home health care agencies and home health aide agencies. A covered employee who cannot work because of an assault on the job receives 100% of average weekly earnings with no weekly cap, keeps full salary less the comp award, and cannot have the absence charged to leave." },
      { question: "What should a lone-worker check-in procedure include?", answer: "A check-in on arrival and a check-out on leaving, a named person watching for missed check-outs on every shift, and a written timeline for what that person does when one is missed: call the worker, call the home and the emergency contact, then ask police for a welfare check." },
    ],
    content: `
      <p>A home health aide works alone, behind a closed door, in a place the employer has never seen. A policy that says staff may leave if they feel unsafe is a start. It does not tell the agency, in time, that something has gone wrong.</p>

      <h2>What changed</h2>
      <p>Home health care agencies and home health aide agencies are named in <a href="https://www.cga.ct.gov/2026/act/pa/pdf/2026PA-00012-R00HB-05003-PA.pdf">Public Act 26-12</a>. Since October 1, 2026, an employee who cannot work because of an assault on the job gets 100% of average weekly earnings in workers' comp with no weekly cap, keeps full salary while out, and cannot be charged leave for the absence. Agencies with 50 or more employees were already required by Connecticut law to assess workplace violence risk every year and keep a prevention plan; we cover that in <a href="/blog/workplace-violence-risk-assessment">what a workplace violence risk assessment covers</a>.</p>

      <h2>Before the first visit</h2>
      <p>Ask at intake, write down the answers, and update them when something changes:</p>
      <ol>
        <li>Who lives in the home or visits regularly?</li>
        <li>Are there firearms or other weapons in the home, and can they be locked away during visits?</li>
        <li>Are there animals, and can they be kept in another room?</li>
        <li>Has anyone in the home been violent or threatening toward staff or caregivers before?</li>
        <li>Is anyone in the home using alcohol or drugs in a way that could affect a visit?</li>
        <li>Where should staff park, and which door should they use?</li>
      </ol>
      <p>Any concern gets a flag that the assigned worker sees before walking in, and a plan: two-person visits, daytime only, animals secured before arrival, weapons locked up, or telehealth in place of an in-person visit. The answers are only useful if they reach the person doing the visit. A common failure is that they are collected at intake and never leave the intake file.</p>

      <h2>During the visit</h2>
      <ul>
        <li>Check in on arrival and check out on leaving, by text or an app.</li>
        <li>Phone charged, location sharing on for the shift.</li>
        <li>Park facing out, in a lit spot, where you cannot be blocked in.</li>
        <li>Note the exits when you walk in. Stay between the patient and the door when you can.</li>
        <li>Leave if it feels wrong. The agency has to back this up the first time someone does it, or nobody will do it again.</li>
      </ul>

      <h2>When someone does not check out</h2>
      <p>This is the part that tends not to get written down. A check-in system that nobody is watching does nothing. Name the person responsible on every shift, including evenings and weekends, and give them a timeline. The times below are an example; set yours to fit your visit lengths.</p>
      <table>
        <thead><tr><th>After the scheduled check-out</th><th>Action</th></tr></thead>
        <tbody>
          <tr><td>15 minutes</td><td>Call and text the worker</td></tr>
          <tr><td>30 minutes</td><td>Call the patient's home and the worker's emergency contact</td></tr>
          <tr><td>45 minutes</td><td>Ask local police for a welfare check at the address</td></tr>
        </tbody>
      </table>
      <p>Log each step with the time. Run a drill once a year so the on-call supervisor has done it before it counts.</p>

      <h2>After an incident</h2>
      <ul>
        <li>Get the worker safe and get them medical care if needed.</li>
        <li>File the incident report and the comp claim the same day. If it was an assault, say so.</li>
        <li>Tell payroll the absence is not charged to leave.</li>
        <li>Flag the home and decide how the next visit will happen before anyone goes back.</li>
      </ul>
      <p>We write lone-worker protocols, intake screening, and missed-check-out procedures as part of our <a href="/services/workplace-violence-employee-safety">workplace violence and employee safety</a> service, and train the supervisors who run them.</p>
      <p><em>This is general information, not legal advice.</em></p>
    `,
  },
  {
    slug: "front-desk-safety-medical-dental-offices-connecticut",
    metaDescription: "Why front-desk staff are covered by the new Connecticut law, a layout checklist, six procedures every office needs, and what to say to an upset patient.",
    title: "Front-Desk Safety at Connecticut Medical and Dental Offices",
    summary: "Front-desk staff at Connecticut medical and dental offices are now covered by the state's higher workers' compensation benefit for employees assaulted at work, in effect since October 1, 2026. The front desk is where an upset patient or family member meets staff first, and most of what makes it safer is layout and procedure.",
    excerpt:
      "Why receptionists and check-in staff are covered by the new law, a layout checklist, six procedures every office should have, and what to say to an upset patient.",
    featuredImage: "/assets/images/blog/medical-front-desk.jpg",
    category: "training-tips",
    publishedAt: "2026-11-20",
    readTime: 6,
    faqs: [
      { question: "Are medical receptionists covered by Connecticut's assault workers' comp law?", answer: "Yes. Public Act 26-12 covers employees who have direct contact with patients or their families when collecting or processing information for patient forms and records, or when escorting or directing them on the premises, as well as other employees of the facility. Covered employers include physician-owned medical offices, dental offices, outpatient clinics, urgent care facilities, and community health centers." },
      { question: "When should front-desk staff call 911?", answer: "For any threat of violence, any weapon, any physical contact, or a person who refuses to leave after being asked. Staff should not need a manager's permission to make the call." },
    ],
    content: `
      <p>Most of the shouting and threats at a front desk never reach an incident report. The people who set the budget see the reports, so they tend to think it is rare. The people at the desk know it is not.</p>

      <h2>Why this is now a workers' comp issue</h2>
      <p><a href="https://www.cga.ct.gov/2026/act/pa/pdf/2026PA-00012-R00HB-05003-PA.pdf">Public Act 26-12</a> took effect October 1, 2026. A covered health care employee who cannot work because of an assault on the job now gets 100% of average weekly earnings in workers' comp, with no weekly cap, plus full salary while out and no charge to leave.</p>
      <p>The law does not stop at clinical staff. It covers people who collect or process information for patient forms and records, and people who escort or direct patients and families on the premises. That describes receptionists, schedulers, and check-in staff. The covered employers include physician-owned medical offices, dental offices, outpatient clinics, urgent care facilities, and community health centers. The full list is in <a href="/blog/connecticut-public-act-26-12-assault-workers-comp">our explainer on the act</a>.</p>

      <h2>What sets people off</h2>
      <ul>
        <li>Billing and insurance disputes</li>
        <li>Long waits, cancelled appointments, and late arrivals who are turned away</li>
        <li>A refused prescription, referral, or form</li>
        <li>Someone who is intoxicated or in a mental health crisis</li>
        <li>Family members arguing with each other in the waiting room</li>
        <li>A domestic situation that follows a patient or an employee to the office</li>
      </ul>
      <p>Watch opening, closing, and lunch. Those are the times one person is most likely to be at the desk alone.</p>

      <h2>Layout</h2>
      <table>
        <thead><tr><th>Check</th><th>What you want</th></tr></thead>
        <tbody>
          <tr><td>Exit route</td><td>Staff can leave the desk without passing the patient</td></tr>
          <tr><td>Counter</td><td>Hard to reach or climb across from the patient side</td></tr>
          <tr><td>Door to the clinical area</td><td>Locks, and opens from the staff side only</td></tr>
          <tr><td>Counter top</td><td>No staplers, scissors, or hole punches within a patient's reach</td></tr>
          <tr><td>Sight lines</td><td>Staff see the entrance and the whole waiting room; other staff can see the desk</td></tr>
          <tr><td>Duress alarm</td><td>A button or app that quietly alerts the back office, tested monthly</td></tr>
          <tr><td>Parking and exits</td><td>Lit, and staff leaving after dark walk out together</td></tr>
        </tbody>
      </table>
      <p>The first row matters most. If the reception desk sits in an alcove with one way out, the patient is standing in it.</p>

      <h2>Six procedures</h2>
      <ol>
        <li><strong>Nobody works the desk alone at opening or closing.</strong> When it cannot be avoided, that person texts a manager at the start and the end.</li>
        <li><strong>A code word.</strong> One phrase on the phone or intercom that means "come to the front now."</li>
        <li><strong>A named person takes over escalations.</strong> The receptionist should not be the one settling a billing fight. Name who steps in, and a backup.</li>
        <li><strong>Clear rules for calling 911.</strong> A threat, a weapon, any physical contact, or someone who will not leave when asked. No permission needed.</li>
        <li><strong>A way to bar someone.</strong> Know how your practice ends a patient relationship and how to ask police for a trespass notice.</li>
        <li><strong>Every incident written down that day.</strong> Threats and near misses too.</li>
      </ol>

      <h2>What to say</h2>
      <ol>
        <li>Stay behind the counter. Keep your way out clear.</li>
        <li>Short sentences, calm voice, their name. "I can see this is frustrating. Let me find out what I can do."</li>
        <li>Give a next step and a time. "I'm getting the office manager. Have a seat; it will be about five minutes."</li>
        <li>If it escalates, one limit. "I want to help, and I can't while you're shouting. If it keeps up I'll have to ask you to leave."</li>
        <li>If they threaten anyone or reach for something, step away, use the code word or the alarm, and call 911.</li>
      </ol>

      <h2>Afterward</h2>
      <p>Get the employee care if they need it and do not leave them alone at the desk for the rest of the day. File the incident report and the comp claim the same day, and call it an assault if it was one. Tell payroll the absence does not come out of the employee's leave. Within a week, sit down with the people involved and change one thing about the layout or the procedure.</p>
      <p>We do front-desk walk-throughs and <a href="/services/staff-training">staff training</a> for practices. The free <a href="/assessment">security self-assessment</a> will tell you how your office compares before you call anyone.</p>
      <p><em>This is general information, not legal advice.</em></p>
    `,
  },
  {
    slug: "connecticut-public-act-26-12-assault-workers-comp",
    metaTitle: "Public Act 26-12: Assaults on Health Care and School Staff",
    metaDescription: "Connecticut Public Act 26-12: who is covered, what an injured employee receives, who pays for it, and five things an employer should do now.",
    title: "Connecticut Public Act 26-12: What Changed for Assaults on Health Care and School Staff",
    summary: "Since October 1, 2026, Connecticut workers' compensation pays health care workers and school staff who cannot work after an on-the-job assault 100% of their average weekly earnings, with no weekly cap. Full salary continues while they are out, and the absence cannot be charged to sick, vacation, or personal leave.",
    excerpt:
      "Who is covered, what an injured employee receives, who pays for it, and five things an employer should do now.",
    featuredImage: "/assets/images/blog/bandaging-hand.jpg",
    category: "industry-news",
    publishedAt: "2026-11-17",
    readTime: 7,
    faqs: [
      { question: "What does Public Act 26-12 change about workers' compensation in Connecticut?", answer: "Section 1 amends Connecticut General Statutes section 31-307. A covered health care or school employee who is totally or partially unable to work because of a physical or negligent assault on the job receives 100% of average weekly earnings with no weekly cap, payment for related medical and other necessary services, lost wages for court appearances about the assault, and full salary while absent, less the comp award. The absence cannot be charged to sick, vacation, or personal leave." },
      { question: "Which health care employers are covered?", answer: "Hospitals, nursing homes, rest homes, home health care agencies, home health aide agencies, emergency medical services organizations, assisted living services agencies, outpatient clinics, outpatient surgical facilities, community health centers, urgent care facilities, physician-owned medical offices, dental offices, and infirmaries operated by educational institutions. Facilities operated by the state are excluded, except the University of Connecticut Health Center." },
      { question: "Does the law apply to nonprofits, housing providers, or houses of worship?", answer: "Not unless they operate a covered health care facility or are a board of education. Other employers pay assault claims at the standard workers' compensation rate and remain subject to OSHA's General Duty Clause." },
      { question: "When did it take effect?", answer: "October 1, 2026. The governor signed the act on May 11, 2026." },
    ],
    content: `
      <p>Connecticut changed what happens when a nurse, a medical receptionist, or a teacher is assaulted at work. The change took effect October 1, 2026. Dental offices and urgent care centers may not expect to be on the list, but they are.</p>
      <p>The rule is in Section 1 of <a href="https://www.cga.ct.gov/2026/act/pa/pdf/2026PA-00012-R00HB-05003-PA.pdf">Public Act 26-12</a>, which amends section 31-307 of the Connecticut General Statutes.</p>

      <h2>Who is covered</h2>
      <table>
        <thead><tr><th>Group</th><th>Employees</th><th>Employers</th></tr></thead>
        <tbody>
          <tr><td>Health care</td><td>Anyone employed directly or indirectly by the facility, or volunteering there, who gives direct patient care or has direct contact with patients or families while processing forms and records or escorting them on the premises. Other employees of the facility are covered as well.</td><td>Hospitals, nursing homes, rest homes, home health care and home health aide agencies, EMS organizations, assisted living services agencies, outpatient clinics, outpatient surgical facilities, community health centers, urgent care facilities, physician-owned medical offices, dental offices, and school and college infirmaries</td></tr>
          <tr><td>Education</td><td>Board members, teachers, and other employees, including student teachers</td><td>Local and regional boards of education, the State Board of Education, the Board of Regents for Higher Education, and the UConn Board of Trustees, including UConn Health</td></tr>
        </tbody>
      </table>
      <p>State-operated health care facilities are excluded, with one exception: UConn Health Center.</p>
      <p>The injury has to come from a physical or negligent assault while the employee is doing the job.</p>

      <h2>What the employee receives</h2>
      <table>
        <thead><tr><th></th><th>Ordinary work injury</th><th>Assault on a covered employee</th></tr></thead>
        <tbody>
          <tr><td>Weekly benefit</td><td>75% of average weekly earnings after taxes</td><td>100% of average weekly earnings</td></tr>
          <tr><td>Weekly cap</td><td>State maximum applies</td><td>No cap</td></tr>
          <tr><td>Court appearances about the assault</td><td>Not included</td><td>Lost wages are paid</td></tr>
          <tr><td>Salary while out</td><td>Not required</td><td>Full salary continues; the comp award may be deducted from it</td></tr>
          <tr><td>Sick, vacation, personal leave</td><td>Not addressed</td><td>Cannot be charged</td></tr>
        </tbody>
      </table>
      <p>For school employees, part of this is not new. A separate statute, section 10-236a, already required full salary and protected leave after an assault. The act repeals that section and moves the rule into the workers' compensation law, where it adds the uncapped 100% benefit. For health care employers, all of it is new.</p>
      <p>The same section says something that applies to every employer in the state: an injury caused by a safety violation that was cited and not corrected by the deadline is paid at 100% of average weekly earnings.</p>

      <h2>Who pays</h2>
      <ul>
        <li>The comp benefit is paid by the employer's insurer or risk pool, or by the employer if it is self-insured.</li>
        <li>The employer continues full salary and deducts the comp award, so it covers whatever difference there is.</li>
        <li>The employer also pays for the things comp never covered: someone to work the shift, the time managers and HR spend on it, and whatever the claim does to next year's premium or pool contribution.</li>
      </ul>
      <p>We worked through the numbers in <a href="/blog/cost-of-workplace-assault-connecticut-employer">what a workplace assault costs a Connecticut employer</a>.</p>

      <h2>What to do now</h2>
      <ol>
        <li><strong>Check the list.</strong> If you run a medical or dental office, an outpatient clinic, or an urgent care center, you are covered.</li>
        <li><strong>Call an assault an assault.</strong> The higher benefit depends on the injury coming from an assault. Incident reports and comp claims should say what happened, and staff should report every incident, injury or not.</li>
        <li><strong>Brief HR and payroll.</strong> Salary continues, the comp award comes off it, and the absence does not touch the employee's leave.</li>
        <li><strong>Call your insurer or pool.</strong> Ask how they are handling these claims and what loss-prevention help they offer. Some include it with coverage.</li>
        <li><strong>Find out where your assaults happen.</strong> It is usually a short list: the front desk, the waiting room, home visits, and one-on-one meetings with someone who is upset. Health care employers with 50 or more staff are already required to assess this every year under sections 19a-490q through 19a-490s; smaller ones are not, and tend to have nothing written down.</li>
      </ol>
      <p>We have separate posts on the two places this comes up most: <a href="/blog/front-desk-safety-medical-dental-offices-connecticut">the front desk</a> and <a href="/blog/home-visit-safety-connecticut-home-health-agencies">home visits</a>. If you want to know where your own organization stands, the free <a href="/assessment">security self-assessment</a> takes about 20 minutes.</p>
      <p><em>This is general information, not legal advice. Read the act or ask your attorney or insurer about your situation.</em></p>
    `,
  },
  {
    slug: "workplace-violence-risk-assessment",
    metaTitle: "What a Workplace Violence Risk Assessment Covers",
    title: "What a Workplace Violence Risk Assessment Covers (and What OSHA Expects)",
    summary: "A workplace violence risk assessment identifies where staff are exposed to aggression from the public, clients, residents, or coworkers, by site and by role, and produces a written prevention plan with controls ranked by cost. OSHA has no general workplace violence standard, but it enforces the General Duty Clause against employers who knew of a recognized hazard and did not address it, and Connecticut requires health care employers with 50 or more staff to assess annually and keep a plan.",
    excerpt:
      "What the assessment looks at, who needs one, what OSHA and Connecticut actually require, and what the finished document contains.",
    featuredImage: "/assets/images/blog/inspection-checklist.jpg",
    category: "emergency-preparedness",
    publishedAt: "2026-11-12",
    readTime: 9,
    faqs: [
      { question: "Does OSHA require a workplace violence risk assessment?", answer: "There is no general OSHA workplace violence standard. OSHA enforces the General Duty Clause (Section 5(a)(1)), which requires employers to keep the workplace free of recognized hazards likely to cause death or serious harm. Workplace violence counts as a recognized hazard when there is a history of incidents, industry data, or employee complaints, and OSHA has cited employers in health care, social services, and late-night retail on that basis. A documented assessment and plan is the main evidence that you addressed the hazard." },
      { question: "Who is required to have a workplace violence prevention plan in Connecticut?", answer: "Connecticut requires health care employers with 50 or more employees (hospitals, nursing homes, home health agencies, behavioral health and substance treatment facilities, community health centers, and DDS-licensed residential facilities) to run a workplace safety committee, assess workplace violence risk annually, keep a prevention and response plan, record incidents by location, and report assaults to police within 24 hours. Other Connecticut employers are covered only by OSHA's General Duty Clause and their own negligence exposure." },
      { question: "What are the four types of workplace violence?", answer: "Type 1: criminal intent, where the offender has no relationship to the business (robbery). Type 2: customer or client, where the offender is someone the organization serves (a patient, resident, parent, applicant). Type 3: worker on worker. Type 4: personal relationship, where the offender has a relationship with an employee and follows them to work. Most incidents in nonprofits, housing, schools, and health care are Type 2." },
      { question: "How much does a workplace violence risk assessment cost?", answer: "For a single-site organization under about 100 employees, a consultant-led assessment with a written program typically runs $2,500 to $7,500 depending on the number of roles and sites. Most of the controls it recommends are procedural and cost staff time rather than money." },
    ],
    content: `
      <p>Most security assessments look at the building. A workplace violence risk assessment looks at the people who work in it: who they deal with, where they are alone, what happens when someone gets aggressive, and what the organization does afterward. This is what one covers, who needs one, and what you end up with.</p>

      <h2>Who this applies to</h2>
      <p>Any organization whose staff deal with the public, clients, patients, residents, or applicants, especially where those people may be in distress, under the influence, or being told no. In our practice that means housing providers and property managers, social service nonprofits, clinics and behavioral health, schools, houses of worship with public-facing staff, and municipal offices. If your staff ever work alone, visit homes, handle cash, or deliver bad news, this applies to you.</p>

      <h2>What OSHA actually expects</h2>
      <p>OSHA does not have a general workplace violence standard. What it has is the General Duty Clause, Section 5(a)(1) of the OSH Act, which requires employers to provide a workplace free of recognized hazards that are causing or likely to cause death or serious physical harm. OSHA treats workplace violence as a recognized hazard when:</p>
      <ul>
        <li>The organization has had incidents or threats before</li>
        <li>The industry has a known pattern (health care, social services, late-night retail, residential care)</li>
        <li>Employees have raised it</li>
      </ul>
      <p>In a General Duty citation, OSHA has to show the hazard was recognized and that feasible means to reduce it existed and were not used. A written assessment, a plan, training records, and incident logs are how an employer shows it did address the hazard. OSHA's published guidance for health care and social service workers (OSHA 3148) is the closest thing to a checklist and is useful for any organization with similar exposures.</p>

      <h2>What Connecticut requires</h2>
      <p>Connecticut goes further than OSHA for health care. Under Connecticut General Statutes 19a-490q through 19a-490s, health care employers with 50 or more employees, including hospitals, nursing homes, home health and home health aide agencies, behavioral health and substance use facilities, community health centers, and DDS-licensed residential facilities, must:</p>
      <ul>
        <li>Run a workplace safety committee, at least half non-management, meeting at least quarterly</li>
        <li>Assess workplace violence risk factors every year</li>
        <li>Develop and implement a prevention and response plan with the committee</li>
        <li>Keep records of incidents, including where in the facility each occurred, and report counts to the Department of Public Health annually</li>
        <li>Report acts that may constitute assault against an employee to local police within 24 hours</li>
      </ul>
      <p>If you are a Connecticut nonprofit, housing provider, or school, none of that applies to you by statute. Your exposure is the General Duty Clause, your insurer's expectations, and ordinary negligence if an employee is hurt by a foreseeable hazard you did nothing about. The assessment is the same; the paperwork is lighter.</p>

      <h2>What the assessment covers</h2>
      <h3>1. Exposure by role</h3>
      <p>For each role, not each person: who they interact with, how often, where, and what the interaction is about. A leasing agent delivering an eviction notice, a case manager doing a home visit, a school office manager handling an angry parent, a clinic receptionist managing a waiting room. The goal is a short list of the situations most likely to go wrong.</p>
      <h3>2. Exposure by place</h3>
      <p>Front desks and waiting areas (layout, escape route, line of sight, barriers), interview and meeting rooms (second exit, who sits where), parking and entrances (lighting, after-hours), and field locations (homes, vehicles, community sites). Most physical findings are layout and procedure, not construction.</p>
      <h3>3. Lone work and after-hours</h3>
      <p>Who is alone, when, and whether anyone knows. Check-in procedures, duress signals, and what happens when a check-in is missed. This is a common gap and the cheapest to close.</p>
      <h3>4. History</h3>
      <p>Incident reports, near misses, staff survey responses, and the things people tell us that were never written down. The gap between reported incidents and what staff describe is itself a finding.</p>
      <h3>5. Current controls</h3>
      <p>Existing policies, training, reporting forms, and what staff actually do versus what the policy says. Panic buttons that nobody has tested. Scripts that exist in a binder and nowhere else.</p>
      <h3>6. Post-incident process</h3>
      <p>How incidents are reported, who reviews them, what support the employee gets, when police are called, and how the person who caused it is handled afterward (trespass notices, service restrictions, safety plans for future contact).</p>

      <h2>What you get</h2>
      <ul>
        <li>A risk assessment document, by site and by role, that you can show OSHA, your insurer, and your board</li>
        <li>A written workplace violence prevention program: policy, reporting procedure, response procedures for the top situations, post-incident process</li>
        <li>A ranked action list: what costs only staff time (most of it), what costs under $500, what is a capital item</li>
        <li>Training priorities by role, with the scenarios each role should practice</li>
        <li>For Connecticut health care employers, the committee structure, annual assessment cycle, and recordkeeping the statute requires</li>
      </ul>

      <h2>Common findings</h2>
      <table>
        <thead><tr><th>Finding</th><th>Typical fix</th><th>Cost</th></tr></thead>
        <tbody>
          <tr><td>Staff have no script or signal for an aggressive visitor</td><td>One-page script, a code word, who to call</td><td>Staff time</td></tr>
          <tr><td>Lone workers with no check-in</td><td>Scheduled check-ins, a buddy or app, a missed-check-in procedure</td><td>Staff time to $200/yr</td></tr>
          <tr><td>Front desk layout traps the employee</td><td>Rearrange so the employee can leave; move the visitor chair</td><td>Staff time</td></tr>
          <tr><td>Incidents not reported or not reviewed</td><td>Simple form, monthly review, one owner</td><td>Staff time</td></tr>
          <tr><td>Panic button untested or unknown</td><td>Monthly test; everyone knows where it is</td><td>Staff time</td></tr>
          <tr><td>No process after an incident</td><td>Debrief, employee support, trespass or service decision, documentation</td><td>Staff time</td></tr>
          <tr><td>Interview rooms with one exit, visitor between staff and door</td><td>Reconfigure; add a second exit where feasible</td><td>$0 to several thousand</td></tr>
        </tbody>
      </table>

      <h2>Where to start</h2>
      <p>If you have never done this, the free <a href="/assessment">security self-assessment</a> includes the people and interactions area and will tell you how far behind you are in 20 minutes. If you want the full assessment and program, that is our <a href="/services/workplace-violence-employee-safety">workplace violence risk assessment</a> service. Either way, the first three fixes are almost always a script for staff, a check-in for lone workers, and a reporting form someone actually reads.</p>
    `,
  },
  {
    slug: "access-control-for-commercial-buildings",
    metaTitle: "Access Control for Commercial Buildings: What Comes First",
    title: "Access Control for Commercial Buildings: What to Install First",
    summary: "Start access control with the things that cost nothing: one controlled entrance during business hours, a key and code register, and a visitor procedure. Then add electronic locks at the main entrance and the few interior doors that matter, and only then consider a full card or fob system. For many small commercial buildings the first two steps are enough.",
    excerpt:
      "The order to add access control in a small or mid-size commercial building, what each layer costs, and the mistakes that waste money.",
    featuredImage: "/assets/images/blog/access-card-reader.jpg",
    category: "physical-security",
    publishedAt: "2026-11-06",
    readTime: 8,
    faqs: [
      { question: "How much does an access control system cost for a small commercial building?", answer: "A single electronic door with a keypad or fob reader, installed, runs about $1,500 to $4,000. A networked system covering four to eight doors with managed credentials typically costs $8,000 to $25,000 installed, plus $300 to $1,500 a year for software and support. Rekeying to a restricted key system for the same building is usually $1,000 to $5,000." },
      { question: "What is the best access control for a small office building?", answer: "For most buildings under about 50 occupants, a restricted key system plus one or two electronic doors at the main entrance and the server or records room. Full card access makes sense when you have frequent staff turnover, many tenants, or need to know who entered where and when." },
      { question: "Should tenants have keys or fobs?", answer: "Fobs or cards for anything shared (main entrance, common areas), because they can be cancelled when someone leaves without rekeying. Keys are acceptable for individual suites if the building uses a restricted keyway that cannot be copied at a hardware store." },
    ],
    content: `
      <p>Access control is easy to overspend on and then underuse. A card reader on the front door does nothing if the side door is propped and the cleaning crew has a master key from 2014. This is the order that works for small and mid-size commercial buildings, including offices, medical and professional suites, mixed-use, and multi-tenant properties.</p>

      <h2>Layer 0: What costs nothing</h2>
      <ol>
        <li><strong>One entrance during business hours.</strong> Every other exterior door locked from outside and alarmed or at least checked. Count the ways in; it is usually more than the one you control.</li>
        <li><strong>A key and code register.</strong> A single list of every key and code, who has it, and when it was issued. If you cannot produce this, you do not control access to the building, whatever hardware is on the doors.</li>
        <li><strong>A visitor procedure.</strong> Who signs in, who escorts, how deliveries and contractors are handled. Written, one page, followed.</li>
        <li><strong>Door checks.</strong> Someone walks the exterior doors at close. Propped doors and failed latches are common access failures and cost nothing to fix.</li>
      </ol>
      <p>Do these before buying anything. They also reduce the size of the system you need.</p>

      <h2>Layer 1: Fix the locks you have</h2>
      <table>
        <thead><tr><th>Item</th><th>What it does</th><th>Typical cost</th></tr></thead>
        <tbody>
          <tr><td>Rekey to a restricted keyway</td><td>Keys cannot be copied at a hardware store; you regain control of who has keys</td><td>$1,000–$5,000 for a small building</td></tr>
          <tr><td>Door closers and latch repair</td><td>Doors actually close and lock behind people</td><td>$150–$400 per door</td></tr>
          <tr><td>Exterior door alarms (local or monitored)</td><td>You know when a secondary door is opened</td><td>$100–$500 per door</td></tr>
          <tr><td>Lighting at entrances</td><td>Deterrence and camera image quality</td><td>$200–$1,500</td></tr>
        </tbody>
      </table>
      <p>A rekey plus working closers solves the problem for many buildings under 20,000 square feet. If staff and tenants rarely change, stop here.</p>

      <h2>Layer 2: Electronic locks where turnover is the problem</h2>
      <p>Electronic access earns its cost when people come and go: tenants, employees, contractors, cleaners. The value is cancelling a credential in seconds instead of rekeying. Start with the doors where that matters:</p>
      <ul>
        <li><strong>Main entrance</strong> (keypad or fob reader, scheduled unlock during business hours if you want it open)</li>
        <li><strong>After-hours tenant entrance</strong> if different</li>
        <li><strong>Server, records, or pharmacy room</strong>: whatever single room would hurt most</li>
        <li><strong>Mechanical and roof access</strong> if contractors need it</li>
      </ul>
      <p>Cost: roughly $1,500 to $4,000 per door installed for standalone or small cloud-managed systems. Four doors on a managed cloud system is a common first project at $8,000 to $15,000. Interior suite doors can usually stay on restricted keys.</p>

      <h2>Layer 3: Full card access and integration</h2>
      <p>A building-wide system with a reader on most doors, managed credentials, audit logs, and integration with video and alarms. Appropriate for larger buildings, high tenant turnover, regulated tenants (medical, financial), or when you need to prove who entered where. Expect $2,000 to $4,000 per door at scale, plus annual software. The most common mistake at this layer is buying the system before writing the rules: who gets access to what, who approves it, who removes it when someone leaves, and who reviews the logs. Without those, nobody uses the audit trail.</p>

      <h2>Mistakes that waste money</h2>
      <ul>
        <li><strong>Readers on the front door, keys everywhere else.</strong> The system is only as good as the weakest door.</li>
        <li><strong>No one owns credentials.</strong> Six months in, former tenants and employees still have working fobs.</li>
        <li><strong>Proprietary systems.</strong> Some vendors lock you into their hardware and their service plan. Ask what happens if you want to switch.</li>
        <li><strong>Ignoring the fire code.</strong> Egress doors must open freely from inside; locked-in configurations need fire marshal sign-off and often fail inspection. Involve the fire marshal before installation, not after.</li>
        <li><strong>Buying for the incident you fear instead of the ones you have.</strong> The usual incidents in a commercial building are theft by people who had legitimate access, tailgating, and propped doors. A more expensive reader solves none of them.</li>
      </ul>

      <h2>Rhode Island, Connecticut, New York, Massachusetts</h2>
      <p>None of the four states require a specific access control standard for ordinary commercial buildings. What applies is the fire and building code adopted in each state (all based on the International Building Code and NFPA 101 with state amendments), local fire marshal review of any locking hardware on egress doors, and, for specific tenants, their own regulations (HIPAA for medical, state cannabis rules, federal requirements for certain contractors). We work across all four states; the <a href="/locations">service area pages</a> cover what differs.</p>

      <h2>Where to start</h2>
      <p>Walk every exterior door this week and write down what you find. Then do the key register. If you want a written plan with costs for your building, our <a href="/services/building-access-control">building access control review</a> produces one, and the free <a href="/assessment">self-assessment</a> covers access, keys, and visitor procedures in its physical security section. Cameras are a separate decision; <a href="/blog/security-guards-vs-cameras">guards vs. cameras</a> explains where they fit.</p>
    `,
  },
  {
    slug: "security-guards-vs-cameras",
    metaTitle: "Security Guards vs. Cameras: Which Does Your Building Need?",
    title: "Security Guards vs. Cameras: Which One Does Your Building Actually Need?",
    summary: "Cameras record and, if someone is watching, alert; a guard deters, observes, and acts, but only while on post. For most small organizations the right order is doors and lighting first, then cameras for coverage you cannot staff, then a guard for the specific hours and situations where a person needs to be present.",
    excerpt:
      "What each one does, what each one costs over five years, and a decision table for houses of worship, schools, housing, and nonprofits.",
    featuredImage: "/assets/images/blog/security-cameras-on-pole.jpg",
    category: "physical-security",
    publishedAt: "2026-11-03",
    readTime: 8,
    faqs: [
      { question: "Are security cameras cheaper than a security guard?", answer: "Over five years, almost always. A professionally installed 8-camera system with recording costs roughly $6,000 to $15,000 plus a few hundred dollars a year; one unarmed contract guard for 40 hours a week costs $60,000 to $85,000 a year in Connecticut. They do different jobs, though, so cheaper is not the same as sufficient." },
      { question: "Do security cameras deter crime?", answer: "Visible cameras reduce some property crime, especially in parking areas, and help identify people after the fact. They do little to stop a person who is already inside and acting aggressively, which is where a trained person matters." },
      { question: "Can cameras replace a security guard?", answer: "For after-hours coverage of an empty building, usually yes, especially paired with monitored alarms. For hours when people are present and an incident needs a response within minutes, no. Many organizations use cameras for the empty hours and a guard or trained staff for the occupied ones." },
    ],
    content: `
      <p>Boards and property managers tend to ask this as an either-or question. It usually is not one. Guards and cameras do different jobs. The useful question is: what do you need to happen, and when?</p>

      <h2>What each one actually does</h2>
      <table>
        <thead><tr><th></th><th>Cameras</th><th>Guard</th></tr></thead>
        <tbody>
          <tr><td>Deters</td><td>Some property crime, mostly outdoors</td><td>Most opportunistic behavior while on post</td></tr>
          <tr><td>Observes</td><td>Everything in frame, 24/7, if the system works</td><td>What is in front of them, during the shift</td></tr>
          <tr><td>Responds</td><td>Only if monitored, and only by calling someone</td><td>Immediately: approach, de-escalate, call 911, direct people</td></tr>
          <tr><td>Records</td><td>Yes; the main value after an incident</td><td>Written reports, if required and supervised</td></tr>
          <tr><td>Fails when</td><td>Nobody checks footage; blind spots; system not maintained</td><td>Off shift; distracted; untrained for the situation</td></tr>
        </tbody>
      </table>

      <h2>What each one costs over five years</h2>
      <table>
        <thead><tr><th>Option</th><th>Up front</th><th>Per year</th><th>Five-year total</th></tr></thead>
        <tbody>
          <tr><td>8 cameras, recorder, professional install</td><td>$6,000–$15,000</td><td>$300–$1,200 (cloud storage, service)</td><td>$8,000–$21,000</td></tr>
          <tr><td>Same, with 24/7 remote monitoring</td><td>$6,000–$15,000</td><td>$1,500–$6,000</td><td>$14,000–$45,000</td></tr>
          <tr><td>Unarmed contract guard, 40 hrs/week</td><td>$0</td><td>$60,000–$85,000</td><td>$300,000–$425,000</td></tr>
          <tr><td>Unarmed contract guard, Sundays only (5 hrs)</td><td>$0</td><td>$9,000–$14,000</td><td>$45,000–$70,000</td></tr>
        </tbody>
      </table>
      <p>Connecticut guard rates and what drives them are in <a href="/blog/hiring-security-guards">how to hire security guards</a>. Camera figures assume commercial-grade equipment, not consumer kits; the reasons are in <a href="/blog/before-you-buy-cameras-apartment-buildings">before you buy cameras</a>.</p>

      <h2>Decision table by situation</h2>
      <table>
        <thead><tr><th>Situation</th><th>Start with</th><th>Why</th></tr></thead>
        <tbody>
          <tr><td>Break-ins or vandalism after hours</td><td>Lighting, door hardware, monitored alarm, cameras</td><td>Nobody is there to protect; you need detection and evidence</td></tr>
          <tr><td>Unwanted visitors during services or school hours</td><td>Visitor procedure, trained greeters or staff, then a guard for peak hours</td><td>You need a person; cameras only record it</td></tr>
          <tr><td>Aggressive people at a front desk or leasing office</td><td>Desk layout, a script and a signal for staff, panic button; guard only if incidents are frequent</td><td>Trained staff can resolve most of these; a guard is expensive for a weekly event</td></tr>
          <tr><td>Parking lot incidents</td><td>Lighting and cameras; guard or patrol only for specific event times</td><td>Outdoor cameras deter and identify; coverage is large and mostly empty</td></tr>
          <tr><td>Insurance or grant requirement</td><td>Read the requirement; it usually names cameras, access control, or training, not guards</td><td>Matching the requirement is cheaper than guessing</td></tr>
          <tr><td>A specific threat or recent incident</td><td>Guard or off-duty officer for a defined period, plus the fixes above</td><td>A person is the only thing that responds in minutes</td></tr>
        </tbody>
      </table>

      <h2>The order that usually works</h2>
      <ol>
        <li><strong>Fix what is free or cheap first.</strong> Doors that latch, keys accounted for, lights that work, one visitor entrance, staff who know what to do. These reduce what either a guard or a camera has to handle.</li>
        <li><strong>Add cameras for the hours and places you cannot staff.</strong> Entrances, parking, and after-hours. Decide who checks footage and how often, or nobody will look until after an incident.</li>
        <li><strong>Add a person for the hours when people are present and an incident would need a response in minutes.</strong> That can be a contract guard, an off-duty officer, or trained volunteers with a clear plan, depending on your risk and budget.</li>
      </ol>
      <p>If you skip to step 3, you pay the highest price for the narrowest coverage. Our free <a href="/assessment">security self-assessment</a> scores all three layers and tells you which one is weakest. If you decide a guard is the answer, read <a href="/blog/armed-vs-unarmed-security-guards">armed vs. unarmed</a> before you request quotes.</p>
    `,
  },
  {
    slug: "security-guard-contract-checklist",
    metaTitle: "Security Guard Contract Checklist: 12 Things in Writing",
    title: "Security Guard Contract Checklist: 12 Things to Get in Writing",
    summary: "A security guard contract should spell out the hours and posts covered, the post orders, the named supervisor, replacement for no-shows, insurance with you as additional insured, incident reporting deadlines, and a 30-day cancellation right. If any of these are missing, you are buying hours, not a service.",
    excerpt:
      "The twelve clauses to check before signing with a security company, with the wording to ask for and the terms to strike.",
    featuredImage: "/assets/images/blog/signing-contract.jpg",
    category: "training-tips",
    publishedAt: "2026-10-28",
    readTime: 7,
    faqs: [
      { question: "What should be in a security guard contract?", answer: "Scope (hours, posts, locations), post orders as an attachment, licensing and registration of every officer, insurance with your organization as additional insured, a named supervisor and visit frequency, a replacement guarantee for no-shows, a dedicated-officer clause if you want the same person, incident reporting within a set time, use-of-force policy, pricing for holidays and short-notice changes, a 30-day cancellation right, and no automatic renewal." },
      { question: "How long should a security guard contract be?", answer: "One year with a 30-day cancellation right is reasonable. Avoid multi-year terms and automatic renewals with 60- or 90-day notice periods; they exist to make leaving a bad provider difficult." },
      { question: "Should the security company name us as additional insured?", answer: "Yes. Ask for a certificate of insurance showing general liability of at least $1 million per occurrence and workers' compensation, with your organization listed as additional insured, and require notice if coverage lapses." },
    ],
    content: `
      <p>Most security contracts are written by the security company. They are not written to protect you. Before signing, check for these twelve items. Each one matters when something goes wrong.</p>

      <h2>1. Scope: hours, posts, and locations</h2>
      <p>Every shift, with start and end times, days of the week, and the physical post. "Security services at the property" is not scope. If you have multiple buildings or entrances, name them. Add how changes are requested and how much notice is required.</p>

      <h2>2. Post orders attached to the contract</h2>
      <p>Post orders are the written instructions for your site: where the officer stands, what they check, who they call, what they do in the five most likely situations. They should be an exhibit to the contract, reviewed by you, and updated when things change. A company that has no post orders for your site is sending a person to stand somewhere.</p>

      <h2>3. Licensing and registration of every officer</h2>
      <p>The company must hold a Connecticut security service license, and every officer it sends must hold a state Security Officer Identification Card and be registered under the company's license. Require the company to confirm this in writing for each assigned officer and to notify you before placing anyone new. Details on what the state requires are in <a href="/blog/hiring-security-guards">how to hire security guards</a>.</p>

      <h2>4. Insurance, with you as additional insured</h2>
      <p>General liability of at least $1 million per occurrence, workers' compensation, and, if officers drive on your property or in your vehicles, auto liability. Your organization named as additional insured. A certificate delivered before the first shift and on each renewal, with 30 days' notice of cancellation. If the company is armed, confirm the policy does not exclude firearms.</p>

      <h2>5. A named supervisor and visit frequency</h2>
      <p>The name and phone number of the supervisor responsible for your account, and how often they will visit the site unannounced. Weekly is reasonable for a new account; monthly once it is running. Supervision is what separates a security program from a staffing agency.</p>

      <h2>6. Replacement guarantee for no-shows</h2>
      <p>If the scheduled officer does not arrive, the company provides a replacement within a set time (one hour is common), and you are not billed for uncovered time. Add a credit for repeated failures. Without this clause, a no-show is your problem and you still get the invoice.</p>

      <h2>7. Dedicated officer, if you are paying for one</h2>
      <p>If you want the same person every shift, say so, name them once assigned, and set what happens if they leave the company. Expect to pay a little more. Do not assume you are getting one. Without this clause the company can rotate whoever is available.</p>

      <h2>8. Incident reporting</h2>
      <p>Any incident reported to your named contact by phone immediately and in writing within 24 hours, on a form you have seen. Daily activity logs available on request. You own the reports. This matters for insurance claims, police follow-up, and knowing whether the post is doing anything.</p>

      <h2>9. Use-of-force and conduct policy</h2>
      <p>The company's written use-of-force policy as an exhibit, and a statement of what officers are instructed to do at your site: observe and report, ask people to leave, or physically intervene. Most houses of worship, schools, and nonprofits want observe-and-report with de-escalation, and a guard who improvises beyond that creates liability for both of you.</p>

      <h2>10. Pricing: holidays, overtime, and short-notice changes</h2>
      <p>The hourly rate, the holiday rate and which days count, the overtime rule, the minimum shift length (usually 4 hours), and the surcharge for changes with less than a set notice. Also whether the rate is locked for the term or can rise, and by how much.</p>

      <h2>11. Term, cancellation, and renewal</h2>
      <p>One year, cancellable by you with 30 days' notice for any reason, and immediately for cause (uncovered shifts, unlicensed officer, misconduct). Strike automatic renewal, or limit it to month-to-month after the first term. Strike any 60- or 90-day notice requirement.</p>

      <h2>12. Confidentiality and data</h2>
      <p>Officers will see your members, residents, students, and incidents. The contract should say that information about your organization and the people in it is confidential, that officers are instructed not to post about the site, and what happens to logs and video access when the contract ends.</p>

      <h2>What to do with this list</h2>
      <p>Send it to the company before they send a contract and ask them to address each item. The response tells you a lot. Companies that handle this routinely will have language ready; companies that push back on items 4, 6, and 11 are companies to avoid. If you want a second set of eyes on a contract before you sign, that is part of our <a href="/services/security-personnel-management">security personnel management</a> service, and the free <a href="/assessment">self-assessment</a> will tell you whether a guard is the right spend in the first place.</p>
    `,
  },
  {
    slug: "armed-vs-unarmed-security-guards",
    title: "Armed vs. Unarmed Security Guards: When Each Makes Sense",
    summary: "Unarmed guards are the right choice for most houses of worship, schools, housing, and nonprofits: they deter, observe, de-escalate, and call police, at lower cost and lower liability. Armed guards make sense when there is a specific, credible threat, when the site holds something worth a violent attempt, or when your insurer or a grant condition requires it, and only with the training and policies to match.",
    excerpt:
      "The real differences in cost, liability, licensing, and what each can do, plus the questions to answer before choosing armed security.",
    featuredImage: "/assets/images/blog/uniformed-officers-at-door.jpg",
    category: "physical-security",
    publishedAt: "2026-10-22",
    readTime: 7,
    faqs: [
      { question: "How much more does an armed security guard cost?", answer: "In Connecticut, roughly $12 to $25 more per hour for contract armed guards ($40 to $65 versus $28 to $40 unarmed), driven by higher pay, insurance, and training. For a 40-hour weekly post that is $25,000 to $50,000 more per year." },
      { question: "What does an armed guard need in Connecticut?", answer: "Be at least 21, hold a Connecticut pistol permit, hold the standard Security Officer Identification Card, and hold a separate armed endorsement (blue card) from DESPP, which requires an 8-hour firearms course and an annual refresher. The company must also carry insurance that covers armed services." },
      { question: "Should a church or synagogue have armed security?", answer: "Some do, usually after a specific threat or because of their risk profile. Before deciding, answer what the guard would be expected to do, whether your insurer covers it, whether the congregation supports it, and whether the basics (locked doors, a visitor process, trained greeters, an emergency plan) are already in place. An armed guard without those costs a lot and depends on one person being in the right place." },
    ],
    content: `
      <p>Boards often ask about armed security after a news event. Sometimes it is the right answer. It also carries costs and consequences that need to be worked through before the decision, and this post goes through them.</p>

      <h2>What an unarmed guard can do</h2>
      <ul>
        <li>Be a visible presence that changes behavior at the door and in the lot</li>
        <li>Control access: greet, check, direct, and turn people away</li>
        <li>De-escalate verbal confrontations and ask people to leave</li>
        <li>Call 911 and give police accurate information fast</li>
        <li>Run your emergency procedures: lockdown, evacuation, medical</li>
        <li>Observe and report, with a record you can use</li>
      </ul>
      <p>This covers almost every incident a house of worship, school, housing provider, or nonprofit actually experiences: disruptive visitors, trespassing, theft, domestic situations that spill into the building, and medical emergencies.</p>

      <h2>What an armed guard adds</h2>
      <p>One thing: the ability to respond with force to a person using or about to use deadly force, in the minutes before police arrive. That is a real capability and in some situations the only one that matters. It is also the only thing the firearm adds. It does not make the guard better at access control, de-escalation, or reporting, and in many settings it makes people less willing to approach the guard at all.</p>

      <h2>Side by side</h2>
      <table>
        <thead><tr><th></th><th>Unarmed</th><th>Armed</th></tr></thead>
        <tbody>
          <tr><td>Connecticut contract rate</td><td>$28–$40/hr</td><td>$40–$65/hr</td></tr>
          <tr><td>State requirements</td><td>Age 18+, 8-hour course, guard card</td><td>Age 21+, pistol permit, guard card, armed endorsement, 8-hour firearms course, annual refresher</td></tr>
          <tr><td>Liability</td><td>Ordinary negligence exposure</td><td>Adds exposure for any use of the weapon, including accidental</td></tr>
          <tr><td>Insurance</td><td>Standard general liability</td><td>Must be specifically covered; some carriers exclude or surcharge</td></tr>
          <tr><td>Effect on atmosphere</td><td>Mostly neutral or reassuring</td><td>Varies; some communities welcome it, others find it alienating</td></tr>
          <tr><td>Best for</td><td>Access control, deterrence, de-escalation, procedures</td><td>Defined deadly-force threat; high-value targets; required by insurer or grant</td></tr>
        </tbody>
      </table>

      <h2>Five questions to answer before going armed</h2>
      <ol>
        <li><strong>What specifically would the guard be expected to do with the weapon, and when?</strong> If the answer is "respond to an active shooter," ask how often the guard will be on post during your occupied hours, where they will be standing, and whether they can reach the point of entry in time. A guard at the wrong door will not get there in time.</li>
        <li><strong>Are the basics already in place?</strong> Locked and latching doors, one controlled entrance during occupied hours, a visitor procedure, trained greeters or staff, an emergency plan people have practiced. Armed security added on top of open doors and no plan costs a lot and depends on one person being in the right place.</li>
        <li><strong>Does your insurer know, and does the policy cover it?</strong> Ask in writing. Some carriers require notice; some exclude armed security entirely; some require the contractor's insurance to meet specific limits.</li>
        <li><strong>Does your community support it?</strong> Congregations, parents, and residents have strong views. A decision made by three board members and announced afterward creates its own problem.</li>
        <li><strong>Is an off-duty police officer the better version?</strong> For worship services and events, many Connecticut towns allow hiring off-duty officers. They are armed, fully trained, covered by the department's policies, and known to the responding officers. The hourly rate is higher but the hours are usually few.</li>
      </ol>

      <h2>When armed is the right call</h2>
      <ul>
        <li>A specific, credible threat against your organization, confirmed with police</li>
        <li>A site that holds something worth a violent attempt (cash, pharmaceuticals, high-profile people or events)</li>
        <li>An insurer, lender, or grant condition that requires it</li>
        <li>A risk profile, confirmed by a vulnerability assessment, where the deadly-force scenario is realistic and the response time from police is long</li>
      </ul>
      <p>If you are in one of these situations, hire for it properly: a company with a written armed-services policy, officers with current endorsements you have seen, and post orders that say exactly where the officer is and what they do. Our <a href="/blog/security-guard-contract-checklist">contract checklist</a> covers the clauses that matter more for armed posts, and <a href="/blog/hiring-security-guards">how to hire security guards</a> covers vetting the company.</p>

      <h2>If you are not sure</h2>
      <p>Start unarmed, fix the basics, and get a <a href="/services/threat-vulnerability-assessment">threat and vulnerability assessment</a> that tells you whether your actual risk justifies the step up. The free <a href="/assessment">self-assessment</a> is the 20-minute version of that question.</p>
    `,
  },
  {
    slug: "emergency-response-planning-connecticut-synagogues",
    metaTitle: "Emergency Response Planning for Connecticut Synagogues",
    metaDescription: "How Connecticut synagogue leaders can set up emergency coordination with local police, fire, and EMS, and what changes with NSGP-funded equipment.",
    summary: "Connecticut synagogues should build their emergency response plan with the local fire marshal, EMS, and police before an incident, not after. This guide covers who to contact, what to agree on in advance, and how to document it so the plan holds up in a drill and in a Nonprofit Security Grant application.",
    title: "Emergency Response Planning for Connecticut Synagogues: Coordinating with Fire, EMS, and Police",
    excerpt:
      "How Connecticut synagogue leaders can set up emergency coordination with local police, fire, and EMS, and what changes when NSGP-funded equipment is in the building.",
    featuredImage: "/assets/images/blog/emergency-response-ct-synagogue.jpg",
    category: "emergency-preparedness",
    publishedAt: "2025-01-24",
    readTime: 10,
    content: `
      <p>A synagogue wants to be open and welcoming. It also has to be ready for a medical crisis during Shabbat services, a fire alarm during Hebrew school, or a threat to the building, each of which brings several agencies through the door at once. Your emergency response plan has to fit with what the local fire department, EMS, and police will do when they arrive.</p>

      <p>That takes more than a written plan. It takes relationships with those agencies, an understanding of their protocols, and people in your building who know their roles.</p>

      <h2>Why Multi-Agency Coordination Matters for Connecticut Synagogues</h2>
      <p>Connecticut synagogues sit in very different towns, from New Haven and Hartford to Bloomfield, Stamford, and West Hartford. Each has its own response times, protocols, and resources. Your plan has to reflect the town you are in.</p>

      <p>Consider these scenarios:</p>
      <ul>
        <li>A congregant collapses during Yom Kippur services. Do your ushers know whether to call 911 first or attempt CPR? Does EMS know which entrance provides fastest access?</li>
        <li>A fire alarm triggers during a youth group event with 60 children in the building. Have you practiced coordinated evacuation with fire department input on assembly points?</li>
        <li>Local police receive a threatening call about your facility. Do they have updated floor plans, key holder contacts, and protocols for coordinating with your security volunteers?</li>
      </ul>

      <p>None of this can be worked out during the incident. The relationships and the practice have to come first.</p>

      <h2>Start with Your Local Public Safety Network</h2>
      <p>Connecticut synagogues have access to resources that many never use:</p>

      <h3>Regional Security Coordination</h3>
      <p>Organizations like the Secure Community Network (SCN) work directly with Connecticut Jewish communities to build relationships between synagogues and law enforcement. SCN has regional security advisors who work with local communities on these connections.</p>

      <p>If you have not yet connected with SCN or a similar regional security initiative, that is your first call. They can introduce you to the right local contacts and brief you on regional threat assessments.</p>

      <h3>Your Local Police Department</h3>
      <p>Schedule a non-emergency meeting with your local police department's community liaison or patrol supervisor. You are not asking for armed patrols. You are giving them information they will need and getting their input:</p>
      <ul>
        <li><strong>Provide facility information:</strong> Floor plans, emergency contacts, access points, security camera locations</li>
        <li><strong>Discuss response protocols:</strong> Where should officers respond? Who meets them? What's the communication plan?</li>
        <li><strong>Request input on your security plan:</strong> Ask the department to review your emergency procedures</li>
        <li><strong>Establish key holder protocols:</strong> Who can provide access after hours? How do police reach them?</li>
      </ul>

      <p>In larger cities such as New Haven, Hartford, and Bridgeport, ask about specialized units (community policing, school resource officers, emergency management coordinators) that can consult with you on an ongoing basis.</p>

      <h2>Fire Department and EMS Coordination</h2>
      <p>Fire departments and EMS need specific information about your building before they respond to it:</p>

      <h3>Conduct a Pre-Emergency Visit</h3>
      <p>Invite your local fire department for a walkthrough during a non-emergency period. Focus on:</p>
      <ul>
        <li><strong>Building access:</strong> Which doors remain unlocked during services? Where are keys/lockboxes located?</li>
        <li><strong>Fire safety systems:</strong> Location of fire alarm panels, sprinkler shut-offs, fire extinguishers</li>
        <li><strong>Occupancy patterns:</strong> When is the building most occupied? Where do large groups gather?</li>
        <li><strong>Vulnerable populations:</strong> Hebrew school locations, elder care programs, congregants with limited mobility</li>
        <li><strong>Utility shut-offs:</strong> Where are the main gas, electric, and water shut-offs?</li>
      </ul>

      <h3>Share Critical Medical Information</h3>
      <p>Work with your local EMS coordinator to establish:</p>
      <ul>
        <li><strong>Fastest access routes:</strong> Which entrance provides quickest route to sanctuary, social hall, classrooms?</li>
        <li><strong>AED locations:</strong> Where are automated external defibrillators located? Who's trained to use them?</li>
        <li><strong>Medical response team:</strong> Do you have volunteers with medical training? How do they coordinate with arriving EMS?</li>
        <li><strong>Evacuation considerations:</strong> How do you evacuate congregants with mobility limitations?</li>
      </ul>

      <h2>NSGP Grant Coordination Requirements</h2>
      <p>If your synagogue has received Nonprofit Security Grant Program (NSGP) funding, whether a federal NSGP-S grant or Connecticut's state-funded CT-NSGP grant, your plan has to cover the equipment it paid for:</p>

      <h3>Grant-Funded Security Integration</h3>
      <p>Many Connecticut synagogues have used NSGP funds for security cameras, access control systems, or fencing. Your emergency response plan must address:</p>
      <ul>
        <li><strong>Camera access:</strong> Can police access camera footage during emergencies? What's the protocol?</li>
        <li><strong>Access control coordination:</strong> If you have electronic access control, how do first responders override it in emergencies?</li>
        <li><strong>Panic button protocols:</strong> If NSGP funds included panic buttons, who monitors them? What happens when activated?</li>
      </ul>

      <h3>Documenting Grant Impact</h3>
      <p>NSGP reporting asks you to show how grant-funded improvements fit into your wider emergency preparedness. Documented coordination with local first responders is the kind of evidence reviewers look for, and it strengthens the next application.</p>

      <h2>Building Your Internal Emergency Response Team</h2>
      <p>Coordination with outside agencies only works if a trained internal team is there to meet them:</p>

      <h3>Designate Clear Roles</h3>
      <ul>
        <li><strong>Emergency Coordinator:</strong> Primary decision-maker, coordinates with arriving responders</li>
        <li><strong>First Responder Liaison:</strong> Meets police/fire/EMS at designated entrance, provides facility information</li>
        <li><strong>Medical Response Lead:</strong> Trained in first aid/CPR/AED, provides initial care until EMS arrives</li>
        <li><strong>Evacuation Coordinator:</strong> Manages safe evacuation, ensures vulnerable populations assisted</li>
        <li><strong>Communication Lead:</strong> Calls 911, relays information to team, manages internal communication</li>
        <li><strong>Children's Safety Coordinator:</strong> Ensures Hebrew school/youth group safety during emergencies</li>
      </ul>

      <h3>Train Together When Possible</h3>
      <p>Ask your local fire department if your emergency response team can participate in:</p>
      <ul>
        <li>Community CPR/AED training sessions</li>
        <li>Active threat response training (some CT police departments offer this)</li>
        <li>Fire safety and evacuation planning workshops</li>
      </ul>

      <p>Training alongside first responders builds the relationships and teaches your team how the professionals work.</p>

      <h2>Create Scenario-Specific Coordination Protocols</h2>
      <p>Your plan should address coordination for specific scenarios common to congregational settings:</p>

      <h3>Medical Emergency During Services</h3>
      <p><strong>Internal response:</strong></p>
      <ol>
        <li>Medical Response Lead assesses situation, begins first aid/CPR/AED if needed</li>
        <li>Communication Lead calls 911, provides specific facility information</li>
        <li>First Responder Liaison moves to designated entrance to meet EMS</li>
        <li>Emergency Coordinator clears path to patient, maintains calm among congregants</li>
      </ol>

      <p><strong>EMS coordination:</strong></p>
      <ul>
        <li>Liaison guides EMS directly to patient via fastest route</li>
        <li>Medical Response Lead provides patient status update, hands off care</li>
        <li>Team clears area, maintains privacy, manages congregational concerns</li>
      </ul>

      <h3>Fire Alarm Activation</h3>
      <p><strong>Internal response:</strong></p>
      <ol>
        <li>Evacuation Coordinator initiates evacuation procedures</li>
        <li>Children's Safety Coordinator ensures Hebrew school/youth groups evacuate with staff</li>
        <li>Team members sweep building, assist congregants with limited mobility</li>
        <li>All personnel move to designated assembly point</li>
      </ol>

      <p><strong>Fire department coordination:</strong></p>
      <ul>
        <li>First Responder Liaison meets fire department, provides building status</li>
        <li>Emergency Coordinator reports any occupants unaccounted for</li>
        <li>Team maintains congregants at assembly point, prevents re-entry</li>
        <li>No re-entry until fire department gives all-clear</li>
      </ul>

      <h3>Security Threat</h3>
      <p><strong>Internal response:</strong></p>
      <ol>
        <li>Emergency Coordinator assesses threat level, initiates lockdown if appropriate</li>
        <li>Communication Lead calls 911, provides threat description</li>
        <li>Team secures congregants in locked rooms, away from windows/doors</li>
        <li>Security volunteers maintain situational awareness, communicate via radio/text</li>
      </ol>

      <p><strong>Police coordination:</strong></p>
      <ul>
        <li>First Responder Liaison (or designee in secure location) coordinates with arriving officers</li>
        <li>Emergency Coordinator provides real-time information on threat location, occupant locations</li>
        <li>Team follows police instructions, maintains lockdown until given all-clear</li>
        <li>No attempts to confront the threat; that is law enforcement's role</li>
      </ul>

      <h2>Communication Systems That Work Under Pressure</h2>
      <p>Multi-agency coordination requires reliable communication:</p>

      <h3>Internal Communication</h3>
      <ul>
        <li><strong>Two-way radios:</strong> Consider FRS/GMRS radios for immediate team communication</li>
        <li><strong>Group text systems:</strong> For non-emergency coordination, updates during incidents</li>
        <li><strong>PA system protocols:</strong> Clear, scripted announcements for evacuation/lockdown</li>
      </ul>

      <h3>External Communication</h3>
      <ul>
        <li><strong>Emergency contact sheet:</strong> Laminated cards with direct lines to local police, fire, EMS</li>
        <li><strong>Key holder list:</strong> Shared with local police, updated quarterly</li>
        <li><strong>After-hours protocols:</strong> How do responders reach emergency contacts outside business hours?</li>
      </ul>

      <h2>Document and Drill Your Coordination Plans</h2>
      <p>Write the plan down, then practice it with the agencies named in it.</p>

      <h3>Create Quick Reference Guides</h3>
      <p>Develop laminated one-page guides for each scenario:</p>
      <ul>
        <li>Who does what</li>
        <li>Who calls 911 (and what information to provide)</li>
        <li>Where first responders should be met</li>
        <li>Communication protocols</li>
      </ul>

      <p>Post these in strategic locations: security desk, office, kitchen, classrooms.</p>

      <h3>Conduct Joint Drills</h3>
      <p>At least annually, conduct coordinated drills:</p>
      <ul>
        <li><strong>Fire evacuation drill:</strong> Invite fire department to observe, provide feedback</li>
        <li><strong>Medical emergency tabletop:</strong> Walk through response with EMS coordination</li>
        <li><strong>Lockdown drill:</strong> Practice with police input on procedures</li>
      </ul>

      <p>Schedule drills at times that match real conditions: during Hebrew school, before Shabbat services, during board meetings.</p>

      <h2>Update and Maintain Your Coordination Network</h2>
      <p>Emergency response coordination requires ongoing maintenance:</p>

      <h3>Quarterly Reviews</h3>
      <ul>
        <li>Update emergency contact lists (staff changes, new key holders)</li>
        <li>Review and refresh team training</li>
        <li>Check emergency equipment (AED batteries, fire extinguisher inspections)</li>
        <li>Update facility information shared with responders (renovations, new access points)</li>
      </ul>

      <h3>Annual Meetings with First Responders</h3>
      <p>Schedule annual check-ins with local police, fire, and EMS to:</p>
      <ul>
        <li>Review updated facility plans</li>
        <li>Discuss any changes in departmental protocols</li>
        <li>Refresh relationships as personnel change</li>
        <li>Request feedback on your emergency preparedness</li>
      </ul>

      <h2>Regional Resources in Connecticut</h2>
      <p>Several organizations in Connecticut already do part of this work:</p>
      <ul>
        <li><strong>Jewish Federation Association of Connecticut:</strong> Coordinates security resources, grant applications, training opportunities</li>
        <li><strong>Secure Community Network:</strong> Provides direct security consultation, law enforcement liaison</li>
        <li><strong>CT Division of Emergency Management and Homeland Security:</strong> Offers resources for faith-based organizations</li>
        <li><strong>Local emergency management directors:</strong> Many municipalities have EMDs who provide consultation to nonprofits</li>
      </ul>

      <p>Use them. You do not have to build the plan alone.</p>

      <h2>Common Coordination Mistakes to Avoid</h2>
      <ul>
        <li><strong>Assuming first responders know your facility:</strong> They do not, so you have to provide the information before they need it.</li>
        <li><strong>Creating plans without first responder input:</strong> They respond to buildings like yours for a living, so ask for their input before you finalize anything.</li>
        <li><strong>Failing to update contact information:</strong> Outdated contacts cost time in an emergency.</li>
        <li><strong>Not practicing coordination:</strong> Meeting responders for the first time during a crisis is too late.</li>
        <li><strong>Overlooking volunteer security teams:</strong> If you have security volunteers, first responders need to know who they are and how they'll interact.</li>
      </ul>

      <h2>Where to Start</h2>
      <p>Three steps you can take this month:</p>
      <ol>
        <li><strong>Schedule meetings with your local police and fire departments</strong> to share facility information and discuss emergency response protocols</li>
        <li><strong>Create or update your internal emergency response team</strong> with clearly defined roles for coordinating with first responders</li>
        <li><strong>Develop scenario-specific coordination plans</strong> starting with your most likely emergencies (medical, fire, security threat)</li>
      </ol>

      <h2>Professional Support for Connecticut Synagogues</h2>
      <p>Civic Safety Advisors helps Connecticut religious institutions write emergency response plans that fit with what their local first responders will do. We know the towns, the NSGP coordination requirements, and the particular needs of Jewish organizations.</p>

      <p>Our services include:</p>
      <ul>
        <li>Facilitating initial meetings with local police, fire, and EMS</li>
        <li>Writing emergency response plans with multi-agency coordination protocols</li>
        <li>Training your internal emergency response teams</li>
        <li>Conducting coordinated emergency drills with first responder participation</li>
        <li>Supporting NSGP grant applications and compliance</li>
      </ul>

      <p><a href="/contact">Contact us</a> to talk about your coordination plan. We serve synagogues throughout Connecticut, including New Haven, Hartford, Stamford, West Hartford, Bloomfield, and surrounding communities.</p>
    `,
  },
  {
    slug: "before-you-buy-cameras-apartment-buildings",
    metaDescription: "What to fix first at a 30-unit apartment building before buying cameras, and the situations where cameras are worth what they cost.",
    summary: "Cameras rarely stop incidents at apartment buildings; they record them. Before buying, fix door hardware, lighting, key control, and staff procedures, then decide whether cameras are still the best use of the money.",
    title: "Before You Buy Cameras for Your Apartment Buildings",
    excerpt:
      "Cameras are usually the first thing a property manager buys after an incident and the last thing that would have prevented it. What to fix first at a 30-unit building, and when cameras actually earn their cost.",
    featuredImage: "/assets/images/blog/cameras-apartment-building.jpg",
    category: "physical-security",
    publishedAt: "2025-01-18",
    readTime: 7,
    content: `
      <p>Something happens at one of your buildings. A resident's guest threatens the site manager in the parking lot. A stranger is found sleeping in a stairwell. A maintenance tech opens a unit for a work order and walks into a situation nobody warned him about. The next week, somebody on the ownership side asks a question property managers hear often: "Can we get cameras in there?"</p>

      <p>Sometimes the answer is yes, but usually it is "not yet." At a 20-, 30-, or 50-unit building, the things that most reduce risk to your staff and residents cost far less than a camera system and get done in a week instead of a quarter. This post walks through what to fix first, then what cameras are actually good for, so that if you do spend the money you spend it once.</p>

      <h2>What a camera does and does not do</h2>
      <p>A camera records, and that is the whole job. It does not stop a confrontation in progress, it does not make a propped door close, and unless someone is watching the feed and can dispatch a response, it does not shorten the time between an incident starting and help arriving. At most small and mid-size residential properties nobody is watching the feed. The footage gets pulled afterward, if the system was working, if the angle was right, and if anyone knew how to export it.</p>

      <p>That makes cameras an investigative tool and sometimes a deterrent. Both are real benefits, but neither is a substitute for the procedural controls below, which address the moment the incident is happening.</p>

      <h2>Fix these first</h2>

      <h3>1. Key and code control</h3>
      <p>Walk the building and answer three questions. Who has a key or code to the front door, the mechanical rooms, and the office? When was the last time any of those were changed? What happens when an employee leaves or a resident moves out? If nobody can answer the first question with confidence, or the answer to the second is "when we bought the building," start here. Re-keying and rotating codes costs a few hundred dollars. Not knowing who can get into your building is a common finding in a residential security review, and no camera fixes it.</p>

      <h3>2. Doors that actually close</h3>
      <p>Propped doors, broken closers, and latches that do not catch are how unauthorized people get into buildings. Residents prop doors for convenience, deliveries, or a guest who does not have a key. Fixing closers and latches is a maintenance ticket, not a capital project. If the same door keeps getting propped, the fix is usually a procedural one: a sign, a conversation at the next resident meeting, and a consequence in the lease that management actually applies.</p>

      <h3>3. Exterior lighting</h3>
      <p>A dark parking lot or entry is where staff feel most exposed and where the incidents in your logs tend to cluster. Lighting is cheaper than cameras, works whether or not anyone is watching, and improves the footage if you add cameras later. Walk the property after dark with the site manager, note every spot where you would not want to be alone, and fix those spots first.</p>

      <h3>4. A rule for who goes into occupied units, and when</h3>
      <p>Maintenance staff enter occupied units every day, and many companies have no written rule about it. The rule should cover notice to the resident, what to do if the resident is not home and someone else answers, what to do if there are signs of a weapon, drugs, a hoarding condition, or a person in distress, and when a tech should leave and call for backup rather than finish the ticket. This is a page, not a manual, and it protects your people as much as it protects you.</p>

      <h3>5. A lone-worker check-in</h3>
      <p>At small buildings there is often one site manager, and at smaller ones a manager who covers several buildings on a rotation. If that person is confronted in the office or the lot, who knows? A simple check-in rule, a text to a supervisor at set times or when starting a lease enforcement conversation, costs nothing and tells you within the hour if something is wrong. Phone apps that do this automatically exist and are inexpensive, but the rule matters more than the tool.</p>

      <h3>6. A single incident reporting process</h3>
      <p>Ask your site managers how they report an incident. If the answers differ by building, you do not have a process. Pick one form, one definition of what counts as an incident, one threshold for calling the regional manager the same day, and one place the reports go. The point is not the paperwork but that a pattern at one building becomes visible to the people who can do something about it. Without that, a company can have five incidents involving the same resident and not see the pattern until the sixth.</p>

      <h3>7. Office layout</h3>
      <p>Look at the leasing or management office from the point of view of a staff member alone with an angry visitor. Is there a second way out? Is the desk between the employee and the door, or between the employee and the wall? Can the office door be locked from inside quickly? Rearranging the furniture costs nothing, and while a second exit is sometimes a construction project, knowing you do not have one changes how you staff the office and when you schedule difficult conversations.</p>

      <h2>When cameras do earn their cost</h2>
      <p>After the items above are handled, cameras make sense in specific cases:</p>
      <ul>
        <li><strong>A recurring problem at a specific location.</strong> Repeated vandalism in one stairwell, dumping behind one building, or break-ins to one storage area. A camera on that spot, with a sign, usually ends it or identifies who is doing it.</li>
        <li><strong>Entry points, for after-the-fact identification.</strong> A camera on the front door and the parking lot entrance gives you a record of who came and went. That matters for a police report, an eviction case, or an insurance claim.</li>
        <li><strong>Disputes you expect to end up in front of a judge or an adjuster.</strong> A camera in the leasing office lobby or at the management office door protects staff from false accusations as much as it protects residents.</li>
        <li><strong>Properties where someone will actually watch.</strong> If you have a central office or a contracted monitoring service that will respond to what it sees, cameras become part of a response, not just a record.</li>
      </ul>

      <p>Before you sign, decide who is responsible for making sure the system is recording, who can export footage and how long it is kept, and what the policy is on sharing footage with residents and police. A system nobody maintains is worse than none, because people assume it works.</p>

      <h2>An example</h2>
      <p>Take a 32-unit building with one part-time site manager. After a parking lot confrontation, ownership asks for a quote on cameras: eight exterior cameras, a recorder, installation, and a maintenance contract. Before spending that, these fixes address the actual incident: new exterior lighting on the lot, a written rule that guest parking enforcement happens in daylight with a second person or not at all, a check-in text to the regional manager before any enforcement conversation, and one incident form used across every building the company manages. Together they cost a fraction of the camera quote. Cameras can go on the lot entrance later, for identification, once the lighting makes the footage usable.</p>

      <h2>For nonprofit and affordable housing owners</h2>
      <p>Everything above applies with more force if you are a nonprofit housing provider or you manage affordable units. Budgets are tighter, buildings are often older, and your staff work with residents who may be in crisis more often than at a market-rate property. The procedural fixes are the ones you can afford, and they are the ones a funder, an insurance carrier, or a board will want to see documented. Cameras are a line item, while a written lone-worker policy and a working incident reporting process are a program a funder can recognize.</p>

      <h2>Where to start</h2>
      <p>Walk one building with the site manager and the list above, and write down what you find. If most of the seven items are already handled, you are in good shape and a camera conversation is reasonable. If they are not, you have your next month's work, and it will cost less than the camera quote on your desk.</p>

      <p>If you would rather have an outside set of eyes on it, <a href="/contact">contact us</a>. We assess employee safety and property security across a portfolio and tell you what to fix first, and what not to buy.</p>
    `,
  },
  {
    slug: "5-security-priorities-houses-of-worship",
    metaDescription: "Five security priorities for a house of worship: the areas that most often drive risk and the quick fixes to make first in each.",
    summary: "The five things every house of worship should address first are one main entrance with greeters during services, check-in and a two-adult rule for children's programs, simple emergency procedures, a walk-through of the building, and a small trained safety team. Most of it takes procedures and training, not equipment.",
    title: "5 Security Priorities Every House of Worship Should Address",
    excerpt:
      "A practical starting point: the five areas that most often drive risk and quick wins.",
    featuredImage: "/assets/images/blog/brick-synagogue-stained-glass.jpg",
    category: "houses-of-worship",
    publishedAt: "2025-01-15",
    readTime: 6,
    content: `
      <p>You want the doors open and the congregation safe, and it is not obvious where to start.</p>

      <p>These are the five areas where practical steps do the most for a church, synagogue, mosque, or temple.</p>

      <h2>1. Access Control and Visitor Management</h2>
      <p>Your facility likely has multiple entry points. Do you know who's entering your building during services and events?</p>

      <p><strong>Quick wins:</strong></p>
      <ul>
        <li>Designate one main entrance during services</li>
        <li>Position greeters at all open entrances</li>
        <li>Create a simple visitor check-in process</li>
        <li>Install signage directing visitors to the main entrance</li>
      </ul>

      <p>The goal is awareness, not barriers. Greeters do two jobs: hospitality and watching the room.</p>

      <h2>2. Children's Ministry Protection</h2>
      <p>Children's areas need particular attention, because parents are trusting you with their kids.</p>

      <p><strong>Essential steps:</strong></p>
      <ul>
        <li>Implement check-in/check-out procedures with matching tags</li>
        <li>Establish a two-adult rule (never one adult alone with children)</li>
        <li>Install windows or half-doors for visibility into classrooms</li>
        <li>Create clear volunteer screening procedures</li>
        <li>Designate separate restrooms or escort policies for children</li>
      </ul>

      <h2>3. Emergency Response Planning</h2>
      <p>Does your staff know what to do if a medical emergency occurs during services, if a fire breaks out, or if someone threatens the building?</p>

      <p><strong>Start here:</strong></p>
      <ul>
        <li>Create simple response procedures for common scenarios (medical emergency, fire, suspicious person, severe weather)</li>
        <li>Establish clear communication methods (radios, group text, hand signals)</li>
        <li>Identify and train key response team members</li>
        <li>Know where your AED is and who's trained to use it</li>
        <li>Schedule at least one walkthrough drill per year</li>
      </ul>

      <h2>4. Building Security Assessment</h2>
      <p>Walk your building as if you had never seen it, or better, have someone else walk it.</p>

      <p><strong>Look for:</strong></p>
      <ul>
        <li>Unlocked or propped doors that should be secured</li>
        <li>Dark areas around the building perimeter</li>
        <li>Broken locks or doors that don't close properly</li>
        <li>Key control issues (too many people with keys, keys not tracked)</li>
        <li>Blind spots where someone could hide</li>
      </ul>

      <p>Many security vulnerabilities can be fixed with basic maintenance, better lighting, or simple procedural changes.</p>

      <h2>5. Safety Team Development</h2>
      <p>You do not need armed guards so much as aware people who know what to do.</p>

      <p><strong>Build a basic safety team:</strong></p>
      <ul>
        <li>Recruit 4-6 volunteers willing to be trained</li>
        <li>Define clear roles (medical response, building security, communication, children's protection)</li>
        <li>Provide basic training (first aid, situational awareness, de-escalation)</li>
        <li>Meet quarterly to review procedures and scenarios</li>
        <li>Make them visible but not intimidating</li>
      </ul>

      <h2>Where to Begin?</h2>
      <p>Start with children's ministry and emergency response planning. Both pay off right away and usually cost nothing beyond clear procedures and training.</p>

      <p>Then move to access control and building security. Finally, formalize a safety team to maintain and improve your security program over time.</p>

      <p>None of this requires heavy security. Awareness, a plan, and practice do most of the work, and your congregation should feel safer, not scared.</p>

      <h2>Need Help Getting Started?</h2>
      <p>We help houses of worship build security programs that fit the way they worship. <a href="/contact">Contact us</a> for a free consultation.</p>
    `,
  },
  {
    slug: "hiring-security-guards",
    metaTitle: "How to Hire Security Guards and What It Costs",
    metaDescription: "A checklist for hiring security guards: what to decide first, what to verify, what it costs in Connecticut, and the questions to ask each company.",
    title: "How to Hire Security Guards: What to Look For (and What It Costs)",
    summary: "To hire security guards, first write down what the guard is there to do, then choose between a licensed contract company and a direct hire, verify Connecticut licensing and insurance, and put post orders and reporting in a written agreement. Expect to pay roughly $28 to $40 per hour for an unarmed contract guard in Connecticut and $40 to $65 for armed.",
    excerpt:
      "A checklist for hiring security guards: what to decide first, what to verify, what it costs in Connecticut, and the questions that separate a good company from a bad one.",
    featuredImage: "/assets/images/blog/interview-reviewing-resume.jpg",
    category: "training-tips",
    publishedAt: "2025-01-10",
    updatedAt: "2026-11-10",
    readTime: 11,
    faqs: [
      { question: "What should I look for when hiring a security company?", answer: "A current Connecticut security service license, every assigned guard registered with the state, general liability and workers' compensation insurance with you named as additional insured, written post orders for your site, a named supervisor, a replacement guarantee for no-shows, and references from clients similar to you. If the company cannot produce the license number and insurance certificate the same day, move on." },
      { question: "How much do security guards cost in Connecticut?", answer: "Contract unarmed guards in Connecticut generally bill between $28 and $40 per hour; armed guards between $40 and $65. A single unarmed guard for 40 hours a week costs roughly $5,000 to $7,000 a month. Direct-hire wages run about $18 to $24 per hour before payroll taxes, insurance, and training." },
      { question: "Do I need a security guard or cameras?", answer: "They do different jobs. Guards deter, observe, and respond while they are on post; cameras record and, if monitored, alert. Most small organizations get more from fixing doors, lighting, and procedures first, then adding a guard for the specific hours and situations where a person is needed." },
      { question: "Does a security guard need a license in Connecticut?", answer: "Yes. Every security officer must hold a Security Officer Identification Card from the Department of Emergency Services and Public Protection, which requires an approved 8-hour course, fingerprinting, and a background check. Armed officers must be 21 or older and hold a separate armed endorsement on top of a pistol permit. Companies must register each officer with the state." },
      { question: "Should I hire a security company or employ a guard directly?", answer: "Hire a company if you need coverage quickly, want someone else to handle licensing, scheduling, and replacements, or need fewer than about 60 hours a week. Employ directly if the guard is a permanent part of daily operations, you want control over who is on post, and you have the HR capacity to manage licensing, training, and liability yourself." },
    ],
    content: `
      <p>We do not sell guard services, so this is written from the side of the table that pays for them. It covers what to decide before you call anyone, how to tell a good company from a bad one, what guards cost in Connecticut, and what the state requires. If you are a house of worship, school, housing provider, or nonprofit, this is the process we recommend.</p>

      <h2>Step 1: Decide what the guard is for</h2>
      <p>Bad guard contracts tend to start with a vague goal ("we want someone at the door"). Before you request a quote, write one paragraph that answers:</p>
      <ol>
        <li><strong>What problem are you solving?</strong> Unwanted visitors during services, after-hours break-ins, aggressive people at the front desk, parking lot incidents, or a one-time event.</li>
        <li><strong>When does it happen?</strong> Specific days and hours. A guard for Sunday 8 a.m. to 1 p.m. costs a fraction of a guard for 24/7 coverage.</li>
        <li><strong>What do you want the guard to do when it happens?</strong> Observe and call 911, ask someone to leave, physically intervene, or something else. This decides armed vs. unarmed, training, and insurance.</li>
        <li><strong>Who does the guard report to on site?</strong> One named person, available during every shift.</li>
      </ol>
      <p>That paragraph becomes the first page of your post orders and the basis for every quote. Companies that quote without asking these questions are quoting hours, not a service.</p>

      <h2>Step 2: Contract company or direct hire?</h2>
      <table>
        <thead><tr><th></th><th>Contract security company</th><th>Direct hire</th></tr></thead>
        <tbody>
          <tr><td>Best for</td><td>Under 60 hours a week, event coverage, getting started</td><td>Permanent daily post, strong need for continuity</td></tr>
          <tr><td>Licensing, insurance, payroll</td><td>Handled by the company</td><td>You handle all of it</td></tr>
          <tr><td>Control over who is on post</td><td>Limited; ask for a dedicated assignment in the contract</td><td>Full</td></tr>
          <tr><td>No-shows</td><td>Company must replace (get it in writing)</td><td>Your problem</td></tr>
          <tr><td>Liability for guard conduct</td><td>Shared; the company's insurance responds first</td><td>Yours</td></tr>
          <tr><td>Typical cost in Connecticut</td><td>$28–$40/hr unarmed, $40–$65/hr armed</td><td>$18–$24/hr wage plus about 25–30% for taxes, insurance, and training</td></tr>
        </tbody>
      </table>
      <p>Most organizations should start with a contract company. Once you know the post works and what you need, direct hire becomes a reasonable second step.</p>

      <h2>Step 3: What security guards cost in Connecticut</h2>
      <p>These are planning ranges, not quotes. They are based on Bureau of Labor Statistics wage data for Connecticut metro areas (median security guard pay in the New Haven area was about $45,000 a year in the May 2025 data, roughly $21 an hour) and the 50 to 70 percent markup contract companies typically add for insurance, supervision, and overhead.</p>
      <table>
        <thead><tr><th>Arrangement</th><th>Hourly</th><th>Monthly, one post 40 hrs/week</th><th>Notes</th></tr></thead>
        <tbody>
          <tr><td>Contract, unarmed</td><td>$28–$40</td><td>$5,000–$7,000</td><td>Most common for worship, schools, nonprofits</td></tr>
          <tr><td>Contract, armed</td><td>$40–$65</td><td>$7,000–$11,500</td><td>Requires state armed endorsement; higher insurance</td></tr>
          <tr><td>Contract, event or short-notice</td><td>$35–$55</td><td>n/a</td><td>Usually a 4-hour minimum per shift</td></tr>
          <tr><td>Direct hire, unarmed</td><td>$18–$24 wage, $23–$31 loaded</td><td>$4,000–$5,500</td><td>Add licensing, uniforms, training time, and backup coverage</td></tr>
          <tr><td>Off-duty police officer</td><td>$60–$110</td><td>n/a</td><td>Arranged through the department; rates set by the town or union contract</td></tr>
        </tbody>
      </table>
      <p>Two things move the price more than anything else: hours per week (a guard company will discount a 40-hour post and charge a premium for a 4-hour Sunday shift) and whether you want the same person every time. Ask for both prices.</p>

      <h2>Step 4: Connecticut licensing, and how to verify it</h2>
      <p>Connecticut regulates both the company and the individual guard through the Special Licensing and Firearms Unit of the Department of Emergency Services and Public Protection (DESPP).</p>
      <ul>
        <li><strong>The company</strong> must hold a Connecticut security service license. Ask for the license number and confirm it with DESPP.</li>
        <li><strong>Each guard</strong> must hold a Security Officer Identification Card (often called the guard card). Getting it requires being at least 18, completing a state-approved 8-hour security officer course, fingerprinting, and a background check. The card is valid for five years. Felony convictions and certain other offenses are disqualifying.</li>
        <li><strong>Armed guards</strong> must be at least 21, hold a Connecticut pistol permit, and hold a separate armed endorsement (the blue card), which requires an 8-hour firearms course and an annual refresher.</li>
        <li><strong>The company must register</strong> every officer it places with the state and report departures within five business days. A company that lets unregistered officers work can lose its license.</li>
      </ul>
      <p>What this means for you: ask to see the guard card for every person assigned to your site, and ask the company to confirm in writing that each is registered under its license. Treat hesitation as a warning. New York, Massachusetts, and Rhode Island have their own systems; if you are outside Connecticut, ask us or check your state's licensing agency.</p>

      <h2>Step 5: Vetting the company</h2>
      <p>Ask every company the same questions and write down the answers.</p>
      <h3>Documents to request</h3>
      <ul>
        <li>State security service license number</li>
        <li>Certificate of insurance showing general liability (ask for at least $1 million per occurrence) and workers' compensation, with your organization named as additional insured</li>
        <li>Sample post orders from a similar client</li>
        <li>Three references from clients similar to you, not their largest accounts</li>
        <li>Their training program for new officers and for your site specifically</li>
      </ul>
      <h3>Questions that matter</h3>
      <ul>
        <li>"Who is the supervisor for our site, and how often will they visit?"</li>
        <li>"What happens if the assigned guard does not show up?"</li>
        <li>"Will we have the same officer each shift? What does that cost?"</li>
        <li>"What is your use-of-force policy, and what are your officers told to do if someone refuses to leave?"</li>
        <li>"How do your officers report incidents to us, and how fast?"</li>
        <li>"What is your turnover rate?" (Anything above about 100% a year means a new face every few months.)</li>
      </ul>
      <h3>Red flags</h3>
      <ul>
        <li>Cannot produce license and insurance the same day</li>
        <li>Quotes before visiting your site</li>
        <li>Pushes armed guards without asking what you need them for</li>
        <li>No written post orders, or post orders that are not specific to your building</li>
        <li>Contract with automatic renewal and a long cancellation notice (90 days or more)</li>
        <li>Officers on their other sites look disengaged: on phones, seated, not in uniform</li>
      </ul>

      <h2>Step 6: Interviewing the people, not just the company</h2>
      <p>If you are hiring directly, or if the company will let you meet the assigned officer (ask), use scenario questions rather than generic ones. Listen for de-escalation, calling for help early, and following procedure over improvising.</p>
      <ul>
        <li>"A parent arrives late to pick up a child and gets angry when you ask who they are. What do you do?"</li>
        <li>"Someone is photographing children during a service. What are your first three actions?"</li>
        <li>"A regular attender is behaving erratically and making people uncomfortable. Walk me through your response."</li>
        <li>"How do you balance security with keeping this a welcoming place?"</li>
      </ul>
      <p>Walk away from anyone who talks mostly about weapons and force, dismisses your mission, or resists reporting to civilian leadership.</p>

      <h2>Step 7: Put it in writing</h2>
      <p>The agreement should include, at minimum: the hours and locations covered; the post orders as an attachment; the named supervisor; the replacement guarantee; insurance requirements; incident reporting within a set time; a dedicated-officer clause if you are paying for one; pricing for holidays and short-notice changes; and a 30-day cancellation right. Our <a href="/blog/security-guard-contract-checklist">security guard contract checklist</a> covers each of these.</p>

      <h2>The first 90 days</h2>
      <ul>
        <li>Walk the building with the officer and the supervisor on day one.</li>
        <li>Give the officer a one-page sheet: who to call, where the keys are, what to do in the five most likely situations.</li>
        <li>Check in weekly for the first month; then monthly.</li>
        <li>Ask staff and attendees how it is going. If the officer is invisible or unapproachable, fix it early.</li>
        <li>Review incident reports. If there are none after three months, either nothing is happening or nothing is being reported. Find out which.</li>
      </ul>

      <h2>Before you hire anyone</h2>
      <p>A guard is the most expensive line in most small organizations' security budgets, and often not the first thing that needs fixing. Doors that do not latch, poor lighting, no visitor procedure, and staff who do not know what to do in an incident are cheaper problems to solve and reduce what the guard has to handle. Our free <a href="/assessment">security self-assessment</a> takes 20 minutes and tells you where you stand across eight areas, including whether a guard is the right next step. Related reading: <a href="/blog/security-guards-vs-cameras">security guards vs. cameras</a> and <a href="/blog/armed-vs-unarmed-security-guards">armed vs. unarmed guards</a>.</p>
    `,
  },
  {
    slug: "emergency-response-plan-where-to-start",
    metaDescription: "A step-by-step way to start an emergency response plan: list the likeliest incidents, decide who does what in the first ten minutes, and write it down.",
    summary: "Start an emergency response plan by listing the five incidents most likely at your site and deciding who does what in the first ten minutes of each. Write that down, walk it with staff, and expand from there.",
    title: "Creating an Emergency Response Plan: Where to Start",
    excerpt:
      "A step-by-step approach for organizations that need a plan but don't know how to begin.",
    featuredImage: "/assets/images/blog/exit-sign-hallway.jpg",
    category: "emergency-preparedness",
    publishedAt: "2025-01-05",
    readTime: 7,
    content: `
      <p>If you know you need an emergency response plan and are not sure where to begin, these ten steps are in the order to do them.</p>

      <h2>Step 1: Identify Your Most Likely Scenarios</h2>
      <p>Don't try to plan for everything at once. Start with the most likely emergencies for your organization and location:</p>

      <h3>Common to Most Organizations:</h3>
      <ul>
        <li>Medical emergency (heart attack, fall, allergic reaction)</li>
        <li>Fire</li>
        <li>Severe weather (tornado, hurricane, etc., based on your region)</li>
        <li>Utility failure (power outage, gas leak)</li>
        <li>Suspicious person or threatening behavior</li>
      </ul>

      <h3>Consider Your Specific Context:</h3>
      <ul>
        <li>Are you in a flood zone?</li>
        <li>Do you have large gatherings?</li>
        <li>Do you serve vulnerable populations?</li>
        <li>Are there specific threats you've experienced or been warned about?</li>
      </ul>

      <p>Pick three to five scenarios to start, and add more later.</p>

      <h2>Step 2: Define Clear Response Procedures</h2>
      <p>For each scenario, document WHO does WHAT in simple, clear language.</p>

      <h3>Example: Medical Emergency During Service</h3>
      <ul>
        <li><strong>Anyone who witnesses:</strong> Immediately notify safety team member or staff (how: hand signal, radio, etc.)</li>
        <li><strong>Safety team member:</strong> Assess situation, call 911 if needed, retrieve AED/first aid kit, provide care</li>
        <li><strong>Designated staff person:</strong> Meet emergency responders at entrance, guide them to location</li>
        <li><strong>Minister/leader:</strong> Continue service if possible, maintain calm</li>
        <li><strong>After incident:</strong> Document what happened, follow up with family, debrief team</li>
      </ul>

      <p>Specific roles, specific actions, specific ways to communicate.</p>

      <h2>Step 3: Establish Communication Protocols</h2>
      <p>In an emergency, how do people communicate? Figure this out now, not during a crisis.</p>

      <h3>Internal Communication:</h3>
      <ul>
        <li>How do you alert your safety team? (radios, group text, hand signals)</li>
        <li>How do you communicate with people in different parts of the building?</li>
        <li>Who has authority to make emergency decisions?</li>
        <li>How do you notify everyone of an evacuation or lockdown?</li>
      </ul>

      <h3>External Communication:</h3>
      <ul>
        <li>Who calls 911? (Designate primary and backup)</li>
        <li>Who speaks to media if they arrive?</li>
        <li>How do you notify families of those affected?</li>
        <li>What's your social media policy during emergencies?</li>
      </ul>

      <h2>Step 4: Assign Roles and Responsibilities</h2>
      <p>A plan fails when nobody knows which part is their job.</p>

      <h3>Create a Basic Response Team:</h3>
      <ul>
        <li><strong>Team Lead:</strong> Makes decisions, coordinates response</li>
        <li><strong>Medical Response:</strong> Handles medical emergencies (first aid/CPR trained)</li>
        <li><strong>Building Security:</strong> Secures access points, manages evacuation/lockdown</li>
        <li><strong>Communication:</strong> Calls 911, relays information to team</li>
        <li><strong>Children/Vulnerable Populations:</strong> Ensures safety of children and those who need assistance</li>
      </ul>

      <p>For smaller organizations, one person can hold more than one role. Make sure everyone knows theirs.</p>

      <h2>Step 5: Map Your Facility</h2>
      <p>Create or update floor plans showing:</p>

      <ul>
        <li>All exits</li>
        <li>Emergency equipment locations (AED, fire extinguishers, first aid kits, shut-off valves)</li>
        <li>Assembly points for evacuations</li>
        <li>Shelter locations for severe weather</li>
        <li>Lockdown rooms if applicable</li>
      </ul>

      <p>Post these maps in visible locations. Give copies to emergency responders (police, fire) during non-emergency visits.</p>

      <h2>Step 6: Build Your Emergency Kit</h2>
      <p>Have basic supplies readily accessible:</p>

      <h3>Medical:</h3>
      <ul>
        <li>First aid kit</li>
        <li>AED (if you don't have one, budget for one)</li>
        <li>Emergency medications for known conditions (if applicable)</li>
      </ul>

      <h3>Communication:</h3>
      <ul>
        <li>Two-way radios or backup phones</li>
        <li>Emergency contact list (key staff, local police/fire, utility companies)</li>
      </ul>

      <h3>Supplies:</h3>
      <ul>
        <li>Flashlights and batteries</li>
        <li>Water</li>
        <li>Emergency blankets</li>
      </ul>

      <h2>Step 7: Train Your People</h2>
      <p>A written plan does nothing unless people have trained on it.</p>

      <h3>Essential Training:</h3>
      <ul>
        <li><strong>All staff and volunteers:</strong> Basic awareness of procedures, how to report emergencies</li>
        <li><strong>Response team:</strong> Detailed training on their specific roles</li>
        <li><strong>Medical responders:</strong> First aid/CPR/AED certification (renew every 2 years)</li>
        <li><strong>Leadership:</strong> Decision-making protocols, communication strategies</li>
      </ul>

      <h3>Run Drills:</h3>
      <p>Schedule at least one drill per year for each scenario:</p>
      <ul>
        <li>Fire evacuation</li>
        <li>Severe weather shelter</li>
        <li>Medical emergency (tabletop)</li>
        <li>Lockdown (if applicable)</li>
      </ul>

      <p>Drills reveal the gaps in your plan, which is the point of running them.</p>

      <h2>Step 8: Document Everything Simply</h2>
      <p>Your plan should be:</p>
      <ul>
        <li><strong>Written:</strong> In clear, simple language</li>
        <li><strong>Accessible:</strong> Where people can find it quickly</li>
        <li><strong>Brief:</strong> People won't read a 50-page document in a crisis</li>
      </ul>

      <h3>Create Quick Reference Cards:</h3>
      <p>Laminated one-page cards for each scenario that anyone can follow. Post them in strategic locations.</p>

      <h2>Step 9: Review and Update Annually</h2>
      <p>Review the plan every year and after any incident:</p>

      <ul>
        <li>Have contact numbers changed?</li>
        <li>Have roles changed?</li>
        <li>Did drills reveal problems?</li>
        <li>Have new threats emerged?</li>
        <li>Have you renovated or changed building layout?</li>
      </ul>

      <h2>Step 10: Connect with Local Emergency Services</h2>
      <p>Don't wait for an emergency to build relationships:</p>

      <ul>
        <li>Invite local police/fire for facility tours</li>
        <li>Share your floor plans and emergency contact list</li>
        <li>Ask for their input on your plan</li>
        <li>Attend community emergency preparedness meetings</li>
      </ul>

      <h2>Start Small</h2>
      <p>A short plan that people use is better than a complete one that never gets finished.</p>

      <p>Start with one scenario, write down the basic procedures, train a few people, and run one drill. Then build from there.</p>

      <h2>Need Professional Help?</h2>
      <p>We write emergency response plans that staff can follow under stress. <a href="/contact">Contact us</a> for a consultation.</p>
    `,
  },
];

export function getPostBySlug(slug: string): BlogPost | undefined {
  return recentPosts.find((post) => post.slug === slug);
}
