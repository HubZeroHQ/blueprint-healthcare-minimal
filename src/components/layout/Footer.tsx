import Link from "next/link";

import { BrandMark } from "@/components/brand/BrandMark";
import {
  companyNavigation,
  legalNavigation,
  patientNavigation,
  primaryNavigation,
} from "@/config/navigation";
import { site } from "@/config/site";

const groups = [
  { title: "Find care", items: primaryNavigation.slice(0, 3) },
  { title: "For patients", items: patientNavigation },
  { title: "Astera", items: companyNavigation },
  { title: "Information", items: legalNavigation },
];

export function Footer() {
  return (
    <footer className="border-t border-line bg-canvas">
      <div className="mx-auto max-w-[var(--container-width)] px-5 py-14 sm:px-6 md:py-20 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.25fr_3fr]">
          <div>
            <BrandMark />
            <p className="mt-5 max-w-xs text-sm leading-6 text-ink-muted">
              A fictional healthcare organization created as a HubZero Blueprint
              demonstration.
            </p>
            <a
              href={site.contact.phoneHref}
              className="mt-6 inline-block font-semibold text-evergreen"
            >
              {site.contact.phone}
            </a>
          </div>

          <div className="grid grid-cols-2 gap-x-8 gap-y-10 md:grid-cols-4">
            {groups.map((group) => (
              <div key={group.title}>
                <h2 className="text-sm font-semibold">{group.title}</h2>
                <ul className="mt-4 space-y-3">
                  {group.items.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className="text-sm text-ink-muted underline decoration-transparent underline-offset-4 hover:text-ink hover:decoration-current"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-line pt-6 text-xs text-ink-subtle sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Astera Health. Fictional content for demonstration.</p>
          <p>Built on HubZero Blueprint.</p>
        </div>
      </div>
    </footer>
  );
}
