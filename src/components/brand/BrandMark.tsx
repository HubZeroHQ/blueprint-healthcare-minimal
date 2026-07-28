import Image from "next/image";
import Link from "next/link";

import { cn } from "@/utils/cn";

interface BrandMarkProps {
  compact?: boolean;
  inverse?: boolean;
  className?: string;
}

export function BrandMark({
  compact = false,
  inverse = false,
  className,
}: BrandMarkProps) {
  return (
    <Link
      href="/"
      className={cn(
        "inline-flex items-center gap-3 rounded-[var(--radius)] focus-visible:outline-offset-4",
        inverse ? "text-white" : "text-ink",
        className
      )}
      aria-label="Astera Health home"
    >
      <Image
        src={
          inverse
            ? "/brand/astera-health-mark-light.svg"
            : "/brand/astera-health-mark.svg"
        }
        width={34}
        height={34}
        alt=""
        priority
      />
      {!compact && (
        <span className="text-[1.05rem] font-semibold tracking-[-0.03em] sm:text-[1.2rem]">
          Astera Health
        </span>
      )}
    </Link>
  );
}
