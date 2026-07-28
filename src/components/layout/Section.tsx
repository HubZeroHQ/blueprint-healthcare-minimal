import type { HTMLAttributes } from "react";

import { cn } from "@/utils/cn";

const sectionSpacing = {
  compact: "py-12 md:py-16",
  default: "py-16 md:py-24 lg:py-28",
  spacious: "py-20 md:py-32 lg:py-40",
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
