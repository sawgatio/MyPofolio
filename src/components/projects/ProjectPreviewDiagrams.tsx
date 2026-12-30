export function LastWritePreviewDiagram() {
  return (
    <figure className="border-border bg-bg-subtle rounded-md border p-4 sm:p-6">
      <svg
        viewBox="0 0 640 248"
        className="text-fg h-auto w-full"
        role="img"
        aria-labelledby="lw-preview-title lw-preview-desc"
      >
        <title id="lw-preview-title">
          Last-Write atomic checkout and idempotency flow
        </title>
        <desc id="lw-preview-desc">
          Concurrent checkout requests pass through Redis idempotency guard (SET NX EX),
          then a PostgreSQL transaction using SELECT FOR UPDATE on inventory and SKIP
          LOCKED for buyer wallets, returning 5 orders and 5 clean rejections with zero
          oversells.
        </desc>

        {/* Grid baseline */}
        <line
          x1="16"
          y1="186"
          x2="624"
          y2="186"
          stroke="var(--border)"
          strokeDasharray="3 4"
        />

        {/* Box 1: Concurrent Burst */}
        <rect
          x="16"
          y="38"
          width="118"
          height="112"
          rx="4"
          fill="var(--bg-elevated)"
          stroke="var(--border-strong)"
          strokeWidth="1"
        />
        <text
          x="28"
          y="60"
          fontSize="10"
          fill="var(--fg-muted)"
          fontFamily="var(--font-mono)"
        >
          BURST
        </text>
        <text x="28" y="80" fontSize="13" fill="var(--fg)" fontWeight="500">
          10 Requests
        </text>
        <text
          x="28"
          y="98"
          fontSize="11"
          fill="var(--fg-secondary)"
          fontFamily="var(--font-mono)"
        >
          stock = 5
        </text>
        <text
          x="28"
          y="118"
          fontSize="10"
          fill="var(--fg-muted)"
          fontFamily="var(--font-mono)"
        >
          + Idempotency-Key
        </text>
        <text
          x="28"
          y="134"
          fontSize="10"
          fill="var(--fg-muted)"
          fontFamily="var(--font-mono)"
        >
          + Clerk JWT
        </text>

        {/* Arrow 1 */}
        <line
          x1="134"
          y1="94"
          x2="168"
          y2="94"
          stroke="var(--fg-muted)"
          strokeWidth="1.25"
        />
        <polygon points="168,90 176,94 168,98" fill="var(--fg-muted)" />

        {/* Box 2: Redis Idempotency */}
        <rect
          x="176"
          y="38"
          width="136"
          height="112"
          rx="4"
          fill="var(--bg-elevated)"
          stroke="var(--accent)"
          strokeWidth="1.2"
        />
        <text
          x="188"
          y="60"
          fontSize="10"
          fill="var(--accent)"
          fontFamily="var(--font-mono)"
        >
          REDIS GUARD
        </text>
        <text x="188" y="80" fontSize="13" fill="var(--fg)" fontWeight="500">
          SET NX EX
        </text>
        <text
          x="188"
          y="100"
          fontSize="10.5"
          fill="var(--fg-secondary)"
          fontFamily="var(--font-mono)"
        >
          In-flight → 409
        </text>
        <text
          x="188"
          y="118"
          fontSize="10.5"
          fill="var(--fg-secondary)"
          fontFamily="var(--font-mono)"
        >
          Done (24h) → HIT
        </text>
        <text
          x="188"
          y="136"
          fontSize="10"
          fill="var(--status-ok)"
          fontFamily="var(--font-mono)"
        >
          5 retries → 1 order
        </text>

        {/* Arrow 2 */}
        <line
          x1="312"
          y1="94"
          x2="346"
          y2="94"
          stroke="var(--fg-muted)"
          strokeWidth="1.25"
        />
        <polygon points="346,90 354,94 346,98" fill="var(--fg-muted)" />

        {/* Box 3: PostgreSQL Transaction */}
        <rect
          x="354"
          y="24"
          width="156"
          height="140"
          rx="4"
          fill="var(--bg-elevated)"
          stroke="var(--border-strong)"
          strokeWidth="1.2"
        />
        <text
          x="366"
          y="46"
          fontSize="10"
          fill="var(--fg-muted)"
          fontFamily="var(--font-mono)"
        >
          POSTGRES ACID TX
        </text>
        <text x="366" y="66" fontSize="12.5" fill="var(--fg)" fontWeight="500">
          1. FOR UPDATE
        </text>
        <text
          x="366"
          y="82"
          fontSize="10"
          fill="var(--fg-secondary)"
          fontFamily="var(--font-mono)"
        >
          Lock Arena row
        </text>
        <text x="366" y="106" fontSize="12.5" fill="var(--fg)" fontWeight="500">
          2. SKIP LOCKED
        </text>
        <text
          x="366"
          y="122"
          fontSize="10"
          fill="var(--fg-secondary)"
          fontFamily="var(--font-mono)"
        >
          Debit wallet (paisa)
        </text>
        <text
          x="366"
          y="148"
          fontSize="10"
          fill="var(--fg-muted)"
          fontFamily="var(--font-mono)"
        >
          3. Order + Audit Ledger
        </text>

        {/* Arrow 3 */}
        <line
          x1="510"
          y1="72"
          x2="536"
          y2="72"
          stroke="var(--status-ok)"
          strokeWidth="1.25"
        />
        <polygon points="536,68 544,72 536,76" fill="var(--status-ok)" />
        <line
          x1="510"
          y1="122"
          x2="536"
          y2="122"
          stroke="var(--fg-muted)"
          strokeWidth="1.25"
        />
        <polygon points="536,118 544,122 536,126" fill="var(--fg-muted)" />

        {/* Outcome badges */}
        <rect
          x="544"
          y="50"
          width="80"
          height="42"
          rx="4"
          fill="var(--status-ok-bg)"
          stroke="var(--status-ok)"
          strokeWidth="0.9"
        />
        <text
          x="584"
          y="69"
          textAnchor="middle"
          fontSize="12"
          fill="var(--status-ok)"
          fontFamily="var(--font-mono)"
          fontWeight="600"
        >
          5 OK
        </text>
        <text
          x="584"
          y="83"
          textAnchor="middle"
          fontSize="9.5"
          fill="var(--status-ok)"
          fontFamily="var(--font-mono)"
        >
          BullMQ job
        </text>

        <rect
          x="544"
          y="102"
          width="80"
          height="42"
          rx="4"
          fill="var(--bg-elevated)"
          stroke="var(--border-strong)"
          strokeWidth="0.9"
        />
        <text
          x="584"
          y="121"
          textAnchor="middle"
          fontSize="11.5"
          fill="var(--fg)"
          fontFamily="var(--font-mono)"
          fontWeight="600"
        >
          5 Reject
        </text>
        <text
          x="584"
          y="135"
          textAnchor="middle"
          fontSize="9.5"
          fill="var(--fg-muted)"
          fontFamily="var(--font-mono)"
        >
          0 oversells
        </text>

        {/* Footer row */}
        <text
          x="16"
          y="210"
          fontSize="10.5"
          fill="var(--fg-muted)"
          fontFamily="var(--font-mono)"
        >
          ASYNC: BullMQ (3 attempts, exp. backoff)
        </text>
        <text
          x="354"
          y="210"
          fontSize="10.5"
          fill="var(--fg-muted)"
          fontFamily="var(--font-mono)"
        >
          AI TOOL: WHERE id=$1 AND &quot;ownerId&quot;=$2
        </text>
        <text
          x="16"
          y="230"
          fontSize="10"
          fill="var(--fg-muted)"
          fontFamily="var(--font-mono)"
        >
          TELEMETRY: Next.js 16 SSE stream (1s updates)
        </text>
      </svg>
      <figcaption className="text-fg-muted mt-3 font-mono text-[11px]">
        Fig 1. Request flow across Redis idempotency, row-locked PostgreSQL transaction,
        and BullMQ post-commit queue.
      </figcaption>
    </figure>
  );
}

export function SpecLensPreviewDiagram() {
  return (
    <figure className="border-border bg-bg-subtle rounded-md border p-4 sm:p-6">
      <svg
        viewBox="0 0 640 248"
        className="text-fg h-auto w-full"
        role="img"
        aria-labelledby="sl-preview-title sl-preview-desc"
      >
        <title id="sl-preview-title">
          SpecLens hybrid SQL retrieval and reranker evaluation regression
        </title>
        <desc id="sl-preview-desc">
          A single PostgreSQL query fuses top-30 dense pgvector HNSW results and top-30
          sparse tsvector GIN results via Reciprocal Rank Fusion (k=60), achieving
          Recall@5 of 1.00. Adding local CrossEncoder reranking lowered Recall@5 to 0.75
          and increased p50 latency by approximately 4.1 seconds.
        </desc>

        {/* Left: Query */}
        <rect
          x="16"
          y="58"
          width="94"
          height="78"
          rx="4"
          fill="var(--bg-elevated)"
          stroke="var(--border-strong)"
        />
        <text
          x="63"
          y="85"
          textAnchor="middle"
          fontSize="10"
          fill="var(--fg-muted)"
          fontFamily="var(--font-mono)"
        >
          QUERY
        </text>
        <text
          x="63"
          y="105"
          textAnchor="middle"
          fontSize="12"
          fill="var(--fg)"
          fontWeight="500"
        >
          psycopg v3
        </text>
        <text
          x="63"
          y="122"
          textAnchor="middle"
          fontSize="9.5"
          fill="var(--fg-muted)"
          fontFamily="var(--font-mono)"
        >
          1 SQL call
        </text>

        {/* Split arrows */}
        <path
          d="M 110 82 L 132 82 L 132 58 L 150 58"
          fill="none"
          stroke="var(--fg-muted)"
          strokeWidth="1.2"
        />
        <path
          d="M 110 112 L 132 112 L 132 136 L 150 136"
          fill="none"
          stroke="var(--fg-muted)"
          strokeWidth="1.2"
        />

        {/* Dense box */}
        <rect
          x="150"
          y="28"
          width="148"
          height="58"
          rx="4"
          fill="var(--bg-elevated)"
          stroke="var(--border-strong)"
        />
        <text
          x="162"
          y="48"
          fontSize="10"
          fill="var(--accent)"
          fontFamily="var(--font-mono)"
        >
          DENSE CTE (top 30)
        </text>
        <text x="162" y="68" fontSize="11.5" fill="var(--fg)" fontWeight="500">
          pgvector · HNSW (768d)
        </text>

        {/* Sparse box */}
        <rect
          x="150"
          y="108"
          width="148"
          height="58"
          rx="4"
          fill="var(--bg-elevated)"
          stroke="var(--border-strong)"
        />
        <text
          x="162"
          y="128"
          fontSize="10"
          fill="var(--fg-muted)"
          fontFamily="var(--font-mono)"
        >
          SPARSE CTE (top 30)
        </text>
        <text x="162" y="148" fontSize="11.5" fill="var(--fg)" fontWeight="500">
          tsvector · GIN
        </text>

        {/* Join arrows */}
        <path
          d="M 298 58 L 318 58 L 318 88 L 336 88"
          fill="none"
          stroke="var(--fg-muted)"
          strokeWidth="1.2"
        />
        <path
          d="M 298 136 L 318 136 L 318 106 L 336 106"
          fill="none"
          stroke="var(--fg-muted)"
          strokeWidth="1.2"
        />

        {/* RRF box */}
        <rect
          x="336"
          y="60"
          width="112"
          height="74"
          rx="4"
          fill="var(--bg-elevated)"
          stroke="var(--status-ok)"
          strokeWidth="1.2"
        />
        <text
          x="392"
          y="83"
          textAnchor="middle"
          fontSize="10"
          fill="var(--status-ok)"
          fontFamily="var(--font-mono)"
        >
          RRF (k=60)
        </text>
        <text
          x="392"
          y="102"
          textAnchor="middle"
          fontSize="12"
          fill="var(--fg)"
          fontWeight="500"
        >
          Recall@5: 1.00
        </text>
        <text
          x="392"
          y="119"
          textAnchor="middle"
          fontSize="10"
          fill="var(--fg-muted)"
          fontFamily="var(--font-mono)"
        >
          MRR 0.875 · 6.7s
        </text>

        {/* Measured comparison bars */}
        <line
          x1="16"
          y1="190"
          x2="624"
          y2="190"
          stroke="var(--border)"
          strokeDasharray="3 4"
        />

        <line
          x1="448"
          y1="97"
          x2="478"
          y2="97"
          stroke="var(--status-err)"
          strokeWidth="1.2"
          strokeDasharray="4 3"
        />
        <polygon points="478,93 486,97 478,101" fill="var(--status-err)" />

        {/* Rerank regression box */}
        <rect
          x="486"
          y="60"
          width="138"
          height="74"
          rx="4"
          fill="var(--status-err-bg)"
          stroke="var(--status-err)"
          strokeWidth="1"
        />
        <text
          x="555"
          y="83"
          textAnchor="middle"
          fontSize="10"
          fill="var(--status-err)"
          fontFamily="var(--font-mono)"
        >
          + CROSSENCODER
        </text>
        <text
          x="555"
          y="102"
          textAnchor="middle"
          fontSize="12"
          fill="var(--status-err)"
          fontWeight="600"
        >
          Recall@5: 0.75
        </text>
        <text
          x="555"
          y="119"
          textAnchor="middle"
          fontSize="10"
          fill="var(--status-err)"
          fontFamily="var(--font-mono)"
        >
          MRR 0.542 · +4.1s
        </text>

        {/* Bottom legend / baseline bars */}
        <text
          x="16"
          y="214"
          fontSize="10.5"
          fill="var(--fg-muted)"
          fontFamily="var(--font-mono)"
        >
          EVAL (n=8 answerable / 4 docs / 64 chunks):
        </text>
        <rect x="336" y="204" width="112" height="10" rx="2" fill="var(--status-ok)" />
        <text
          x="336"
          y="230"
          fontSize="9.5"
          fill="var(--fg-muted)"
          fontFamily="var(--font-mono)"
        >
          hybrid: 1.00
        </text>
        <rect x="486" y="204" width="84" height="10" rx="2" fill="var(--status-err)" />
        <rect
          x="570"
          y="204"
          width="28"
          height="10"
          rx="1"
          fill="var(--border-strong)"
          opacity="0.45"
        />
        <text
          x="486"
          y="230"
          fontSize="9.5"
          fill="var(--status-err)"
          fontFamily="var(--font-mono)"
        >
          hybrid_rerank: 0.75 (−0.25)
        </text>
      </svg>
      <figcaption className="text-fg-muted mt-3 font-mono text-[11px]">
        Fig 2. Single-query SQL RRF baseline vs. measured local CrossEncoder reranking
        regression (baseline.csv).
      </figcaption>
    </figure>
  );
}

