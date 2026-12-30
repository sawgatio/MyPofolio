import { Rss } from "lucide-react";
import Link from "next/link";
import { buttonClasses } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { JsonLd } from "@/components/ui/JsonLd";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { WritingExplorer } from "@/components/writing/WritingExplorer";
import { siteConfig } from "@/config/site";
import { buildBreadcrumbJsonLd } from "@/lib/json-ld";
import { buildPageMetadata } from "@/lib/metadata";
import { getPublishedArticles } from "@/lib/writing";

export function generateMetadata() {
  const published = getPublishedArticles();
  return buildPageMetadata({
    title: siteConfig.seo.writing.title,
    description: siteConfig.seo.writing.description,
    path: "/writing",
    type: "website",
    noindex: published.length === 0,
  });
}

export default function WritingPage() {
  const articles = getPublishedArticles();

  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Writing", path: "/writing" },
        ])}
      />
      <Container className="py-16 sm:py-24">
        <SectionHeading
          as="h1"
          index="02"
          eyebrow="Writing"
          title="Engineering Notes"
          description="Notes on backend reliability, concurrency, applied AI, and retrieval evaluation."
          action={
            <Link
              href="/feed.xml"
              className={buttonClasses({ variant: "secondary", size: "sm" })}
            >
              <Rss className="h-3.5 w-3.5" aria-hidden="true" />
              RSS feed
            </Link>
          }
        />

        <WritingExplorer articles={articles} />
      </Container>
    </>
  );
}
