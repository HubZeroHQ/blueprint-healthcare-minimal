import { Container } from "@/components/layout/Container";
import { Page } from "@/components/layout/Page";
import { Section } from "@/components/layout/Section";
import { PageHero } from "@/components/shared/PageHero";
import { locations } from "@/config/content";
import { site } from "@/config/site";
import { createMetadata } from "@/seo/createMetadata";

export const metadata = createMetadata({
  title: "Contact",
  description:
    "Contact fictional Astera Health care support, billing, and clinic teams.",
  canonical: "/contact",
});

export default function ContactPage() {
  return (
    <Page>
      <PageHero
        eyebrow="Contact"
        title="Questions are welcome."
        description="Reach the fictional care support team for appointment guidance, location details, billing questions, or accessibility support."
      />
      <Section className="pt-0">
        <Container>
          <div className="grid gap-8 md:grid-cols-3">
            <article className="border-t border-line pt-6">
              <h2 className="text-2xl font-medium">Care support</h2>
              <a
                href={site.contact.phoneHref}
                className="mt-4 block font-semibold text-evergreen underline underline-offset-4"
              >
                {site.contact.phone}
              </a>
              <p className="mt-2 text-sm text-ink-muted">
                {site.contact.supportHours}
              </p>
            </article>
            <article className="border-t border-line pt-6">
              <h2 className="text-2xl font-medium">Email</h2>
              <a
                href={site.contact.emailHref}
                className="mt-4 block break-all font-semibold text-evergreen underline underline-offset-4"
              >
                {site.contact.email}
              </a>
              <p className="mt-2 text-sm leading-6 text-ink-muted">
                Do not send private health information by email.
              </p>
            </article>
            <article className="border-t border-line pt-6">
              <h2 className="text-2xl font-medium">Emergency care</h2>
              <p className="mt-4 text-sm font-medium leading-6 text-emergency">
                For a life-threatening emergency, call 911.
              </p>
            </article>
          </div>
        </Container>
      </Section>
      <Section className="bg-mineral">
        <Container>
          <h2 className="text-4xl font-medium tracking-[-0.05em]">
            Contact a clinic
          </h2>
          <div className="mt-8 grid gap-8 md:grid-cols-3">
            {locations.map((location) => (
              <article key={location.slug}>
                <h3 className="text-xl font-medium">{location.name}</h3>
                <address className="mt-3 not-italic leading-7 text-ink-muted">
                  {location.address}
                </address>
                <a
                  href={location.phoneHref}
                  className="mt-3 inline-block font-semibold text-evergreen underline underline-offset-4"
                >
                  {location.phone}
                </a>
              </article>
            ))}
          </div>
        </Container>
      </Section>
    </Page>
  );
}
