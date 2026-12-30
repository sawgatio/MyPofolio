import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const metadata: Metadata = {
  title: "About | Sawgat Chhetri",
  robots: { index: false, follow: false },
};

export default function AboutPage() {
  return (
    <Container className="py-16 sm:py-24">
      <SectionHeading
        as="h1"
        index="03"
        eyebrow="Profile"
        title="About"
        description="Profile page is being prepared."
      />
    </Container>
  );
}

