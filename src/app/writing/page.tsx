import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const metadata: Metadata = {
  title: "Engineering Notes | Sawgat Chhetri",
  robots: { index: false, follow: false },
};

export default function WritingPage() {
  return (
    <Container className="py-16 sm:py-24">
      <SectionHeading
        as="h1"
        index="02"
        eyebrow="Writing"
        title="Engineering Notes"
        description="Notes are being prepared."
      />
    </Container>
  );
}

