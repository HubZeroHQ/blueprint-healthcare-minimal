import { LegalPage } from "@/components/legal/LegalPage";
import { createMetadata } from "@/seo/createMetadata";

export const metadata = createMetadata({
  title: "Privacy",
  description: "Privacy information for the fictional Astera Health demonstration.",
  canonical: "/privacy",
});

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy"
      description="Astera Health is a fictional static demonstration. It does not collect appointment requests, patient records, or account data."
      updated="Jul 28, 2026"
      sections={[
        {
          heading: "Information this demonstration uses",
          body: "The public pages render fictional content and standard web assets. No patient portal, analytics integration, advertising tracker, or form-processing service is configured in this reference implementation.",
        },
        {
          heading: "Email and telephone links",
          body: "The displayed email addresses, phone numbers, people, and locations are fictional. Links demonstrate accessible contact patterns and do not connect to a real healthcare organization.",
        },
        {
          heading: "Future implementations",
          body: "A real healthcare project must document its actual data practices, consent requirements, vendors, retention periods, legal basis, security controls, and patient rights with qualified privacy and legal review.",
        },
      ]}
    />
  );
}
