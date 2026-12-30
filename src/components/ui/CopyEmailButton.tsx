"use client";

import { Check, Copy } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/Button";

export function CopyEmailButton({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <Button
      variant="secondary"
      size="md"
      onClick={handleCopy}
      aria-label={copied ? "Email address copied" : `Copy ${email}`}
    >
      {copied ? (
        <>
          <Check className="text-status-ok h-4 w-4" aria-hidden="true" />
          Copied
        </>
      ) : (
        <>
          <Copy className="h-4 w-4" aria-hidden="true" />
          Copy email
        </>
      )}
      <span className="sr-only" role="status" aria-live="polite">
        {copied ? "Email address copied to clipboard." : ""}
      </span>
    </Button>
  );
}

