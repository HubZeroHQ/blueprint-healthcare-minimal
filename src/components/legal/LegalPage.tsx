import { Container } from "@/components/layout/Container";
import { Page } from "@/components/layout/Page";

interface LegalPageProps {
  title: string;
  description: string;
  updated: string;
  sections: Array<{ heading: string; body: string }>;
}

export function LegalPage({
  title,
  description,
  updated,
  sections,
}: LegalPageProps) {
  return (
    <Page>
      <article className="py-12 md:py-20">
        <Container size="text">
          <p className="eyebrow">Information</p>
          <h1 className="mt-4 text-[clamp(3rem,6vw,5.5rem)] font-medium leading-none tracking-[-0.06em]">
            {title}
          </h1>
          <p className="mt-6 text-lg leading-8 text-ink-muted">{description}</p>
          <p className="mt-4 text-sm text-ink-subtle">Updated {updated}</p>
          <div className="mt-12 space-y-10">
            {sections.map((section) => (
              <section key={section.heading}>
                <h2 className="text-2xl font-medium tracking-[-0.035em]">
                  {section.heading}
                </h2>
                <p className="mt-4 leading-7 text-ink-muted">{section.body}</p>
              </section>
            ))}
          </div>
        </Container>
      </article>
    </Page>
  );
}
