/**
 * Open-source repos built in public.
 *
 * Status is deliberately coarse ("planned" / "in progress" / "released") so this file only
 * changes at milestones, not after every commit. Never claim a result here until the repo's
 * README publishes the number and the code that produced it.
 */

export type RepoStatus = "planned" | "in-progress" | "released"

export type OpenSourceRepo = {
  name: string
  summary: string
  proves: string
  status: RepoStatus
  topics: string[]
  /** Headline measured result, once released. Must match the repo README. */
  result?: string
}

export const githubUser = "noora-ekramy"

export const openSourceRepos: OpenSourceRepo[] = [
  {
    name: "evalwatch",
    summary:
      "Regression tests, LLM-as-judge scoring, hallucination checks, and cost and latency tracking for RAG and agent pipelines.",
    proves: "Knowing a prompt or model change didn't make things worse, before it ships.",
    status: "in-progress",
    topics: ["Evaluation", "LLMOps", "RAG", "Agents"],
  },
  {
    name: "docmatch",
    summary:
      "Extract line items from messy PDFs and scans, match them to a catalog, and route low-confidence cases to human review.",
    proves: "Document AI with a published accuracy number, not a demo.",
    status: "planned",
    topics: ["Document AI", "OCR", "Matching", "Human review"],
  },
  {
    name: "mcp-approval-gate",
    summary:
      "Approval-gated MCP servers: every write becomes a pending action with hash-checked arguments, one-time execution and an audit log.",
    proves: "Agents that can act on real systems without being able to do damage.",
    status: "planned",
    topics: ["MCP", "Agents", "Safety"],
  },
  {
    name: "arabic-rag-bench",
    summary:
      "A benchmark for retrieval-augmented QA and tool calling in Arabic, including Egyptian dialect.",
    proves: "How well current models handle the Arabic people actually speak.",
    status: "planned",
    topics: ["Arabic NLP", "Benchmark", "RAG", "Tool calling"],
  },
  {
    name: "qlora-recipe",
    summary:
      "A reproducible LoRA/QLoRA fine-tune of a small open model for one task, with before-and-after evaluation.",
    proves: "When fine-tuning is worth it, with the cost and the numbers to show it.",
    status: "planned",
    topics: ["Fine-tuning", "QLoRA", "Open models"],
  },
]

export function repoUrl(name: string) {
  return `https://github.com/${githubUser}/${name}`
}
