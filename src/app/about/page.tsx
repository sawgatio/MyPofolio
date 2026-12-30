import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { buttonClasses } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { JsonLd } from "@/components/ui/JsonLd";
import { ResumeSafeguard } from "@/components/ui/ResumeSafeguard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { siteConfig } from "@/config/site";
import { buildBreadcrumbJsonLd, buildProfilePageJsonLd } from "@/lib/json-ld";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = buildPageMetadata({
  title: siteConfig.seo.about.title,
  description: siteConfig.seo.about.description,
  path: "/about",
  type: "profile",
});

const background = [
  {
    period: "June – Dec 2026 · Completed",
    title: "MERN Stack Apprenticeship",
    org: "The Sheryians Coding School",
    detail:
      "Hands-on full-stack training across Node.js, Express, MongoDB, React, and shipping complete web applications.",
  },
  {
    period: "Expected 2029",
    title: "Online BCA (Bachelor of Computer Applications)",
    org: "Chandigarh University",
    detail:
      "Continuing formal computer science and software fundamentals alongside project work.",
  },
  {
    period: "Completed",
    title: "Diploma in Electronics & Telecommunication Engineering",
    org: "Kalimpong Government Polytechnic",
    detail:
      "Engineering foundation in signals, hardware systems, and reasoning systematically about how failures propagate.",
  },
  {
    period: "Certificate",
    title: "Google Cybersecurity Certificate",
    org: "Coursera",
    detail:
      "Core security mindset around least privilege, authentication boundaries, and threat awareness.",
  },
];

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={[
          buildProfilePageJsonLd(),
          buildBreadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "About", path: "/about" },
          ]),
        ]}
      />

      <Container className="py-16 sm:py-24">
        <SectionHeading
          as="h1"
          index="03"
          eyebrow="About"
          title="Sawgat Chhetri"
          description="Backend & Applied AI Developer based in India, early in my career and focused on building software that behaves predictably when things go wrong."
        />

        <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-[1.2fr_0.85fr] lg:gap-16">
          <div className="text-fg-secondary max-w-[65ch] space-y-5 text-base leading-[1.75]">
            <p>
              I started with a Diploma in Electronics &amp; Telecommunication
              Engineering at Kalimpong Government Polytechnic. Working around hardware
              and signals builds a habit that carries cleanly into software: you pay
              attention to noise, edge cases, and what breaks when assumptions stop
              holding.
            </p>
            <p>
              From June to December 2026 I completed a MERN Stack Apprenticeship at The
              Sheryians Coding School while pursuing an online BCA from Chandigarh
              University (expected 2029). Early on, building typical CRUD apps felt
              straightforward—until I started asking what happens under concurrent
              requests, network retries, partial failures, or slow queries.
            </p>
            <p>
              That curiosity pulled me toward backend engineering and applied AI. In{" "}
              <Link href="/work/last-write" className="editorial-link text-fg">
                Last-Write
              </Link>
              , I built a checkout engine specifically to compare a naive
              read-then-write race condition against PostgreSQL row locks, Redis
              idempotency, and SQL-enforced tenant boundaries for AI refund tools. In{" "}
              <Link href="/work/speclens" className="editorial-link text-fg">
                SpecLens
              </Link>
              , I built a PostgreSQL hybrid retrieval engine and measured a local
              reranker that actually lowered Recall@5 from 1.00 to 0.75 while adding
              about 4.1 seconds of latency.
            </p>
            <p>
              My philosophy is simple:{" "}
              <em className="text-fg">&ldquo;{siteConfig.philosophy}&rdquo;</em> I am
              early-career—I do not have years of large-scale production operations
              behind me—so I invest deeply in understanding fundamentals, reproducing
              failure modes, and reporting real measurements honestly, including
              negative results.
            </p>

            <div className="border-border space-y-4 border-t pt-6">
              <h2 className="font-display text-fg text-2xl sm:text-3xl">
                What I&apos;m looking for
              </h2>
              <p>{siteConfig.seeking}</p>
              <div className="flex flex-wrap items-center gap-4 pt-1">
                <Link
                  href="/contact"
                  className={buttonClasses({ variant: "primary", size: "md" })}
                >
                  Get in touch
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <ResumeSafeguard />
              </div>
            </div>
          </div>

          <aside className="space-y-8">
            <div>
              <h2 className="text-fg-muted border-border border-b pb-3 font-mono text-xs tracking-wider uppercase">
                Education &amp; Training
              </h2>
              <ol className="divide-border divide-y">
                {background.map((item) => (
                  <li key={item.title} className="space-y-1.5 py-5">
                    <p className="text-accent font-mono text-[11px] uppercase">
                      {item.period}
                    </p>
                    <h3 className="text-fg text-base font-medium">{item.title}</h3>
                    <p className="text-fg-muted text-sm">{item.org}</p>
                    <p className="text-fg-secondary text-sm leading-relaxed">
                      {item.detail}
                    </p>
                  </li>
                ))}
              </ol>
            </div>

            <div className="border-border bg-bg-subtle/60 rounded-md border p-5">
              <p className="text-fg-muted font-mono text-[11px] tracking-wider uppercase">
                Right now
              </p>
              <p className="text-fg-secondary mt-2 text-sm leading-relaxed">
                See what I&apos;m currently building, learning, and exploring on the{" "}
                <Link href="/now" className="editorial-link text-fg">
                  /now page
                </Link>
                .
              </p>
            </div>
          </aside>
        </div>
      </Container>
    </>
  );
}
