import { SITE } from "./site";

export type TrustSection = { id: string; h: string; paras?: string[]; list?: string[] };
export type TrustPageData = {
  slug: string;
  path: string;
  crumb: string;
  title: string;
  description: string;
  h1: string;
  lead: string;
  sections: TrustSection[];
};

/** True when the build sets a GA4 id (see layout.tsx). The privacy text follows the build, so it never claims more or less than the deployed site does. */
const ANALYTICS = Boolean(process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID);

export const TRUST_PAGES: TrustPageData[] = [
  {
    slug: "process",
    path: "/process/",
    crumb: "Process",
    title: "How a Zecadd SEO, AEO and GEO Engagement Works | Zecadd",
    description:
      "The Zecadd process in order: a short call, an audit, a written scope, the work, monthly reporting and a ninety-day review. No prices or promises on this page.",
    h1: "How a Zecadd search engagement works, step by step",
    lead:
      "Every engagement follows the same order: a short call, an audit, a written scope, the work, monthly reporting and a review at about ninety days. Each step produces a document the client keeps, and none of them promises a ranking, a citation or a number of leads.",
    sections: [
      {
        id: "steps",
        h: "The six steps",
        list: [
          "Call. A fifteen-minute conversation about the business, the audience and the questions buyers ask. Booked through the calendar link, or started on WhatsApp or by email.",
          "Audit. A review of how the site is crawled, indexed, written and measured, plus dated checks of how search results and AI assistants treat the business. Every finding is labelled measured, observed or unknown.",
          "Written scope. A document stating what will be built, what is excluded, who does what and how success will be judged. Pricing is discussed in this document, not on the website.",
          "Work. Fixes and pages are delivered in the agreed order, with a change log that records each edit and its date.",
          "Monthly report and call. A report from first-party data and dated prompt logs, with a call to review it.",
          "Ninety-day review. A look at which pages earned impressions and enquiries, which did not, and what to expand, merge or stop.",
        ],
      },
      {
        id: "remote",
        h: "Working across time zones",
        paras: [
          "Zecadd works remotely from Chennai, India, and has no offices elsewhere. Calls are scheduled around overlap hours with the client's working day, reports are shared in documents, and quick questions can go through WhatsApp. Clients in other countries work with the same team through a single point of contact.",
        ],
      },
      {
        id: "client",
        h: "What Zecadd needs from the client",
        list: [
          "Read access to Search Console and analytics, where they exist.",
          "A named person who can answer questions and approve changes.",
          "A subject expert who can confirm that claims are accurate, especially in regulated sectors such as healthcare, law and finance.",
          "Written confirmation of what the client's regulator allows the pages to say.",
        ],
      },
      {
        id: "limits",
        h: "What the process does not include",
        paras: [
          "Zecadd does not guarantee rankings, featured answers or AI citations, because search systems are not controlled by any agency and answers change between runs. Zecadd does not buy links, write or buy reviews, create fake local offices, or send unsolicited messages. Work that depends on third parties, such as earned mentions, can take weeks or months and may not succeed.",
        ],
      },
    ],
  },
  {
    slug: "reporting",
    path: "/reporting/",
    crumb: "Reporting",
    title: "SEO, AEO and GEO Reporting: What Zecadd Reports | Zecadd",
    description:
      "What a Zecadd monthly report contains: Search Console data, enquiries by page, dated AI answer logs and a plain label on every finding. No invented figures.",
    h1: "How Zecadd reports search and AI visibility results",
    lead:
      "A Zecadd report shows what changed on the site, what moved in search data and what happens next, using sources the client can check. Branded and non-branded search are kept apart, AI answers are logged by date, and anything that cannot be measured is labelled unknown.",
    sections: [
      {
        id: "contents",
        h: "What each monthly report contains",
        list: [
          "A change log: what was done, on which pages and on what date.",
          "Search Console clicks, impressions, click-through rate and average position by query and page, with a comparison period.",
          "Indexed page counts and any crawl or indexing problems found.",
          "Enquiries and booked calls by landing page, with the client's own labels for qualified and not qualified.",
          "Dated AI answer logs: prompt, assistant, date, settings, brands named and sources cited.",
          "What will happen next month, and any decisions needed from the client.",
        ],
      },
      {
        id: "labels",
        h: "The labels used on every finding",
        list: [
          "Measured: taken from first-party data such as Search Console or analytics.",
          "Observed: seen in a specific run or check on a stated date, and not necessarily repeatable.",
          "Unknown: not measured, not measurable with the tools available, or not yet tested.",
          "Assumption: a working estimate that is clearly marked and replaced when evidence arrives.",
        ],
      },
      {
        id: "ai-logs",
        h: "How AI visibility is reported",
        paras: [
          "No AI assistant provides first-party reporting comparable to Search Console, so evidence comes from a fixed prompt set run on several days, plus referral visits in analytics, which are partial. These results are not blended with Google data into one score. Answers vary by user, location and day, so the report states the sample size and presents patterns as observations, not rankings.",
        ],
      },
      {
        id: "access",
        h: "Access to the underlying data",
        paras: [
          "Clients keep ownership of their Search Console and analytics accounts, and can request the underlying logs and exports at any time. Zecadd would rather a client can check a number than take it on trust.",
        ],
      },
    ],
  },
  {
    slug: "contact",
    path: "/contact/",
    crumb: "Contact",
    title: "Contact Zecadd: Email, WhatsApp or Book a Call | Zecadd",
    description:
      "Contact Zecadd by email, WhatsApp or by booking a 15-minute call. Zecadd works remotely from Chennai, India, and does not send unsolicited messages.",
    h1: "Contact Zecadd",
    lead:
      "Zecadd can be reached by email, on WhatsApp or through a booked fifteen-minute call. The team works remotely from Chennai, India, and replies to messages people send first. Zecadd does not send unsolicited WhatsApp messages or bulk email.",
    sections: [
      {
        id: "ways",
        h: "Three ways to get in touch",
        list: [
          `Email: ${SITE.email}`,
          `WhatsApp: ${SITE.telephone}, through the message button on this page. The message opens in WhatsApp, and nothing is sent until the person presses send.`,
          "Calendar: the Book a Discovery Call button opens a booking page for a fifteen-minute call.",
        ],
      },
      {
        id: "base",
        h: "Where Zecadd is based",
        paras: [
          `Zecadd is based in ${SITE.baseCity}. The studio does not publish a street address on this site and does not run offices in other countries. Clients elsewhere are served remotely.`,
        ],
      },
      {
        id: "bring",
        h: "What to include in a first message",
        list: [
          "The website address and the country or countries customers come from.",
          "The main service or product, and who buys it.",
          "Whether the main concern is rankings, enquiry quality, AI visibility or content.",
          "Any rules the sector imposes on advertising, such as healthcare, law or finance.",
        ],
      },
    ],
  },
  {
    slug: "privacy",
    path: "/privacy/",
    crumb: "Privacy policy",
    title: "Privacy Policy for the Zecadd Solutions Website | Zecadd",
    description:
      "What this website collects and does not collect, how contact messages are used, which third-party services open from its links and how to ask about your data.",
    h1: "Privacy policy for solutions.zecadd.com",
    lead:
      "This site has no forms, no accounts and no advertising trackers. People who contact Zecadd by email, WhatsApp or the booking page share what they choose to send, and that information is used to reply and to run the conversation that follows, not for unrelated marketing.",
    sections: [
      {
        id: "collected",
        h: "What this website collects",
        paras: [
          ANALYTICS
            ? "This site loads Google Analytics 4 to count visits and see which pages are read. Google Analytics uses cookies or similar identifiers to measure usage, and Google processes that data under its own terms. Visitors can block analytics with browser settings or extensions."
            : "This site does not run analytics or advertising scripts, and it does not set tracking cookies. Pages are served as static files.",
          "The hosting provider may keep standard server logs, such as the address of the request, the time and the page requested, for security and operation. Zecadd does not use those logs to identify individual visitors.",
        ],
      },
      {
        id: "contact",
        h: "When you contact Zecadd",
        list: [
          `Email: messages sent to ${SITE.email} are read by Zecadd and kept so the conversation can continue.`,
          "WhatsApp: the button opens WhatsApp with a pre-written message. Anything sent is handled by WhatsApp under its own terms and by Zecadd as a normal message. Zecadd does not start WhatsApp conversations with people who have not written first.",
          "Booking: the calendar page is a Google service. The name, email and details entered there are processed by Google and received by Zecadd to hold the appointment.",
        ],
      },
      {
        id: "use",
        h: "How contact details are used",
        paras: [
          "Details people send are used to answer the enquiry, prepare for the call and, if the person becomes a client, to run the engagement. Zecadd does not sell personal data and does not use enquiry details for bulk marketing. Zecadd does not buy contact lists or scrape email addresses.",
        ],
      },
      {
        id: "third",
        h: "Third-party links",
        paras: [
          "Links to Google Calendar, WhatsApp, the main Zecadd studio site and the official documentation cited on guides open services run by others. Those services have their own privacy practices, which apply once a visitor follows the link.",
        ],
      },
      {
        id: "rights",
        h: "Questions and requests",
        paras: [
          `To ask what Zecadd holds about you, or to ask for it to be corrected or deleted, email ${SITE.email}. Rights over personal data differ by country, and Zecadd will respond within the limits of the law that applies.`,
        ],
      },
    ],
  },
  {
    slug: "terms",
    path: "/terms/",
    crumb: "Terms of use",
    title: "Terms of Use for the Zecadd Solutions Website | Zecadd",
    description:
      "Terms for solutions.zecadd.com: the site gives general information, engagements follow a written scope, and content may not be copied without permission.",
    h1: "Terms of use for solutions.zecadd.com",
    lead:
      "This website gives general information about Zecadd's SEO, AEO and GEO services. Reading it does not create a client relationship, and any engagement is governed by a written scope agreed separately. By using the site, a visitor accepts these terms.",
    sections: [
      {
        id: "info",
        h: "General information only",
        paras: [
          "Guides on this site explain how search and AI systems work, based on the sources cited on each page. Search systems change, so a guide may become out of date. Visitors should check current official documentation before acting on any page, and should take professional advice for legal, medical or financial matters.",
        ],
      },
      {
        id: "engagements",
        h: "Engagements are agreed separately",
        paras: [
          "Services are provided only under a written scope that states what is included, what is excluded, who does what and how success will be judged. Nothing on this website is an offer, a quote or a guarantee of any result.",
        ],
      },
      {
        id: "content",
        h: "Use of the content",
        paras: [
          "The text, structure and design of this site belong to Zecadd unless stated otherwise. Short quotations with a link back to the source page are welcome. Copying whole pages, or republishing them as another business's own work, is not permitted without written permission. Product and company names mentioned on the site belong to their owners, and mention does not imply any affiliation.",
        ],
      },
      {
        id: "links",
        h: "Links to other sites",
        paras: [
          "Links to other sites are provided for reference. Zecadd does not control those sites and is not responsible for their content or availability.",
        ],
      },
      {
        id: "changes",
        h: "Changes and contact",
        paras: [
          `Zecadd may update these terms and the pages on this site at any time. Questions about the terms can be sent to ${SITE.email}.`,
        ],
      },
    ],
  },
  {
    slug: "disclaimer",
    path: "/disclaimer/",
    crumb: "Disclaimer",
    title: "Disclaimer: Results, Examples and Advice Limits | Zecadd",
    description:
      "What this site does not promise: no guaranteed rankings or AI citations, examples are single observations, and nothing is legal, medical or financial advice.",
    h1: "Disclaimer: what this website does and does not promise",
    lead:
      "Zecadd does not guarantee rankings, featured answers, AI citations, traffic or leads. Examples on this site are single observations from stated dates, and nothing here is legal, medical or financial advice. Search and AI systems change, so results differ between businesses and over time.",
    sections: [
      {
        id: "results",
        h: "No guaranteed results",
        paras: [
          "Search engines and AI assistants decide independently what to show, and no agency controls them. Zecadd can improve how readable, accurate and consistent a business's information is, and can measure what happens. It cannot promise a position, a mention or a number of enquiries.",
        ],
      },
      {
        id: "examples",
        h: "Examples are observations, not promises",
        paras: [
          "Examples on the case studies page record what was seen in a particular search, on a particular day. Search results and AI answers vary by location, account and time, so the same search may look different later or for another person. Examples are not typical results and do not predict what any other business will see.",
        ],
      },
      {
        id: "unknowns",
        h: "Unknown figures are labelled unknown",
        paras: [
          "Where search volumes, traffic or citation rates cannot be measured with the tools available, this site says so instead of estimating them. Estimates from third-party tools are models, not measurements, and are labelled as estimates when mentioned.",
        ],
      },
      {
        id: "advice",
        h: "Not professional advice",
        paras: [
          "Pages in the industry sections discuss advertising and accuracy rules in general terms. They are not legal, medical, financial or regulatory advice. Each business is responsible for confirming what its own regulator allows, and Zecadd works from the client's written confirmation of what may be stated.",
        ],
      },
      {
        id: "trademarks",
        h: "Trademarks",
        paras: [
          "Google, ChatGPT, OpenAI, Perplexity, Gemini, Claude, Anthropic, WhatsApp and other names mentioned are trademarks of their owners. Zecadd is not affiliated with or endorsed by them.",
        ],
      },
    ],
  },
  {
    slug: "team",
    path: "/team/",
    crumb: "Leadership team",
    title: "Zecadd Leadership Team: CEO, CTO and CFO Roles | Zecadd",
    description:
      "Meet the three people who lead Zecadd: Periyanan P, Tharun MK and Shashank, and what each owns across sales, technology, finance and search work.",
    h1: "The Zecadd leadership team",
    lead:
      "Three people lead Zecadd: Periyanan P as chief executive, Tharun MK as chief technology officer and Shashank as chief financial officer. This page states what each owns, so a buyer knows who is accountable for the sales conversation, the technology and the search team.",
    sections: [
      {
        id: "leaders",
        h: "Who leads what",
        list: [
          "Periyanan P, Chief Executive Officer. Leads go-to-market for Zecadd, runs the sales team and works as a specialist in SEO, AEO and GEO.",
          "Tharun MK, Chief Technology Officer. Manages technology at Zecadd and makes the decisions on its technology projects.",
          "Shashank, Chief Financial Officer. Looks after the company's finances and carries a major part of managing the SEO, AEO and GEO team.",
        ],
      },
      {
        id: "accountability",
        h: "What this means for a client",
        paras: [
          "A client's first call is with the sales side of the company, which Periyanan P leads. The written scope that follows states who does the work and who reviews it, and the monthly report names the person responsible for each recommendation.",
          "Technical decisions, such as how a site is built, rendered or migrated, rest with the technology lead. Search work is managed through the SEO, AEO and GEO team, with the finance lead closely involved in how that team is run.",
        ],
      },
      {
        id: "limits",
        h: "What this page does not claim",
        paras: [
          "This page lists names and roles only. It does not list degrees, certifications, past employers, awards or years of experience, because none have been confirmed for publication yet. Credentials will be added here only when each person has confirmed them and they can be checked.",
          "Zecadd is a remote team based in Chennai, India. Any person who works on a client's account is named in the written scope, and questions about who is responsible for a task can be sent to teamzecadd@gmail.com or asked on WhatsApp.",
        ],
      },
    ],
  },
];

export const TRUST_NAV = TRUST_PAGES.map((t) => ({ href: t.path, label: t.crumb }));
