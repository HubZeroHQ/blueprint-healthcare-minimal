import Image from "next/image";

import { Container } from "@/components/layout/Container";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { ButtonLink } from "@/components/ui/ButtonLink";

interface PageHeroProps {
  title: string;
  description: string;
  eyebrow?: string;
  image?: string;
  imageAlt?: string;
  primaryAction?: { label: string; href: string };
  secondaryAction?: { label: string; href: string };
  breadcrumbs?: Array<{ name: string; href: string }>;
}

export function PageHero({
  title,
  description,
  eyebrow,
  image,
  imageAlt = "",
  primaryAction,
  secondaryAction,
  breadcrumbs,
}: PageHeroProps) {
  return (
    <section className="pb-16 pt-8 md:pb-24 md:pt-12">
      <Container>
        {breadcrumbs && <Breadcrumbs items={breadcrumbs} />}
        <div
          className={
            image
              ? "mt-10 grid items-center gap-12 lg:grid-cols-[0.88fr_1.12fr]"
              : "mt-10 max-w-4xl"
          }
        >
          <div>
            {eyebrow && <p className="eyebrow">{eyebrow}</p>}
            <h1 className="mt-4 text-balance text-[clamp(2.8rem,6vw,5.8rem)] font-medium leading-[0.98] tracking-[-0.06em]">
              {title}
            </h1>
            <p className="mt-7 max-w-[38rem] text-lg leading-8 text-ink-muted md:text-xl">
              {description}
            </p>
            {(primaryAction || secondaryAction) && (
              <div className="mt-8 flex flex-col items-start gap-3 sm:flex-row sm:items-center">
                {primaryAction && (
                  <ButtonLink href={primaryAction.href}>
                    {primaryAction.label}
                  </ButtonLink>
                )}
                {secondaryAction && (
                  <ButtonLink href={secondaryAction.href} variant="text">
                    {secondaryAction.label}
                  </ButtonLink>
                )}
              </div>
            )}
          </div>

          {image && (
            <div className="relative aspect-[5/4] overflow-hidden rounded-[var(--radius)] bg-mineral">
              <Image
                src={image}
                alt={imageAlt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 56vw"
                className="object-cover"
              />
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}
