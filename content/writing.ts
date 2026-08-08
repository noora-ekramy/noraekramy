/**
 * Technical writing.
 *
 * Posts describe engineering patterns, not client projects. No system is named,
 * no client detail appears, and nothing here asserts a measured result.
 */

export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "list"; items: string[] }
  | { type: "quote"; text: string }
  | { type: "code"; lang: string; code: string }

export type Post = {
  slug: string
  title: string
  date: string
  readingTime: string
  summary: string
  tags: string[]
  body: Block[]
}

export const posts: Post[] = [
  {
    slug: "propose-anything-commit-nothing",
    title: "A model may propose anything and commit nothing",
    date: "2026-08-08",
    readingTime: "7 min",
    summary:
      "Giving a language model write access to a system of record is the default design and usually the wrong one. The pattern that replaces it costs a round trip and removes an entire category of failure.",
    tags: ["LLM systems", "Design"],
    body: [
      {
        type: "p",
        text: "The standard way to build an LLM feature that changes data is to define tools, describe them to the model, and execute whatever it calls. Every provider's documentation demonstrates this. It works, and for a surprising number of products it is fine.",
      },
      {
        type: "p",
        text: "It stops being fine when the data has consequences. If the record is a financial ledger, a patient file, a payroll run, or anything a regulator might later read, the question is no longer whether the model is usually right. It is what happens on the occasion it is not.",
      },
      {
        type: "h2",
        text: "The failure you are actually designing for",
      },
      {
        type: "p",
        text: "A model with direct write access fails in a specific and unpleasant way: silently and plausibly. It does not throw. It produces a well-formed call with a wrong argument, the write succeeds, and nobody notices until something downstream does not add up — possibly months later, possibly during an audit.",
      },
      {
        type: "p",
        text: "This is worse than a crash. A crash is loud, attributable, and fixed once. A silent bad write is discovered late, is hard to trace back to a cause, and by the time you find it there may be many of them.",
      },
      {
        type: "h2",
        text: "The pattern",
      },
      {
        type: "p",
        text: "Split proposal from execution. The model never mutates anything. It produces a structured, described, reviewable intent that is stored as a pending action. A separate step — a human, or in some cases a deterministic validator — turns that intent into a real change.",
      },
      {
        type: "code",
        lang: "text",
        code: `model turn
  └─ emits: intent { operation, arguments, rationale }
        │
        ▼
  validate shape, permissions, preconditions
        │
        ▼
  persist as pending action  ──────►  surfaced for review
                                            │
                                    explicit confirmation
                                            │
                                            ▼
                                      execute + audit`,
      },
      {
        type: "p",
        text: "Four things change once you do this.",
      },
      {
        type: "list",
        items: [
          "A wrong model output becomes a rejected suggestion instead of a corrupted record. The blast radius of a bad generation drops to zero.",
          "You get an audit trail for free. Every change has a stored intent, a rationale, and a confirming actor attached to it.",
          "Rejections become training data about your own system. A pending action that users consistently decline is telling you something specific about where the model is weak.",
          "You can raise model temperature, swap providers, or try a smaller model without the risk calculus changing, because the safety property lives in the architecture rather than in the model's behaviour.",
        ],
      },
      {
        type: "h2",
        text: "What it costs",
      },
      {
        type: "p",
        text: "Friction, and it is real. A conversation that could have been one turn becomes two. Users who wanted the system to just do the thing have to confirm that they wanted the thing done. On operations where the cost of being wrong is genuinely low, this is a bad trade and you should not make it.",
      },
      {
        type: "p",
        text: "So the design question is not whether to use the pattern, but where the line sits. I have found the useful test to be: if this operation were wrong, would we find out quickly, and could we reverse it cheaply? Two yeses mean direct execution is fine. A single no means it belongs behind confirmation.",
      },
      {
        type: "p",
        text: "Note that this is a question about the operation, not about the model. It is tempting to gate on model confidence instead — execute when confident, confirm when uncertain. Do not. Self-reported confidence is poorly calibrated for exactly the cases that matter, and a model that is confidently wrong will route itself straight past the safeguard you built.",
      },
      {
        type: "h2",
        text: "Reviewability is a design constraint",
      },
      {
        type: "p",
        text: "A pending action only helps if a human can actually judge it. An intent rendered as a raw payload is not reviewable — people approve it without reading, and you have added friction while removing no risk.",
      },
      {
        type: "p",
        text: "That means the intent has to be described in the user's terms, not the system's. Not the table and column that will change, but what will be true afterwards that is not true now. If a reviewer cannot tell a good proposal from a bad one in a few seconds, the confirmation step is theatre.",
      },
      {
        type: "h2",
        text: "Why this generalises",
      },
      {
        type: "p",
        text: "The same shape shows up well outside the model-writes-to-database case. Coding agents that open a pull request rather than pushing to main are doing this. Infrastructure tools that print a plan before applying it have done it for a decade. Deployment pipelines with a manual promotion gate are doing it.",
      },
      {
        type: "quote",
        text: "None of these are AI patterns. They are the same old idea — separate what is proposed from what is committed — applied to a component that happens to be probabilistic.",
      },
      {
        type: "p",
        text: "Which is the part worth holding on to. Building reliable systems on unreliable components is not a new problem, and the accumulated answers still apply. The novelty of the component is not a reason to abandon them.",
      },
    ],
  },

  {
    slug: "when-an-agent-should-be-a-workflow",
    title: "When an agent should just be a workflow",
    date: "2026-08-08",
    readingTime: "6 min",
    summary:
      "Most systems described as agents are state machines with extra latency and less predictability. A short test for telling the difference before you commit to building one.",
    tags: ["LLM systems", "Architecture"],
    body: [
      {
        type: "p",
        text: "A lot of what gets called an agent is a fixed sequence of steps with a language model deciding, at each step, to do the step that was always going to happen next. It costs a model call per decision, it fails in more ways than a switch statement, and it is harder to test. The label is doing work the architecture is not.",
      },
      {
        type: "p",
        text: "This matters beyond vocabulary. Choosing agency you do not need means paying for it in latency, cost, debuggability and reliability, on every request, forever.",
      },
      {
        type: "h2",
        text: "The test",
      },
      {
        type: "p",
        text: "Before building an agent, write down the sequence of steps for the ten most common requests you expect.",
      },
      {
        type: "p",
        text: "If those sequences are largely the same, you have a workflow. Write it as code. Use models inside the steps where the work is genuinely fuzzy — classification, extraction, generation — and let control flow be control flow.",
      },
      {
        type: "p",
        text: "If the sequences genuinely differ, if the second step depends on what the first one returned in a way you cannot enumerate, then dynamic decision-making is earning its cost. That is an agent, and it should be.",
      },
      {
        type: "h2",
        text: "What you give up",
      },
      {
        type: "p",
        text: "Dynamic control flow costs more than the extra tokens.",
      },
      {
        type: "list",
        items: [
          "Testability. A workflow has enumerable paths you can assert on. An agent has a distribution of behaviours, and testing it means sampling rather than proving.",
          "Debuggability. When a workflow misbehaves, the trace tells you which step. When an agent misbehaves, you are reconstructing why a model chose one branch over another from a transcript.",
          "Latency. Every routing decision is a model call on the critical path. Deterministic routing is free.",
          "Predictability. Identical inputs can take different paths. Support burden rises accordingly, because 'it worked when I tried it' is now a normal state of affairs.",
        ],
      },
      {
        type: "p",
        text: "None of these are arguments against agents. They are the price, and it is worth paying when the flexibility is real. The mistake is paying it for a sequence you could have written down.",
      },
      {
        type: "h2",
        text: "The useful middle",
      },
      {
        type: "p",
        text: "In practice the systems I have been happiest with are not at either pole. They are workflows with bounded discretion: the shape of the process is fixed in code, and within each stage the model has real freedom over how to accomplish that stage.",
      },
      {
        type: "code",
        lang: "text",
        code: `fixed by code:     stage 1 ──► stage 2 ──► stage 3
                      │           │           │
model decides:     which      which      how to
                   tools,     tools,     summarise
                   what to    whether
                   ask        to retry`,
      },
      {
        type: "p",
        text: "The stage boundaries are enforced by the application, not requested in the prompt. If stage three must not run before stage two has completed, the tools belonging to stage three are simply not available yet. Instructing a model not to skip ahead works most of the time, and most of the time is not a useful reliability target for anything that matters.",
      },
      {
        type: "h2",
        text: "A note on how this gets decided in practice",
      },
      {
        type: "p",
        text: "The pull toward agents is often not technical. Agent is the word the industry is excited about, and building one feels like building the future, while writing a state machine with three model calls in it feels like ordinary work.",
      },
      {
        type: "quote",
        text: "Ordinary work that behaves predictably in production is a better outcome than an architecture that reads well in a diagram.",
      },
      {
        type: "p",
        text: "The honest version of the question is not what would be most interesting to build. It is what the ten most common requests actually need. Usually that is a workflow with good judgement inside its steps — and the parts of the system that genuinely need to reason are easier to identify once everything that does not has been written as code.",
      },
    ],
  },
]

export function getPost(slug: string) {
  return posts.find((p) => p.slug === slug)
}
