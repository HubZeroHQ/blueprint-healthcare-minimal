import Image from "next/image";
import { notFound } from "next/navigation";

import { Container } from "@/components/layout/Container";
import { Page } from "@/components/layout/Page";
import { Section } from "@/components/layout/Section";
import { AppointmentCta } from "@/components/shared/AppointmentCta";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { JsonLd } from "@/components/shared/JsonLd";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { doctors, getLocation } from "@/config/content";
import { site } from "@/config/site";
import { createMetadata } from "@/seo/createMetadata";
import { physicianJsonLd } from "@/seo/jsonLd";

export function generateStaticParams() {
  return doctors.map((doctor) => ({ slug: doctor.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const doctor = doctors.find((item) => item.slug === slug);
  if (!doctor) return {};

  return createMetadata({
    title: `${doctor.name}, ${doctor.credentials}`,
    description: `${doctor.name} is a fictional ${doctor.specialty.toLowerCase()} clinician at Astera Health.`,
    canonical: `/doctors/${doctor.slug}`,
  });
}

export default async function DoctorDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const doctor = doctors.find((item) => item.slug === slug);
  if (!doctor) notFound();

  const location = getLocation(doctor.locationSlug);

  return (
    <Page>
      <JsonLd
        data={physicianJsonLd({
          name: doctor.name,
          credentials: doctor.credentials,
          specialty: doctor.specialty,
          image: doctor.image,
          url: `${site.url}/doctors/${doctor.slug}`,
          locationName: location?.name,
        })}
      />
      <section className="pb-16 pt-8 md:pb-24 md:pt-12">
        <Container>
          <Breadcrumbs
            items={[
              { name: "Home", href: "/" },
              { name: "Doctors", href: "/doctors" },
              {
                name: doctor.name,
                href: `/doctors/${doctor.slug}`,
              },
            ]}
          />
          <div className="mt-10 grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[var(--radius)] bg-mineral">
              <Image
                src={doctor.image}
                alt={`${doctor.name}, ${doctor.credentials}`}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
            </div>
            <div className="self-center">
              <p className="eyebrow">{doctor.specialty}</p>
              <h1 className="mt-4 text-[clamp(3rem,6vw,5.8rem)] font-medium leading-[0.98] tracking-[-0.06em]">
                {doctor.name}, {doctor.credentials}
              </h1>
              <p className="mt-7 max-w-xl text-lg leading-8 text-ink-muted">
                {doctor.bio}
              </p>
              <dl className="mt-8 grid gap-5 border-t border-line pt-6 sm:grid-cols-2">
                <div>
                  <dt className="text-sm font-semibold">Languages</dt>
                  <dd className="mt-1 text-ink-muted">
                    {doctor.languages.join(", ")}
                  </dd>
                </div>
                <div>
                  <dt className="text-sm font-semibold">Location</dt>
                  <dd className="mt-1 text-ink-muted">
                    {location?.name ?? "Virtual care"}
                  </dd>
                </div>
              </dl>
              <div className="mt-8 flex flex-col items-start gap-3 sm:flex-row">
                <ButtonLink href="/appointments">Request an appointment</ButtonLink>
                <a
                  href={site.contact.phoneHref}
                  className="py-3 font-semibold text-evergreen underline underline-offset-4"
                >
                  Call care support
                </a>
              </div>
            </div>
          </div>
        </Container>
      </section>
      <Section className="bg-mineral">
        <Container size="text">
          <h2 className="text-4xl font-medium tracking-[-0.05em]">
            About this profile
          </h2>
          <p className="mt-6 text-lg leading-8 text-ink-muted">
            This clinician, biography, credential presentation, and photograph
            are fictional. The profile demonstrates a reusable structure for
            professional healthcare directories without representing a real
            person or medical relationship.
          </p>
        </Container>
      </Section>
      <AppointmentCta />
    </Page>
  );
}
