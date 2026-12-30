import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { buttonClasses } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <Container className="py-24 sm:py-32">
      <p className="text-accent font-mono text-xs tracking-wider uppercase">404</p>
      <h1 className="font-display text-fg mt-3 text-4xl sm:text-5xl">Page not found</h1>
      <p className="text-fg-secondary mt-4 max-w-md text-base leading-relaxed">
        The route you requested does not exist or has been moved.
      </p>
      <div className="mt-8">
        <Link href="/" className={buttonClasses({ variant: "secondary" })}>
          Return home
        </Link>
      </div>
    </Container>
  );
}

