import { site } from "@/config/site";

export type JsonLdObject = Record<string, unknown>;

/**
 * Organization schema applies to every HubZero blueprint regardless of
 * architecture. Architecture-specific schema (Product, Article, LocalBusiness,
 * etc.) belongs in the blueprint that needs it, not here.
 */
export function organizationJsonLd(
  overrides: JsonLdObject = {}
): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@type": ["Organization", "MedicalOrganization"],
    "@id": `${site.url}/#organization`,
    name: site.name,
    url: site.url,
    logo: `${site.url}/brand/astera-health-mark.svg`,
    email: site.contact.email,
    telephone: site.contact.phone,
    ...overrides,
  };
}

export function websiteJsonLd(): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${site.url}/#website`,
    name: site.name,
    url: site.url,
    publisher: { "@id": `${site.url}/#organization` },
  };
}

export function breadcrumbJsonLd(
  items: Array<{ name: string; href: string }>
): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: new URL(item.href, site.url).toString(),
    })),
  };
}

export function physicianJsonLd({
  name,
  credentials,
  specialty,
  image,
  url,
  locationName,
}: {
  name: string;
  credentials: string;
  specialty: string;
  image: string;
  url: string;
  locationName?: string;
}): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@type": "Physician",
    "@id": `${url}#physician`,
    name: `${name}, ${credentials}`,
    url,
    image: new URL(image, site.url).toString(),
    medicalSpecialty: specialty,
    worksFor: { "@id": `${site.url}/#organization` },
    ...(locationName
      ? {
          memberOf: {
            "@type": "MedicalOrganization",
            name: locationName,
          },
        }
      : {}),
  };
}

export function medicalClinicJsonLd({
  name,
  url,
  image,
  address,
  telephone,
  areaServed,
}: {
  name: string;
  url: string;
  image: string;
  address: string;
  telephone: string;
  areaServed: string;
}): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@type": "MedicalClinic",
    "@id": `${url}#clinic`,
    name,
    url,
    image: new URL(image, site.url).toString(),
    telephone,
    address: {
      "@type": "PostalAddress",
      streetAddress: address,
      addressCountry: "US",
    },
    areaServed,
    parentOrganization: { "@id": `${site.url}/#organization` },
  };
}

export function medicalWebPageJsonLd({
  title,
  description,
  url,
  image,
  reviewedIso,
  reviewer,
}: {
  title: string;
  description: string;
  url: string;
  image: string;
  reviewedIso: string;
  reviewer: string;
}): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    "@id": `${url}#medical-web-page`,
    name: title,
    headline: title,
    description,
    url,
    image: new URL(image, site.url).toString(),
    dateModified: reviewedIso,
    lastReviewed: reviewedIso,
    reviewedBy: {
      "@type": reviewer.includes("Team") ? "Organization" : "Person",
      name: reviewer,
    },
    publisher: { "@id": `${site.url}/#organization` },
    audience: {
      "@type": "MedicalAudience",
      audienceType: "Patient",
    },
  };
}
