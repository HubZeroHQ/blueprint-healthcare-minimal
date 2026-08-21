import Image from "next/image";
import Link from "next/link";

import { Container } from "@/components/layout/Container";
import { Page } from "@/components/layout/Page";
import { Section } from "@/components/layout/Section";
import { AppointmentCta } from "@/components/shared/AppointmentCta";
import { EditorialLinkList } from "@/components/shared/EditorialLinkList";
import { ProcessPath } from "@/components/shared/ProcessPath";
import { Reveal } from "@/components/shared/Reveal";
import { ButtonLink } from "@/components/ui/ButtonLink";
import {
  brand,
  careServices,
  doctors,
  getLocation,
  locations,
  patientExperience,
  resources,
} from "@/config/content";
import { createMetadata } from "@/seo/createMetadata";

export const metadata = createMetadata({
  description:
    "Find primary, specialty, urgent, and virtual care through Astera Health, a fictional patient-centered healthcare network.",
  canonical: "/",
  keywords: [
    "fictional healthcare network",
    "primary care",
    "specialty care",
    "virtual care",
  ],
});

export default function HomePage() {
  return (
    <Page>
      <section className="pb-20 pt-8 md:pb-28 md:pt-12">
        <Container>
          <div className="grid min-h-[calc(100dvh-8rem)] content-center gap-10 lg:grid-cols-12 lg:gap-x-10">
            <div className="lg:col-span-9 lg:py-6">
              <h1 className="max-w-[14ch] text-balance text-[clamp(4rem,7.6vw,8rem)] leading-[0.86] tracking-[-0.065em]">
                Care that meets you clearly.
              </h1>
            </div>
            <div className="flex flex-col justify-end lg:col-span-3 lg:pb-8">
              <p className="max-w-md text-lg leading-8 text-ink-muted md:text-xl">
                Primary, specialty, and virtual care designed around real life.
              </p>
              <div className="mt-8 flex flex-col items-start gap-3 sm:flex-row sm:items-center lg:flex-col lg:items-start xl:flex-row xl:items-center">
                <ButtonLink href="/care">Find care</ButtonLink>
                <ButtonLink href="/doctors" variant="text">
                  Find a doctor
                </ButtonLink>
              </div>
            </div>
            <div className="relative aspect-[4/5] overflow-hidden rounded-[var(--radius)] bg-mineral sm:aspect-[16/9] lg:col-span-10 lg:col-start-3 lg:aspect-[16/7]">
              <Image
                src="/images/astera-hero.webp"
                alt="A physician listening during a patient consultation"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 84vw"
                className="object-cover"
              />
            </div>
          </div>
        </Container>
      </section>

      <Section>
        <Container>
          <Reveal className="grid gap-12 lg:grid-cols-[0.78fr_1.22fr]">
            <div>
              <h2 className="max-w-[11ch] text-[clamp(2.6rem,5vw,4.8rem)] font-medium leading-none tracking-[-0.055em]">
                Start with what you need.
              </h2>
              <p className="mt-6 max-w-sm text-lg leading-8 text-ink-muted">
                Different needs call for different care. These four paths are a
                practical place to begin.
              </p>
              <div className="relative mt-10 aspect-[5/4] overflow-hidden rounded-[var(--radius)] bg-mineral lg:mt-16">
                <Image
                  src="/images/care-at-home.webp"
                  alt="A patient relaxing at home while planning her care"
                  fill
                  sizes="(max-width: 1024px) 100vw, 38vw"
                  className="object-cover"
                />
              </div>
            </div>
            <div className="grid md:grid-cols-2">
              {careServices.slice(0, 4).map((service, index) => (
                <article
                  key={service.slug}
                  className={`border-line py-8 md:px-8 md:py-10 ${
                    index > 1 ? "border-t" : ""
                  } ${index % 2 === 1 ? "md:border-l" : ""}`}
                >
                  <h3 className="text-2xl font-medium tracking-[-0.035em] md:text-3xl">
                    {service.name}
                  </h3>
                  <p className="mt-4 max-w-sm leading-7 text-ink-muted">
                    {service.summary}
                  </p>
                  <ButtonLink
                    href={`/care/${service.slug}`}
                    variant="text"
                    className="mt-5"
                  >
                    Explore care
                  </ButtonLink>
                </article>
              ))}
            </div>
          </Reveal>
        </Container>
      </Section>

      <Section className="bg-evergreen text-white">
        <Container>
          <Reveal className="grid gap-12 lg:grid-cols-[0.7fr_1.3fr]">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-white/85">
              Patient perspective
            </p>
            <div className="grid gap-12 md:grid-cols-2">
              {patientExperience.map((story) => (
                <figure key={story.name}>
                  <blockquote className="text-2xl font-medium leading-snug tracking-[-0.035em] md:text-3xl">
                    “{story.quote}”
                  </blockquote>
                  <figcaption className="mt-6 text-sm leading-6 text-white/85">
                    {story.name}, {story.context}
                  </figcaption>
                </figure>
              ))}
            </div>
          </Reveal>
        </Container>
      </Section>

      <Section className="bg-mineral" spacing="spacious">
        <Container>
          <Reveal className="grid gap-14 lg:grid-cols-[1.12fr_0.88fr] lg:gap-20">
            <div>
              <div className="max-w-3xl">
                <p className="eyebrow">How we care</p>
                <h2 className="mt-4 text-balance text-[clamp(2.7rem,5.2vw,5rem)] font-medium leading-none tracking-[-0.06em]">
                  The care plan should make sense to you.
                </h2>
                <p className="mt-6 max-w-2xl text-lg leading-8 text-ink-muted">
                  We bring together the right people and information so care
                  feels connected, thoughtful, and clear.
                </p>
              </div>
              <div className="relative mt-10 aspect-[5/4] min-h-[24rem] overflow-hidden rounded-[var(--radius)]">
                <Image
                  src="/images/care-team.webp"
                  alt="A multidisciplinary care team discussing a coordinated plan"
                  fill
                  sizes="(max-width: 1024px) 100vw, 56vw"
                  className="object-cover"
                />
              </div>
            </div>
            <ProcessPath
              orientation="vertical"
              className="self-end reveal-sequence"
              steps={brand.values.map((value) => ({
                title: value.title,
                body: value.description,
              }))}
            />
          </Reveal>
        </Container>
      </Section>

      <Section spacing="spacious">
        <Container>
          <Reveal className="grid gap-14 lg:grid-cols-[0.88fr_1.12fr] lg:gap-20">
            <div>
              <h2 className="text-balance text-[clamp(2.6rem,5vw,4.8rem)] font-medium leading-none tracking-[-0.055em]">
                Care begins with someone who listens.
              </h2>
              <p className="mt-6 max-w-xl text-lg leading-8 text-ink-muted">
                Meet fictional clinicians whose profiles show how a reusable
                healthcare directory can communicate expertise clearly.
              </p>
              <ButtonLink href="/doctors" variant="text" className="mt-7">
                View all doctors
              </ButtonLink>
            </div>
            <div>
              <article>
                <Link
                  href={`/doctors/${doctors[0].slug}`}
                  className="group grid gap-7 sm:grid-cols-[0.82fr_1.18fr] sm:items-end"
                >
                  <div className="relative aspect-[4/5] overflow-hidden rounded-[var(--radius)] bg-mineral">
                    <Image
                      src={doctors[0].image}
                      alt=""
                      fill
                      sizes="(max-width: 640px) 100vw, 28vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="pb-1">
                    <p className="text-sm font-semibold text-evergreen">
                      Featured clinician
                    </p>
                    <h3 className="mt-3 text-3xl font-medium tracking-[-0.04em] group-hover:text-evergreen md:text-4xl">
                      {doctors[0].name}, {doctors[0].credentials}
                    </h3>
                    <p className="mt-2 text-evergreen">
                      {doctors[0].specialty}
                    </p>
                    <p className="mt-4 leading-7 text-ink-muted">
                      {doctors[0].bio}
                    </p>
                  </div>
                </Link>
              </article>
              <EditorialLinkList
                headingLevel={3}
                className="mt-10"
                items={doctors.slice(1, 3).map((doctor) => ({
                  href: `/doctors/${doctor.slug}`,
                  title: `${doctor.name}, ${doctor.credentials}`,
                  meta: getLocation(doctor.locationSlug)?.name,
                }))}
              />
            </div>
          </Reveal>
        </Container>
      </Section>

      <Section className="bg-mineral">
        <Container>
          <Reveal className="grid items-center gap-12 lg:grid-cols-2">
            <div className="relative aspect-[5/4] overflow-hidden rounded-[var(--radius)]">
              <Image
                src="/images/northline-clinic.webp"
                alt="The quiet, landscaped entrance of a fictional Astera Health clinic"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <div>
              <h2 className="text-[clamp(2.6rem,5vw,4.8rem)] font-medium leading-none tracking-[-0.055em]">
                Care, closer to home.
              </h2>
              <div className="mt-8">
                {locations.map((location) => (
                  <article
                    key={location.slug}
                    className="border-t border-line py-6"
                  >
                    <div className="flex items-start justify-between gap-6">
                      <div>
                        <h3 className="text-xl font-medium">{location.name}</h3>
                        <p className="mt-1 text-sm text-ink-muted">
                          {location.city}
                        </p>
                      </div>
                      <Link
                        href={`/locations/${location.slug}`}
                        className="shrink-0 text-sm font-semibold text-evergreen underline decoration-transparent underline-offset-4 hover:decoration-current"
                      >
                        Details
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
              <ButtonLink href="/locations" variant="text" className="mt-3">
                View all locations
              </ButtonLink>
            </div>
          </Reveal>
        </Container>
      </Section>

      <Section>
        <Container>
          <Reveal className="grid items-stretch gap-12 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <h2 className="text-[clamp(2.6rem,5vw,4.8rem)] font-medium leading-none tracking-[-0.055em]">
                Care can begin at home.
              </h2>
              <p className="mt-6 max-w-md text-lg leading-8 text-ink-muted">
                Video visits can be a convenient place to start for follow-up
                care, medication questions, and many everyday concerns.
              </p>
              <ul className="mt-8 border-t border-line">
                {[
                  "Follow-up visits",
                  "Medication questions",
                  "Everyday health concerns",
                ].map((item) => (
                  <li key={item} className="border-b border-line py-5 text-lg">
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex flex-col items-start gap-1">
                <ButtonLink href="/telehealth" variant="text">
                  Explore virtual care
                </ButtonLink>
                <ButtonLink href="/appointments" variant="text">
                  Schedule a visit
                </ButtonLink>
              </div>
            </div>
            <div className="relative min-h-[28rem] overflow-hidden rounded-[var(--radius)] bg-mineral">
              <Image
                src="/images/virtual-care.webp"
                alt="A patient speaking with a clinician from home by video"
                fill
                sizes="(max-width: 1024px) 100vw, 55vw"
                className="object-cover"
              />
            </div>
          </Reveal>
        </Container>
      </Section>

      <Section className="bg-mineral">
        <Container>
          <Reveal>
            <div className="max-w-3xl">
              <h2 className="text-balance text-[clamp(2.6rem,5vw,4.8rem)] font-medium leading-none tracking-[-0.055em]">
                Useful answers, reviewed with care.
              </h2>
              <p className="mt-6 max-w-xl text-lg leading-8 text-ink-muted">
                Clear guides designed to support informed conversations with a
                qualified healthcare professional.
              </p>
            </div>
            <div className="mt-12 grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
              <article>
                <Link href={`/resources/${resources[0].slug}`} className="group">
                  <div className="relative aspect-[16/10] overflow-hidden rounded-[var(--radius)]">
                    <Image
                      src={resources[0].image}
                      alt=""
                      fill
                      sizes="(max-width: 1024px) 100vw, 58vw"
                      className="object-cover"
                    />
                  </div>
                  <h3 className="mt-5 text-2xl font-medium tracking-[-0.035em]">
                    {resources[0].title}
                  </h3>
                  <p className="mt-2 max-w-xl leading-7 text-ink-muted">
                    {resources[0].summary}
                  </p>
                  <p className="mt-4 text-sm text-ink-subtle">
                    Reviewed {resources[0].reviewed}
                  </p>
                </Link>
              </article>
              <div className="border-t border-line">
                {resources.slice(1, 3).map((resource) => (
                  <article key={resource.slug} className="border-b border-line py-8">
                    <Link href={`/resources/${resource.slug}`} className="group">
                      <h3 className="text-2xl font-medium tracking-[-0.035em] group-hover:text-evergreen">
                        {resource.title}
                      </h3>
                      <p className="mt-3 leading-7 text-ink-muted">
                        {resource.summary}
                      </p>
                      <p className="mt-4 text-sm text-ink-subtle">
                        Reviewed {resource.reviewed}
                      </p>
                    </Link>
                  </article>
                ))}
              </div>
            </div>
            <ButtonLink href="/resources" variant="text" className="mt-8">
              Browse health guides
            </ButtonLink>
          </Reveal>
        </Container>
      </Section>

      <AppointmentCta />
    </Page>
  );
}
