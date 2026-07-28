import Image from "next/image";
import { notFound } from "next/navigation";

import { Container } from "@/components/layout/Container";
import { Page } from "@/components/layout/Page";
import { Section } from "@/components/layout/Section";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { JsonLd } from "@/components/shared/JsonLd";
import { resources } from "@/config/content";
import { site } from "@/config/site";
import { createMetadata } from "@/seo/createMetadata";
import { medicalWebPageJsonLd } from "@/seo/jsonLd";

export function generateStaticParams() {
  return resources.map((resource) => ({ slug: resource.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const resource = resources.find((item) => item.slug === slug);
  if (!resource) return {};

  return createMetadata({
    title: resource.title,
    description: resource.summary,
    canonical: `/resources/${resource.slug}`,
  });
}

export default async function ResourceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const resource = resources.find((item) => item.slug === slug);
  if (!resource) notFound();

  return (
    <Page>
      <JsonLd
        data={medicalWebPageJsonLd({
          title: resource.title,
          description: resource.summary,
          url: `${site.url}/resources/${resource.slug}`,
          image: resource.image,
          reviewedIso: resource.reviewedIso,
          reviewer: resource.reviewer,
        })}
      />
      <article>
        <header className="pb-12 pt-8 md:pb-16 md:pt-12">
          <Container>
            <Breadcrumbs
              items={[
                { name: "Home", href: "/" },
                { name: "Health guides", href: "/resources" },
                {
                  name: resource.title,
                  href: `/resources/${resource.slug}`,
                },
              ]}
            />
            <div className="mt-10 max-w-4xl">
              <h1 className="text-balance text-[clamp(3rem,6vw,5.8rem)] font-medium leading-[0.98] tracking-[-0.06em]">
                {resource.title}
              </h1>
              <p className="mt-7 max-w-2xl text-lg leading-8 text-ink-muted">
                {resource.summary}
              </p>
              <p className="mt-5 text-sm text-ink-subtle">
                Reviewed {resource.reviewed} by {resource.reviewer}
              </p>
            </div>
            <div className="relative mt-10 aspect-[16/7] min-h-[20rem] overflow-hidden rounded-[var(--radius)] bg-mineral">
              <Image
                src={resource.image}
                alt=""
                fill
                priority
                sizes="100vw"
                className="object-cover"
              />
            </div>
          </Container>
        </header>
        <Section className="bg-mineral">
          <Container size="text">
            <p className="border-l-2 border-evergreen pl-5 text-sm leading-6 text-ink-muted">
              This fictional educational article is not medical advice and does
              not replace care from a qualified professional.
            </p>
            <div className="mt-10 space-y-10">
              {resource.sections.map((section) => (
                <section key={section.heading}>
                  <h2 className="text-3xl font-medium tracking-[-0.04em]">
                    {section.heading}
                  </h2>
                  <p className="mt-4 text-lg leading-8 text-ink-muted">
                    {section.body}
                  </p>
                </section>
              ))}
            </div>
          </Container>
        </Section>
      </article>
    </Page>
  );
}
