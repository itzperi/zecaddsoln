/**
 * Verified proof ledger (ARCHITECTURE.md §3). Each item is described only as its evidence shows.
 * Provenance: "observed" = screenshot in seo-subdomain-archive/client-screenshots (capture date not recorded);
 * "owner-stated" = stated by Zecadd's owner / archive copy, no screenshot; "own-product" = Zecadd's own platform.
 */
export type Proof = {
  id: string;
  client: string;
  place?: string;
  discipline: string;
  provenance: "observed" | "owner-stated" | "own-product";
  headline: string;
  /** 134–167 word self-contained case passage */
  passage: string;
  image?: { src: string; width: number; height: number; alt: string; caption: string };
  link?: { href: string; label: string };
  service: { href: string; label: string };
};

export const PROOF: Proof[] = [
  {
    id: "ss-catering-events",
    client: "SS Catering & Events",
    place: "Coimbatore, Tamil Nadu, India",
    discipline: "Local SEO and Google Business Profile",
    provenance: "observed",
    headline: "First local listing for “catering service in coimbatore”",
    passage:
      "SS Catering & Events is a catering company in Coimbatore, Tamil Nadu, and a Zecadd local SEO client. A captured Google Search result for the query 'catering service in coimbatore' shows SS Catering & Events as the first local listing, displayed with its star rating, review count, opening hours, address and Call, Directions, Website and WhatsApp actions. Zecadd's local SEO work for the business covered the Google Business Profile, including category, services and service area, consistent name, address and phone details across the web, and a crawlable website stating the same services in plain language. The rating and review figures visible in the screenshot belong to the business's own profile at the time of capture and are not Zecadd metrics. Local results change with the searcher's location and over time, so this capture shows one observed result rather than a permanent position.",
    image: {
      src: "/proof/ss-catering-google-local-coimbatore.webp",
      width: 612,
      height: 756,
      alt: "Google mobile search for 'catering service in coimbatore' showing SS Catering & Events as the first local listing with rating, hours, address and Call, Directions, Website and WhatsApp buttons",
      caption: "Google Search, query “catering service in coimbatore” (captured screenshot).",
    },
    service: { href: "/services/seo-aeo-geo-agency/", label: "SEO, AEO & GEO agency" },
  },
  {
    id: "apollo-physicians",
    client: "Apollo Physicians",
    place: "South Sacramento, California, United States",
    discipline: "AEO, GEO and Local SEO",
    provenance: "observed",
    headline: "Named in Google's AI Overview for Sacramento family physicians",
    passage:
      "Apollo Physicians is a family medicine practice in South Sacramento, California, led by Dr. Paramjit Panesar, MD, and a Zecadd answer engine, generative engine and local SEO client. A captured Google AI Overview for the query 'family physicians in sacremento' names Apollo Physicians among the top-rated options across Sacramento and describes the practice: care led by Dr. Panesar in English, Punjabi and Hindi, Saturday hours, telehealth, and Medi-Cal and self-pay acceptance. A separate Google Maps capture for 'family physicians in sacramento' lists Dr. Paramjit Panesar as a family practice physician, with Apollo Physicians as the next listing. Zecadd's work covered answer-first practice information and consistent local listings for both the practice and the doctor. Ratings visible in the captures belong to the practice's own profiles and are not Zecadd metrics. AI Overviews and map results vary by location, session and time, so these captures show observed results rather than permanent positions.",
    image: {
      src: "/proof/apollo-physicians-google-ai-overview-sacramento.webp",
      width: 596,
      height: 250,
      alt: "Google AI Overview for 'family physicians in sacremento' naming Dr. Wayne M. Lee, Dr. Dana Hawkins, Dr. Natasha W. Fine, Dr. Rashida Parween and Apollo Physicians as top-rated options across Sacramento",
      caption: "Google AI Overview, query “family physicians in sacremento” (captured screenshot).",
    },
    service: { href: "/services/seo-aeo-geo-agency/", label: "SEO, AEO & GEO agency" },
  },
  {
    id: "brihadhee",
    client: "Brihadhee",
    place: "Anna Nagar, Chennai, India",
    discipline: "SEO, AEO and GEO (business profile and local entity)",
    provenance: "observed",
    headline: "Complete Google Places profile for a branded search",
    passage:
      "Brihadhee is a pure-vegetarian South Indian restaurant in Anna Nagar, Chennai, and a Zecadd SEO, AEO and GEO client. A captured Google Places result for the brand search 'brihadee' shows the Brihadhee business profile with its rating, price range and cuisine, plus Reserve a table, Order online, Website, Directions and Call actions. Zecadd's work covered the business profile and local entity details, schema markup, and answer-ready pages that search engines and AI assistants can read. The capture comes from a branded query, a search that already contains the restaurant's name, so the result demonstrates a complete and correctly connected profile rather than a ranking win against competing restaurants. A complete profile matters because Google Search, Maps and AI assistants reuse the same entity record when answering questions about the restaurant. Rating and review figures visible in the capture belong to the restaurant's own profile and are not Zecadd metrics.",
    image: {
      src: "/proof/brihadhee-google-places-anna-nagar.webp",
      width: 435,
      height: 390,
      alt: "Google Places panel for BRIHADHEE, a South Indian restaurant, with Reserve a table, Order online, Website, Directions, Save, Share and Call buttons",
      caption: "Google Places, branded query “brihadee” (captured screenshot; a diner photo is blurred).",
    },
    service: { href: "/services/seo-aeo-geo-agency/", label: "SEO, AEO & GEO agency" },
  },
  {
    id: "panasuna-chit-funds",
    client: "Panasuna Chit Funds",
    discipline: "Custom web platform engineering",
    provenance: "owner-stated",
    headline: "Custom 3D website and an Excel-calibrated chit calculator",
    passage:
      "Panasuna Chit Funds is a chit fund company for which Zecadd designed and built a custom 3D website around the company's own requirements. Zecadd also engineered an interactive chit calculator calibrated against the company's existing Excel workings, so figures shown to visitors match the calculations staff already rely on. Chit funds are a regulated savings and borrowing scheme in India, which makes calculation accuracy and clear presentation central to customer trust. The project combined visual craft with engineering discipline: the 3D presentation belongs on the brand experience, while the calculator logic follows the company's established spreadsheet as the reference. Zecadd's flagship studio site at zecadd.com shows this kind of interactive 3D work in full. No traffic, ranking or revenue outcomes are claimed for this project here, because none have yet been measured and verified for publication.",
    link: { href: "https://www.panasunachits.com/", label: "panasunachits.com" },
    service: { href: "/services/custom-software-engineering/", label: "Custom software engineering" },
  },
  {
    id: "zecadd-pharma-sop-platform",
    client: "Zecadd Pharma & CRO SOP Lifecycle Platform",
    discipline: "Regulated GxP software and air-gapped AI",
    provenance: "own-product",
    headline: "Air-gapped SOP lifecycle architecture for Part 11 and Annex 11",
    passage:
      "The Pharma & CRO SOP Lifecycle Platform is Zecadd's own product: on-premise desktop software that replaces paper standard operating procedures for pharmaceutical companies and contract research organizations. The architecture has four pillars. Sequential electronic signatures bind each signer, timestamp and signature meaning to an exact SOP version, with tracked redlines between versions. A hash-chained audit trail makes any altered, deleted or reordered entry detectable, and OS-level screen-capture protection keeps open SOPs from being copied out. Daily training gates with MCQ certification tie each person's training to the approved version they work under. An air-gapped AI assistant answers only from approved SOPs that the user's role may read, on the customer's own servers. This case describes the platform's architecture; no customer names, deployment counts or outcomes are claimed, and compliance is confirmed by each customer's own validation.",
    service: { href: "/services/pharma-sop-software-21-cfr-part-11/", label: "Pharma SOP software" },
  },
];
