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
    <section className="pb-20 pt-8 md:pb-32 md:pt-14">
      <Container>
        {breadcrumbs && <Breadcrumbs items={breadcrumbs} />}
        <div
          className={
            image
              ? "mt-10 grid items-center gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:gap-20"
              : "mt-12 max-w-5xl"
          }
        >
          <div>
            {eyebrow && <p className="eyebrow">{eyebrow}</p>}
            <h1 className="mt-4 text-balance text-[clamp(3.25rem,6vw,6.4rem)] leading-[0.92] tracking-[-0.055em]">
              {title}
            </h1>
            <p className="mt-8 max-w-[36rem] text-lg leading-8 text-ink-muted md:text-xl md:leading-9">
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
            <div className="relative aspect-[4/5] overflow-hidden rounded-[var(--radius)] bg-mineral sm:aspect-[5/4] lg:aspect-[4/5]">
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
