import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { footerNav } from "@/config/navigation";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-border mt-auto border-t">
      <Container className="py-12 sm:py-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-[1.6fr_1fr_1fr]">
          <div className="space-y-3">
            <p className="font-display text-fg text-2xl tracking-[-0.01em]">
              Sawgat Chhetri
            </p>
            <p className="text-fg-secondary max-w-sm text-sm leading-relaxed">
              Backend and applied AI developer in India. Build systems that remain
              reliable when things go wrong.
            </p>
            <p className="text-fg-muted font-mono text-xs">
              Open to internships &amp; entry-level roles
            </p>
          </div>

          <div>
            <h2 className="text-fg-muted mb-3 font-mono text-xs tracking-wider uppercase">
              Site
            </h2>
            <ul className="space-y-2 text-sm">
              {footerNav.site.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-fg-secondary hover:text-accent transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-fg-muted mb-3 font-mono text-xs tracking-wider uppercase">
              Connect
            </h2>
            <ul className="space-y-2 text-sm">
              {footerNav.connect.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    target={item.href.startsWith("http") ? "_blank" : undefined}
                    rel={
                      item.href.startsWith("http") ? "noopener noreferrer" : undefined
                    }
                    className="text-fg-secondary hover:text-accent transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-border text-fg-muted mt-12 flex flex-col gap-2 border-t pt-6 font-mono text-xs sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {year} Sawgat Chhetri</p>
          <p>Static-first Next.js publication</p>
        </div>
      </Container>
    </footer>
  );
}
