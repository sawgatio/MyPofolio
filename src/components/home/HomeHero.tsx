import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { buttonClasses } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/config/site";

export function HomeHero() {
  return (
    <section className="border-border border-b">
      <Container className="py-20 sm:py-28 lg:py-32">
        <div className="max-w-4xl space-y-8">
          <div className="animate-fade-up flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-xs tracking-wide">
            <span className="text-status-ok inline-flex items-center gap-2">
              <span
                aria-hidden="true"
                className="bg-status-ok h-1.5 w-1.5 rounded-full"
              />
              {siteConfig.availability}
            </span>
            <span aria-hidden="true" className="text-border-strong">
              /
            </span>
            <span className="text-fg-muted">{siteConfig.location}</span>
          </div>

          <h1
            className="font-display text-fg animate-fade-up font-normal tracking-[-0.02em] text-balance"
            style={{
              fontSize: "var(--text-display)",
              lineHeight: 1.03,
              animationDelay: "60ms",
            }}
          >
            {siteConfig.hero.headline}
          </h1>

          <p
            className="text-fg-secondary animate-fade-up max-w-[60ch] text-lg leading-[1.6] sm:text-xl"
            style={{ animationDelay: "120ms" }}
          >
            {siteConfig.hero.support}
          </p>

          <div
            className="animate-fade-up flex flex-wrap items-center gap-3 pt-2"
            style={{ animationDelay: "180ms" }}
          >
            <Link
              href={siteConfig.hero.primaryCta.href}
              className={buttonClasses({ variant: "primary", size: "lg" })}
            >
              {siteConfig.hero.primaryCta.label}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href={siteConfig.hero.secondaryCta.href}
              className={buttonClasses({ variant: "secondary", size: "lg" })}
            >
              {siteConfig.hero.secondaryCta.label}
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}

