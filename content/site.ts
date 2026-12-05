/**
 * Single source of truth for identity facts.
 *
 * These values must match RESUME_SOURCE.md and the GitHub profile README.
 * Changing a title, date or venue here means changing it in those two places too.
 */

export const site = {
  name: "Nora Ekramy",
  fullName: "Nora Ekramy Mohammed",
  role: "Applied AI Engineer",
  /** Canonical origin. The bare domain redirects here, so links and metadata use it. */
  url: "https://www.noraekramy.com",
  email: "nora@youtiva.com",

  // Two-sentence technical statement. Used on the home page and in metadata.
  statement:
    "I design and build AI systems end to end — turning an ambiguous business problem into a deployed service with retrieval, structured extraction, evaluation, and human review where it matters.",

  focus:
    "Most of my work has been in financial operations, real estate, and legal document processing, where the cost of a wrong answer is high enough that the system has to be designed around it.",

  links: {
    github: "https://github.com/noora-ekramy",
    linkedin: "https://www.linkedin.com/in/nora-ekramy-89b2681b4",
    kaggle: "https://www.kaggle.com/noraekramy",
    researchgate: "https://www.researchgate.net/profile/Nora-Ekramy",
    upwork: "https://www.upwork.com/freelancers/~018ce771972a601739",
    email: "mailto:nora@youtiva.com",
  },

  /**
   * Public resume is intentionally unset until a current PDF is provided.
   * The May 2025 FlowCV file must not be linked from the site.
   */
  resumePath: null as string | null,
} as const

export const roles = [
  {
    company: "Youtiva",
    title: "Co-Founder & AI Engineer",
    period: "May 2024 — present",
    summary:
      "Own AI architecture across the products we build, and write the systems myself. The work spans conversational systems over business data, document extraction pipelines, retrieval, evaluation, and the backend services that carry them.",
    highlights: [
      "Built a conversational accounting platform for small businesses covering chart-of-accounts generation, transaction classification, invoicing and bank reconciliation.",
      "Designed a confirm-then-commit pending-action queue so the model proposes ledger mutations but cannot execute them without explicit human confirmation.",
      "Built an AI buyer's agent for residential real estate running a staged journey from discovery through to generated offer documents, dispatching to backing services for property records, comparables and permits.",
      "Established the evaluation harness — rule-based metrics alongside model-graded ones, plus replayable persona regression tests to catch behavioural drift from prompt and model changes.",
      "Delivered one AI capability across web chat, streaming video avatar, voice and telephony by keeping orchestration central and channel services thin.",
      "Authored the team's backend and frontend engineering standards, including a shared streaming contract and API response envelope.",
    ],
  },
  {
    company: "Independent",
    title: "AI/ML Engineer",
    period: "Oct 2023 — present",
    summary:
      "Top Rated on Upwork with a 100% job success rate. Natural-language interfaces over business data, predictive modelling, and computer vision for international clients.",
    highlights: [
      "Delivered AI and machine learning projects spanning natural-language interfaces over business data, predictive modelling, and computer vision.",
      "Built a natural-language analytics service that generates and executes pandas code against client datasets to answer business questions.",
    ],
  },
  {
    company: "RadicalX AI",
    title: "AI Engineer, Intern",
    period: "Oct 2023 — Jan 2024",
    summary:
      "Developed and optimized models for career-coaching and integrity-monitoring products using OpenAI APIs and TensorFlow.",
    highlights: [
      "Worked on career-coaching and integrity-monitoring products using OpenAI APIs and TensorFlow.",
    ],
  },
] as const

export const education = {
  degree: "Bachelor of Computer Science",
  institution: "Ain Shams University",
  department: "Scientific Computing, Faculty of Computer and Information Science",
  location: "Cairo, Egypt",
  period: "2019 — 2023",
} as const

/**
 * Verified against the paper PDF in public/files.
 * Do not restate results that the paper does not contain — an earlier version of
 * this site claimed a latency figure the paper explicitly says was never measured.
 */
export const publication = {
  title: "NEUROPHONE: Real-Time Brain-Mobile Phone Interface",
  venue: "9th Graz Brain-Computer Interface Conference 2024",
  publisher: "Verlag der Technischen Universität Graz",
  doi: "10.3217/978-3-99161-014-4-085",
  doiUrl: "https://doi.org/10.3217/978-3-99161-014-4-085",
  pdfPath: "/files/9th_bci_conference_085.pdf",
  authors:
    "Norhan Abdelhafez, Manal Tantawy, Abdelrahman Sayed, Nora Ekramy, Mohammed Nour-Eldin",
  summary:
    "A P300-based brain-computer interface that lets people with motor disabilities operate a smartphone through visual attention alone. I contributed to EEG data collection, signal preprocessing and CNN training.",
  results:
    "A lightweight CNN reached 98% average classification accuracy and a 0.95 F1 score under 5-fold cross-validation, ahead of EEGNet, ChronoNet, DCRNN and RNN baselines on both the EPFL BCI dataset and our own recordings.",
  limitations:
    "The in-house dataset was small and the end-to-end delay between phone and inference API was never accurately measured. Selecting an icon took three to four flash repetitions, roughly eight seconds.",
  funding: "Funded by ITIDA.",
} as const

export const skills = [
  {
    group: "AI systems",
    items: [
      "LLM orchestration and tool dispatch",
      "Retrieval-augmented generation",
      "Structured extraction",
      "Document and vision pipelines",
      "Multi-provider routing and fallbacks",
      "Streaming (SSE)",
    ],
  },
  {
    group: "Evaluation",
    items: [
      "DeepEval",
      "Rule-based and model-graded metrics",
      "Persona regression testing",
    ],
  },
  {
    group: "Backend",
    items: [
      "Python",
      "FastAPI",
      "Async SQLAlchemy",
      "Alembic",
      "PostgreSQL",
      "Redis",
      "WebSockets",
    ],
  },
  {
    group: "Data and retrieval",
    items: ["Pinecone", "pgvector", "FAISS", "Embeddings"],
  },
  {
    group: "Infrastructure",
    items: [
      "Docker",
      "Railway",
      "DigitalOcean",
      "Google Cloud",
      "Environment and secret isolation",
    ],
  },
] as const
