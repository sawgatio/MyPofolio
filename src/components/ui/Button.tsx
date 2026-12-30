import type { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

export type ButtonVariant = "primary" | "secondary" | "ghost" | "link";
export type ButtonSize = "sm" | "md" | "lg";

const baseClasses =
  "inline-flex items-center justify-center gap-2 font-sans font-medium whitespace-nowrap rounded-md transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 cursor-pointer";

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-fg text-bg border border-fg hover:bg-accent hover:border-accent hover:text-accent-fg",
  secondary:
    "bg-transparent text-fg border border-border-strong hover:border-fg hover:bg-bg-subtle",
  ghost:
    "bg-transparent text-fg-secondary border border-transparent hover:text-fg hover:bg-bg-subtle",
  link: "bg-transparent text-fg border-0 px-0 underline decoration-border-strong underline-offset-4 hover:text-accent hover:decoration-accent",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "h-9 px-3 text-sm",
  md: "h-10 px-4 text-sm",
  lg: "h-11 px-5 text-base",
};

export function buttonClasses({
  variant = "primary",
  size = "md",
  className,
}: {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
} = {}): string {
  return cn(
    baseClasses,
    variantClasses[variant],
    variant === "link" ? "h-auto py-0.5 text-sm" : sizeClasses[size],
    className
  );
}

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

export function Button({
  variant = "primary",
  size = "md",
  type = "button",
  className,
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={buttonClasses({ variant, size, className })}
      {...props}
    />
  );
}
