import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const metadata: Metadata = {
  title: "Contact | Sawgat Chhetri",
  robots: { index: false, follow: false },
};

export default function ContactPage() {
  return (
    <Container className="py-16 sm:py-24">
      <SectionHeading
        as="h1"
        index="05"
        eyebrow="Contact"
        title="Get in Touch"
        description="Contact page is being prepared."
      />
    </Container>
  );
}

