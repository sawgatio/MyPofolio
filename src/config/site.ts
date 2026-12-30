export const siteConfig = {
  name: "Sawgat Chhetri",
  monogram: "SC",
  role: "Backend & Applied AI Developer",
  location: "India",
  availability: "Open to internships and entry-level roles",
  seeking:
    "Internships and entry-level roles in Backend, Applied AI or Full-Stack engineering (India or remote).",
  philosophy: "Build systems that remain reliable when things go wrong.",
  hero: {
    headline: "Building systems that hold up when things go wrong.",
    support:
      "Backend and applied AI developer in India. I work on concurrency, retries, data consistency and retrieval quality. Open to internships and entry-level roles.",
    primaryCta: { label: "Explore Work", href: "/work" },
    secondaryCta: { label: "Get in Touch", href: "/contact" },
  },
  contact: {
    email: "sawgatchettri001@gmail.com",
    github: "https://github.com/sawgatio",
    linkedin: "https://www.linkedin.com/in/sawgat-chhetri",
  },
  sameAs: ["https://github.com/sawgatio", "https://www.linkedin.com/in/sawgat-chhetri"],
  seo: {
    home: {
      title: "Sawgat Chhetri | Backend & Applied AI Developer",
      description:
        "Backend and applied AI developer in India building reliable systems. Open to internships and entry-level engineering roles.",
    },
    work: {
      title: "Projects | Sawgat Chhetri",
      description:
        "Backend and applied AI projects covering concurrency, idempotency, tenant isolation and retrieval evaluation.",
    },
    lastWrite: {
      title: "Last-Write: Preventing Flash-Sale Overselling | Sawgat Chhetri",
      description:
        "How PostgreSQL row locks and Redis idempotency stop oversells and duplicate orders, with test results.",
    },
    speclens: {
      title: "SpecLens: Hybrid RAG and Retrieval Evaluation | Sawgat Chhetri",
      description:
        "Hybrid search with pgvector and PostgreSQL full-text, measured with Recall@5 and MRR, including a reranker regression.",
    },
    writing: {
      title: "Engineering Notes | Sawgat Chhetri",
      description: "Notes on backend reliability, applied AI and system design.",
    },
    about: {
      title: "About | Sawgat Chhetri",
      description:
        "Education, apprenticeship and the engineering approach behind Sawgat Chhetri's work.",
    },
    now: {
      title: "Now | Sawgat Chhetri",
      description: "What Sawgat Chhetri is building, learning and reading.",
    },
    contact: {
      title: "Contact | Sawgat Chhetri",
      description:
        "Contact Sawgat Chhetri about backend and applied AI internships or entry-level roles.",
    },
  },
} as const;
