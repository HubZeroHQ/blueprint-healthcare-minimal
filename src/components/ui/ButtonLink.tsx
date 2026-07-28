import Link from "next/link";
import type { ReactNode } from "react";

import { cn } from "@/utils/cn";

interface ButtonLinkProps {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "text";
  className?: string;
}

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className,
}: ButtonLinkProps) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex min-h-12 items-center justify-center gap-3 rounded-[var(--radius)] px-5 text-[0.95rem] font-semibold no-underline transition-[background-color,color,border-color,opacity,transform] duration-[var(--duration-fast)] ease-[var(--ease-out)] motion-safe:active:scale-[0.98]",
        variant === "primary" &&
          "bg-evergreen text-white hover:bg-evergreen-strong",
        variant === "secondary" &&
          "border border-line bg-transparent text-ink hover:border-evergreen hover:text-evergreen",
        variant === "text" &&
          "min-h-0 justify-start rounded-none px-0 py-2 text-evergreen underline decoration-transparent underline-offset-4 hover:decoration-current",
        className
      )}
    >
      <span>{children}</span>
      <span
        aria-hidden="true"
        className="text-current"
      >
        →
      </span>
    </Link>
  );
}
