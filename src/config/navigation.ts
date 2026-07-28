export interface NavigationItem {
  label: string;
  href: string;
}

export const primaryNavigation: NavigationItem[] = [
  { label: "Care", href: "/care" },
  { label: "Doctors", href: "/doctors" },
  { label: "Locations", href: "/locations" },
  { label: "Patients", href: "/patients" },
  { label: "About", href: "/about" },
];

export const patientNavigation: NavigationItem[] = [
  { label: "Book an appointment", href: "/appointments" },
  { label: "Virtual care", href: "/telehealth" },
  { label: "Insurance and costs", href: "/insurance" },
  { label: "Patient resources", href: "/patients" },
];

export const companyNavigation: NavigationItem[] = [
  { label: "About Astera", href: "/about" },
  { label: "Careers", href: "/careers" },
  { label: "Contact", href: "/contact" },
  { label: "Health guides", href: "/resources" },
];

export const legalNavigation: NavigationItem[] = [
  { label: "Privacy", href: "/privacy" },
  { label: "Terms of use", href: "/terms" },
  { label: "Accessibility", href: "/accessibility" },
];
