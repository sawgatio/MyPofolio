export interface FocusArea {
  index: string;
  title: string;
  summary: string;
  topics: string[];
}

export interface StackGroup {
  purpose: string;
  items: string[];
}

export const engineeringFocus: FocusArea[] = [
  {
    index: "01",
    title: "Backend",
    summary:
      "Designing HTTP APIs and data models where transactions, retries, and tenant boundaries remain sound under concurrent traffic.",
    topics: [
      "PostgreSQL transactions & row-level locking",
      "Redis idempotency & response caching",
      "Background queues, retries & dead-letter logging",
      "Authentication, RBAC & SQL-level ownership checks",
    ],
  },
  {
    index: "02",
    title: "Applied AI",
    summary:
      "Connecting language models to real application data through typed tool boundaries, grounded retrieval, and repeatable evaluation.",
    topics: [
      "Function calling with deterministic SQL guards",
      "Hybrid search (pgvector HNSW + tsvector GIN)",
      "Reciprocal Rank Fusion in single SQL queries",
      "Recall@5, MRR & latency evaluation harnesses",
    ],
  },
  {
    index: "03",
    title: "Systems & Reliability",
    summary:
      "Focusing on how software behaves when dependencies stall, clients retry, or assumptions turn out to be wrong under measurement.",
    topics: [
      "Concurrency & TOCTOU failure reproduction",
      "Integer accounting & audit ledgers",
      "Slow query paths & index inspection",
      "Real-time telemetry over Server-Sent Events",
    ],
  },
];

export const technicalStack: StackGroup[] = [
  {
    purpose: "Languages & Runtimes",
    items: ["TypeScript", "JavaScript (Node.js)", "Python 3.11+", "SQL"],
  },
  {
    purpose: "Backend & APIs",
    items: ["Express", "REST APIs", "Server-Sent Events (SSE)", "Zod", "BullMQ"],
  },
  {
    purpose: "Data & Caching",
    items: ["PostgreSQL", "Prisma", "psycopg v3", "pgvector", "Redis", "MongoDB"],
  },
  {
    purpose: "Applied AI & Retrieval",
    items: [
      "Gemini API & Function Calling",
      "gemini-embedding-2",
      "Sentence-Transformers / CrossEncoder",
      "Hybrid Search (RRF)",
    ],
  },
  {
    purpose: "Frontend",
    items: ["Next.js (App Router)", "React", "Tailwind CSS", "HTML / CSS"],
  },
  {
    purpose: "Tooling & Testing",
    items: ["Git", "Docker", "pnpm", "Vitest", "Playwright", "pytest", "uv"],
  },
];

export const currentlyExploring: string[] = [
  "Backend architecture",
  "Distributed-systems fundamentals",
  "LLM engineering",
  "RAG evaluation",
  "Production-oriented software",
  "Open source",
];

