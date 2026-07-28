import { Container } from "@/components/layout/Container";
import { Page } from "@/components/layout/Page";
import { Section } from "@/components/layout/Section";
import { PageHero } from "@/components/shared/PageHero";
import { site } from "@/config/site";
import { createMetadata } from "@/seo/createMetadata";

export const metadata = createMetadata({
  title: "Careers",
  description:
    "Explore fictional careers, values, and role categories at Astera Health.",
  canonical: "/careers",
});

const roles = [
  "Primary care clinician",
  "Registered nurse",
  "Patient access coordinator",
  "Clinical operations manager",
];

export default function CareersPage() {
  return (
    <Page>
      <PageHero
        eyebrow="Careers"
        title="Do work that makes care clearer."
        description="Astera Health is fictional, so there are no real openings. This page demonstrates a credible careers architecture for future healthcare projects."
        image="/images/careers.webp"
        imageAlt="Fictional healthcare colleagues collaborating"
      />
      <Section className="bg-mineral">
        <Container>
          <div className="grid gap-8 md:grid-cols-3">
            {[
              ["Purpose", "Help people understand and access the care they need."],
              ["Practice", "Work with teams that value evidence, context, and clear communication."],
              ["Growth", "Build skills through thoughtful feedback and shared learning."],
            ].map(([title, body]) => (
              <article key={title}>
                <h2 className="text-2xl font-medium">{title}</h2>
                <p className="mt-4 leading-7 text-ink-muted">{body}</p>
              </article>
            ))}
          </div>
        </Container>
      </Section>
      <Section>
        <Container>
          <h2 className="text-4xl font-medium tracking-[-0.05em]">
            Example role categories
          </h2>
          <ul className="mt-8 grid gap-x-10 md:grid-cols-2">
            {roles.map((role) => (
              <li key={role} className="border-t border-line py-5 text-lg">
                {role}
              </li>
            ))}
          </ul>
          <p className="mt-8 max-w-2xl leading-7 text-ink-muted">
            For blueprint customization questions, contact{" "}
            <a
              href={site.contact.emailHref}
              className="font-semibold text-evergreen underline underline-offset-4"
            >
              {site.contact.email}
            </a>
            . No application data is collected by this demonstration.
          </p>
        </Container>
      </Section>
    </Page>
  );
}
