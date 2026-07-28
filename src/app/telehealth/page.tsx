import { Container } from "@/components/layout/Container";
import { Page } from "@/components/layout/Page";
import { Section } from "@/components/layout/Section";
import { AppointmentCta } from "@/components/shared/AppointmentCta";
import { PageHero } from "@/components/shared/PageHero";
import { ProcessPath } from "@/components/shared/ProcessPath";
import { Reveal } from "@/components/shared/Reveal";
import { createMetadata } from "@/seo/createMetadata";

export const metadata = createMetadata({
  title: "Virtual care",
  description:
    "Learn when a fictional Astera Health video visit may be useful, what to expect, and how to prepare.",
  canonical: "/telehealth",
});

export default function TelehealthPage() {
  return (
    <Page>
      <PageHero
        eyebrow="Virtual care"
        title="Care can begin at home."
        description="A video visit can be a convenient starting point for follow-up conversations, medication questions, and many everyday health concerns."
        image="/images/virtual-care.webp"
        imageAlt="A patient having a private video visit at home"
        primaryAction={{ label: "Schedule a visit", href: "/appointments" }}
        secondaryAction={{ label: "Call care support", href: "/contact" }}
      />
      <Section className="bg-mineral" spacing="spacious">
        <Container>
          <Reveal className="grid gap-14 lg:grid-cols-[0.68fr_1.32fr] lg:gap-20">
            <div>
              <h2 className="text-[clamp(2.6rem,5vw,4.6rem)] font-medium leading-none tracking-[-0.055em]">
                What a video visit feels like.
              </h2>
              <p className="mt-6 max-w-md text-lg leading-8 text-ink-muted">
                A little preparation creates more room for a useful
                conversation.
              </p>
            </div>
            <ProcessPath
              className="reveal-sequence"
              steps={[
                {
                  title: "Before the visit",
                  body: "Choose a private, well-lit space and keep your medication list and questions nearby.",
                },
                {
                  title: "During the visit",
                  body: "A clinician will listen, ask questions, and explain whether an in-person exam or testing is needed.",
                },
                {
                  title: "After the visit",
                  body: "You will leave with clear next steps and instructions for follow-up when appropriate.",
                },
              ]}
            />
          </Reveal>
        </Container>
      </Section>
      <Section>
        <Container size="text">
          <h2 className="text-4xl font-medium tracking-[-0.05em]">
            Virtual care has limits
          </h2>
          <p className="mt-6 text-lg leading-8 text-ink-muted">
            Some concerns require a hands-on examination, imaging, laboratory
            testing, or urgent evaluation. A virtual clinician can help explain
            the appropriate next step but cannot manage every concern by video.
          </p>
          <p className="mt-5 text-sm font-medium text-emergency">
            For a life-threatening emergency, call 911.
          </p>
        </Container>
      </Section>
      <AppointmentCta />
    </Page>
  );
}
