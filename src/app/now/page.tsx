import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const metadata: Metadata = {
  title: "Now | Sawgat Chhetri",
  robots: { index: false, follow: false },
};

export default function NowPage() {
  return (
    <Container className="py-16 sm:py-24">
      <SectionHeading
        as="h1"
        index="04"
        eyebrow="Current"
        title="Now"
        description="Now page is being prepared."
      />
    </Container>
  );
}

