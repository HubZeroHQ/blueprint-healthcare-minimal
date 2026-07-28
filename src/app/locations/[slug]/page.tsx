import Image from "next/image";
import { notFound } from "next/navigation";

import { Container } from "@/components/layout/Container";
import { Page } from "@/components/layout/Page";
import { Section } from "@/components/layout/Section";
import { AppointmentCta } from "@/components/shared/AppointmentCta";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { JsonLd } from "@/components/shared/JsonLd";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { doctors, locations } from "@/config/content";
import { createMetadata } from "@/seo/createMetadata";
import { medicalClinicJsonLd } from "@/seo/jsonLd";
import { site } from "@/config/site";

export function generateStaticParams() {
  return locations.map((location) => ({ slug: location.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const location = locations.find((item) => item.slug === slug);
  if (!location) return {};

  return createMetadata({
    title: location.name,
    description: `Hours, services, address, and contact information for fictional ${location.name}.`,
    canonical: `/locations/${location.slug}`,
  });
}

export default async function LocationDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const location = locations.find((item) => item.slug === slug);
  if (!location) notFound();

  const locationDoctors = doctors.filter(
    (doctor) => doctor.locationSlug === location.slug
  );

  return (
    <Page>
      <JsonLd
        data={medicalClinicJsonLd({
          name: location.name,
          url: `${site.url}/locations/${location.slug}`,
          image: location.image,
          address: location.address,
          telephone: location.phone,
          areaServed: location.city,
        })}
      />
      <section className="pb-16 pt-8 md:pb-24 md:pt-12">
        <Container>
          <Breadcrumbs
            items={[
              { name: "Home", href: "/" },
              { name: "Locations", href: "/locations" },
              {
                name: location.name,
                href: `/locations/${location.slug}`,
              },
            ]}
          />
          <div className="mt-10 grid gap-12 lg:grid-cols-2">
            <div>
              <p className="eyebrow">{location.city}</p>
              <h1 className="mt-4 text-[clamp(3rem,6vw,5.8rem)] font-medium leading-[0.98] tracking-[-0.06em]">
                {location.name}
              </h1>
              <address className="mt-7 not-italic text-lg leading-8 text-ink-muted">
                {location.address}
                <br />
                <a
                  href={location.phoneHref}
                  className="font-semibold text-evergreen underline underline-offset-4"
                >
                  {location.phone}
                </a>
              </address>
              <div className="mt-8 flex flex-col items-start gap-2 sm:flex-row">
                <ButtonLink href="/appointments">Book an appointment</ButtonLink>
                <ButtonLink href="/contact" variant="text">
                  Ask a question
                </ButtonLink>
              </div>
            </div>
            <div className="relative aspect-[5/4] overflow-hidden rounded-[var(--radius)] bg-mineral">
              <Image
                src={location.image}
                alt={`Exterior of ${location.name}`}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </Container>
      </section>
      <Section className="bg-mineral">
        <Container>
          <div className="grid gap-12 md:grid-cols-2">
            <div>
              <h2 className="text-3xl font-medium tracking-[-0.04em]">Hours</h2>
              <ul className="mt-6 border-t border-line">
                {location.hours.map((hours) => (
                  <li key={hours} className="border-b border-line py-4">
                    {hours}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="text-3xl font-medium tracking-[-0.04em]">
                Services
              </h2>
              <ul className="mt-6 border-t border-line">
                {location.services.map((service) => (
                  <li key={service} className="border-b border-line py-4">
                    {service}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </Section>
      {locationDoctors.length > 0 && (
        <Section>
          <Container>
            <h2 className="text-4xl font-medium tracking-[-0.05em]">
              Clinicians at this location
            </h2>
            <div className="mt-8 grid gap-6 md:grid-cols-2">
              {locationDoctors.map((doctor) => (
                <article key={doctor.slug} className="border-t border-line py-5">
                  <h3 className="text-xl font-medium">
                    {doctor.name}, {doctor.credentials}
                  </h3>
                  <p className="mt-1 text-evergreen">{doctor.specialty}</p>
                </article>
              ))}
            </div>
          </Container>
        </Section>
      )}
      <AppointmentCta />
    </Page>
  );
}
