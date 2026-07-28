import Image from "next/image";
import Link from "next/link";

import { Container } from "@/components/layout/Container";
import { Page } from "@/components/layout/Page";
import { Section } from "@/components/layout/Section";
import { AppointmentCta } from "@/components/shared/AppointmentCta";
import { PageHero } from "@/components/shared/PageHero";
import { Reveal } from "@/components/shared/Reveal";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { locations } from "@/config/content";
import { createMetadata } from "@/seo/createMetadata";

export const metadata = createMetadata({
  title: "Locations",
  description:
    "Find fictional Astera Health clinics, services, hours, phone numbers, and access information.",
  canonical: "/locations",
});

const [featuredLocation, ...comparisonLocations] = locations;

export default function LocationsPage() {
  return (
    <Page>
      <PageHero
        eyebrow="Locations"
        title="Care, closer to home."
        description="Compare services, hours, and access details across three fictional community clinics."
        primaryAction={{ label: "Book an appointment", href: "/appointments" }}
      />

      <Section className="pt-0" spacing="spacious">
        <Container>
          <Reveal className="grid items-stretch gap-10 lg:grid-cols-[1.35fr_0.65fr] lg:gap-0">
            <div className="relative min-h-[24rem] overflow-hidden rounded-[var(--radius)] bg-mineral lg:min-h-[38rem] lg:rounded-r-none">
              <Image
                src={featuredLocation.image}
                alt={`Exterior of ${featuredLocation.name}`}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 68vw"
                className="object-cover"
              />
            </div>
            <div className="flex flex-col justify-between bg-mineral p-7 sm:p-10 lg:rounded-r-[var(--radius)] lg:p-12">
              <div>
                <p className="text-sm font-semibold text-evergreen">
                  {featuredLocation.city}
                </p>
                <h2 className="mt-4 text-[clamp(2.5rem,4vw,4.5rem)] font-medium leading-none tracking-[-0.055em]">
                  {featuredLocation.name}
                </h2>
                <address className="mt-6 not-italic leading-7 text-ink-muted">
                  {featuredLocation.address}
                </address>
                <dl className="mt-8 space-y-6">
                  <div>
                    <dt className="text-sm font-semibold">Hours</dt>
                    <dd className="mt-2 space-y-1 text-sm leading-6 text-ink-muted">
                      {featuredLocation.hours.map((hours) => (
                        <p key={hours}>{hours}</p>
                      ))}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-sm font-semibold">Services</dt>
                    <dd className="mt-2 text-sm leading-6 text-ink-muted">
                      {featuredLocation.services.join(", ")}
                    </dd>
                  </div>
                </dl>
              </div>
              <ButtonLink
                href={`/locations/${featuredLocation.slug}`}
                variant="text"
                className="mt-8"
              >
                View location details
              </ButtonLink>
            </div>
          </Reveal>
        </Container>
      </Section>

      <Section className="bg-mineral" spacing="spacious">
        <Container>
          <div className="max-w-3xl">
            <h2 className="text-balance text-[clamp(2.7rem,5vw,4.8rem)] font-medium leading-none tracking-[-0.055em]">
              Compare locations.
            </h2>
            <p className="mt-6 max-w-xl text-lg leading-8 text-ink-muted">
              Review practical details side by side, then open a location for
              its complete profile.
            </p>
          </div>

          <div className="mt-12 hidden overflow-hidden md:block">
            <table className="w-full table-fixed border-collapse text-left">
              <thead>
                <tr className="border-b border-evergreen">
                  <th scope="col" className="w-1/4 pb-5 pr-8 text-sm font-semibold">
                    Compare
                  </th>
                  {comparisonLocations.map((location) => (
                    <th
                      key={location.slug}
                      scope="col"
                      className="pb-5 pr-8 text-2xl font-medium tracking-[-0.035em]"
                    >
                      <Link
                        href={`/locations/${location.slug}`}
                        className="hover:text-evergreen"
                      >
                        {location.name}
                      </Link>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="align-top">
                <tr className="border-b border-line">
                  <th scope="row" className="py-6 pr-8 text-sm font-semibold">
                    Address
                  </th>
                  {comparisonLocations.map((location) => (
                    <td key={location.slug} className="py-6 pr-8 leading-7 text-ink-muted">
                      {location.address}
                    </td>
                  ))}
                </tr>
                <tr className="border-b border-line">
                  <th scope="row" className="py-6 pr-8 text-sm font-semibold">
                    Hours
                  </th>
                  {comparisonLocations.map((location) => (
                    <td key={location.slug} className="py-6 pr-8 text-sm leading-6 text-ink-muted">
                      {location.hours.map((hours) => (
                        <p key={hours}>{hours}</p>
                      ))}
                    </td>
                  ))}
                </tr>
                <tr>
                  <th scope="row" className="py-6 pr-8 text-sm font-semibold">
                    Services
                  </th>
                  {comparisonLocations.map((location) => (
                    <td key={location.slug} className="py-6 pr-8 leading-7 text-ink-muted">
                      {location.services.join(", ")}
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>

          <div className="mt-10 grid gap-10 md:hidden">
            {comparisonLocations.map((location) => (
              <article key={location.slug} className="border-t border-evergreen pt-6">
                <h3 className="text-3xl font-medium tracking-[-0.04em]">
                  {location.name}
                </h3>
                <p className="mt-3 leading-7 text-ink-muted">{location.address}</p>
                <div className="mt-5">
                  <p className="text-sm font-semibold">Hours</p>
                  <div className="mt-2 text-sm leading-6 text-ink-muted">
                    {location.hours.map((hours) => (
                      <p key={hours}>{hours}</p>
                    ))}
                  </div>
                </div>
                <ButtonLink
                  href={`/locations/${location.slug}`}
                  variant="text"
                  className="mt-5"
                >
                  View location
                </ButtonLink>
              </article>
            ))}
          </div>
        </Container>
      </Section>

      <Section spacing="compact">
        <Container>
          <div className="grid gap-6 lg:grid-cols-[0.7fr_1.3fr] lg:items-center">
            <h2 className="text-3xl font-medium tracking-[-0.04em]">
              Plan for your visit
            </h2>
            <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="max-w-2xl leading-7 text-ink-muted">
                Review communication support and digital accessibility, or call
                the clinic before arriving with a specific accommodation need.
              </p>
              <Link
                href="/accessibility"
                className="shrink-0 font-semibold text-evergreen underline underline-offset-4"
              >
                Accessibility
              </Link>
            </div>
          </div>
        </Container>
      </Section>

      <AppointmentCta />
    </Page>
  );
}
