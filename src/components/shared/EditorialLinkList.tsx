import Link from "next/link";

import { cn } from "@/utils/cn";

interface EditorialLinkItem {
  href: string;
  title: string;
  summary?: string;
  meta?: string;
}

interface EditorialLinkListProps {
  items: EditorialLinkItem[];
  headingLevel?: 2 | 3;
  className?: string;
  roomy?: boolean;
}

export function EditorialLinkList({
  items,
  headingLevel = 2,
  className,
  roomy = false,
}: EditorialLinkListProps) {
  const Heading = headingLevel === 2 ? "h2" : "h3";

  return (
    <ul className={cn("border-t border-line", className)}>
      {items.map((item) => (
        <li key={item.href} className="border-b border-line">
          <Link
            href={item.href}
            className={cn(
              "group grid gap-3 py-6 focus-visible:outline-offset-4 md:grid-cols-[minmax(0,1fr)_auto] md:items-start md:gap-8",
              roomy && "py-8 md:py-9"
            )}
          >
            <div>
              <Heading
                className={cn(
                  "font-medium tracking-[-0.04em] transition-colors group-hover:text-evergreen",
                  roomy ? "text-3xl md:text-4xl" : "text-2xl md:text-3xl"
                )}
              >
                {item.title}
              </Heading>
              {item.summary && (
                <p className="mt-3 max-w-2xl leading-7 text-ink-muted">
                  {item.summary}
                </p>
              )}
            </div>
            <div className="flex items-center gap-5 md:pt-2">
              {item.meta && (
                <span className="text-sm leading-6 text-ink-subtle">
                  {item.meta}
                </span>
              )}
              <span
                aria-hidden="true"
                className="text-xl leading-none text-evergreen"
              >
                →
              </span>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}
