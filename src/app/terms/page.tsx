import { LegalPage } from "@/components/legal/LegalPage";
import { createMetadata } from "@/seo/createMetadata";

export const metadata = createMetadata({
  title: "Terms of use",
  description: "Terms for the fictional Astera Health HubZero Blueprint demonstration.",
  canonical: "/terms",
});

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of use"
      description="These terms explain the limited purpose of this fictional reference implementation."
      updated="Jul 28, 2026"
      sections={[
        {
          heading: "Demonstration only",
          body: "Astera Health is not a healthcare provider. The site does not create a clinician-patient relationship, schedule care, provide diagnosis, or offer emergency services.",
        },
        {
          heading: "Educational content",
          body: "Health guides illustrate content structure only. They are not individualized medical advice and should not be used instead of guidance from a qualified professional.",
        },
        {
          heading: "Fictional content",
          body: "All names, biographies, facilities, addresses, organizations, insurance plans, testimonials, and contact details are original fictional examples.",
        },
      ]}
    />
  );
}
