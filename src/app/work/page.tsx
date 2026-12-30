import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import {
  LastWritePreviewDiagram,
  SpecLensPreviewDiagram,
} from "@/components/projects/ProjectPreviewDiagrams";
import { Badge } from "@/components/ui/Badge";
import { GitHubIcon } from "@/components/ui/BrandIcons";
import { buttonClasses } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { JsonLd } from "@/components/ui/JsonLd";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { projects } from "@/config/projects";
import { siteConfig } from "@/config/site";
import { buildBreadcrumbJsonLd } from "@/lib/json-ld";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = buildPageMetadata({
  title: siteConfig.seo.work.title,
  description: siteConfig.seo.work.description,
  path: "/work",
  type: "website",
});

export default function WorkPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Work", path: "/work" },
        ])}
      />
      <Container className="py-16 sm:py-24">
        <SectionHeading
          as="h1"
          index="01"
          eyebrow="Projects"
          title="Case studies"
          description="Deep technical write-ups covering concurrency control, idempotency, SQL-enforced tenant isolation, and measured retrieval evaluation."
        />

        <div className="divide-border mt-4 divide-y">
          {projects.map((project) => (
            <article
              key={project.slug}
              className="grid grid-cols-1 gap-8 py-12 lg:grid-cols-12 lg:gap-12"
            >
              <div className="space-y-5 lg:col-span-5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-accent font-mono text-xs tabular-nums">
                    {project.index}
                  </span>
                  <Badge variant="outline">{project.category}</Badge>
                  <Badge variant={project.demoUrl ? "ok" : "default"}>
                    {project.status}
                  </Badge>
                </div>

                <div>
                  <h2 className="font-display text-fg text-4xl leading-[1.06] font-normal tracking-[-0.015em]">
                    <Link
                      href={`/work/${project.slug}`}
                      className="hover:text-accent transition-colors"
                    >
                      {project.name}
                    </Link>
                  </h2>
                  <p className="text-fg-secondary mt-2 text-sm font-medium">
                    {project.tagline}
                  </p>
                </div>

                <p className="text-fg-secondary text-sm leading-relaxed sm:text-base">
                  {project.summary}
                </p>

                <div className="flex flex-wrap gap-1.5">
                  {project.stack.map((item) => (
                    <Badge key={item}>{item}</Badge>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <Link
                    href={`/work/${project.slug}`}
                    className={buttonClasses({ variant: "primary", size: "sm" })}
                  >
                    Read case study
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={buttonClasses({ variant: "secondary", size: "sm" })}
                  >
                    <GitHubIcon className="h-3.5 w-3.5" />
                    GitHub
                  </a>
                  {project.demoUrl && (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={buttonClasses({ variant: "link" })}
                    >
                      Live demo
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>

              <div className="lg:col-span-7">
                {project.slug === "last-write" ? (
                  <LastWritePreviewDiagram />
                ) : (
                  <SpecLensPreviewDiagram />
                )}
              </div>
            </article>
          ))}
        </div>

        <p className="border-border text-fg-muted mt-4 border-t pt-6 font-mono text-xs">
          Showing {projects.length} projects. Category filters are intentionally omitted
          while both projects remain visible at a glance.
        </p>
      </Container>
    </>
  );
}
