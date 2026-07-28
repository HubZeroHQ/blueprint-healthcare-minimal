import { Container } from "@/components/layout/Container";
import { Page } from "@/components/layout/Page";
import { Section } from "@/components/layout/Section";
import { PageHero } from "@/components/shared/PageHero";
import { ProcessPath } from "@/components/shared/ProcessPath";
import { Reveal } from "@/components/shared/Reveal";
import { insurancePartners } from "@/config/content";
import { site } from "@/config/site";
import { createMetadata } from "@/seo/createMetadata";

export const metadata = createMetadata({
  title: "Insurance and costs",
  description:
    "Understand fictional insurance participation, estimates, billing, and financial support at Astera Health.",
  canonical: "/insurance",
});

export default function InsurancePage() {
  return (
    <Page>
      <PageHero
        eyebrow="Insurance and costs"
        title="Fewer surprises start with better questions."
        description="Coverage and out-of-pocket costs vary. This page demonstrates how a healthcare organization can explain the process without promising a final price."
      />
      <Section className="bg-mineral">
        <Container>
          <h2 className="text-4xl font-medium tracking-[-0.05em]">
            Fictional participating plans
          </h2>
          <p className="mt-5 max-w-2xl leading-7 text-ink-muted">
            These names are fictional examples. Participation can vary by
            clinician, location, and service, so patients should always verify
            benefits directly with their plan.
          </p>
          <ul className="mt-8 grid gap-x-8 md:grid-cols-2 lg:grid-cols-3">
            {insurancePartners.map((partner) => (
              <li key={partner} className="border-t border-line py-5 text-lg">
                {partner}
              </li>
            ))}
          </ul>
        </Container>
      </Section>
      <Section spacing="spacious">
        <Container>
          <Reveal className="grid gap-14 lg:grid-cols-[0.68fr_1.32fr] lg:gap-20">
            <div>
              <h2 className="text-[clamp(2.6rem,5vw,4.6rem)] font-medium leading-none tracking-[-0.055em]">
                Plan the cost conversation.
              </h2>
              <p className="mt-6 max-w-md text-lg leading-8 text-ink-muted">
                Coverage is individual. These questions create a more useful
                conversation with a health plan and billing team.
              </p>
            </div>
            <ProcessPath
              className="reveal-sequence"
              steps={[
                {
                  title: "Check your benefits",
                  body: "Ask whether the clinician, facility, and planned service are in network.",
                },
                {
                  title: "Request an estimate",
                  body: "An estimate can help you plan, but it is not a guarantee of the final amount.",
                },
                {
                  title: "Ask for support",
                  body: "Contact billing early if a statement or payment option is unclear.",
                },
              ]}
            />
          </Reveal>
          <p className="mt-14 lg:ml-[calc(34%+2.5rem)]">
            <a
              href={site.contact.phoneHref}
              className="font-semibold text-evergreen underline underline-offset-4"
            >
              Call billing support at {site.contact.phone}
            </a>
          </p>
        </Container>
      </Section>
    </Page>
  );
}
