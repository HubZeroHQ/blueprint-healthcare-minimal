import type { HTMLAttributes } from "react";

import { cn } from "@/utils/cn";

const sectionSpacing = {
  compact: "py-[var(--space-section-compact)]",
  default: "py-[var(--space-section)]",
  spacious: "py-[var(--space-section-spacious)]",
} as const;

interface SectionProps extends HTMLAttributes<HTMLElement> {
  spacing?: keyof typeof sectionSpacing;
}

export function Section({
  spacing = "default",
  className,
  children,
  ...props
}: SectionProps) {
  return (
    <section
      className={cn(
        sectionSpacing[spacing],
        className
      )}
      {...props}
    >
      {children}
    </section>
  );
}
