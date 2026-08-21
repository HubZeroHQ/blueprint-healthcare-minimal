"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";

import { BrandMark } from "@/components/brand/BrandMark";
import { primaryNavigation } from "@/config/navigation";
import { site } from "@/config/site";
import { useDismissible } from "@/hooks/useDismissible";
import { isActivePath } from "@/utils/navigation";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useDismissible({
    open,
    onDismiss: () => setOpen(false),
    restoreFocusTo: menuButtonRef,
  });

  return (
    <header className="sticky top-0 z-[var(--z-sticky)] border-b border-line/70 bg-canvas/95 backdrop-blur-md">
      <div className="mx-auto flex h-[4.75rem] max-w-[var(--container-width)] items-center justify-between gap-4 px-5 sm:px-8 lg:px-12 xl:px-16">
        <BrandMark />

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
          {primaryNavigation.map((item) => {
            const active = isActivePath(pathname, item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className="relative py-2 text-[0.8125rem] font-semibold text-ink-muted transition-colors hover:text-ink aria-[current=page]:text-ink aria-[current=page]:after:absolute aria-[current=page]:after:inset-x-0 aria-[current=page]:after:-bottom-1 aria-[current=page]:after:h-px aria-[current=page]:after:bg-evergreen"
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-4 lg:flex">
          <a
            href={site.contact.phoneHref}
            className="text-[0.8125rem] font-semibold text-ink-muted hover:text-ink"
          >
            {site.contact.phone}
          </a>
          <Link
            href="/appointments"
            className="rounded-[var(--radius)] bg-evergreen px-4 py-3 text-[0.8125rem] font-semibold text-white transition-colors hover:bg-evergreen-strong active:translate-y-px"
          >
            Book an appointment
          </Link>
        </div>

        <div className="flex items-center gap-3 lg:hidden">
          <a
            href={site.contact.phoneHref}
            className="hidden text-sm font-semibold text-evergreen sm:inline"
          >
            Call
          </a>
          <button
            ref={menuButtonRef}
            type="button"
            aria-expanded={open}
            aria-controls="mobile-navigation"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((current) => !current)}
            className="flex size-11 flex-col items-center justify-center gap-[5px] rounded-[var(--radius)] border border-line bg-canvas"
          >
            <span className="h-px w-5 bg-current" />
            <span className="h-px w-5 bg-current" />
            <span className="h-px w-5 bg-current" />
          </button>
        </div>
      </div>

      <div
        id="mobile-navigation"
        hidden={!open}
        className="border-t border-line bg-canvas px-5 py-5 lg:hidden"
      >
        <nav className="mx-auto grid max-w-[var(--container-width)]" aria-label="Mobile">
          {primaryNavigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={
                isActivePath(pathname, item.href) ? "page" : undefined
              }
              onClick={() => setOpen(false)}
              className="border-b border-line py-4 text-xl font-medium tracking-[-0.02em] aria-[current=page]:text-evergreen"
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/appointments"
            aria-current={pathname === "/appointments" ? "page" : undefined}
            onClick={() => setOpen(false)}
            className="mt-5 rounded-[var(--radius)] bg-evergreen px-5 py-4 text-center font-semibold text-white"
          >
            Book an appointment
          </Link>
          <a
            href={site.contact.phoneHref}
            className="mt-3 rounded-[var(--radius)] border border-line px-5 py-4 text-center font-semibold"
          >
            Call {site.contact.phone}
          </a>
        </nav>
      </div>
    </header>
  );
}
