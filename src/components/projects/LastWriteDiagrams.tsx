export function LastWriteArchitectureDiagram() {
  return (
    <figure className="border-border bg-bg-subtle max-w-none rounded-md border p-4 sm:p-6">
      <svg
        viewBox="0 0 720 300"
        className="text-fg h-auto w-full"
        role="img"
        aria-labelledby="lw-arch-title lw-arch-desc"
      >
        <title id="lw-arch-title">Last-Write system architecture</title>
        <desc id="lw-arch-desc">
          A Next.js 16 frontend communicates with a Dockerized Express API and BullMQ
          worker. Clerk JWT guards multi-tenant Arena routes. Redis handles idempotency
          keys, SHA-256 AI prompt caching, and BullMQ queues. PostgreSQL stores Users,
          Arenas, Orders, and WalletTransaction ledger entries. A same-origin SSE proxy
          pushes telemetry every 1 second.
        </desc>

        {/* Client layer */}
        <rect
          x="20"
          y="20"
          width="680"
          height="64"
          rx="4"
          fill="var(--bg-elevated)"
          stroke="var(--border-strong)"
        />
        <text
          x="36"
          y="42"
          fontSize="10"
          fill="var(--accent)"
          fontFamily="var(--font-mono)"
        >
          CLIENT / VERCEL
        </text>
        <text x="36" y="64" fontSize="13.5" fill="var(--fg)" fontWeight="500">
          Next.js 16 App Router Dashboard · Chaos Arena · AI Copilot HUD · SSE Proxy
          (/api/telemetry/stream, 1s)
        </text>

        {/* Arrows down */}
        <line
          x1="210"
          y1="84"
          x2="210"
          y2="112"
          stroke="var(--fg-muted)"
          strokeWidth="1.2"
        />
        <polygon points="206,112 210,120 214,112" fill="var(--fg-muted)" />
        <text
          x="220"
          y="105"
          fontSize="10"
          fill="var(--fg-muted)"
          fontFamily="var(--font-mono)"
        >
          HTTPS + Bearer JWT + Idempotency-Key
        </text>

        {/* API layer */}
        <rect
          x="20"
          y="120"
          width="430"
          height="84"
          rx="4"
          fill="var(--bg-elevated)"
          stroke="var(--border-strong)"
        />
        <text
          x="36"
          y="142"
          fontSize="10"
          fill="var(--accent)"
          fontFamily="var(--font-mono)"
        >
          API / EXPRESS + TYPESCRIPT
        </text>
        <text x="36" y="164" fontSize="12.5" fill="var(--fg)" fontWeight="500">
          1. Clerk JWT &amp; RBAC Guard → ownerId scope
        </text>
        <text
          x="36"
          y="184"
          fontSize="11"
          fill="var(--fg-secondary)"
          fontFamily="var(--font-mono)"
        >
          2. Idempotency middleware · 3. Naive vs Atomic · 4. AI Copilot
        </text>

        {/* Gemini side box */}
        <rect
          x="474"
          y="120"
          width="226"
          height="84"
          rx="4"
          fill="var(--bg-elevated)"
          stroke="var(--border-strong)"
        />
        <text
          x="490"
          y="142"
          fontSize="10"
          fill="var(--fg-muted)"
          fontFamily="var(--font-mono)"
        >
          EXTERNAL AI
        </text>
        <text x="490" y="164" fontSize="13" fill="var(--fg)" fontWeight="500">
          Gemini Function Calling
        </text>
        <text
          x="490"
          y="184"
          fontSize="10.5"
          fill="var(--fg-secondary)"
          fontFamily="var(--font-mono)"
        >
          diagnose / atomicRefund
        </text>
        <line
          x1="450"
          y1="162"
          x2="474"
          y2="162"
          stroke="var(--fg-muted)"
          strokeWidth="1.2"
        />

        {/* Data layer */}
        <line
          x1="150"
          y1="204"
          x2="150"
          y2="226"
          stroke="var(--fg-muted)"
          strokeWidth="1.2"
        />
        <line
          x1="340"
          y1="204"
          x2="340"
          y2="226"
          stroke="var(--fg-muted)"
          strokeWidth="1.2"
        />

        <rect
          x="20"
          y="226"
          width="240"
          height="58"
          rx="4"
          fill="var(--bg-elevated)"
          stroke="var(--status-ok)"
        />
        <text
          x="36"
          y="246"
          fontSize="10"
          fill="var(--status-ok)"
          fontFamily="var(--font-mono)"
        >
          POSTGRESQL (NEON + PRISMA)
        </text>
        <text x="36" y="266" fontSize="11.5" fill="var(--fg)">
          User · Arena · Order · WalletTx
        </text>

        <rect
          x="280"
          y="226"
          width="210"
          height="58"
          rx="4"
          fill="var(--bg-elevated)"
          stroke="var(--accent)"
        />
        <text
          x="296"
          y="246"
          fontSize="10"
          fill="var(--accent)"
          fontFamily="var(--font-mono)"
        >
          REDIS 7 (UPSTASH)
        </text>
        <text x="296" y="266" fontSize="11.5" fill="var(--fg)">
          Idempotency · AI SHA-256 cache
        </text>

        <rect
          x="510"
          y="226"
          width="190"
          height="58"
          rx="4"
          fill="var(--bg-elevated)"
          stroke="var(--border-strong)"
        />
        <text
          x="526"
          y="246"
          fontSize="10"
          fill="var(--fg-muted)"
          fontFamily="var(--font-mono)"
        >
          BULLMQ WORKER
        </text>
        <text x="526" y="266" fontSize="11.5" fill="var(--fg)">
          3x exp. backoff · fail log
        </text>
        <line
          x1="490"
          y1="255"
          x2="510"
          y2="255"
          stroke="var(--fg-muted)"
          strokeWidth="1.2"
        />
      </svg>
      <figcaption className="text-fg-muted mt-3 font-mono text-[11px]">
        Architecture overview derived directly from sawgatio/Last-Write source tree.
      </figcaption>
    </figure>
  );
}

export function LastWriteSequenceDiagram() {
  return (
    <figure className="border-border bg-bg-subtle max-w-none rounded-md border p-4 sm:p-6">
      <svg
        viewBox="0 0 720 330"
        className="text-fg h-auto w-full"
        role="img"
        aria-labelledby="lw-seq-title lw-seq-desc"
      >
        <title id="lw-seq-title">
          Naive TOCTOU race vs atomic FOR UPDATE checkout sequence
        </title>
        <desc id="lw-seq-desc">
          Side-by-side sequence diagram. Left: two concurrent requests in the naive flow
          both read stock equal to 1 before either writes, causing two completed orders
          and negative stock. Right: two concurrent requests in the atomic flow acquire
          Redis idempotency and serialize on SELECT FOR UPDATE; request B waits,
          observes stock equal to 0, and fails cleanly with Insufficient stock.
        </desc>

        {/* Left panel: Naive */}
        <rect
          x="16"
          y="16"
          width="330"
          height="298"
          rx="4"
          fill="var(--status-err-bg)"
          stroke="var(--status-err)"
          strokeWidth="0.9"
        />
        <text
          x="32"
          y="40"
          fontSize="11"
          fill="var(--status-err)"
          fontFamily="var(--font-mono)"
          fontWeight="600"
        >
          NAIVE READ-THEN-WRITE (BROKEN)
        </text>

        <text
          x="70"
          y="68"
          textAnchor="middle"
          fontSize="10"
          fill="var(--fg-muted)"
          fontFamily="var(--font-mono)"
        >
          Req A
        </text>
        <text
          x="180"
          y="68"
          textAnchor="middle"
          fontSize="10"
          fill="var(--fg-muted)"
          fontFamily="var(--font-mono)"
        >
          Postgres
        </text>
        <text
          x="290"
          y="68"
          textAnchor="middle"
          fontSize="10"
          fill="var(--fg-muted)"
          fontFamily="var(--font-mono)"
        >
          Req B
        </text>
        <line x1="70" y1="76" x2="70" y2="290" stroke="var(--border-strong)" />
        <line x1="180" y1="76" x2="180" y2="290" stroke="var(--border-strong)" />
        <line x1="290" y1="76" x2="290" y2="290" stroke="var(--border-strong)" />

        <line x1="70" y1="106" x2="180" y2="106" stroke="var(--fg)" strokeWidth="1.2" />
        <text
          x="125"
          y="99"
          textAnchor="middle"
          fontSize="9.5"
          fill="var(--fg)"
          fontFamily="var(--font-mono)"
        >
          read stock → 1
        </text>

        <line
          x1="290"
          y1="138"
          x2="180"
          y2="138"
          stroke="var(--fg)"
          strokeWidth="1.2"
        />
        <text
          x="235"
          y="131"
          textAnchor="middle"
          fontSize="9.5"
          fill="var(--fg)"
          fontFamily="var(--font-mono)"
        >
          read stock → 1
        </text>

        <line
          x1="70"
          y1="190"
          x2="180"
          y2="190"
          stroke="var(--status-err)"
          strokeWidth="1.3"
        />
        <text
          x="125"
          y="183"
          textAnchor="middle"
          fontSize="9.5"
          fill="var(--status-err)"
          fontFamily="var(--font-mono)"
        >
          decrement (→ 0)
        </text>

        <line
          x1="290"
          y1="226"
          x2="180"
          y2="226"
          stroke="var(--status-err)"
          strokeWidth="1.3"
        />
        <text
          x="235"
          y="219"
          textAnchor="middle"
          fontSize="9.5"
          fill="var(--status-err)"
          fontFamily="var(--font-mono)"
        >
          decrement (→ -1)
        </text>

        <rect
          x="42"
          y="252"
          width="278"
          height="32"
          rx="3"
          fill="var(--bg-elevated)"
          stroke="var(--status-err)"
        />
        <text
          x="181"
          y="272"
          textAnchor="middle"
          fontSize="10.5"
          fill="var(--status-err)"
          fontFamily="var(--font-mono)"
          fontWeight="600"
        >
          RESULT: 2 orders created · stock = -1
        </text>

        {/* Right panel: Atomic */}
        <rect
          x="374"
          y="16"
          width="330"
          height="298"
          rx="4"
          fill="var(--status-ok-bg)"
          stroke="var(--status-ok)"
          strokeWidth="0.9"
        />
        <text
          x="390"
          y="40"
          fontSize="11"
          fill="var(--status-ok)"
          fontFamily="var(--font-mono)"
          fontWeight="600"
        >
          ATOMIC FOR UPDATE (FIXED)
        </text>

        <text
          x="428"
          y="68"
          textAnchor="middle"
          fontSize="10"
          fill="var(--fg-muted)"
          fontFamily="var(--font-mono)"
        >
          Req A
        </text>
        <text
          x="538"
          y="68"
          textAnchor="middle"
          fontSize="10"
          fill="var(--fg-muted)"
          fontFamily="var(--font-mono)"
        >
          Postgres
        </text>
        <text
          x="648"
          y="68"
          textAnchor="middle"
          fontSize="10"
          fill="var(--fg-muted)"
          fontFamily="var(--font-mono)"
        >
          Req B
        </text>
        <line x1="428" y1="76" x2="428" y2="290" stroke="var(--border-strong)" />
        <line x1="538" y1="76" x2="538" y2="290" stroke="var(--border-strong)" />
        <line x1="648" y1="76" x2="648" y2="290" stroke="var(--border-strong)" />

        <line
          x1="428"
          y1="106"
          x2="538"
          y2="106"
          stroke="var(--status-ok)"
          strokeWidth="1.3"
        />
        <text
          x="483"
          y="99"
          textAnchor="middle"
          fontSize="9.5"
          fill="var(--status-ok)"
          fontFamily="var(--font-mono)"
        >
          FOR UPDATE lock
        </text>

        <line
          x1="648"
          y1="138"
          x2="538"
          y2="138"
          stroke="var(--fg-muted)"
          strokeDasharray="3 3"
          strokeWidth="1.2"
        />
        <text
          x="593"
          y="131"
          textAnchor="middle"
          fontSize="9.5"
          fill="var(--fg-muted)"
          fontFamily="var(--font-mono)"
        >
          blocks on row lock
        </text>

        <line
          x1="428"
          y1="186"
          x2="538"
          y2="186"
          stroke="var(--status-ok)"
          strokeWidth="1.3"
        />
        <text
          x="483"
          y="179"
          textAnchor="middle"
          fontSize="9.5"
          fill="var(--status-ok)"
          fontFamily="var(--font-mono)"
        >
          commit (stock → 0)
        </text>

        <line
          x1="538"
          y1="224"
          x2="648"
          y2="224"
          stroke="var(--fg-muted)"
          strokeWidth="1.2"
        />
        <text
          x="593"
          y="217"
          textAnchor="middle"
          fontSize="9.5"
          fill="var(--fg)"
          fontFamily="var(--font-mono)"
        >
          reads 0 → reject
        </text>

        <rect
          x="400"
          y="252"
          width="278"
          height="32"
          rx="3"
          fill="var(--bg-elevated)"
          stroke="var(--status-ok)"
        />
        <text
          x="539"
          y="272"
          textAnchor="middle"
          fontSize="10.5"
          fill="var(--status-ok)"
          fontFamily="var(--font-mono)"
          fontWeight="600"
        >
          RESULT: 1 order created · 1 clean reject
        </text>
      </svg>
      <figcaption className="text-fg-muted mt-3 font-mono text-[11px]">
        Comparison of TOCTOU interleaving in naive-checkout.service.ts versus serialized
        locking in atomic-checkout.service.ts.
      </figcaption>
    </figure>
  );
}
