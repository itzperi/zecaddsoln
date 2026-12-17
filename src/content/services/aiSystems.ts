import type { ServicePillar } from "../types";

export const aiSystems: ServicePillar = {
  slug: "ai-systems-private-rag",
  path: "/services/ai-systems-private-rag/",
  crumb: "AI Systems & Private RAG",
  title: "Enterprise AI Systems & Private RAG Development | Zecadd",
  description:
    "Private RAG assistants and on-premise LLMs that answer from your own documents, filtered by role, with no public AI API required. Book an AI architecture call.",
  h1: "Enterprise AI systems and private RAG that keep your data in-house",
  lead:
    "Zecadd engineers enterprise AI systems that answer from a company's own documents through private retrieval-augmented generation (RAG). Models run in the client's cloud tenancy or fully on-premise, including air-gapped networks, so confidential documents, prompts and answers never reach a public AI API unless the client chooses that route.",
  serviceType: "Enterprise AI systems and private RAG development",
  keywords: ["Retrieval-augmented generation", "On-premise LLM", "Air-gapped AI", "Document intelligence", "Agentic workflows"],
  blocks: [
    {
      id: "what-is-private-rag",
      q: "What is a private RAG system and how does it differ from public ChatGPT?",
      answer:
        "A private RAG system is an AI assistant that retrieves passages from an organization's own approved documents and generates an answer grounded in those passages, running on infrastructure the organization controls. Public ChatGPT answers mainly from its training data and processes prompts on the vendor's servers.",
      body: [
        "Three differences matter to an enterprise buyer. Grounding: a RAG answer cites the internal policy, contract or manual it came from, so staff can check the source before acting. Freshness: updating the index updates the answers the same day, with no model retraining. Control: the model, the index and the conversation logs stay inside the client's network or cloud tenancy, under the client's retention rules. Zecadd builds the retrieval pipeline, the permission layer and the interface as one system. A support team, for instance, can ask how a refund exception works and receive the answer together with a link to the exact policy clause it relied on.",
      ],
    },
    {
      id: "air-gapped-llm-deployment",
      q: "How does Zecadd deploy an on-premise or air-gapped LLM for enterprise data?",
      answer:
        "Zecadd deploys an on-premise LLM by installing an open-weight language model, the retrieval index and the assistant application on servers the client owns, inside the client's network. In an air-gapped deployment that network has no route to the public internet, so no prompt or document can leave the site.",
      body: [
        "Deployment follows a fixed order. Zecadd first sizes hardware against the expected users, document volume and acceptable response time, because the client provides and operates the machines. Next, model weights and dependencies are transferred through the client's approved media process rather than downloaded on the target network. The document pipeline then parses, chunks and indexes only approved sources, while the application enforces sign-in and role filters. Finally, an evaluation set of real questions with known answers is run before staff receive access. Model updates later follow the same offline transfer and evaluation route, which keeps every change controlled and repeatable.",
      ],
      list: {
        ordered: true,
        items: [
          { term: "Size the hardware", text: "Users, document volume and response-time target." },
          { term: "Transfer offline", text: "Model weights and packages via approved media." },
          { term: "Index approved sources", text: "Parse, chunk and embed only controlled documents." },
          { term: "Evaluate before release", text: "Known-answer question set, reviewed by the document owners." },
        ],
      },
    },
    {
      id: "role-filtered-retrieval",
      q: "How does a RAG assistant keep each answer limited to what that user may read?",
      answer:
        "A role-filtered RAG assistant checks the signed-in user's permissions before retrieval, so passages from documents that user may not open never reach the language model. Zecadd applies the filter in the retrieval query itself, because instructing the model to ignore restricted text after retrieval is not a reliable control.",
      body: [
        "Each indexed chunk carries metadata copied from its source document: owner, department, classification and approval state. When a question arrives, the search runs only across chunks whose metadata matches the user's roles, and drafts or superseded versions are excluded entirely. The assistant then answers from what remains, or states plainly that no permitted document covers the question. A production operator asking about a procedure restricted to quality assurance receives no content from it. Zecadd mirrors the client's existing directory groups where possible, so access is managed in one place instead of a second permission list that drifts out of date.",
      ],
    },
    {
      id: "measuring-answer-quality",
      q: "How does Zecadd measure whether an enterprise AI assistant answers correctly?",
      answer:
        "Zecadd measures an enterprise AI assistant against an evaluation set: real questions from the client's staff paired with the correct answer and the document that contains it. Each release is scored on retrieval accuracy, answer faithfulness to the retrieved text, and refusal behaviour when no document applies.",
      body: [
        "Retrieval accuracy checks whether the right passage appeared among the retrieved results. Faithfulness checks whether every claim in the answer is supported by those passages, which is how hallucination is caught. Refusal behaviour checks that the assistant says it does not know rather than improvising an answer. Document owners review a sample of failures, because domain experts recognise subtle errors that automated scoring misses. Zecadd reports the scores per release, so the client can see whether a new model, a new chunking rule or a new document set made answers better or worse. Quality claims are tied to that evaluation set, never to a general benchmark from a model vendor.",
      ],
    },
    {
      id: "deployment-options",
      q: "Which deployment model fits an enterprise AI system: public API, private cloud or on-premise?",
      answer:
        "The right deployment model for an enterprise AI system depends on data sensitivity, regulatory constraints and the hardware the organization is willing to run. Zecadd builds on all three models, and the table below compares where data travels, who operates the model and which teams typically choose each option.",
      body: [
        "A public AI API is the fastest start and suits non-confidential content. A private cloud deployment keeps traffic inside the client's own cloud tenancy and region, which often satisfies data-residency rules without buying hardware. An on-premise or air-gapped deployment suits regulated manufacturing, legal and defence-adjacent teams whose documents must never leave the building. Zecadd designs the application layer so the model endpoint can change later, which lets a team start in a private cloud and move on-premise when volumes or policies change. The trade-off for full isolation is that the client provides, powers and maintains the servers that run the model.",
      ],
      table: {
        caption: "Enterprise AI deployment models compared",
        head: ["Model", "Where data travels", "Who operates the model", "Typical fit"],
        rows: [
          ["Public AI API", "To the AI vendor's servers", "AI vendor", "Non-confidential content, prototypes"],
          ["Private cloud", "Within the client's cloud tenancy and region", "Client, with Zecadd", "Data-residency rules, scaling without hardware"],
          ["On-premise", "Within the client's network", "Client, with Zecadd", "Confidential documents, internal-only access"],
          ["Air-gapped", "Never leaves an isolated network", "Client", "Regulated GxP, legal and high-security sites"],
        ],
      },
    },
    {
      id: "ai-regulation-2026",
      q: "Which regulations shape enterprise AI system design in 2026?",
      answer:
        "Enterprise AI system design in 2026 is shaped mainly by the EU AI Act, data-protection law such as the GDPR, and sector rules for regulated industries. The EU AI Act, Regulation (EU) 2024/1689, entered into force on 1 August 2024, with obligations phasing in from February 2025.",
      body: [
        "Most internal knowledge assistants fall outside the Act's high-risk categories, yet transparency duties still apply when people interact with an AI system. The GDPR governs any personal data held in the indexed documents and the conversation logs, including retention and access requests. In pharmaceutical manufacturing, the European Commission's July 2025 draft of a new GMP Annex 22 proposes keeping generative AI and large language models out of critical GMP applications. Zecadd therefore designs regulated assistants as reference aids that cite approved documents, never as systems that release batches or approve records. Each project's regulatory scope is confirmed with the client's own legal or quality team.",
      ],
      sources: [
        { label: "Regulation (EU) 2024/1689 (AI Act), EUR-Lex", url: "https://eur-lex.europa.eu/eli/reg/2024/1689/oj" },
        { label: "European Commission consultation: EudraLex Vol. 4 Chapter 4, Annex 11 and Annex 22 (July 2025)", url: "https://health.ec.europa.eu/consultations/stakeholders-consultation-eudralex-volume-4-good-manufacturing-practice-guidelines-chapter-4-annex_en" },
      ],
    },
    {
      id: "document-intelligence-agents",
      q: "What document intelligence and agentic workflows can Zecadd build on top of RAG?",
      answer:
        "Document intelligence extracts structured fields from unstructured files such as invoices, contracts, certificates and reports, while an agentic workflow lets an AI system take several steps toward a goal using approved tools. Zecadd builds both on the same private retrieval foundation, with a human checkpoint before any consequential action.",
      body: [
        "A document pipeline can read a supplier certificate, extract the batch number, expiry date and specification values, compare them against the purchase order, and route mismatches to a reviewer. An agentic workflow can draft a reply to a customer query by searching policies, checking an order record through an API and preparing a response for an agent to approve. Each tool an agent may call is defined explicitly, with its own permissions and audit log entry. Zecadd keeps approvals, payments and record changes behind a human decision, because an agent's speed only helps when its mistakes are caught before they reach a customer or a regulator.",
      ],
    },
  ],
  related: [
    { href: "/services/pharma-sop-software-21-cfr-part-11/", label: "Pharma SOP software", note: "An air-gapped SOP assistant inside a GxP platform." },
    { href: "/services/custom-software-engineering/", label: "Custom software engineering", note: "The application and backend around the model." },
    { href: "/services/ai-voice-agents/", label: "AI voice agents", note: "The same retrieval layer, answering on the phone." },
    { href: "/about/", label: "About Zecadd", note: "Stack, engineering principles and contact." },
  ],
};
