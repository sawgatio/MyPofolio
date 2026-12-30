import { ArrowUpRight, Mail } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";
import { buttonClasses } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { CopyEmailButton } from "@/components/ui/CopyEmailButton";
import { JsonLd } from "@/components/ui/JsonLd";
import { ResumeSafeguard } from "@/components/ui/ResumeSafeguard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { siteConfig } from "@/config/site";
import { buildBreadcrumbJsonLd } from "@/lib/json-ld";
import { buildPageMetadata } from "@/lib/metadata";
import { hasResumeFile } from "@/lib/resume";

export const metadata = buildPageMetadata({
  title: siteConfig.seo.contact.title,
  description: siteConfig.seo.contact.description,
  path: "/contact",
  type: "website",
});

export default function ContactPage() {
  const resumeAvailable = hasResumeFile();

  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ])}
      />

      <Container className="py-16 sm:py-24">
        <SectionHeading
          as="h1"
          index="05"
          eyebrow="Contact"
          title="Get in touch"
          description="Email is the fastest way to reach me about internships, entry-level roles, or engineering problems worth discussing."
        />

        <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-[1.2fr_0.85fr] lg:gap-16">
          <div className="space-y-8">
            <div className="border-border bg-bg-subtle/60 space-y-5 rounded-md border p-6 sm:p-8">
              <p className="text-status-ok inline-flex items-center gap-2 font-mono text-xs tracking-wide uppercase">
                <span
                  aria-hidden="true"
                  className="bg-status-ok h-1.5 w-1.5 rounded-full"
                />
                {siteConfig.availability}
              </p>
              <p className="font-display text-fg text-3xl leading-snug sm:text-4xl">
                {siteConfig.contact.email}
              </p>
              <p className="text-fg-secondary max-w-[54ch] text-sm leading-relaxed sm:text-base">
                {siteConfig.seeking}
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className={buttonClasses({ variant: "primary", size: "md" })}
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  Send email
                </a>
                <CopyEmailButton email={siteConfig.contact.email} />
              </div>
            </div>

            <div className="border-border space-y-3 border-t pt-6">
              <h2 className="text-fg-muted font-mono text-xs tracking-wider uppercase">
                Resume
              </h2>
              <ResumeSafeguard showContactLink={false} />
              {resumeAvailable ? (
                <p className="text-fg-muted text-sm">
                  1-page PDF hosted directly on this site.
                </p>
              ) : (
                <p className="text-fg-muted text-sm">
                  Need a PDF sooner? Email{" "}
                  <a
                    href={`mailto:${siteConfig.contact.email}?subject=Resume%20request`}
                    className="editorial-link text-fg"
                  >
                    {siteConfig.contact.email}
                  </a>{" "}
                  and I&apos;ll send the latest copy.
                </p>
              )}
            </div>
          </div>

          <aside>
            <h2 className="text-fg-muted border-border border-b pb-3 font-mono text-xs tracking-wider uppercase">
              Links
            </h2>
            <ul className="divide-border divide-y">
              <li>
                <a
                  href={siteConfig.contact.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-4 py-5"
                >
                  <span className="flex items-center gap-3">
                    <GitHubIcon className="text-fg-muted group-hover:text-accent h-5 w-5 transition-colors" />
                    <span>
                      <span className="text-fg group-hover:text-accent block text-base font-medium transition-colors">
                        GitHub
                      </span>
                      <span className="text-fg-muted font-mono text-xs">
                        github.com/sawgatio
                      </span>
                    </span>
                  </span>
                  <ArrowUpRight
                    className="text-fg-muted group-hover:text-accent h-4 w-4 transition-colors"
                    aria-hidden="true"
                  />
                </a>
              </li>

              <li>
                <a
                  href={siteConfig.contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-4 py-5"
                >
                  <span className="flex items-center gap-3">
                    <LinkedInIcon className="text-fg-muted group-hover:text-accent h-5 w-5 transition-colors" />
                    <span>
                      <span className="text-fg group-hover:text-accent block text-base font-medium transition-colors">
                        LinkedIn
                      </span>
                      <span className="text-fg-muted font-mono text-xs">
                        linkedin.com/in/sawgat-chhetri
                      </span>
                    </span>
                  </span>
                  <ArrowUpRight
                    className="text-fg-muted group-hover:text-accent h-4 w-4 transition-colors"
                    aria-hidden="true"
                  />
                </a>
              </li>

              <li>
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="group flex items-center justify-between gap-4 py-5"
                >
                  <span className="flex items-center gap-3">
                    <Mail
                      className="text-fg-muted group-hover:text-accent h-5 w-5 transition-colors"
                      aria-hidden="true"
                    />
                    <span>
                      <span className="text-fg group-hover:text-accent block text-base font-medium transition-colors">
                        Email
                      </span>
                      <span className="text-fg-muted font-mono text-xs">
                        {siteConfig.contact.email}
                      </span>
                    </span>
                  </span>
                  <ArrowUpRight
                    className="text-fg-muted group-hover:text-accent h-4 w-4 transition-colors"
                    aria-hidden="true"
                  />
                </a>
              </li>
            </ul>
          </aside>
        </div>
      </Container>
    </>
  );
}
