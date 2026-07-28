import { LegalPage } from "@/components/legal/LegalPage";
import { createMetadata } from "@/seo/createMetadata";

export const metadata = createMetadata({
  title: "Accessibility",
  description:
    "Accessibility commitments and support information for the Astera Health demonstration.",
  canonical: "/accessibility",
});

export default function AccessibilityPage() {
  return (
    <LegalPage
      title="Accessibility"
      description="Astera Health is designed as an accessible healthcare reference implementation targeting WCAG 2.2 Level AA expectations."
      updated="Jul 28, 2026"
      sections={[
        {
          heading: "Digital access",
          body: "The experience uses semantic landmarks, logical headings, visible focus states, keyboard-reachable navigation, reduced-motion support, descriptive alternatives for meaningful images, and responsive layouts.",
        },
        {
          heading: "Care accommodations",
          body: "A real implementation should clearly explain language services, mobility access, sensory accommodations, communication preferences, and how to request support before a visit.",
        },
        {
          heading: "Feedback",
          body: "This fictional demonstration does not operate a support desk. Future projects should provide a monitored accessibility contact and publish realistic response expectations.",
        },
      ]}
    />
  );
}
