export type ProjectCategory = "Backend & Concurrency" | "Applied AI & Retrieval";

export interface ProjectMetric {
  label: string;
  value: string;
  tone?: "default" | "ok" | "err" | "accent";
}

export interface Project {
  slug: "last-write" | "speclens";
  index: string;
  name: string;
  tagline: string;
  summary: string;
  category: ProjectCategory;
  status: string;
  keyProblem: string;
  stack: string[];
  repoUrl: string;
  demoUrl?: string;
  metrics: ProjectMetric[];
}

export const projects: Project[] = [
  {
    slug: "last-write",
    index: "01",
    name: "Last-Write",
    tagline: "Multi-tenant flash-sale transaction engine & AI refund triage copilot",
    summary:
      "Shows concurrency bugs right beside their fixes: PostgreSQL row-level locking stops oversells, Redis idempotency blocks duplicate retries, BullMQ isolates async work, and SQL-enforced ownership guards AI refund tools.",
    category: "Backend & Concurrency",
    status: "Live demo & open source",
    keyProblem:
      "Naive read-then-write checkouts oversell inventory under concurrent bursts, network retries double-charge orders, and prompt-only AI guards expose cross-tenant refunds.",
    stack: [
      "TypeScript",
      "Express",
      "PostgreSQL",
      "Prisma",
      "Redis",
      "BullMQ",
      "Gemini Function Calling",
      "Next.js 16 (SSE)",
    ],
    repoUrl: "https://github.com/sawgatio/Last-Write",
    demoUrl: "https://last-write.vercel.app",
    metrics: [
      { label: "10 concurrent / 5 stock", value: "5 orders · 0 oversells", tone: "ok" },
      { label: "5 simultaneous retries", value: "1 order created", tone: "ok" },
      { label: "Async retry policy", value: "3x exp. backoff", tone: "default" },
      { label: "Money accounting", value: "Integer paisa", tone: "default" },
    ],
  },
  {
    slug: "speclens",
    index: "02",
    name: "SpecLens",
    tagline: "Python CLI-first Hybrid-RAG retrieval and evaluation engine",
    summary:
      "Combines dense pgvector HNSW search and sparse PostgreSQL tsvector full-text retrieval in a single SQL query using Reciprocal Rank Fusion, then evaluates Recall@5, MRR, and latency before keeping extra components.",
    category: "Applied AI & Retrieval",
    status: "Open source · active baseline",
    keyProblem:
      "Adding a local reranker sounds strictly better, yet without heading context it dropped Recall@5 from 1.00 to 0.75 while adding ~4.1 seconds of CPU latency.",
    stack: [
      "Python 3.11+",
      "PostgreSQL",
      "pgvector (HNSW)",
      "tsvector (GIN)",
      "psycopg v3",
      "gemini-embedding-2",
      "CrossEncoder",
    ],
    repoUrl: "https://github.com/sawgatio/SpecLens",
    metrics: [
      { label: "Hybrid Recall@5", value: "1.00 (MRR 0.875)", tone: "ok" },
      { label: "With CrossEncoder", value: "0.75 (MRR 0.542)", tone: "err" },
      { label: "Rerank latency delta", value: "+4.1s p50 CPU", tone: "err" },
      { label: "Baseline eval set", value: "4 docs · 64 chunks", tone: "default" },
    ],
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

