import { Container } from "@/components/layout/Container";
import { Page } from "@/components/layout/Page";
import { Section } from "@/components/layout/Section";
import { AppointmentCta } from "@/components/shared/AppointmentCta";
import { PageHero } from "@/components/shared/PageHero";
import { Reveal } from "@/components/shared/Reveal";
import {
  brand,
  organizationMeasures,
  recognition,
} from "@/config/content";
import { createMetadata } from "@/seo/createMetadata";

export const metadata = createMetadata({
  title: "About",
  description:
    "Learn about fictional Astera Health's mission, care philosophy, leadership, and HubZero Blueprint provenance.",
  canonical: "/about",
});

const leaders = [
  {
    name: "Nora Vale",
    role: "President and Chief Executive Officer",
    summary: "Guides Astera's strategy around access, coordination, and trust.",
  },
  {
    name: "Elias Warren, MD",
    role: "Chief Medical Officer",
    summary: "Leads clinical quality and the fictional physician community.",
  },
  {
    name: "Priya Soren",
    role: "Chief Patient Experience Officer",
    summary: "Shapes clear, accessible experiences across every care setting.",
  },
];

const milestones = [
  {
    title: "A founding idea",
    body: "Care works better when people feel heard and know what happens next.",
  },
  {
    title: "Neighborhood care",
    body: "Astera began with practical access close to where patients live and work.",
  },
  {
    title: "A connected model",
    body: "Primary, specialty, behavioral, and same-day care began sharing a clearer path.",
  },
  {
    title: "Thoughtful growth",
    body: "The fictional network continues to deepen relationships without losing clarity.",
  },
];

export default function AboutPage() {
  return (
    <Page>
      <PageHero
        eyebrow="About Astera"
        title="Care should feel connected."
        description={brand.positioning}
        image="/images/about-astera.webp"
        imageAlt="A fictional Astera Health care team in conversation"
      />

      <Section className="bg-mineral" spacing="spacious">
        <Container>
          <Reveal className="grid gap-16 lg:grid-cols-[1.25fr_0.75fr] lg:gap-24">
            <div>
              <p className="text-sm font-semibold text-evergreen">Our mission</p>
              <h2 className="mt-5 max-w-[13ch] text-[clamp(3rem,6vw,6.5rem)] font-medium leading-[0.95] tracking-[-0.065em]">
                {brand.mission}
              </h2>
            </div>
            <div className="self-end border-t border-evergreen pt-6">
              <p className="text-sm font-semibold text-evergreen">Our vision</p>
              <p className="mt-4 text-2xl font-medium leading-snug tracking-[-0.035em]">
                {brand.vision}
              </p>
            </div>
          </Reveal>
        </Container>
      </Section>

      <Section spacing="spacious">
        <Container>
          <Reveal className="reveal-sequence grid gap-12 lg:grid-cols-[0.55fr_1.45fr]">
            <h2
              className="text-3xl font-medium tracking-[-0.04em]"
              data-reveal-item
            >
              How we care
            </h2>
            <div className="grid gap-0">
              {brand.values.map((value) => (
                <article
                  key={value.title}
                  data-reveal-item
                  className="grid gap-4 border-t border-line py-7 first:border-evergreen sm:grid-cols-[0.8fr_1.2fr] sm:gap-10"
                >
                  <h3 className="text-3xl font-medium tracking-[-0.04em] md:text-4xl">
                    {value.title}.
                  </h3>
                  <p className="max-w-lg text-lg leading-8 text-ink-muted">
                    {value.description}
                  </p>
                </article>
              ))}
            </div>
          </Reveal>
        </Container>
      </Section>

      <Section className="bg-mineral" spacing="spacious">
        <Container>
          <div className="grid gap-14 lg:grid-cols-[0.65fr_1.35fr] lg:gap-20">
            <div>
              <h2 className="text-[clamp(2.7rem,5vw,4.8rem)] font-medium leading-none tracking-[-0.055em]">
                How Astera grew.
              </h2>
              <p className="mt-6 max-w-md text-lg leading-8 text-ink-muted">
                A fictional history built around access, coordination, and
                understandable care.
              </p>
            </div>
            <ol className="border-t border-evergreen">
              {milestones.map((milestone) => (
                <li
                  key={milestone.title}
                  className="grid gap-3 border-b border-line py-7 sm:grid-cols-[0.8fr_1.2fr] sm:gap-10"
                >
                  <h3 className="text-2xl font-medium tracking-[-0.035em]">
                    {milestone.title}
                  </h3>
                  <p className="max-w-lg leading-7 text-ink-muted">
                    {milestone.body}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </Container>
      </Section>

      <Section spacing="spacious">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[0.62fr_1.38fr]">
            <div>
              <h2 className="text-[clamp(2.7rem,5vw,4.8rem)] font-medium leading-none tracking-[-0.055em]">
                Fictional leadership.
              </h2>
              <p className="mt-6 max-w-md leading-7 text-ink-muted">
                A multidisciplinary team responsible for clinical quality,
                patient experience, and sustainable access.
              </p>
            </div>
            <div className="border-t border-evergreen">
              {leaders.map((leader) => (
                <article
                  key={leader.name}
                  className="grid gap-3 border-b border-line py-7 sm:grid-cols-[0.8fr_1.2fr] sm:gap-10"
                >
                  <div>
                    <h3 className="text-2xl font-medium tracking-[-0.035em]">
                      {leader.name}
                    </h3>
                    <p className="mt-2 text-sm font-semibold text-evergreen">
                      {leader.role}
                    </p>
                  </div>
                  <p className="max-w-lg leading-7 text-ink-muted">
                    {leader.summary}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      <Section className="bg-mineral" spacing="compact">
        <Container>
          <dl className="grid gap-8 sm:grid-cols-3">
            {organizationMeasures.map((measure) => (
              <div key={measure.label}>
                <dd className="text-5xl font-medium tracking-[-0.05em] md:text-6xl">
                  {measure.value}
                </dd>
                <dt className="mt-3 max-w-xs text-sm leading-6 text-ink-muted">
                  {measure.label}
                </dt>
              </div>
            ))}
          </dl>
        </Container>
      </Section>

      <Section spacing="compact">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.65fr_1.35fr]">
            <div>
              <h2 className="text-3xl font-medium tracking-[-0.04em]">
                Fictional recognition
              </h2>
              <p className="mt-4 max-w-md leading-7 text-ink-muted">
                These original honors demonstrate a transparent pattern. They
                do not represent real awards or affiliations.
              </p>
            </div>
            <div className="grid gap-x-10 md:grid-cols-2">
              {recognition.map((item) => (
                <article key={item.title} className="border-t border-line py-6">
                  <p className="text-sm font-semibold text-evergreen">
                    {item.year}
                  </p>
                  <h3 className="mt-3 text-2xl font-medium tracking-[-0.035em]">
                    {item.title}
                  </h3>
                  <p className="mt-2 leading-7 text-ink-muted">
                    {item.organization}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      <Section className="bg-mineral" spacing="compact">
        <Container size="text">
          <h2 className="text-3xl font-medium tracking-[-0.04em]">
            A transparent demonstration
          </h2>
          <p className="mt-5 text-lg leading-8 text-ink-muted">
            Astera Health does not exist. Its people, facilities, services,
            stories, and contact information are original fictional content
            created to demonstrate HubZero&apos;s reusable Healthcare
            architecture and Minimal design language.
          </p>
        </Container>
      </Section>

      <AppointmentCta variant="split" />
    </Page>
  );
}
