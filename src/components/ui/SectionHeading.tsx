import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export interface SectionHeadingProps {
  index?: string;
  eyebrow?: string;
  title: string;
  description?: string;
  action?: ReactNode;
  as?: "h1" | "h2" | "h3";
  className?: string;
}

export function SectionHeading({
  index,
  eyebrow,
  title,
  description,
  action,
  as: Tag = "h2",
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "border-border flex flex-col gap-4 border-b pb-6 sm:flex-row sm:items-end sm:justify-between",
        className
      )}
    >
      <div className="max-w-2xl">
        {(index || eyebrow) && (
          <p className="text-fg-muted mb-2 flex items-center gap-2.5 font-mono text-xs tracking-wider uppercase">
            {index && <span className="text-accent tabular-nums">{index}</span>}
            {index && eyebrow && <span aria-hidden="true">/</span>}
            {eyebrow && <span>{eyebrow}</span>}
          </p>
        )}
        <Tag
          className={cn(
            "font-display text-fg font-normal tracking-[-0.015em]",
            Tag === "h1"
              ? "text-4xl leading-[1.05] sm:text-5xl"
              : "text-3xl leading-[1.1] sm:text-4xl"
          )}
        >
          {title}
        </Tag>
        {description && (
          <p className="text-fg-secondary mt-3 text-base leading-relaxed">
            {description}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
