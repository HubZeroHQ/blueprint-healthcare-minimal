import Image from "next/image";
import Link from "next/link";

import { Container } from "@/components/layout/Container";
import { Page } from "@/components/layout/Page";
import { Section } from "@/components/layout/Section";
import { EditorialLinkList } from "@/components/shared/EditorialLinkList";
import { PageHero } from "@/components/shared/PageHero";
import { Reveal } from "@/components/shared/Reveal";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { resources } from "@/config/content";
import { createMetadata } from "@/seo/createMetadata";

export const metadata = createMetadata({
  title: "Health guides",
  description:
    "Browse fictional, clinician-reviewed health guides from Astera Health.",
  canonical: "/resources",
});

const [featuredResource, ...recentResources] = resources;

export default function ResourcesPage() {
  return (
    <Page>
      <PageHero
        eyebrow="Health guides"
        title="Useful answers, reviewed with care."
        description="Educational guides written in plain language to support informed conversations with qualified healthcare professionals."
      />

      <Section className="pt-0" spacing="spacious">
        <Container>
          <div className="grid gap-14 lg:grid-cols-[1.25fr_0.75fr] lg:items-start lg:gap-16">
            <Reveal>
              <article>
                <Link
                  href={`/resources/${featuredResource.slug}`}
                  className="group block"
                >
                  <div className="relative aspect-[16/9] overflow-hidden rounded-[var(--radius)] bg-mineral">
                    <Image
                      src={featuredResource.image}
                      alt=""
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 63vw"
                      className="object-cover"
                    />
                  </div>
                  <p className="mt-6 text-sm font-semibold text-evergreen">
                    Featured guide
                  </p>
                  <h2 className="mt-3 max-w-4xl text-[clamp(2.6rem,5vw,5.2rem)] font-medium leading-none tracking-[-0.06em] transition-colors group-hover:text-evergreen">
                    {featuredResource.title}
                  </h2>
                  <p className="mt-5 max-w-2xl text-lg leading-8 text-ink-muted">
                    {featuredResource.summary}
                  </p>
                  <p className="mt-4 text-sm text-ink-subtle">
                    Reviewed {featuredResource.reviewed} by{" "}
                    {featuredResource.reviewer}
                  </p>
                </Link>
              </article>
            </Reveal>

            <aside aria-labelledby="recently-reviewed-title">
              <h2
                id="recently-reviewed-title"
                className="text-xl font-semibold tracking-[-0.025em]"
              >
                Recently reviewed
              </h2>
              <EditorialLinkList
                headingLevel={3}
                className="mt-5"
                items={recentResources.map((resource) => ({
                  href: `/resources/${resource.slug}`,
                  title: resource.title,
                  meta: resource.reviewed,
                }))}
              />
            </aside>
          </div>
        </Container>
      </Section>

      <Section className="bg-mineral" spacing="spacious">
        <Container>
          <div className="grid gap-14 lg:grid-cols-[0.68fr_1.32fr] lg:gap-20">
            <div>
              <h2 className="text-[clamp(2.7rem,5vw,4.8rem)] font-medium leading-none tracking-[-0.055em]">
                Choose a reading path.
              </h2>
              <p className="mt-6 max-w-md text-lg leading-8 text-ink-muted">
                Start with the question closest to the conversation you are
                preparing to have.
              </p>
            </div>
            <div className="grid gap-12 sm:grid-cols-2">
              <div>
                <h3 className="text-2xl font-medium tracking-[-0.035em]">
                  Prepare for care
                </h3>
                <p className="mt-3 leading-7 text-ink-muted">
                  Get ready for an appointment or understand when a video visit
                  may fit.
                </p>
                <div className="mt-5 flex flex-col items-start gap-2">
                  <Link
                    href={`/resources/${resources[0].slug}`}
                    className="font-semibold text-evergreen underline underline-offset-4"
                  >
                    Primary care visits
                  </Link>
                  <Link
                    href={`/resources/${resources[1].slug}`}
                    className="font-semibold text-evergreen underline underline-offset-4"
                  >
                    Virtual care
                  </Link>
                </div>
              </div>
              <div>
                <h3 className="text-2xl font-medium tracking-[-0.035em]">
                  Make informed decisions
                </h3>
                <p className="mt-3 leading-7 text-ink-muted">
                  Bring clearer questions to conversations about medicines,
                  coverage, and billing.
                </p>
                <div className="mt-5 flex flex-col items-start gap-2">
                  <Link
                    href={`/resources/${resources[2].slug}`}
                    className="font-semibold text-evergreen underline underline-offset-4"
                  >
                    New prescriptions
                  </Link>
                  <Link
                    href={`/resources/${resources[3].slug}`}
                    className="font-semibold text-evergreen underline underline-offset-4"
                  >
                    Care costs
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      <Section spacing="compact">
        <Container>
          <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-3xl font-medium tracking-[-0.04em]">
                Preparing for a visit?
              </h2>
              <p className="mt-3 max-w-xl leading-7 text-ink-muted">
                Patient resources bring appointment, insurance, accessibility,
                and virtual care guidance together.
              </p>
            </div>
            <ButtonLink href="/patients" variant="secondary">
              Patient resources
            </ButtonLink>
          </div>
        </Container>
      </Section>
    </Page>
  );
}
