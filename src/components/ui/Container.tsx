import type { HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

export type ContainerSize = "default" | "narrow" | "wide";

const sizeClasses: Record<ContainerSize, string> = {
  narrow: "max-w-3xl",
  default: "max-w-[70rem]",
  wide: "max-w-[82rem]",
};

export interface ContainerProps extends HTMLAttributes<HTMLDivElement> {
  size?: ContainerSize;
}

export function Container({
  size = "default",
  className,
  children,
  ...props
}: ContainerProps) {
  return (
    <div
      className={cn("mx-auto w-full px-5 sm:px-8", sizeClasses[size], className)}
      {...props}
    >
      {children}
    </div>
  );
}
