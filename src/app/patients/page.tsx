import Link from "next/link";

import { Container } from "@/components/layout/Container";
import { Page } from "@/components/layout/Page";
import { Section } from "@/components/layout/Section";
import { AppointmentCta } from "@/components/shared/AppointmentCta";
import { PageHero } from "@/components/shared/PageHero";
import { createMetadata } from "@/seo/createMetadata";

export const metadata = createMetadata({
  title: "Patient resources",
  description:
    "Prepare for a fictional Astera Health visit with insurance, records, appointment, accessibility, and health guide resources.",
  canonical: "/patients",
});

const resources = [
  {
    title: "Insurance and costs",
    body: "Review fictional accepted plans, cost estimates, and billing support.",
    href: "/insurance",
  },
  {
    title: "Before your visit",
    body: "Know what to bring, when to arrive, and how to prepare your questions.",
    href: "/appointments",
  },
  {
    title: "Medical records",
    body: "Learn how a real implementation could explain record requests without simulating a patient portal.",
    href: "/contact",
  },
  {
    title: "Health guides",
    body: "Read reviewed educational content designed to support informed conversations.",
    href: "/resources",
  },
  {
    title: "Accessibility",
    body: "Understand accommodations, communication support, and digital access.",
    href: "/accessibility",
  },
  {
    title: "Virtual care",
    body: "See when a video visit may fit and what to expect.",
    href: "/telehealth",
  },
];

export default function PatientsPage() {
  return (
    <Page>
      <PageHero
        eyebrow="Patient resources"
        title="A little clarity before your visit."
        description="Practical information to help you prepare, understand your options, and know who to contact."
      />
      <Section className="pt-0">
        <Container>
          <div className="grid gap-x-10 md:grid-cols-2">
            {resources.map((resource) => (
              <article key={resource.href} className="border-t border-line py-8">
                <Link href={resource.href} className="group block">
                  <div className="flex items-start justify-between gap-6">
                    <div>
                      <h2 className="text-2xl font-medium tracking-[-0.035em]">
                        {resource.title}
                      </h2>
                      <p className="mt-3 max-w-xl leading-7 text-ink-muted">
                        {resource.body}
                      </p>
                    </div>
                    <span
                      aria-hidden="true"
                      className="text-2xl text-evergreen"
                    >
                      →
                    </span>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        </Container>
      </Section>
      <AppointmentCta />
    </Page>
  );
}
