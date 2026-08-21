const locale = "en-US";

export const site = {
  name: "Astera Health",
  shortName: "Astera",
  tagline: "Care that meets you clearly.",
  description:
    "Astera Health is a fictional, patient-centered healthcare network offering primary, specialty, urgent, and virtual care.",
  url: "https://astera-health.example",
  locale,
  ogLocale: locale.replace("-", "_"),
  contentUpdated: "2026-07-28",
  themeColor: "#17332f",
  icon: "/brand/favicon.svg",
  appleTouchIcon: "/brand/apple-touch-icon.png",
  openGraphImage: "/brand/astera-health-og.png",
  contact: {
    phone: "(833) 555-0112",
    phoneHref: "tel:+18335550112",
    email: "care@astera-health.example",
    emailHref: "mailto:care@astera-health.example",
    supportHours: "Monday-Friday, 7:00 AM-7:00 PM",
  },
  editorial: {
    locale: "US English",
    dateFormat: "MMM D, YYYY",
    measurementSystem: "US customary",
  },
  author: {
    name: "HubZero",
    url: "https://hubzero.in",
  },
} as const;
