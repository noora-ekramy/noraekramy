/**
 * Case studies.
 *
 * Ground rules, per POSITIONING.md:
 * - No client names. Systems are described by domain.
 * - No measured results until there are numbers that can actually be published.
 *   Where a result is unknown, describe the delivered capability instead of
 *   inventing a metric.
 * - Decisions and trade-offs carry the weight, not technology lists.
 */

export type CaseStudy = {
  slug: string
  title: string
  domain: string
  summary: string
  /** The single hardest thing, shown on the card. One sentence. */
  hook: string
  stack: string[]
  problem: string[]
  constraints: string[]
  role: string[]
  architecture: string[]
  decisions: { title: string; body: string }[]
  result: string[]
  learned: string[]
}

export const caseStudies: CaseStudy[] = [
  {
    slug: "constrained-writes-accounting",
    title: "Letting a model do bookkeeping without letting it do damage",
    domain: "Conversational accounting for small businesses",
    summary:
      "A conversational platform that performs real accounting operations — building a chart of accounts, classifying transactions, raising invoices and bills, reconciling against bank statements — rather than just answering questions about them.",
    hook: "The model can propose any change to the ledger and commit none of it.",
    stack: [
      "FastAPI",
      "PostgreSQL",
      "Redis",
      "OpenAI",
      "Anthropic",
      "Gemini",
      "Object storage",
    ],
    problem: [
      "Small business owners need bookkeeping done correctly but cannot justify a full-time bookkeeper, and general ledger software assumes accounting knowledge they do not have.",
      "The useful version of this product is not a chatbot that explains accounting. It is a system that performs the work: generating a chart of accounts for the specific business, classifying incoming transactions, raising invoices and bills, tracking fixed assets and amortization, and reconciling records against bank statements.",
      "That means the language model is not producing text for a human to read. It is producing operations against financial records.",
    ],
    constraints: [
      "Correctness is not a quality metric here, it is the product. A misclassified transaction is a real accounting error with downstream tax consequences.",
      "Bank statements arrive as PDFs with no consistent layout — every institution formats differently, and some are scans rather than text.",
      "Transaction categorization is genuinely ambiguous. The same merchant can be a legitimate expense or an owner's draw depending on context the model does not have.",
      "Users are not accountants, so the system cannot resolve ambiguity by asking a question the user cannot answer.",
      "Conversations are long-running and stateful. Onboarding, account setup and reconciliation happen across sessions.",
    ],
    role: [
      "Primary engineer. I designed the orchestration layer, the service dispatch model, the write-safety mechanism and the extraction pipeline, and wrote the majority of the accounting domain logic.",
    ],
    architecture: [
      "A phase-based orchestrator moves a business through onboarding, chart-of-accounts generation and confirmation, transaction upload, reconciliation setup, and ongoing advisory. Each phase constrains which operations are available, so the system cannot attempt reconciliation before accounts exist.",
      "A service dispatcher exposes the accounting operations as a catalog the model selects from. The model emits a structured call; the dispatcher validates it, executes it, and returns a result the model can respond to.",
      "State lives in PostgreSQL accessed asynchronously, with Redis holding conversation history and cached summaries so long sessions do not re-read everything on each turn.",
      "Request correlation IDs run through every layer, and a circuit breaker isolates failures in the external model providers from the rest of the system.",
    ],
    decisions: [
      {
        title: "Confirm-then-commit instead of direct writes",
        body: "The obvious design gives the model tools that write to the database. I did not do that. Instead every mutation the model proposes becomes a pending action — a described, structured, reversible intent that is held until a human explicitly confirms it. Only confirmation executes it. This costs a round trip and some conversational friction, and it is worth it: the failure mode of a bad LLM call becomes a rejected suggestion rather than a corrupted ledger. The general principle I now apply elsewhere is that a model may propose anything and commit nothing.",
      },
      {
        title: "A second model validates the first",
        body: "Chart-of-accounts generation is the highest-leverage step in onboarding — everything downstream inherits its mistakes — and it is also the step where the model has the most freedom. So generation and validation are split across two different providers: one model generates the structure, a second independently reviews it against the business profile before a human ever sees it. Disagreement between them is a useful signal in itself. Using the same model twice would mostly reproduce the same blind spots.",
      },
      {
        title: "Deterministic code wherever the answer is checkable",
        body: "Transfers between a user's own accounts are matched by rules, not by the model, because that relationship is verifiable from amounts and dates. Semantic matching is reserved for cases where the text genuinely has to be interpreted. Every model call in the pipeline that could be a deterministic check instead is one.",
      },
      {
        title: "Batch classification with a rule-based fallback",
        body: "Transaction classification runs concurrently across many statement lines. Concurrency makes provider rate limits and transient failures normal rather than exceptional, so a deterministic fallback path handles anything the model pass does not return cleanly. The system degrades to worse categorization rather than to no categorization.",
      },
    ],
    result: [
      "The platform performs the full bookkeeping loop conversationally: onboarding a business, generating and confirming its chart of accounts, ingesting and classifying transactions, managing invoices and bills, and reconciling against uploaded statements.",
      "The design goal that mattered most was met — there is no path by which a single bad model response silently changes a customer's financial records.",
    ],
    learned: [
      "The interesting engineering in an LLM product is usually not the prompt. It is the set of things you decide the model is not allowed to do on its own.",
      "Human review is a design decision, not a fallback. Choosing review points by cost-of-error produces a better system than gating on model confidence, which is not well calibrated for this kind of task anyway.",
    ],
  },

  {
    slug: "structured-extraction-statements",
    title: "Structured extraction from documents that have no fixed structure",
    domain: "Bank statement reconciliation",
    summary:
      "A service that takes an arbitrary bank statement PDF and a user's known transaction list, and returns the transactions missing from their records.",
    hook: "Every bank formats statements differently, and none of them will tell you how.",
    stack: ["FastAPI", "Gemini vision", "PyMuPDF", "SSE", "Docker"],
    problem: [
      "Reconciliation is the step where bookkeeping usually breaks down: a business has its own record of transactions, the bank has the truth, and the gap between them has to be found and explained.",
      "Automating it requires turning a statement PDF into structured transactions. That sounds like a solved problem and is not, because bank statements are a category of document with no shared format.",
    ],
    constraints: [
      "Layout varies per institution and sometimes per account type within the same institution. Column order, date formats, and how debits and credits are distinguished are all inconsistent.",
      "Some statements are digital text and some are scans, so text extraction alone is not sufficient.",
      "Transfers between a user's own accounts appear on both sides and must not be counted as missing.",
      "The operation is slow enough that a user needs to see progress rather than a spinner.",
    ],
    role: [
      "Engineer on the extraction pipeline and the service that wraps it.",
    ],
    architecture: [
      "A staged pipeline, where each stage validates before the next one runs: confirm the upload is actually a bank statement, detect the statement period, rasterize pages and extract transactions per page, then match the extracted set against the user's records.",
      "Pages are rendered to images with PyMuPDF and passed to a vision model, which sidesteps the layout problem entirely — the model reads the page the way a person does rather than depending on the PDF's internal text ordering.",
      "Progress streams back over server-sent events so each stage is visible while it runs.",
      "The same pipeline is exposed both as a standalone service and through the reconciliation flow of the larger accounting platform.",
    ],
    decisions: [
      {
        title: "Vision over text parsing",
        body: "The alternative was per-bank parsers or a general PDF text extractor with heuristics for column detection. Per-bank parsers do not scale and break silently when a bank changes its template. Text extraction loses the spatial relationships that make a statement readable. Rendering to an image and using a vision model trades cost per page for not having to model layout at all, which is the right trade when the format space is effectively unbounded.",
      },
      {
        title: "Validate the document before spending on it",
        body: "The first stage simply asks whether the upload is a bank statement. It is cheap, and it prevents the expensive per-page extraction from running against a payslip or an invoice someone uploaded by mistake — and prevents the confident, entirely wrong output that would follow.",
      },
      {
        title: "Rules for transfer matching, model for semantic matching",
        body: "Transfers between a user's own accounts are identifiable from amounts, dates and direction. That is arithmetic, so it is written as rules with the model only as a fallback for genuinely ambiguous cases. Semantic matching is used where descriptions differ in wording but refer to the same transaction, which is the part that actually needs interpretation.",
      },
      {
        title: "Stage-by-stage validation instead of one large call",
        body: "Passing an entire statement to a model in one call is simpler and much harder to debug. Splitting into stages means a failure is attributable — period detection failing looks different from extraction failing — and each stage's output can be checked before the next consumes it.",
      },
    ],
    result: [
      "The service accepts statements from institutions it has never seen, extracts transactions, and reports what is missing from the user's records, with progress visible throughout.",
      "Because format handling lives in the vision stage rather than in per-bank code, supporting a new institution generally requires no code change.",
    ],
    learned: [
      "Vision models changed what is worth building for document work. A large amount of layout-parsing code written before them is now liability rather than asset.",
      "The instinct to send the whole document in one call should usually be resisted. Staged pipelines cost more calls and repay it in debuggability the first time something goes wrong.",
    ],
  },

  {
    slug: "evaluating-a-multi-service-agent",
    title: "Knowing an AI agent still works after you change the prompt",
    domain: "AI buyer's agent for residential real estate",
    summary:
      "A staged conversational agent that guides a home buyer from initial discovery through market research and property matching to a generated offer document, dispatching to more than fifteen backing services.",
    hook: "A one-line prompt change can break behaviour three steps away, and nothing will tell you.",
    stack: [
      "FastAPI",
      "PostgreSQL",
      "Redis",
      "Pinecone",
      "OpenAI",
      "Anthropic",
      "DeepEval",
    ],
    problem: [
      "The early stages of buying a home consume a large amount of expert time: discovery, market research, property matching, permit and school checks, comparables, and eventually drafting an offer.",
      "Building an agent that covers that journey means orchestrating many external data sources under one conversation, holding state across sessions, and producing a legal document at the end.",
      "The harder problem is not building it. It is knowing whether it still works tomorrow.",
    ],
    constraints: [
      "The journey is staged and cannot be skipped — offer generation is gated behind earlier steps being genuinely complete.",
      "Property data comes from external providers with their own coverage gaps and failure modes.",
      "Conversations span sessions, so state and memory have to persist and stay coherent.",
      "The output document has legal significance, so its generation is not a place for creative variation.",
      "Every prompt edit, model version bump or service change can alter behaviour anywhere in the journey.",
    ],
    role: [
      "Primary engineer. I built the orchestrator, the service dispatch layer, the memory design and the evaluation harness.",
    ],
    architecture: [
      "A unified orchestrator issues one model call per turn that returns structured output, with an optional second pass after any backing services have executed. Responses stream to the client over server-sent events.",
      "More than fifteen services sit behind the dispatcher, covering property search and lookup, public records, comparables, permits, schools, weather, document analysis and web search.",
      "Conversation history and memory summaries are cached in Redis; longer-term memory is vector-indexed in Pinecone. PostgreSQL holds the durable journey state.",
      "Offer documents are produced from a template and rendered through a document toolchain bundled into the service image, so the model fills fields rather than generating a legal document freehand.",
    ],
    decisions: [
      {
        title: "Evaluation built as infrastructure, not as a script",
        body: "The system ships with a regression harness combining model-graded metrics with hard rules — assertions that must hold regardless of phrasing, like never generating an offer before the gating steps are complete. Alongside it, buyer personas are replayed through the full journey as automated tests. This is the part of the project I would point at first. Most AI systems have no way to detect that a prompt change degraded something, and without it every change is a guess.",
      },
      {
        title: "Prompt-driven dispatch rather than native function calling",
        body: "The model emits structured service tags that the application parses and routes, instead of using a provider's function-calling API. The benefit is portability and full control of the dispatch contract — swapping or mixing providers does not mean rewriting orchestration. The cost is real: parsing is more fragile than a typed API and needs its own validation and retry handling. With provider APIs having converged since, this is a decision I would revisit for a new system rather than defend as universally correct.",
      },
      {
        title: "Structured generation for the document, free generation for the conversation",
        body: "The conversation benefits from a model's flexibility. The offer document does not. Field-filling against a fixed template keeps the legally significant artifact deterministic while leaving the conversational surface natural.",
      },
      {
        title: "Gating the journey in code, not in the prompt",
        body: "Instructing a model not to skip ahead works most of the time, which is not good enough when the last step produces a purchase offer. Phase state is enforced by the dispatcher — services that belong to a later stage are simply unavailable until the earlier one completes.",
      },
    ],
    result: [
      "The agent runs the full journey from discovery to generated offer, with the evaluation harness catching behavioural regressions before they reach users.",
      "The practical outcome of the harness is that prompt and model changes became routine rather than risky.",
    ],
    learned: [
      "Accuracy is not one number for a system like this. What you need is a set of specific, checkable claims about behaviour, and a way to re-check all of them cheaply.",
      "Anything with legal or financial consequence should be produced by a template the model fills, not by generation the model controls.",
    ],
  },

  {
    slug: "one-brain-four-channels",
    title: "One AI system, four channels",
    domain: "Multimodal delivery",
    summary:
      "Serving the same AI capability over web chat, a streaming video avatar, voice, and an actual phone line — without maintaining four separate systems.",
    hook: "The moment you build a second interface, you find out whether your architecture was right.",
    stack: [
      "FastAPI",
      "Twilio Media Streams",
      "OpenAI Realtime",
      "AssemblyAI",
      "LiveAvatar",
      "WebSockets",
    ],
    problem: [
      "The same underlying capability needed to reach people through different surfaces. Some users want to type. Some want to talk to a face. Some want to call a phone number.",
      "The naive approach builds a product per channel and ends up with four diverging systems, four sets of prompts and four places for behaviour to drift apart.",
    ],
    constraints: [
      "Voice and telephony are latency-sensitive in a way that text is not; a pause that reads as thoughtful in chat reads as broken on a call.",
      "Telephony audio is 8 kHz μ-law, not the format anything else in the stack speaks.",
      "Avatar streaming is billed by the minute, so idle sessions are a direct cost.",
      "A third-party avatar API was sunset mid-project, forcing a migration on someone else's schedule.",
    ],
    role: [
      "Engineer across all four channel services and the migration between avatar providers.",
    ],
    architecture: [
      "Intelligence stays in one place. Each channel is a thin presentation service that proxies to the central orchestrator over streaming HTTP and concerns itself only with capture and playback.",
      "The avatar service pairs a streaming avatar SDK with browser-side speech-to-text, and tracks per-session cost and duration.",
      "The voice service handles speech-to-text and text-to-speech around the same central stream, using browser-side voice activity detection to decide when a turn has ended.",
      "The telephony service bridges Twilio Media Streams to a realtime speech model over WebSocket, translating between μ-law telephony audio and the model's expected format, with server-side turn detection.",
    ],
    decisions: [
      {
        title: "Thin channels, central intelligence",
        body: "Each channel service knows how to capture input and render output, and nothing about the domain. A change to reasoning or tools propagates everywhere without touching channel code. This is the decision that made the other three channels cheap to build, and it is the one I would defend hardest.",
      },
      {
        title: "A different model tier for telephony",
        body: "The phone channel uses a realtime speech-to-speech model rather than chaining speech-to-text, orchestration and text-to-speech. Chaining is more capable and too slow for a phone call, where a delay is interpreted as a dropped connection. This is a deliberate capability-for-latency trade: the phone channel is conversation-only, with no tool calls and no persistence, and it is honest to describe it as a prototype rather than as the full system with a phone number attached.",
      },
      {
        title: "Treating the avatar provider as replaceable",
        body: "Avatar rendering sat behind a narrow interface from the start. When the provider sunset the streaming API version we were on, the migration touched the avatar services and nothing else. The general lesson is to assume any vendor in a fast-moving category will change under you, and to keep the surface you depend on small.",
      },
    ],
    result: [
      "Four working channels — chat, video avatar, voice and a live phone line — sharing one orchestration layer.",
      "The avatar provider migration was completed without changes to the reasoning layer or the other channels.",
    ],
    learned: [
      "Building a second interface is the cheapest architecture review available. Anything you have to duplicate to do it was in the wrong place.",
      "Latency budgets, not capability, determine architecture at the voice and telephony end. It is better to ship a deliberately narrower phone experience than a capable one that feels broken.",
    ],
  },
]

export function getCaseStudy(slug: string) {
  return caseStudies.find((c) => c.slug === slug)
}
