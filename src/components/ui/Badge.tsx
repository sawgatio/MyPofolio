import type { HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

export type BadgeVariant = "default" | "accent" | "ok" | "err" | "outline";

const variantClasses: Record<BadgeVariant, string> = {
  default: "bg-bg-subtle text-fg-secondary border-border",
  accent: "bg-accent-subtle text-accent border-accent/25",
  ok: "bg-status-ok-bg text-status-ok border-status-ok/25",
  err: "bg-status-err-bg text-status-err border-status-err/25",
  outline: "bg-transparent text-fg-muted border-border-strong",
};

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
}

export function Badge({
  variant = "default",
  className,
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-sm border px-2 py-0.5 font-mono text-[11px] leading-4 font-medium tracking-wide uppercase",
        variantClasses[variant],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
