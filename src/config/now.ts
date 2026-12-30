export interface NowGroup {
  id: "building" | "learning" | "exploring" | "reading" | "contributing";
  label: string;
  entries: Array<{
    title: string;
    detail?: string;
    href?: string;
  }>;
}

/**
 * Single editable source for the /now page.
 * Empty groups are automatically hidden on /now — never add placeholder entries.
 */
export const nowUpdated = "December 2026";

export const nowGroups: NowGroup[] = [
  {
    id: "building",
    label: "Building",
    entries: [
      {
        title: "Personal engineering portfolio & publication",
        detail:
          "Shipping this static-first Next.js site to document case studies and measured engineering notes.",
        href: "/work",
      },
      {
        title: "Refining Last-Write & SpecLens",
        detail:
          "Addressing code findings surfaced during documentation (outbox/queue payload checks, contextual headers for SpecLens reranking).",
        href: "/work/last-write",
      },
    ],
  },
  {
    id: "learning",
    label: "Learning",
    entries: [
      {
        title: "Distributed-systems fundamentals",
        detail:
          "Transaction isolation levels, retry semantics, idempotency boundaries, and failure recovery patterns.",
      },
      {
        title: "Online BCA — Chandigarh University",
        detail: "Ongoing undergraduate computer applications program (expected 2029).",
      },
    ],
  },
  {
    id: "exploring",
    label: "Exploring",
    entries: [
      { title: "Backend architecture" },
      { title: "LLM engineering & tool-calling boundaries" },
      { title: "RAG evaluation & retrieval failure analysis" },
      { title: "Production-oriented software & open source" },
    ],
  },
  {
    id: "reading",
    label: "Reading",
    // Add your actual books, papers, or technical posts here.
    entries: [],
  },
  {
    id: "contributing",
    label: "Contributing to",
    // Add active open-source repositories or PRs here.
    entries: [],
  },
];

