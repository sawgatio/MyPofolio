import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const metadata: Metadata = {
  title: "UI Primitives Preview",
  robots: { index: false, follow: false },
};

export default function UIPreviewPage() {
  if (process.env.NODE_ENV === "production") {
    notFound();
  }

  return (
    <main className="py-16">
      <Container className="space-y-16">
        <SectionHeading
          as="h1"
          index="00"
          eyebrow="Internal preview"
          title="UI Primitives"
          description="Available only in development. Returns HTTP 404 in production builds."
        />

        <section className="space-y-6">
          <SectionHeading
            index="01"
            eyebrow="Actions"
            title="Buttons"
            description="Hover, focus-visible, and disabled states across all four variants."
          />
          <div className="flex flex-wrap items-center gap-3">
            <Button variant="primary">Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="link">Editorial link</Button>
            <Button variant="primary" disabled>
              Disabled primary
            </Button>
            <Button variant="secondary" disabled>
              Disabled secondary
            </Button>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Button size="sm" variant="secondary">
              Small
            </Button>
            <Button size="md" variant="secondary">
              Medium
            </Button>
            <Button size="lg" variant="secondary">
              Large
            </Button>
          </div>
        </section>

        <section className="space-y-6">
          <SectionHeading index="02" eyebrow="Labels" title="Badges" />
          <div className="flex flex-wrap items-center gap-2.5">
            <Badge>Default</Badge>
            <Badge variant="accent">Accent</Badge>
            <Badge variant="ok">Verified</Badge>
            <Badge variant="err">Regression</Badge>
            <Badge variant="outline">Outline</Badge>
          </div>
        </section>
      </Container>
    </main>
  );
}
