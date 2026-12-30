import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { JsonLd } from "@/components/ui/JsonLd";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { nowGroups, nowUpdated } from "@/config/now";
import { siteConfig } from "@/config/site";
import { buildBreadcrumbJsonLd } from "@/lib/json-ld";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = buildPageMetadata({
  title: siteConfig.seo.now.title,
  description: siteConfig.seo.now.description,
  path: "/now",
  type: "website",
});

export default function NowPage() {
  const visibleGroups = nowGroups.filter((group) => group.entries.length > 0);

  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Now", path: "/now" },
        ])}
      />

      <Container className="py-16 sm:py-24">
        <SectionHeading
          as="h1"
          index="04"
          eyebrow={`Now · Updated ${nowUpdated}`}
          title="What I'm focused on"
          description="A living snapshot of what I am building, learning, and exploring. Empty groups stay hidden until there are real entries."
        />

        <div className="divide-border mt-6 max-w-3xl divide-y">
          {visibleGroups.map((group) => (
            <section key={group.id} className="py-9">
              <h2 className="text-accent font-mono text-xs tracking-wider uppercase">
                {group.label}
              </h2>
              <ul className="mt-5 space-y-5">
                {group.entries.map((entry) => (
                  <li key={entry.title} className="space-y-1">
                    {entry.href ? (
                      <Link
                        href={entry.href}
                        className="text-fg hover:text-accent inline-flex items-center gap-1.5 text-lg font-medium transition-colors"
                      >
                        {entry.title}
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    ) : (
                      <p className="text-fg text-lg font-medium">{entry.title}</p>
                    )}
                    {entry.detail && (
                      <p className="text-fg-secondary text-sm leading-relaxed sm:text-base">
                        {entry.detail}
                      </p>
                    )}
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>

        <p className="border-border text-fg-muted mt-8 max-w-3xl border-t pt-6 font-mono text-xs">
          Edited directly in src/config/now.ts. Looking to connect? Visit{" "}
          <Link href="/contact" className="editorial-link text-fg">
            /contact
          </Link>
          .
        </p>
      </Container>
    </>
  );
}
