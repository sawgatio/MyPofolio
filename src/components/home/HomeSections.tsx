import { ArrowUpRight, Mail } from "lucide-react";
import Link from "next/link";
import { Badge } from "@/components/ui/Badge";
import { buttonClasses } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { currentlyExploring, engineeringFocus, technicalStack } from "@/config/home";
import { siteConfig } from "@/config/site";
import { getPublishedArticles } from "@/lib/writing";
import { formatArticleDate } from "@/lib/writing-utils";

export function EngineeringFocusSection() {
  return (
    <section className="border-border border-b">
      <Container className="py-16 sm:py-24">
        <SectionHeading
          index="03"
          eyebrow="Engineering Focus"
          title="Where I spend my engineering time"
          description="Grouped around failure behaviour rather than buzzwords."
        />

        <div className="divide-border mt-2 grid grid-cols-1 divide-y md:grid-cols-3 md:divide-x md:divide-y-0">
          {engineeringFocus.map((area) => (
            <div
              key={area.index}
              className="flex flex-col gap-4 py-8 md:px-7 md:py-10 md:first:pl-0 md:last:pr-0"
            >
              <p className="text-accent font-mono text-xs tabular-nums">{area.index}</p>
              <h3 className="font-display text-fg text-3xl leading-[1.1] font-normal">
                {area.title}
              </h3>
              <p className="text-fg-secondary text-sm leading-relaxed">
                {area.summary}
              </p>
              <ul className="border-border text-fg-secondary mt-auto space-y-2 border-t pt-4 text-sm">
                {area.topics.map((topic) => (
                  <li key={topic} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="text-accent mt-[7px] h-1 w-1 shrink-0 rounded-full bg-current"
                    />
                    <span>{topic}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

export function TechnicalStackSection() {
  return (
    <section className="border-border border-b">
      <Container className="py-16 sm:py-24">
        <SectionHeading
          index="04"
          eyebrow="Technical Stack"
          title="Tools grouped by purpose"
          description="What I actually use to build, measure, and debug systems—no arbitrary proficiency bars."
        />

        <dl className="divide-border mt-4 divide-y">
          {technicalStack.map((group) => (
            <div
              key={group.purpose}
              className="grid grid-cols-1 gap-3 py-5 sm:grid-cols-[0.42fr_1fr] sm:items-baseline sm:gap-8"
            >
              <dt className="text-fg-muted font-mono text-xs tracking-wider uppercase">
                {group.purpose}
              </dt>
              <dd className="text-fg text-sm leading-relaxed sm:text-base">
                {group.items.join("  ·  ")}
              </dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}

export function LatestWritingSection() {
  const published = getPublishedArticles().slice(0, 3);

  return (
    <section className="border-border border-b">
      <Container className="py-16 sm:py-24">
        <SectionHeading
          index="05"
          eyebrow="Latest Writing"
          title="Engineering notes"
          description="Technical write-ups on backend reliability, applied AI, and system design."
          action={
            <Link href="/writing" className={buttonClasses({ variant: "link" })}>
              Visit writing index
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          }
        />

        {published.length === 0 ? (
          <div className="border-border bg-bg-subtle/60 mt-8 rounded-md border border-dashed px-6 py-10 sm:px-8 sm:py-12">
            <p className="text-accent font-mono text-xs tracking-wider uppercase">
              First notes in draft
            </p>
            <p className="font-display text-fg mt-2 text-2xl sm:text-3xl">
              No published notes yet.
            </p>
            <p className="text-fg-secondary mt-3 max-w-[60ch] text-sm leading-relaxed sm:text-base">
              Rather than shipping filler articles, I publish only notes backed by real
              experiments and measurements. While drafts are being prepared, the full
              technical breakdowns live in the{" "}
              <Link href="/work" className="editorial-link text-fg">
                case studies
              </Link>
              .
            </p>
          </div>
        ) : (
          <ul className="divide-border mt-4 divide-y">
            {published.map((article) => (
              <li key={article.slug} className="py-6">
                <Link
                  href={`/writing/${article.slug}`}
                  className="group grid grid-cols-1 gap-3 sm:grid-cols-[140px_1fr] sm:items-baseline sm:gap-8"
                >
                  <time
                    dateTime={article.date}
                    className="text-fg-muted font-mono text-xs tabular-nums"
                  >
                    {formatArticleDate(article.date)}
                  </time>
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge variant="outline">{article.category}</Badge>
                      <span className="text-fg-muted font-mono text-[11px]">
                        {article.readingTime} min read
                      </span>
                    </div>
                    <h3 className="font-display text-fg group-hover:text-accent text-2xl transition-colors sm:text-3xl">
                      {article.title}
                    </h3>
                    <p className="text-fg-secondary max-w-[60ch] text-sm leading-relaxed">
                      {article.description}
                    </p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </Container>
    </section>
  );
}

export function CurrentlyExploringSection() {
  return (
    <section className="border-border border-b">
      <Container className="py-16 sm:py-24">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[0.85fr_1.45fr] lg:gap-16">
          <div>
            <p className="text-fg-muted font-mono text-xs tracking-wider uppercase">
              <span className="text-accent mr-2 tabular-nums">06</span>
              Currently Exploring
            </p>
            <h2 className="font-display text-fg mt-3 text-3xl leading-[1.12] sm:text-4xl">
              Active areas of study
            </h2>
            <p className="text-fg-secondary mt-3 text-sm leading-relaxed">
              See the full snapshot on the{" "}
              <Link href="/now" className="editorial-link text-fg">
                /now page
              </Link>
              .
            </p>
          </div>

          <ul className="divide-border border-border divide-y border-t border-b">
            {currentlyExploring.map((topic, idx) => (
              <li
                key={topic}
                className="flex items-center justify-between gap-4 py-4 text-base sm:text-lg"
              >
                <span className="text-fg">{topic}</span>
                <span className="text-fg-muted font-mono text-xs tabular-nums">
                  {String(idx + 1).padStart(2, "0")}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}

export function ContactCtaSection() {
  return (
    <section>
      <Container className="py-20 sm:py-28">
        <div className="max-w-3xl space-y-6">
          <p className="text-accent font-mono text-xs tracking-wider uppercase">
            07 / Contact
          </p>
          <h2 className="font-display text-fg text-4xl leading-[1.08] tracking-[-0.02em] sm:text-5xl">
            Have an interesting engineering problem? Let&apos;s talk.
          </h2>
          <p className="text-fg-secondary max-w-[58ch] text-base leading-relaxed sm:text-lg">
            {siteConfig.seeking} Reach out directly by email or explore the contact
            options.
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href={`mailto:${siteConfig.contact.email}`}
              className={buttonClasses({ variant: "primary", size: "lg" })}
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              {siteConfig.contact.email}
            </a>
            <Link
              href="/contact"
              className={buttonClasses({ variant: "secondary", size: "lg" })}
            >
              Contact details
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
