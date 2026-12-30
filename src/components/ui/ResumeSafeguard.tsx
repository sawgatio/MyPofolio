import { Download, FileText } from "lucide-react";
import Link from "next/link";
import { buttonClasses } from "@/components/ui/Button";
import { hasResumeFile } from "@/lib/resume";

export function ResumeSafeguard({
  showContactLink = true,
}: {
  showContactLink?: boolean;
}) {
  const available = hasResumeFile();

  if (available) {
    return (
      <a
        href="/resume.pdf"
        download="Sawgat-Chhetri-Resume.pdf"
        className={buttonClasses({ variant: "secondary", size: "md" })}
      >
        <Download className="h-4 w-4" aria-hidden="true" />
        Download resume (PDF)
      </a>
    );
  }

  return (
    <div className="flex flex-wrap items-center gap-3">
      <span
        role="button"
        aria-disabled="true"
        tabIndex={-1}
        className={buttonClasses({
          variant: "secondary",
          size: "md",
          className: "cursor-not-allowed opacity-55",
        })}
      >
        <FileText className="h-4 w-4" aria-hidden="true" />
        Resume coming soon
      </span>
      {showContactLink && (
        <Link href="/contact" className="editorial-link text-fg text-sm">
          Request a copy via contact
        </Link>
      )}
    </div>
  );
}
