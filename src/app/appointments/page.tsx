import Image from "next/image";

import { Container } from "@/components/layout/Container";
import { Page } from "@/components/layout/Page";
import { Section } from "@/components/layout/Section";
import { EditorialLinkList } from "@/components/shared/EditorialLinkList";
import { PageHero } from "@/components/shared/PageHero";
import { ProcessPath } from "@/components/shared/ProcessPath";
import { Reveal } from "@/components/shared/Reveal";
import { appointmentFaqs, careServices } from "@/config/content";
import { site } from "@/config/site";
import { createMetadata } from "@/seo/createMetadata";

export const metadata = createMetadata({
  title: "Appointments",
  description:
    "Choose a fictional Astera Health care starting point and learn how a production appointment flow would connect to scheduling.",
  canonical: "/appointments",
});

const appointmentSteps = [
  {
    title: "Choose a starting point",
    body: "Select the kind of care that best matches your concern. Care support can help when you are unsure.",
  },
  {
    title: "Share the essentials",
    body: "A scheduler may ask about your reason for visiting, preferred clinic, availability, and insurance.",
  },
  {
    title: "Confirm what comes next",
    body: "Review the visit details, preparation guidance, and the right contact if your needs change.",
  },
];

export default function AppointmentsPage() {
  return (
    <Page>
      <PageHero
        eyebrow="Appointments"
        title="Choose a place to begin."
        description="This blueprint does not simulate a scheduling backend. Select a kind of care, then call or email the fictional support team."
      />

      <Section className="pt-0" spacing="spacious">
        <Container>
          <Reveal className="grid gap-14 lg:grid-cols-[0.72fr_1.28fr] lg:gap-20">
            <div>
              <h2 className="max-w-[12ch] text-[clamp(2.7rem,5vw,4.8rem)] font-medium leading-none tracking-[-0.055em]">
                A clear path from question to visit.
              </h2>
              <p className="mt-6 max-w-md text-lg leading-8 text-ink-muted">
                The process is designed to make the practical details visible
                before care begins.
              </p>
            </div>
            <ProcessPath
              steps={appointmentSteps}
              orientation="vertical"
              className="reveal-sequence"
            />
          </Reveal>
        </Container>
      </Section>

      <Section className="bg-mineral" spacing="spacious">
        <Container>
          <div className="grid gap-14 lg:grid-cols-[0.7fr_1.3fr] lg:gap-20">
            <div>
              <h2 className="text-[clamp(2.5rem,4.5vw,4.2rem)] font-medium leading-none tracking-[-0.05em]">
                Find the right care option.
              </h2>
              <p className="mt-5 max-w-md leading-7 text-ink-muted">
                Review the first four care paths, or browse the complete care
                directory for more specialties.
              </p>
            </div>
            <EditorialLinkList
              headingLevel={3}
              roomy
              items={careServices.slice(0, 4).map((service) => ({
                href: `/care/${service.slug}`,
                title: service.name,
                summary: service.summary,
              }))}
            />
          </div>
        </Container>
      </Section>

      <Section spacing="spacious">
        <Container>
          <Reveal className="grid overflow-hidden rounded-[var(--radius)] bg-mineral lg:grid-cols-[1.1fr_0.9fr]">
            <div className="relative min-h-[24rem] lg:min-h-[36rem]">
              <Image
                src="/images/care-at-home.webp"
                alt="A patient at home preparing information for a care conversation"
                fill
                sizes="(max-width: 1024px) 100vw, 55vw"
                className="object-cover"
              />
            </div>
            <div className="flex flex-col justify-center p-8 sm:p-12 lg:p-14">
              <h2 className="text-[clamp(2.4rem,4vw,4rem)] font-medium leading-none tracking-[-0.05em]">
                Need help choosing?
              </h2>
              <p className="mt-5 max-w-md leading-7 text-ink-muted">
                Our fictional support team can identify a practical scheduling
                path and explain what information may be requested.
              </p>
              <a
                href={site.contact.phoneHref}
                className="mt-7 w-fit text-xl font-semibold text-evergreen underline underline-offset-4"
              >
                {site.contact.phone}
              </a>
              <p className="mt-2 text-sm text-ink-muted">
                {site.contact.supportHours}
              </p>
              <p className="mt-7 max-w-md text-sm leading-6 text-ink-muted">
                For a non-urgent question, email{" "}
                <a
                  href={site.contact.emailHref}
                  className="font-semibold text-evergreen underline underline-offset-4"
                >
                  {site.contact.email}
                </a>
                . Do not include private medical information.
              </p>
              <p className="mt-7 text-sm font-medium text-emergency">
                For a life-threatening emergency, call 911.
              </p>
            </div>
          </Reveal>
        </Container>
      </Section>

      <Section spacing="spacious">
        <Container size="text">
          <h2 className="text-[clamp(2.5rem,4.5vw,4rem)] font-medium leading-none tracking-[-0.05em]">
            Appointment questions
          </h2>
          <div className="mt-10 divide-y divide-line border-y border-line">
            {appointmentFaqs.map((item) => (
              <details key={item.question} className="group py-5">
                <summary className="cursor-pointer list-none pr-8 text-lg font-semibold marker:content-none">
                  {item.question}
                </summary>
                <p className="mt-3 max-w-2xl leading-7 text-ink-muted">
                  {item.answer}
                </p>
              </details>
            ))}
          </div>
        </Container>
      </Section>
    </Page>
  );
}
