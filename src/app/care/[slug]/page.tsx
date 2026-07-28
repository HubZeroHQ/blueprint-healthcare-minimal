import Image from "next/image";
import { notFound } from "next/navigation";

import { Container } from "@/components/layout/Container";
import { Page } from "@/components/layout/Page";
import { Section } from "@/components/layout/Section";
import { AppointmentCta } from "@/components/shared/AppointmentCta";
import { PageHero } from "@/components/shared/PageHero";
import { careServices, doctors } from "@/config/content";
import { createMetadata } from "@/seo/createMetadata";

export function generateStaticParams() {
  return careServices.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = careServices.find((item) => item.slug === slug);

  if (!service) return {};

  return createMetadata({
    title: service.name,
    description: service.description,
    canonical: `/care/${service.slug}`,
  });
}

export default async function CareDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = careServices.find((item) => item.slug === slug);

  if (!service) notFound();

  const relatedDoctors = doctors.filter(
    (doctor) =>
      doctor.specialty.toLowerCase().includes(service.name.toLowerCase()) ||
      service.name.toLowerCase().includes(doctor.specialty.toLowerCase())
  );

  return (
    <Page>
      <PageHero
        title={service.name}
        description={service.description}
        image={service.image}
        imageAlt={`A calm fictional ${service.name.toLowerCase()} care setting`}
        primaryAction={{ label: "Book an appointment", href: "/appointments" }}
        secondaryAction={{ label: "Find a doctor", href: "/doctors" }}
        breadcrumbs={[
          { name: "Home", href: "/" },
          { name: "Care", href: "/care" },
          { name: service.name, href: `/care/${service.slug}` },
        ]}
      />
      <Section className="bg-mineral">
        <Container>
          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <h2 className="text-4xl font-medium tracking-[-0.05em]">
                A good place to start
              </h2>
              <ul className="mt-7 grid gap-3">
                {service.appropriateFor.map((item) => (
                  <li key={item} className="border-t border-line py-4 text-lg">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="text-4xl font-medium tracking-[-0.05em]">
                Services may include
              </h2>
              <ul className="mt-7 grid gap-3">
                {service.services.map((item) => (
                  <li key={item} className="border-t border-line py-4 text-lg">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <p className="mt-12 max-w-2xl text-sm leading-6 text-ink-muted">
            This information is educational and does not replace individualized
            medical advice. A qualified clinician can help determine the most
            appropriate setting for your concern.
          </p>
        </Container>
      </Section>
      {relatedDoctors.length > 0 && (
        <Section>
          <Container>
            <h2 className="text-4xl font-medium tracking-[-0.05em]">
              Meet a care team member
            </h2>
            <div className="mt-8 grid gap-8 md:grid-cols-2">
              {relatedDoctors.map((doctor) => (
                <article key={doctor.slug} className="grid grid-cols-[8rem_1fr] gap-5">
                  <div className="relative aspect-square overflow-hidden rounded-[var(--radius)] bg-mineral">
                    <Image
                      src={doctor.image}
                      alt={`${doctor.name}, ${doctor.credentials}`}
                      fill
                      sizes="128px"
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <h3 className="text-xl font-medium">
                      {doctor.name}, {doctor.credentials}
                    </h3>
                    <p className="mt-1 text-evergreen">{doctor.specialty}</p>
                    <p className="mt-3 text-sm leading-6 text-ink-muted">
                      {doctor.bio}
                    </p>
                  </div>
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
