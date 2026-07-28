import Image from "next/image";

import { Container } from "@/components/layout/Container";
import { Page } from "@/components/layout/Page";
import { Section } from "@/components/layout/Section";
import { AppointmentCta } from "@/components/shared/AppointmentCta";
import { EditorialLinkList } from "@/components/shared/EditorialLinkList";
import { PageHero } from "@/components/shared/PageHero";
import { ProcessPath } from "@/components/shared/ProcessPath";
import { Reveal } from "@/components/shared/Reveal";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { careServices } from "@/config/content";
import { createMetadata } from "@/seo/createMetadata";

export const metadata = createMetadata({
  title: "Care and services",
  description:
    "Explore primary, urgent, specialty, mental health, and virtual care at fictional Astera Health.",
  canonical: "/care",
});

const [featuredService, ...additionalServices] = careServices;

const carePath = [
  {
    title: "Start with primary care",
    body: "For preventive visits, ongoing concerns, and care that benefits from a long-term relationship.",
  },
  {
    title: "Use same-day care",
    body: "For a non-life-threatening illness or injury that needs prompt attention.",
  },
  {
    title: "See a specialist",
    body: "For a focused condition, advanced evaluation, or a referral from another clinician.",
  },
];

export default function CarePage() {
  return (
    <Page>
      <PageHero
        eyebrow="Care and services"
        title="The right care starts with a clear next step."
        description="Explore common starting points, then choose a service to understand what it offers and when it may be appropriate."
        primaryAction={{ label: "Book an appointment", href: "/appointments" }}
      />

      <Section className="pt-0" spacing="spacious">
        <Container>
          <Reveal className="grid items-end gap-10 lg:grid-cols-[1.25fr_0.75fr] lg:gap-16">
            <div className="relative aspect-[5/4] overflow-hidden rounded-[var(--radius)] bg-mineral lg:aspect-[6/5]">
              <Image
                src={featuredService.image}
                alt=""
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 63vw"
                className="object-cover"
              />
            </div>
            <div className="pb-2 lg:pb-10">
              <p className="text-sm font-semibold text-evergreen">
                A common place to begin
              </p>
              <h2 className="mt-4 text-[clamp(2.8rem,5vw,5.2rem)] font-medium leading-none tracking-[-0.06em]">
                {featuredService.name}
              </h2>
              <p className="mt-6 max-w-lg text-lg leading-8 text-ink-muted">
                {featuredService.description}
              </p>
              <ButtonLink
                href={`/care/${featuredService.slug}`}
                variant="text"
                className="mt-6"
              >
                Explore primary care
              </ButtonLink>
            </div>
          </Reveal>
        </Container>
      </Section>

      <Section className="bg-mineral" spacing="spacious">
        <Container>
          <div className="max-w-3xl">
            <h2 className="text-balance text-[clamp(2.7rem,5vw,4.8rem)] font-medium leading-none tracking-[-0.055em]">
              More ways to find the right support.
            </h2>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-ink-muted">
              Each service page explains what the care team can address and
              when another starting point may be more useful.
            </p>
          </div>
          <EditorialLinkList
            className="mt-12"
            roomy
            items={additionalServices.map((service) => ({
              href: `/care/${service.slug}`,
              title: service.name,
              summary: service.summary,
            }))}
          />
        </Container>
      </Section>

      <Section spacing="spacious">
        <Container>
          <Reveal className="reveal-sequence">
            <div className="max-w-3xl" data-reveal-item>
              <h2 className="text-balance text-[clamp(2.7rem,5vw,4.8rem)] font-medium leading-none tracking-[-0.055em]">
                Not sure where to start?
              </h2>
              <p className="mt-6 max-w-xl text-lg leading-8 text-ink-muted">
                These paths can help narrow the choice. Care support can help
                if the right option is still unclear.
              </p>
            </div>
            <ProcessPath steps={carePath} className="mt-14" />
          </Reveal>
        </Container>
      </Section>

      <AppointmentCta variant="split" />
    </Page>
  );
}
