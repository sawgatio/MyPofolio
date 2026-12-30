import { Container } from "@/components/ui/Container";

const principles = [
  {
    index: "01",
    label: "Database invariants",
    note: "Enforce stock limits, balance bounds, and tenant ownership inside PostgreSQL so correctness survives application bugs and prompt wording.",
  },
  {
    index: "02",
    label: "Concurrency & retries",
    note: "Model concurrent bursts and dropped network requests explicitly with row locks, idempotency keys, and repeatable failure tests.",
  },
  {
    index: "03",
    label: "Retrieval evaluation",
    note: "Measure search pipelines with Recall@5, MRR, and latency before keeping extra components like rerankers.",
  },
];

export function HomeIntroduction() {
  return (
    <section className="border-border border-b">
      <Container className="py-16 sm:py-24">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.85fr_1.45fr] lg:gap-16">
          <div>
            <p className="text-fg-muted font-mono text-xs tracking-wider uppercase">
              <span className="text-accent mr-2 tabular-nums">01</span>
              Introduction
            </p>
            <h2 className="font-display text-fg mt-3 text-3xl leading-[1.12] tracking-[-0.015em] sm:text-4xl">
              Reliability starts at the failure boundary.
            </h2>
          </div>

          <div className="space-y-8">
            <div className="text-fg-secondary max-w-[65ch] space-y-4 text-base leading-[1.7] sm:text-lg">
              <p>
                Most software works cleanly on the happy path with one user and a fast
                network. I focus on what happens next: two requests reading the same
                inventory row, a mobile client retrying a timed-out checkout, a
                background job failing mid-flight, or a retrieval step degrading
                accuracy while adding seconds of latency.
              </p>
              <p>
                As an early-career developer, I learn by building small, reproducible
                systems that show the failure mode right beside the fix—measuring
                outcomes rather than assuming an approach helped.
              </p>
            </div>

            <dl className="border-border grid grid-cols-1 gap-6 border-t pt-6 sm:grid-cols-3">
              {principles.map((item) => (
                <div key={item.index} className="space-y-2">
                  <dt className="flex items-baseline gap-2">
                    <span className="text-accent font-mono text-[11px] tabular-nums">
                      {item.index}
                    </span>
                    <span className="text-fg text-sm font-medium">{item.label}</span>
                  </dt>
                  <dd className="text-fg-secondary text-sm leading-relaxed">
                    {item.note}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </Container>
    </section>
  );
}
