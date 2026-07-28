import Link from "next/link";

import { JsonLd } from "@/components/shared/JsonLd";
import { breadcrumbJsonLd } from "@/seo/jsonLd";

interface BreadcrumbsProps {
  items: Array<{ name: string; href: string }>;
}

export function Breadcrumbs({ items }: BreadcrumbsProps) {
  return (
    <>
      <nav aria-label="Breadcrumb" className="text-sm text-ink-muted">
        <ol className="flex flex-wrap items-center gap-2">
          {items.map((item, index) => (
            <li key={item.href} className="flex items-center gap-2">
              {index < items.length - 1 ? (
                <Link
                  href={item.href}
                  className="underline decoration-transparent underline-offset-4 hover:decoration-current"
                >
                  {item.name}
                </Link>
              ) : (
                <span aria-current="page">{item.name}</span>
              )}
              {index < items.length - 1 && <span aria-hidden="true">/</span>}
            </li>
          ))}
        </ol>
      </nav>
      <JsonLd data={breadcrumbJsonLd(items)} />
    </>
  );
}
