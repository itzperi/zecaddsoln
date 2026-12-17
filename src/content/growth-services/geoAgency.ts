import type { ServicePillar } from "../types";

export const geoAgency: ServicePillar = {
  slug: "geo-agency",
  path: "/services/geo-agency/",
  crumb: "GEO Agency",
  title: "GEO Agency for Generative Engine Optimization | Zecadd",
  description:
    "Generative engine optimization to get your brand named and cited in ChatGPT, Perplexity, Gemini and AI Overviews, tracked over repeated runs. Book a call.",
  h1: "GEO agency: get named and cited in ChatGPT, Perplexity and Gemini",
  lead:
    "Zecadd is a GEO agency that works to make a brand readable, recognisable and quotable to generative AI systems such as ChatGPT, Perplexity, Gemini and Google AI Overviews. The method covers crawler access, entity consistency, third-party mentions and prompt tracking, and it does not promise that any assistant will name a brand.",
  serviceType: "Generative engine optimization",
  keywords: ["Generative engine optimization", "AI citations", "ChatGPT visibility", "Perplexity visibility", "Entity SEO"],
  blocks: [
    {
      id: "geo-scope",
      q: "What does a GEO agency do, and what does Zecadd deliver?",
      answer:
        "A GEO agency increases how often generative AI assistants name, describe and link a brand when people ask relevant questions. Zecadd delivers an AI visibility baseline, fixes to crawler access and entity data, answer-first content, third-party mention planning and monthly prompt tracking with the evidence shown.",
      body: [
        "Generative assistants assemble answers from several sources and may cite only a few. A brand is more likely to appear when its site can be read, its identity is consistent across the web, and independent sources describe it. Zecadd's programme therefore has an on-site part and an off-site part, run together. The first month produces a baseline: which prompts name the brand today, which competitors appear instead and which sources the assistants cite. Later months address the gaps in order of effort and likely effect. Zecadd is based in Chennai, India, and delivers the work remotely.",
      ],
    },
    {
      id: "crawler-access",
      q: "How does Zecadd make a site readable to AI crawlers?",
      answer:
        "Zecadd makes a site readable to AI crawlers by checking that robots rules admit the search agents that drive citations, that key pages return plain HTML, and that nothing important sits behind scripts or logins. Training-only crawlers are treated as a separate policy decision.",
      body: [
        "OpenAI, Perplexity and Anthropic each publish the names of their crawlers and what each one does. Search agents such as OAI-SearchBot and PerplexityBot index pages for answers, while user-fetch agents such as ChatGPT-User retrieve a page when a person asks about it. Blocking the search agents can keep a business out of AI answers, and user-fetch agents may not follow robots rules at all, so Zecadd reviews the robots file line by line and tests with server logs where available. Zecadd also publishes a summary file called llms.txt where useful, but treats it as optional, since Google does not use it. Pages must load without client scripts for key text, because many crawlers do not execute them.",
      ],
      sources: [
        { label: "OpenAI: Overview of OpenAI crawlers", url: "https://platform.openai.com/docs/bots" },
        { label: "Perplexity: Perplexity crawlers", url: "https://docs.perplexity.ai/guides/bots" },
        { label: "Anthropic: Does Anthropic crawl data from the web?", url: "https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler" },
      ],
    },
    {
      id: "entity-and-mentions",
      q: "How does Zecadd build the third-party signals AI systems rely on?",
      answer:
        "Zecadd builds third-party signals in three steps: make the brand's name, description and contact details identical across directories and profiles, link those profiles to one canonical website, then earn mentions in the lists, reviews and publications that assistants already cite for the category. No reviews or listings are bought or invented.",
      body: [
        "A strong website alone rarely earns citations if the wider web says little about the brand. Zecadd first inspects which sources assistants cite for the client's category, such as review platforms, industry lists and trade media, and plans where the client can honestly appear. Genuine client reviews are requested through each platform's permitted process. Expert commentary and original data are offered to publications that cover the sector. Where a brand meets the notability standard, a Wikidata entry can connect the entity, and the schema on the site points to the same identifiers. Paid placements are disclosed, and fake listings are refused because they breach platform rules.",
      ],
    },
    {
      id: "prompt-tracking",
      q: "How does Zecadd track GEO results across AI assistants?",
      answer:
        "Zecadd tracks GEO results with a fixed set of buyer prompts run repeatedly across ChatGPT, Perplexity, Gemini and Google AI Overviews. Each run logs the date, engine, brands named in order and sources cited, so progress is a citation rate over many runs rather than one screenshot.",
      body: [
        "AI answers vary between sessions, users and model versions, so a single answer proves little. Zecadd runs each prompt several times on different days and reports how often the client appears. For Apollo Physicians, a family medicine practice in South Sacramento, California and a Zecadd client, a captured Google AI Overview for a family-physicians search names the practice among the top-rated options across Sacramento. That capture is one observed answer, and it shows the kind of evidence Zecadd records, not a guaranteed placement. Where a platform limits access, the report states the limit and does not substitute estimates.",
      ],
    },
    {
      id: "geo-limits",
      q: "What can a GEO agency not promise?",
      answer:
        "A GEO agency cannot promise that any assistant will name a brand, because the assistants decide independently and their answers change. A trustworthy agency promises a method, a baseline, honest tracking and stated limits. Guarantees of ChatGPT rankings are a warning sign for any buyer.",
      body: [
        "Zecadd states its limits at the start of each engagement. Assistants may cite a competitor for reasons unrelated to the work, models update without notice, and some answers use no web sources at all. What Zecadd can control is the quality of the evidence: whether the site is accessible, whether the entity is clear and consistent, whether passages are accurate and quotable, and whether independent sources exist. Reports show both progress and setbacks, with dates. Buyers comparing agencies are advised to ask for the prompt list, the number of repeats, the engines tested and examples of reports before agreeing to any scope.",
      ],
    },
  ],
  related: [
    { href: "/services/ai-search-visibility-agency/", label: "AI search visibility agency", note: "The audit that starts every GEO programme." },
    { href: "/services/aeo-agency/", label: "AEO agency", note: "Answer-first content and structured data." },
    { href: "/services/seo-agency/", label: "SEO agency", note: "Technical and local foundations." },
    { href: "/case-studies/", label: "Case studies", note: "Captured results and their limits." },
  ],
};
