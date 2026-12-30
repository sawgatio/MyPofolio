import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const metadata: Metadata = {
  title: "Projects | Sawgat Chhetri",
  robots: { index: false, follow: false },
};

export default function WorkPage() {
  return (
    <Container className="py-16 sm:py-24">
      <SectionHeading
        as="h1"
        index="01"
        eyebrow="Projects"
        title="Selected Work"
        description="Case studies are being authored."
      />
    </Container>
  );
}

