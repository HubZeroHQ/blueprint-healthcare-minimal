import Image from "next/image";
import Link from "next/link";

import { Container } from "@/components/layout/Container";
import { Page } from "@/components/layout/Page";
import { Section } from "@/components/layout/Section";
import { AppointmentCta } from "@/components/shared/AppointmentCta";
import { PageHero } from "@/components/shared/PageHero";
import { Reveal } from "@/components/shared/Reveal";
import { ButtonLink } from "@/components/ui/ButtonLink";
import {
  careServices,
  doctors,
  getLocation,
} from "@/config/content";
import { createMetadata } from "@/seo/createMetadata";

export const metadata = createMetadata({
  title: "Doctors and clinicians",
  description:
    "Meet Astera Health's fictional physicians and clinicians by specialty, language, and location.",
  canonical: "/doctors",
});

const [featuredDoctor, ...directoryDoctors] = doctors;

export default function DoctorsPage() {
  const featuredLocation = getLocation(featuredDoctor.locationSlug);

  return (
    <Page>
      <PageHero
        eyebrow="Doctors and clinicians"
        title="Find someone who listens."
        description="Explore our fictional care team by specialty, location, and language. Each profile demonstrates the details patients need before choosing a clinician."
        primaryAction={{ label: "Book an appointment", href: "/appointments" }}
      />

      <Section className="pt-0" spacing="spacious">
        <Container>
          <Reveal className="grid items-center gap-12 lg:grid-cols-[0.78fr_1.22fr] lg:gap-20">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[var(--radius)] bg-mineral">
              <Image
                src={featuredDoctor.image}
                alt=""
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
            <div>
              <p className="text-sm font-semibold text-evergreen">
                Featured clinician
              </p>
              <h2 className="mt-4 text-[clamp(3rem,6vw,6.2rem)] font-medium leading-[0.94] tracking-[-0.065em]">
                {featuredDoctor.name}, {featuredDoctor.credentials}
              </h2>
              <p className="mt-5 text-xl text-evergreen">
                {featuredDoctor.specialty}
              </p>
              <p className="mt-7 max-w-2xl text-lg leading-8 text-ink-muted">
                {featuredDoctor.bio}
              </p>
              <dl className="mt-8 grid max-w-2xl gap-6 border-t border-line pt-6 sm:grid-cols-2">
                <div>
                  <dt className="text-sm font-semibold">Languages</dt>
                  <dd className="mt-2 text-ink-muted">
                    {featuredDoctor.languages.join(", ")}
                  </dd>
                </div>
                <div>
                  <dt className="text-sm font-semibold">Location</dt>
                  <dd className="mt-2 text-ink-muted">
                    {featuredLocation?.name}
                  </dd>
                </div>
              </dl>
              <ButtonLink
                href={`/doctors/${featuredDoctor.slug}`}
                variant="text"
                className="mt-6"
              >
                View clinician profile
              </ButtonLink>
            </div>
          </Reveal>
        </Container>
      </Section>

      <Section className="bg-mineral" spacing="spacious">
        <Container>
          <div className="max-w-3xl">
            <h2 className="text-balance text-[clamp(2.7rem,5vw,4.8rem)] font-medium leading-none tracking-[-0.055em]">
              Meet the care team.
            </h2>
            <p className="mt-6 max-w-xl text-lg leading-8 text-ink-muted">
              Compare areas of focus, languages, and clinic locations before
              opening a complete profile.
            </p>
          </div>
          <ul className="mt-12 border-t border-line">
            {directoryDoctors.map((doctor) => {
              const location = getLocation(doctor.locationSlug);

              return (
                <li key={doctor.slug} className="border-b border-line">
                  <Link
                    href={`/doctors/${doctor.slug}`}
                    className="group grid gap-5 py-6 focus-visible:outline-offset-4 sm:grid-cols-[5rem_minmax(0,1fr)] sm:items-center lg:grid-cols-[5rem_1.1fr_0.8fr_0.9fr_auto] lg:gap-8"
                  >
                    <div className="relative aspect-square overflow-hidden rounded-[var(--radius)] bg-canvas">
                      <Image
                        src={doctor.image}
                        alt=""
                        fill
                        sizes="80px"
                        className="object-cover"
                      />
                    </div>
                    <h3 className="text-2xl font-medium tracking-[-0.035em] transition-colors group-hover:text-evergreen lg:text-3xl">
                      {doctor.name}, {doctor.credentials}
                    </h3>
                    <p className="text-evergreen">{doctor.specialty}</p>
                    <div className="text-sm leading-6 text-ink-muted">
                      <p>{doctor.languages.join(", ")}</p>
                      <p>{location?.name}</p>
                    </div>
                    <span
                      aria-hidden="true"
                      className="hidden text-xl text-evergreen lg:block"
                    >
                      →
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </Container>
      </Section>

      <Section spacing="compact">
        <Container>
          <div className="grid gap-8 lg:grid-cols-[0.55fr_1.45fr]">
            <h2 className="text-3xl font-medium tracking-[-0.04em]">
              Areas of care
            </h2>
            <ul className="grid gap-x-8 gap-y-5 sm:grid-cols-2 lg:grid-cols-3">
              {careServices.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/care/${service.slug}`}
                    className="text-lg font-medium underline decoration-line underline-offset-4 hover:decoration-evergreen"
                  >
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </Section>

      <AppointmentCta variant="split" />
    </Page>
  );
}
