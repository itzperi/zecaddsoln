import type { ServicePillar } from "../types";

export const voiceAgents: ServicePillar = {
  slug: "ai-voice-agents",
  path: "/services/ai-voice-agents/",
  crumb: "AI Voice Agents",
  title: "AI Voice Agent Development for Business Calls | Zecadd",
  description:
    "Custom AI phone agents that qualify leads, book meetings and update your CRM during the call, with human handoff and full call logs. Book a discovery call.",
  h1: "Custom AI voice agents that answer, book and update your systems",
  lead:
    "Zecadd builds custom AI voice agents: phone agents that hold natural conversations, complete defined tasks such as qualifying a lead or rescheduling an appointment, and write the result into the CRM, calendar or operations database during the call. Calls outside the agreed tasks transfer to a person, and every call is logged for review.",
  serviceType: "AI voice agent development",
  keywords: ["AI voice agents", "Conversational AI", "AI phone agents", "Agentic workflow automation", "CRM integration"],
  blocks: [
    {
      id: "what-is-a-voice-agent",
      q: "What is an AI voice agent and what can it do on a business phone line?",
      answer:
        "An AI voice agent is software that answers or places phone calls, understands natural speech, and completes defined tasks during the conversation. On a business line, a Zecadd voice agent can qualify inbound leads, book or move appointments, answer policy questions and capture call reasons.",
      body: [
        "The agent combines four components: speech recognition that turns the caller's words into text, a language model that decides the next step within agreed rules, integrations that read and write business systems, and speech synthesis that replies in a consistent voice. Zecadd defines the agent's tasks as a closed list, so the agent knows exactly what it may do and what it must hand to a person. A clinic, for example, can let the agent move an appointment to Thursday morning and log the change against the patient record, while billing disputes go straight to the front desk. Scope stays narrow at launch and expands only when call reviews show the agent handles the current tasks reliably.",
      ],
    },
    {
      id: "crm-integration",
      q: "How does a custom AI phone agent connect to a CRM, calendar and operations systems?",
      answer:
        "A custom AI phone agent connects to business systems through tool calls: defined API operations the agent may invoke during the conversation, such as checking open calendar slots or creating a CRM lead. Zecadd builds each tool with its own permissions, input validation and audit entry.",
      body: [
        "Before the call, the agent can load context such as the caller's account, recent orders or existing bookings when the phone number matches a record. During the call, it performs the agreed action through the relevant tool. After the call, it writes a structured summary, the outcome and the recording reference to the CRM, so no one transcribes notes by hand. Zecadd integrates with the client's existing tools through their published APIs, or through a small backend service when an older system lacks one. Every write is validated server-side, which prevents a misheard date or a malformed phone number from reaching the system of record.",
      ],
    },
    {
      id: "custom-vs-saas",
      q: "How does a custom AI voice agent differ from an off-the-shelf SaaS voice bot?",
      answer:
        "A custom AI voice agent is engineered around one business's call flows, systems and data rules, while a SaaS voice bot is a hosted product configured through a vendor dashboard. SaaS platforms launch faster; custom agents give deeper integration, data control and ownership of the call logic.",
      body: [
        "The choice usually turns on three questions. First, does the agent need to write into systems that a SaaS connector does not support, or apply business rules that a dashboard cannot express? Second, must call audio and transcripts stay in a specific region or inside the company's own infrastructure? Third, will per-minute platform fees at expected volume exceed the cost of running a dedicated agent? Zecadd recommends a SaaS platform when the answer to all three is no, and builds custom when any answer is yes. The comparison table summarises the differences; a full decision guide is linked from this page.",
      ],
      table: {
        caption: "Custom AI voice agent versus SaaS voice bot",
        head: ["Factor", "SaaS voice bot", "Custom voice agent"],
        rows: [
          ["Launch speed", "Fast; configure templates", "Slower; scoped build"],
          ["System integration", "Vendor connectors only", "Any API or custom backend service"],
          ["Call data location", "Vendor's cloud and regions", "Client-chosen region or own servers"],
          ["Pricing model", "Per-minute or per-seat platform fees", "Build cost plus infrastructure and model usage"],
          ["Call logic ownership", "Held in the vendor dashboard", "Client-owned code and prompts"],
        ],
      },
    },
    {
      id: "lead-qualification-booking",
      q: "How does an inbound lead qualification and meeting booking voice agent work?",
      answer:
        "An inbound lead qualification voice agent answers sales calls, asks the questions a sales team uses to judge fit, scores the answers against agreed criteria, and books qualified callers directly into a salesperson's calendar. Unqualified callers receive a polite next step, such as a resource link by text message or email.",
      body: [
        "Zecadd writes the qualification criteria with the sales team before any prompt exists: budget range, timeline, decision role, use case and region are typical fields. The agent asks only the questions still unanswered by the CRM record, which keeps returning callers from repeating themselves. When a caller qualifies, the agent offers real open slots read live from the calendar, confirms the chosen time and sends an invitation. The CRM receives the answers, the score and the booking in structured fields rather than free-text notes. Sales managers review calls weekly during the first month, and the criteria are tuned from what those reviews reveal.",
      ],
      list: {
        ordered: true,
        items: [
          { term: "Greet and identify", text: "Match the caller's number to an existing CRM record." },
          { term: "Qualify", text: "Ask only the unanswered criteria questions." },
          { term: "Book or route", text: "Offer live calendar slots, or send a next-step resource." },
          { term: "Log", text: "Write answers, score and booking to structured CRM fields." },
        ],
      },
    },
    {
      id: "consent-and-privacy",
      q: "How does Zecadd handle consent, call recording and privacy for AI voice agents?",
      answer:
        "Zecadd designs every AI voice agent to disclose that the caller is speaking with an automated system, to state when calls are recorded, and to store recordings and transcripts under the client's retention policy. Outbound calling receives the strictest review, because consent rules for automated calls are tighter than for inbound calls.",
      body: [
        "In the United States, the Federal Communications Commission ruled on 8 February 2024 that AI-generated voices count as artificial voices under the Telephone Consumer Protection Act, so automated outbound calls need the same prior consent as other robocalls. In the European Union and the United Kingdom, the GDPR and UK GDPR govern recordings and transcripts as personal data. Health providers in the United States must also apply HIPAA safeguards to any protected health information an agent hears. Zecadd builds the technical controls, including disclosure scripts, consent capture, redaction and retention, while the client's counsel confirms the legal basis in each market.",
      ],
      sources: [{ label: "FCC Declaratory Ruling FCC 24-17 (8 February 2024)", url: "https://docs.fcc.gov/public/attachments/FCC-24-17A1.pdf" }],
    },
    {
      id: "human-handoff",
      q: "How does an AI voice agent hand a call to a human when it is unsure?",
      answer:
        "An AI voice agent hands a call to a human when the request falls outside its task list, when the caller asks for a person, or when the agent's understanding stays uncertain after one clarifying question. Zecadd builds the transfer so the human receives the caller together with a short written summary of the conversation.",
      body: [
        "Warm transfer matters because callers dislike repeating themselves. The summary includes who called, what they asked, what the agent already checked and why the transfer happened. Outside staffed hours, the agent offers a callback slot or records a message, and creates a task in the CRM for the next business morning. Escalation triggers are explicit rules, such as complaint language, a mention of legal action or a request involving a payment dispute, rather than a vague model judgement. Transfer rates are tracked from the first week, since a high rate shows where the task list or the knowledge base needs work before the agent takes on more call types.",
      ],
    },
    {
      id: "agentic-workflow-automation",
      q: "What is enterprise agentic workflow automation beyond the phone call?",
      answer:
        "Enterprise agentic workflow automation uses AI agents to carry multi-step work across systems, such as reading an email, checking an order, updating a record and drafting a reply, with defined tools and human approval points. Zecadd extends voice agents into these workflows so a call starts work rather than just recording it.",
      body: [
        "A rescheduling call can trigger the agent to update the calendar, notify the assigned technician, adjust the route plan and send the customer a confirmation message. A missed-delivery call can open a ticket, attach the tracking history and draft a refund proposal for a supervisor to approve. Zecadd defines each workflow as a sequence of permitted tool calls with clear stop conditions, so an agent cannot wander into actions nobody intended. Logs show every step, input and output, which allows operations managers to audit exactly what happened. Payments, refunds and contract changes always pause for a human decision before they execute.",
      ],
    },
  ],
  related: [
    { href: "/services/ai-systems-private-rag/", label: "AI systems & private RAG", note: "The knowledge layer a voice agent answers from." },
    { href: "/services/custom-software-engineering/", label: "Custom software engineering", note: "Backends for systems without an API." },
    { href: "/compare/custom-ai-voice-agents-vs-saas-voice-bots/", label: "Custom voice agents vs SaaS bots", note: "The full build-versus-buy guide." },
    { href: "/case-studies/", label: "Case studies", note: "Verified client work." },
  ],
};
