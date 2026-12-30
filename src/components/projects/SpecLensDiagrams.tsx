export function SpecLensArchitectureDiagram() {
  return (
    <figure className="border-border bg-bg-subtle rounded-md border p-4 sm:p-6">
      <svg
        viewBox="0 0 720 270"
        className="text-fg h-auto w-full"
        role="img"
        aria-labelledby="sl-arch-title sl-arch-desc"
      >
        <title id="sl-arch-title">SpecLens ingestion and hybrid SQL retrieval</title>
        <desc id="sl-arch-desc">
          Two-row diagram. Top row: ingestion pipeline chunks Markdown by headings,
          embeds with gemini-embedding-2 (768d), and commits to PostgreSQL with SHA-256
          deduplication. Bottom row: retrieval runs one psycopg v3 SQL query fusing
          dense pgvector HNSW and sparse tsvector GIN CTEs via RRF (k=60), optionally
          passing top 30 candidates to a local CPU CrossEncoder.
        </desc>

        {/* Row 1: Ingestion */}
        <text
          x="20"
          y="30"
          fontSize="10"
          fill="var(--fg-muted)"
          fontFamily="var(--font-mono)"
        >
          INGESTION PIPELINE
        </text>
        <rect
          x="20"
          y="40"
          width="195"
          height="62"
          rx="4"
          fill="var(--bg-elevated)"
          stroke="var(--border-strong)"
        />
        <text x="34" y="64" fontSize="12" fill="var(--fg)" fontWeight="500">
          chunking.py
        </text>
        <text
          x="34"
          y="83"
          fontSize="10"
          fill="var(--fg-muted)"
          fontFamily="var(--font-mono)"
        >
          heading_path · max 1,800 chars
        </text>

        <line
          x1="215"
          y1="71"
          x2="250"
          y2="71"
          stroke="var(--fg-muted)"
          strokeWidth="1.2"
        />
        <polygon points="250,67 258,71 250,75" fill="var(--fg-muted)" />

        <rect
          x="258"
          y="40"
          width="202"
          height="62"
          rx="4"
          fill="var(--bg-elevated)"
          stroke="var(--border-strong)"
        />
        <text x="272" y="64" fontSize="12" fill="var(--fg)" fontWeight="500">
          embed.py
        </text>
        <text
          x="272"
          y="83"
          fontSize="10"
          fill="var(--fg-muted)"
          fontFamily="var(--font-mono)"
        >
          gemini-embedding-2 (768d)
        </text>

        <line
          x1="460"
          y1="71"
          x2="495"
          y2="71"
          stroke="var(--fg-muted)"
          strokeWidth="1.2"
        />
        <polygon points="495,67 503,71 495,75" fill="var(--fg-muted)" />

        <rect
          x="503"
          y="40"
          width="197"
          height="62"
          rx="4"
          fill="var(--bg-elevated)"
          stroke="var(--status-ok)"
        />
        <text x="517" y="64" fontSize="12" fill="var(--fg)" fontWeight="500">
          PostgreSQL (Neon)
        </text>
        <text
          x="517"
          y="83"
          fontSize="10"
          fill="var(--status-ok)"
          fontFamily="var(--font-mono)"
        >
          SHA-256 skip · HNSW + GIN
        </text>

        {/* Divider */}
        <line
          x1="20"
          y1="130"
          x2="700"
          y2="130"
          stroke="var(--border)"
          strokeDasharray="3 4"
        />

        {/* Row 2: Retrieval */}
        <text
          x="20"
          y="156"
          fontSize="10"
          fill="var(--fg-muted)"
          fontFamily="var(--font-mono)"
        >
          QUERY &amp; EVALUATION PATH
        </text>

        <rect
          x="20"
          y="168"
          width="150"
          height="78"
          rx="4"
          fill="var(--bg-elevated)"
          stroke="var(--border-strong)"
        />
        <text x="34" y="194" fontSize="12" fill="var(--fg)" fontWeight="500">
          Query
        </text>
        <text
          x="34"
          y="214"
          fontSize="10"
          fill="var(--fg-muted)"
          fontFamily="var(--font-mono)"
        >
          psycopg v3
        </text>
        <text
          x="34"
          y="230"
          fontSize="10"
          fill="var(--fg-muted)"
          fontFamily="var(--font-mono)"
        >
          tenant_id filter
        </text>

        <line
          x1="170"
          y1="207"
          x2="202"
          y2="207"
          stroke="var(--fg-muted)"
          strokeWidth="1.2"
        />
        <polygon points="202,203 210,207 202,211" fill="var(--fg-muted)" />

        <rect
          x="210"
          y="168"
          width="285"
          height="78"
          rx="4"
          fill="var(--bg-elevated)"
          stroke="var(--accent)"
          strokeWidth="1.2"
        />
        <text
          x="224"
          y="190"
          fontSize="10"
          fill="var(--accent)"
          fontFamily="var(--font-mono)"
        >
          SINGLE SQL QUERY (CTE + FULL OUTER JOIN)
        </text>
        <text x="224" y="211" fontSize="12" fill="var(--fg)" fontWeight="500">
          Dense (top 30) + Sparse (top 30)
        </text>
        <text
          x="224"
          y="231"
          fontSize="10"
          fill="var(--fg-secondary)"
          fontFamily="var(--font-mono)"
        >
          RRF score = 1/(60+r_v) + 1/(60+r_k)
        </text>

        <line
          x1="495"
          y1="207"
          x2="527"
          y2="207"
          stroke="var(--status-err)"
          strokeWidth="1.2"
          strokeDasharray="4 3"
        />
        <polygon points="527,203 535,207 527,211" fill="var(--status-err)" />

        <rect
          x="535"
          y="168"
          width="165"
          height="78"
          rx="4"
          fill="var(--status-err-bg)"
          stroke="var(--status-err)"
        />
        <text
          x="549"
          y="190"
          fontSize="10"
          fill="var(--status-err)"
          fontFamily="var(--font-mono)"
        >
          OPTIONAL RERANK
        </text>
        <text x="549" y="211" fontSize="11.5" fill="var(--fg)" fontWeight="500">
          MiniLM-L-6-v2 (CPU)
        </text>
        <text
          x="549"
          y="231"
          fontSize="10"
          fill="var(--status-err)"
          fontFamily="var(--font-mono)"
        >
          top 30 → top 5 (+4.1s)
        </text>
      </svg>
      <figcaption className="text-fg-muted mt-3 font-mono text-[11px]">
        Ingestion and single-query SQL retrieval pipeline from sawgatio/SpecLens.
      </figcaption>
    </figure>
  );
}

export function SpecLensRegressionChart() {
  const rows = [
    {
      mode: "dense",
      recall: 1.0,
      mrr: 0.875,
      latency: 6984.3,
      tone: "ok" as const,
    },
    {
      mode: "hybrid",
      recall: 1.0,
      mrr: 0.875,
      latency: 6699.4,
      tone: "ok" as const,
    },
    {
      mode: "hybrid_rerank",
      recall: 0.75,
      mrr: 0.5417,
      latency: 10836.2,
      tone: "err" as const,
    },
  ];

  return (
    <figure className="border-border bg-bg-subtle rounded-md border p-4 sm:p-6">
      <div className="space-y-5">
        <p className="text-fg-muted font-mono text-[11px] tracking-wider uppercase">
          Measured baseline (eval/results/baseline.csv · n=8 answerable queries)
        </p>

        <div className="space-y-4">
          {rows.map((row) => (
            <div key={row.mode} className="space-y-1.5">
              <div className="flex flex-wrap items-baseline justify-between gap-2 font-mono text-xs">
                <span className="text-fg font-medium">{row.mode}</span>
                <span
                  className={
                    row.tone === "err"
                      ? "text-status-err tabular-nums"
                      : "text-status-ok tabular-nums"
                  }
                >
                  Recall@5 {row.recall.toFixed(2)} · MRR {row.mrr.toFixed(4)} · p50{" "}
                  {(row.latency / 1000).toFixed(2)}s
                </span>
              </div>
              <div className="bg-border/60 h-2.5 w-full overflow-hidden rounded-sm">
                <div
                  className={
                    row.tone === "err"
                      ? "bg-status-err h-full rounded-sm"
                      : "bg-status-ok h-full rounded-sm"
                  }
                  style={{ width: `${row.recall * 100}%` }}
                />
              </div>
            </div>
          ))}
        </div>

        <div className="border-border grid grid-cols-1 gap-3 border-t pt-4 font-mono text-xs sm:grid-cols-2">
          <div>
            <span className="text-fg-muted">Latency bar (p50): </span>
            <span className="text-fg">hybrid 6.70s vs hybrid_rerank 10.84s</span>
          </div>
          <div className="text-status-err sm:text-right">
            Delta: Recall@5 −0.25 · MRR −0.3333 · +4.14s
          </div>
        </div>
      </div>
      <figcaption className="text-fg-muted mt-4 font-mono text-[11px]">
        Bar length represents Recall@5 (1.00 = full width). Text values reproduce
        eval/results/baseline.csv directly.
      </figcaption>
    </figure>
  );
}

