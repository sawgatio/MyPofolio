import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { Badge } from "@/components/ui/Badge";
import { GitHubIcon } from "@/components/ui/BrandIcons";
import { buttonClasses } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import type { Project } from "@/config/projects";

export interface CaseStudyTocItem {
  id: string;
  label: string;
}

export function CaseStudyShell({
  project,
  toc,
  prevProject,
  nextProject,
  children,
}: {
  project: Project;
  toc: CaseStudyTocItem[];
  prevProject?: { name: string; slug: string; tagline: string };
  nextProject?: { name: string; slug: string; tagline: string };
  children: ReactNode;
}) {
  return (
    <article className="py-12 sm:py-20">
      <Container>
        <div className="mb-10">
          <Link
            href="/work"
            className="text-fg-muted hover:text-accent inline-flex items-center gap-1.5 font-mono text-xs tracking-wider uppercase transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            All projects
          </Link>
        </div>

        <header className="border-border border-b pb-10 sm:pb-14">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="text-accent font-mono text-xs tabular-nums">
              Case study {project.index}
            </span>
            <Badge variant="outline">{project.category}</Badge>
            <Badge variant={project.demoUrl ? "ok" : "default"}>{project.status}</Badge>
          </div>

          <h1 className="font-display text-fg mt-5 text-5xl leading-[1.03] font-normal tracking-[-0.02em] sm:text-6xl">
            {project.name}
          </h1>
          <p className="text-fg-secondary mt-4 max-w-[62ch] text-lg leading-relaxed sm:text-xl">
            {project.tagline}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonClasses({ variant: "primary", size: "sm" })}
            >
              <GitHubIcon className="h-3.5 w-3.5" />
              View repository
            </a>
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonClasses({ variant: "secondary", size: "sm" })}
              >
                Open live demo
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            )}
          </div>

          <dl className="border-border mt-10 grid grid-cols-1 gap-4 border-t pt-6 sm:grid-cols-2 lg:grid-cols-4">
            {project.metrics.map((metric) => (
              <div key={metric.label} className="space-y-1">
                <dt className="text-fg-muted font-mono text-[11px] tracking-wider uppercase">
                  {metric.label}
                </dt>
                <dd
                  className={
                    metric.tone === "ok"
                      ? "text-status-ok font-mono text-sm font-medium tabular-nums"
                      : metric.tone === "err"
                        ? "text-status-err font-mono text-sm font-medium tabular-nums"
                        : "text-fg font-mono text-sm font-medium tabular-nums"
                  }
                >
                  {metric.value}
                </dd>
              </div>
            ))}
          </dl>
        </header>

        <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-[220px_1fr] lg:gap-16">
          <aside className="hidden lg:block">
            <nav aria-label="Case study sections" className="sticky top-24">
              <p className="text-fg-muted mb-3 font-mono text-[11px] tracking-wider uppercase">
                On this page
              </p>
              <ol className="border-border space-y-2 border-l pl-4 text-sm">
                {toc.map((item) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className="text-fg-muted hover:text-accent block leading-snug transition-colors"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          </aside>

          <div className="min-w-0 space-y-14">{children}</div>
        </div>

        {(prevProject || nextProject) && (
          <nav
            aria-label="Adjacent case studies"
            className="border-border mt-20 grid grid-cols-1 gap-4 border-t pt-10 sm:grid-cols-2"
          >
            {prevProject ? (
              <Link
                href={`/work/${prevProject.slug}`}
                className="border-border hover:border-accent hover:bg-bg-subtle/60 group rounded-md border p-5 transition-colors"
              >
                <p className="text-fg-muted inline-flex items-center gap-1.5 font-mono text-[11px] tracking-wider uppercase">
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  Previous project
                </p>
                <p className="font-display text-fg group-hover:text-accent mt-2 text-2xl transition-colors">
                  {prevProject.name}
                </p>
                <p className="text-fg-secondary mt-1 text-sm">{prevProject.tagline}</p>
              </Link>
            ) : (
              <div />
            )}

            {nextProject && (
              <Link
                href={`/work/${nextProject.slug}`}
                className="border-border hover:border-accent hover:bg-bg-subtle/60 group rounded-md border p-5 transition-colors sm:text-right"
              >
                <p className="text-fg-muted inline-flex items-center gap-1.5 font-mono text-[11px] tracking-wider uppercase sm:justify-end">
                  Next project
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </p>
                <p className="font-display text-fg group-hover:text-accent mt-2 text-2xl transition-colors">
                  {nextProject.name}
                </p>
                <p className="text-fg-secondary mt-1 text-sm">{nextProject.tagline}</p>
              </Link>
            )}
          </nav>
        )}
      </Container>
    </article>
  );
}

export function CaseStudySection({
  id,
  index,
  title,
  children,
}: {
  id: string;
  index: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-24 space-y-5">
      <div className="border-border border-b pb-3">
        <p className="text-accent font-mono text-[11px] tracking-wider uppercase tabular-nums">
          {index}
        </p>
        <h2 className="font-display text-fg mt-1 text-3xl leading-[1.12] font-normal sm:text-4xl">
          {title}
        </h2>
      </div>
      <div className="text-fg-secondary max-w-[68ch] space-y-4 text-base leading-[1.72]">
        {children}
      </div>
    </section>
  );
}

export function CodeBlock({ label, code }: { label: string; code: string }) {
  return (
    <figure className="border-border bg-bg-subtle overflow-hidden rounded-md border">
      <figcaption className="border-border text-fg-muted border-b px-4 py-2 font-mono text-[11px]">
        {label}
      </figcaption>
      <pre className="text-fg overflow-x-auto p-4 font-mono text-[13px] leading-relaxed">
        <code>{code}</code>
      </pre>
    </figure>
  );
}
