import { ArrowUpRight } from "lucide-react";
import {
  CaseStudySection,
  CaseStudyShell,
  CodeBlock,
  type CaseStudyTocItem,
} from "@/components/projects/CaseStudyLayout";
import {
  LastWriteArchitectureDiagram,
  LastWriteSequenceDiagram,
} from "@/components/projects/LastWriteDiagrams";
import { Badge } from "@/components/ui/Badge";
import { GitHubIcon } from "@/components/ui/BrandIcons";
import { buttonClasses } from "@/components/ui/Button";
import { JsonLd } from "@/components/ui/JsonLd";
import { getProjectBySlug } from "@/config/projects";
import { siteConfig } from "@/config/site";
import { buildBreadcrumbJsonLd, buildTechArticleJsonLd } from "@/lib/json-ld";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = buildPageMetadata({
  title: siteConfig.seo.lastWrite.title,
  description: siteConfig.seo.lastWrite.description,
  path: "/work/last-write",
  type: "article",
});

const toc: CaseStudyTocItem[] = [
  { id: "overview", label: "Overview" },
  { id: "problem", label: "Problem" },
  { id: "naive", label: "Naive implementation" },
  { id: "why-it-fails", label: "Why it fails" },
  { id: "architecture", label: "Architecture" },
  { id: "transaction-design", label: "Transaction design" },
  { id: "idempotency", label: "Idempotency" },
  { id: "background-jobs", label: "Background jobs" },
  { id: "ai-boundaries", label: "AI & auth boundaries" },
  { id: "failure-testing", label: "Failure testing" },
  { id: "trade-offs", label: "Trade-offs" },
  { id: "unverified", label: "What I could not verify" },
  { id: "lessons", label: "Lessons" },
  { id: "technologies", label: "Technologies" },
  { id: "links", label: "Links" },
];

export default function LastWritePage() {
  const project = getProjectBySlug("last-write")!;
  const speclens = getProjectBySlug("speclens")!;

  return (
    <>
      <JsonLd
        data={[
          buildTechArticleJsonLd({
            title: siteConfig.seo.lastWrite.title,
            description: siteConfig.seo.lastWrite.description,
            path: "/work/last-write",
            keywords: [
              "PostgreSQL",
              "SELECT FOR UPDATE",
              "SKIP LOCKED",
              "Redis idempotency",
              "BullMQ",
              "Gemini function calling",
              "concurrency control",
            ],
            codeRepository: project.repoUrl,
          }),
          buildBreadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Work", path: "/work" },
            { name: "Last-Write", path: "/work/last-write" },
          ]),
        ]}
      />

      <CaseStudyShell
        project={project}
        toc={toc}
        nextProject={{
          name: speclens.name,
          slug: speclens.slug,
          tagline: speclens.tagline,
        }}
      >
        <CaseStudySection id="overview" index="01" title="Overview">
          <p>
            <strong>Last-Write</strong> is a multi-tenant flash-sale transaction engine
            and AI refund triage copilot designed to put common backend concurrency bugs
            directly beside their fixes. Each signed-in user receives an isolated{" "}
            <code className="text-fg font-mono text-sm">Arena</code> sandbox with
            configurable stock, price (stored as integer paisa), and virtual buyer
            wallets, monitored through a live Server-Sent Events dashboard.
          </p>
          <p>
            Instead of describing race conditions abstractly, the application exposes
            both an intentionally unlocked checkout endpoint (
            <code className="text-fg font-mono text-sm">POST /api/checkout/naive</code>)
            and a locked, idempotent counterpart (
            <code className="text-fg font-mono text-sm">POST /api/checkout/atomic</code>
            ) so burst behavior can be observed side by side.
          </p>
        </CaseStudySection>

        <CaseStudySection id="problem" index="02" title="Problem">
          <p>
            Typical CRUD checkout code works reliably when requests arrive one at a
            time. Under real flash-sale conditions and multi-tenant AI tooling, five
            failure modes show up quickly:
          </p>
          <ul className="marker:text-accent list-disc space-y-2 pl-5">
            <li>
              <strong>Overselling (TOCTOU race):</strong> concurrent buyers read the
              same stock count before any decrement commits.
            </li>
            <li>
              <strong>Duplicate charges on retry:</strong> clients retry timed-out
              requests and create multiple orders for one intent.
            </li>
            <li>
              <strong>Request-path blocking:</strong> running post-order notifications
              synchronously ties up HTTP workers and database connections.
            </li>
            <li>
              <strong>Floating-point money drift:</strong> multiplying decimal rupee
              prices risks rounding errors across ledgers.
            </li>
            <li>
              <strong>Cross-tenant AI actions:</strong> relying on prompt text to
              prevent one user from refunding another user&apos;s order leaves
              authorization fragile.
            </li>
          </ul>
        </CaseStudySection>

        <CaseStudySection id="naive" index="03" title="Naive implementation">
          <p>
            In{" "}
            <code className="text-fg font-mono text-sm">
              src/services/naive-checkout.service.ts
            </code>
            , checkout performs a plain read, checks inventory in application memory,
            finds a buyer with sufficient funds, and runs four independent Prisma writes
            with no transaction or row lock:
          </p>
          <CodeBlock
            label="src/services/naive-checkout.service.ts (simplified excerpt)"
            code={`// 1. Read Arena WITHOUT a lock (TOCTOU window)
const arena = await getOrCreateUserArena(input.ownerId);
if (arena.stock < input.quantity) {
  throw new Error("Insufficient stock (Sold Out)");
}

// 2. Pick a funded virtual buyer WITHOUT a lock
const buyer = await prisma.user.findFirst({
  where: { ownerId: input.ownerId, isVirtual: true, walletBalance: { gte: totalAmount } },
});

// 3. Independent non-transactional writes
await prisma.user.update({ where: { id: buyer.id }, data: { walletBalance: { decrement: totalAmount } } });
await prisma.arena.update({ where: { id: arena.id }, data: { stock: { decrement: input.quantity } } });
await prisma.order.create({ /* ... */ });
await prisma.walletTransaction.create({ /* ... */ });`}
          />
        </CaseStudySection>

        <CaseStudySection id="why-it-fails" index="04" title="Why it fails">
          <p>
            Every <code className="text-fg font-mono text-sm">await</code> introduces an
            async I/O gap between checking state and mutating it. When ten requests
            arrive simultaneously for five items, multiple handlers pass the{" "}
            <code className="text-fg font-mono text-sm">
              arena.stock &lt; input.quantity
            </code>{" "}
            guard before any decrement lands. Even worse, because the writes are not
            wrapped in a single database transaction, a failure after debiting the
            wallet can leave inventory, orders, and the audit ledger inconsistent.
          </p>
          <LastWriteSequenceDiagram />
        </CaseStudySection>

        <CaseStudySection id="architecture" index="05" title="Architecture">
          <p>
            The backend runs Express + TypeScript inside Docker, backed by Neon
            PostgreSQL (Prisma ORM), Upstash Redis 7, and a BullMQ worker. A Next.js 16
            App Router dashboard deployed on Vercel streams telemetry every second
            through a same-origin SSE proxy (
            <code className="text-fg font-mono text-sm">/api/telemetry/stream</code>)
            that attaches the Clerk Bearer JWT server-side.
          </p>
          <LastWriteArchitectureDiagram />
        </CaseStudySection>

        <CaseStudySection id="transaction-design" index="06" title="Transaction design">
          <p>
            <code className="text-fg font-mono text-sm">
              src/services/atomic-checkout.service.ts
            </code>{" "}
            wraps the entire checkout inside{" "}
            <code className="text-fg font-mono text-sm">prisma.$transaction</code> with
            explicit pessimistic locking:
          </p>
          <ul className="marker:text-accent list-disc space-y-2 pl-5">
            <li>
              <strong>Inventory lock:</strong>{" "}
              <code className="text-fg font-mono text-sm">
                SELECT id, stock, &quot;pricePaisa&quot; FROM &quot;Arena&quot; WHERE
                &quot;ownerId&quot; = $1 FOR UPDATE
              </code>{" "}
              serializes concurrent requests for the same tenant&apos;s stock.
            </li>
            <li>
              <strong>Non-blocking buyer selection:</strong> choosing a virtual buyer
              uses{" "}
              <code className="text-fg font-mono text-sm">FOR UPDATE SKIP LOCKED</code>{" "}
              inside an atomic{" "}
              <code className="text-fg font-mono text-sm">UPDATE &quot;User&quot;</code>{" "}
              statement so parallel checkouts do not contend on the exact same buyer
              row.
            </li>
            <li>
              <strong>Integer paisa accounting:</strong>{" "}
              <code className="text-fg font-mono text-sm">
                src/utils/money.ts (parseRupeesToPaisa)
              </code>{" "}
              parses decimal strings into integer paisa with regex validation and zero
              floating-point multiplication.
            </li>
            <li>
              <strong>Immutable audit entry:</strong> creates the{" "}
              <code className="text-fg font-mono text-sm">Order</code> and{" "}
              <code className="text-fg font-mono text-sm">WalletTransaction</code> debit
              entry inside the same commit boundary.
            </li>
          </ul>
          <CodeBlock
            label="src/services/atomic-checkout.service.ts (core locking excerpt)"
            code={`const arenas = await tx.$queryRaw<Array<{ id: number; stock: number; pricePaisa: number }>>\`
  SELECT id, stock, "pricePaisa" FROM "Arena"
  WHERE "ownerId" = \${input.ownerId}
  FOR UPDATE
\`;

const updatedUsers = await tx.$queryRaw<Array<{ id: number; walletBalance: number }>>\`
  UPDATE "User"
  SET "walletBalance" = "walletBalance" - \${totalAmount}
  WHERE id = (
    SELECT id FROM "User"
    WHERE "ownerId" = \${input.ownerId} AND "isVirtual" = true AND "walletBalance" >= \${totalAmount}
    LIMIT 1
    FOR UPDATE SKIP LOCKED
  )
  RETURNING id, "walletBalance"
\`;`}
          />
        </CaseStudySection>

        <CaseStudySection id="idempotency" index="07" title="Idempotency">
          <p>
            Retry safety lives in{" "}
            <code className="text-fg font-mono text-sm">
              src/middlewares/idempotency.middleware.ts
            </code>
            . When a request supplies an{" "}
            <code className="text-fg font-mono text-sm">Idempotency-Key</code> header,
            Redis attempts an atomic{" "}
            <code className="text-fg font-mono text-sm">
              SET idempotency:&lt;key&gt; IN_PROGRESS EX 60 NX
            </code>
            .
          </p>
          <ul className="marker:text-accent list-disc space-y-2 pl-5">
            <li>
              Concurrent duplicate while in-flight receives{" "}
              <code className="text-fg font-mono text-sm">HTTP 409 Conflict</code>.
            </li>
            <li>
              On a <code className="text-fg font-mono text-sm">2xx</code> response, the
              wrapped <code className="text-fg font-mono text-sm">res.json</code> caches
              the status and payload for 24 hours (
              <code className="text-fg font-mono text-sm">EX 86400</code>). Replays
              return the cached receipt with{" "}
              <code className="text-fg font-mono text-sm">X-Cache-Lookup: HIT</code>.
            </li>
            <li>
              Non-2xx responses delete the in-flight key so callers can safely retry
              transient failures.
            </li>
          </ul>
        </CaseStudySection>

        <CaseStudySection id="background-jobs" index="08" title="Background jobs">
          <p>
            After the PostgreSQL transaction commits, checkout enqueues an{" "}
            <code className="text-fg font-mono text-sm">order.completed</code> job on
            BullMQ&apos;s{" "}
            <code className="text-fg font-mono text-sm">order-processing-queue</code> (
            <code className="text-fg font-mono text-sm">src/queues/order.queue.ts</code>
            ): 3 attempts, exponential backoff starting at 1,000 ms, retaining completed
            jobs up to 100 and keeping failed jobs (
            <code className="text-fg font-mono text-sm">removeOnFail: false</code>). The
            worker (<code className="text-fg font-mono text-sm">concurrency: 5</code>)
            logs a dead-letter alert when{" "}
            <code className="text-fg font-mono text-sm">
              attemptsMade &gt;= attempts
            </code>
            .
          </p>
        </CaseStudySection>

        <CaseStudySection id="ai-boundaries" index="09" title="AI & auth boundaries">
          <p>
            The AI refund copilot (
            <code className="text-fg font-mono text-sm">
              src/services/ai-copilot.service.ts
            </code>
            ) uses Gemini function calling with two deterministic tools:{" "}
            <code className="text-fg font-mono text-sm">diagnoseOrderState</code> and{" "}
            <code className="text-fg font-mono text-sm">executeAtomicRefund</code>. The
            LLM never supplies{" "}
            <code className="text-fg font-mono text-sm">ownerId</code>; the server
            injects the authenticated tenant ID directly into SQL:
          </p>
          <CodeBlock
            label="src/services/ai-copilot.service.ts (refund ownership guard)"
            code={`SELECT id, "userId", "arenaId", quantity, "totalAmount", status
FROM "Order"
WHERE id = \${input.orderId} AND "ownerId" = \${input.ownerId}
FOR UPDATE`}
          />
          <p>
            Prompt wording cannot bypass this check because ownership is enforced by the
            PostgreSQL query itself, and refunds reject already{" "}
            <code className="text-fg font-mono text-sm">CANCELLED</code> orders to
            prevent double refunds. Repeat non-account queries (prompts not mentioning
            keywords like <em>order</em>, <em>refund</em>, <em>wallet</em>, or{" "}
            <em>stock</em>) hit a SHA-256 Redis lookaside cache with 24-hour TTL.
          </p>
        </CaseStudySection>

        <CaseStudySection id="failure-testing" index="10" title="Failure testing">
          <div className="border-border overflow-x-auto rounded-md border">
            <table className="w-full text-left text-sm">
              <thead className="border-border bg-bg-subtle border-b font-mono text-xs uppercase">
                <tr>
                  <th className="px-4 py-3 font-medium">Scenario</th>
                  <th className="px-4 py-3 font-medium">Input</th>
                  <th className="px-4 py-3 font-medium">Reported outcome</th>
                </tr>
              </thead>
              <tbody className="divide-border divide-y">
                <tr>
                  <td className="text-fg px-4 py-3 font-medium">Atomic checkout</td>
                  <td className="px-4 py-3 font-mono text-xs">
                    10 simultaneous requests, 5 stock
                  </td>
                  <td className="text-status-ok px-4 py-3 font-mono text-xs">
                    5 orders, 5 clean rejections, 0 oversells
                  </td>
                </tr>
                <tr>
                  <td className="text-fg px-4 py-3 font-medium">Idempotent retry</td>
                  <td className="px-4 py-3 font-mono text-xs">
                    5 simultaneous retries, same key
                  </td>
                  <td className="text-status-ok px-4 py-3 font-mono text-xs">
                    1 order created, duplicates handled
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-fg-muted text-sm">
            Outcome figures above match the project brief&apos;s recorded tests; see{" "}
            <a href="#unverified" className="editorial-link text-fg">
              What I could not verify
            </a>{" "}
            for script-drift notes observed when inspecting current{" "}
            <code className="font-mono text-xs">main</code>.
          </p>
        </CaseStudySection>

        <CaseStudySection id="trade-offs" index="11" title="Trade-offs">
          <ul className="marker:text-accent list-disc space-y-2 pl-5">
            <li>
              <strong>Pessimistic locks vs. throughput:</strong>{" "}
              <code className="text-fg font-mono text-sm">FOR UPDATE</code> on the{" "}
              <code className="text-fg font-mono text-sm">Arena</code> row serializes
              purchases per tenant, trading peak write parallelism for simple,
              deterministic correctness.
            </li>
            <li>
              <strong>Redis dependency on the write path:</strong> putting idempotency
              in front of checkout adds a network hop to Redis and requires clear
              failure behavior if Redis is unavailable.
            </li>
            <li>
              <strong>Post-commit queue enqueue:</strong> calling{" "}
              <code className="text-fg font-mono text-sm">orderQueue.add</code> outside
              the DB transaction keeps locks short, at the cost of a small crash window
              between DB commit and job enqueue (no transactional outbox yet).
            </li>
          </ul>
        </CaseStudySection>

        <CaseStudySection id="unverified" index="12" title="What I could not verify">
          <div className="border-border bg-bg-subtle space-y-3 rounded-md border border-l-2 border-l-[var(--accent)] p-5 text-sm">
            <p className="text-fg font-medium">
              Honest notes from auditing the live repository (
              <code className="font-mono text-xs">sawgatio/Last-Write</code> main):
            </p>
            <ul className="marker:text-accent list-disc space-y-2 pl-5">
              <li>
                <strong>SQL CHECK constraints:</strong>{" "}
                <code className="text-fg font-mono text-xs">prisma/</code> contains{" "}
                <code className="text-fg font-mono text-xs">schema.prisma</code> without
                checked-in SQL migration files, so{" "}
                <code className="text-fg font-mono text-xs">CHECK (stock &gt;= 0)</code>{" "}
                and{" "}
                <code className="text-fg font-mono text-xs">
                  CHECK (&quot;walletBalance&quot; &gt;= 0)
                </code>{" "}
                documented in the README could not be verified directly in repo SQL.
              </li>
              <li>
                <strong>Queue payload bug:</strong> line 88 of{" "}
                <code className="text-fg font-mono text-xs">
                  src/services/atomic-checkout.service.ts
                </code>{" "}
                passes{" "}
                <code className="text-fg font-mono text-xs">
                  totalAmount: result.orderId
                </code>{" "}
                instead of{" "}
                <code className="text-fg font-mono text-xs">result.totalAmount</code>.
              </li>
              <li>
                <strong>Benchmark script drift:</strong>{" "}
                <code className="text-fg font-mono text-xs">
                  scripts/bench-atomic.ts
                </code>{" "}
                and{" "}
                <code className="text-fg font-mono text-xs">
                  scripts/bench-idempotency.ts
                </code>{" "}
                still target an earlier single-tenant{" "}
                <code className="text-fg font-mono text-xs">userId</code> /{" "}
                <code className="text-fg font-mono text-xs">Product</code> signature
                rather than the current{" "}
                <code className="text-fg font-mono text-xs">ownerId</code> /{" "}
                <code className="text-fg font-mono text-xs">Arena</code> service; I did
                not re-run the burst tests against the live Neon/Upstash deployment.
              </li>
              <li>
                <strong>Idempotency key scoping:</strong>{" "}
                <code className="text-fg font-mono text-xs">
                  idempotency.middleware.ts
                </code>{" "}
                keys globally by{" "}
                <code className="text-fg font-mono text-xs">
                  idempotency:&lt;key&gt;
                </code>{" "}
                without prefixing{" "}
                <code className="text-fg font-mono text-xs">ownerId</code>, and does not{" "}
                <code className="text-fg font-mono text-xs">await</code> the
                post-response{" "}
                <code className="text-fg font-mono text-xs">redis.set</code> /{" "}
                <code className="text-fg font-mono text-xs">redis.del</code> calls.
              </li>
            </ul>
          </div>
        </CaseStudySection>

        <CaseStudySection id="lessons" index="13" title="Lessons">
          <ul className="marker:text-accent list-disc space-y-2 pl-5">
            <li>
              Keep money in integer minor units from the edge parser all the way to the
              ledger table.
            </li>
            <li>
              Enforce authorization and ownership in SQL predicates—never rely on LLM
              instructions or client-supplied user IDs.
            </li>
            <li>
              Update benchmark scripts alongside schema refactors so tests remain
              reproducible after architectural changes.
            </li>
          </ul>
        </CaseStudySection>

        <CaseStudySection id="technologies" index="14" title="Technologies">
          <div className="flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <Badge key={tech}>{tech}</Badge>
            ))}
            <Badge>Clerk JWT + RBAC</Badge>
            <Badge>Zod</Badge>
            <Badge>Docker</Badge>
          </div>
        </CaseStudySection>

        <CaseStudySection id="links" index="15" title="Links">
          <div className="flex flex-wrap gap-3">
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonClasses({ variant: "primary", size: "md" })}
            >
              <GitHubIcon className="h-4 w-4" />
              sawgatio/Last-Write
            </a>
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonClasses({ variant: "secondary", size: "md" })}
              >
                Live demo (last-write.vercel.app)
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            )}
          </div>
        </CaseStudySection>
      </CaseStudyShell>
    </>
  );
}
