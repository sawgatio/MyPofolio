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
import { SectionHeading } from "@/components/ui/SectionHeading";
import { projects } from "@/config/projects";

const toneToBadgeVariant = {
  default: "default",
  ok: "ok",
  err: "err",
  accent: "accent",
} as const;

export function SelectedWork() {
  return (
    <section className="border-border border-b">
      <Container className="py-16 sm:py-24">
        <SectionHeading
          index="02"
          eyebrow="Selected Work"
          title="Systems built around failure modes"
          description="Two independent projects focused on transaction integrity, isolation boundaries, and measured retrieval quality."
          action={
            <Link href="/work" className={buttonClasses({ variant: "link" })}>
              View all work
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          }
        />

        <div className="divide-border mt-4 divide-y">
          {projects.map((project, idx) => (
            <article
              key={project.slug}
              className="grid grid-cols-1 gap-8 py-12 lg:grid-cols-12 lg:items-start lg:gap-12"
            >
              <div
                className={
                  idx % 2 === 1
                    ? "space-y-5 lg:order-2 lg:col-span-5"
                    : "space-y-5 lg:col-span-5"
                }
              >
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="text-accent font-mono text-xs tabular-nums">
                    {project.index}
                  </span>
                  <Badge variant="outline">{project.category}</Badge>
                </div>

                <div>
                  <h3 className="font-display text-fg text-4xl leading-[1.06] tracking-[-0.015em]">
                    <Link
                      href={`/work/${project.slug}`}
                      className="hover:text-accent transition-colors"
                    >
                      {project.name}
                    </Link>
                  </h3>
                  <p className="text-fg-secondary mt-2 text-sm font-medium">
                    {project.tagline}
                  </p>
                </div>

                <p className="text-fg-secondary text-sm leading-relaxed sm:text-base">
                  {project.summary}
                </p>

                <div className="border-border bg-bg-subtle/60 border-l-2 border-l-[var(--accent)] px-4 py-3">
                  <p className="text-fg-muted font-mono text-[11px] tracking-wider uppercase">
                    Key problem
                  </p>
                  <p className="text-fg mt-1 text-sm leading-relaxed">
                    {project.keyProblem}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <Badge key={tech} variant="default">
                      {tech}
                    </Badge>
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

              <div
                className={
                  idx % 2 === 1
                    ? "space-y-4 lg:order-1 lg:col-span-7"
                    : "space-y-4 lg:col-span-7"
                }
              >
                {project.slug === "last-write" ? (
                  <LastWritePreviewDiagram />
                ) : (
                  <SpecLensPreviewDiagram />
                )}

                <dl className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {project.metrics.map((metric) => (
                    <div
                      key={metric.label}
                      className="border-border bg-bg-elevated flex items-center justify-between gap-3 rounded-sm border px-3.5 py-2.5"
                    >
                      <dt className="text-fg-muted font-mono text-[11px]">
                        {metric.label}
                      </dt>
                      <dd>
                        <Badge
                          variant={toneToBadgeVariant[metric.tone ?? "default"]}
                          className="normal-case tabular-nums"
                        >
                          {metric.value}
                        </Badge>
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
