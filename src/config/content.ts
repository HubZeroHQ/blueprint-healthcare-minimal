export interface CareService {
  slug: string;
  name: string;
  summary: string;
  description: string;
  appropriateFor: string[];
  services: string[];
  image: string;
}

export interface Doctor {
  slug: string;
  name: string;
  credentials: string;
  specialty: string;
  bio: string;
  languages: string[];
  locationSlug: string;
  image: string;
}

export interface Location {
  slug: string;
  name: string;
  neighborhood: string;
  city: string;
  address: string;
  phone: string;
  phoneHref: string;
  hours: string[];
  services: string[];
  image: string;
}

export interface Resource {
  slug: string;
  title: string;
  summary: string;
  reviewed: string;
  reviewedIso: string;
  reviewer: string;
  image: string;
  sections: Array<{ heading: string; body: string }>;
}

export const brand = {
  positioning:
    "A connected healthcare network for people who value clear guidance, coordinated care, and practical access.",
  mission:
    "Make high-quality care easier to understand, access, and continue.",
  vision:
    "A healthcare experience where every person knows what comes next and why.",
  values: [
    {
      title: "Listen first",
      description:
        "Care starts with understanding the person, not only the concern.",
    },
    {
      title: "Coordinate care",
      description:
        "Teams share context so patients do not have to retell their story.",
    },
    {
      title: "Explain what comes next",
      description:
        "Plain language and practical next steps help people make informed choices.",
    },
  ],
  voice:
    "Calm, direct, empathetic, and specific. Astera explains without oversimplifying and reassures without making promises it cannot support.",
} as const;

export const careServices: CareService[] = [
  {
    slug: "primary-care",
    name: "Primary care",
    summary: "Ongoing care for everyday health and long-term well-being.",
    description:
      "Build a lasting relationship with a care team that knows your history, helps you stay well, and coordinates the next step when specialized care is needed.",
    appropriateFor: [
      "Annual wellness visits",
      "New or ongoing health concerns",
      "Preventive screenings",
      "Medication review",
    ],
    services: [
      "Adult primary care",
      "Family medicine",
      "Preventive care",
      "Chronic condition support",
    ],
    image: "/images/primary-care.webp",
  },
  {
    slug: "urgent-care",
    name: "Urgent care",
    summary: "Same-day help for injuries and illnesses that cannot wait.",
    description:
      "Get timely evaluation for non-life-threatening concerns when your regular care team is unavailable.",
    appropriateFor: [
      "Minor injuries",
      "Cold and flu symptoms",
      "Rashes and mild allergic reactions",
      "Urinary symptoms",
    ],
    services: [
      "Same-day evaluation",
      "Basic laboratory testing",
      "Minor injury care",
      "Follow-up guidance",
    ],
    image: "/images/urgent-care.webp",
  },
  {
    slug: "cardiology",
    name: "Heart care",
    summary: "Connected cardiac evaluation, treatment, and prevention.",
    description:
      "Our fictional cardiology team works with primary care to make heart-health decisions understandable and coordinated.",
    appropriateFor: [
      "Heart health risk assessment",
      "Blood pressure concerns",
      "Heart rhythm evaluation",
      "Cardiology follow-up",
    ],
    services: [
      "General cardiology",
      "Preventive cardiology",
      "Diagnostic testing",
      "Care coordination",
    ],
    image: "/images/specialty-care.webp",
  },
  {
    slug: "orthopedics",
    name: "Orthopedics",
    summary: "Practical care for bones, joints, movement, and recovery.",
    description:
      "Orthopedic and sports medicine clinicians help patients understand their options and return to the activities that matter to them.",
    appropriateFor: [
      "Joint pain",
      "Sports injuries",
      "Mobility concerns",
      "Recovery planning",
    ],
    services: [
      "Sports medicine",
      "Non-surgical orthopedics",
      "Rehabilitation planning",
      "Specialist referrals",
    ],
    image: "/images/sports-medicine.webp",
  },
  {
    slug: "womens-health",
    name: "Women's health",
    summary: "Preventive and ongoing care through every stage of life.",
    description:
      "A supportive care experience for routine visits, changing health needs, and informed decisions.",
    appropriateFor: [
      "Wellness visits",
      "Reproductive health questions",
      "Menopause support",
      "Preventive screenings",
    ],
    services: [
      "Preventive visits",
      "Reproductive health",
      "Midlife care",
      "Specialty referrals",
    ],
    image: "/images/womens-health.webp",
  },
  {
    slug: "mental-health",
    name: "Mental health",
    summary: "Compassionate support for emotional health and daily life.",
    description:
      "Licensed fictional clinicians offer assessment, brief therapy, and coordinated referrals in a private, respectful setting.",
    appropriateFor: [
      "Stress and anxiety",
      "Mood changes",
      "Life transitions",
      "Ongoing therapy needs",
    ],
    services: [
      "Behavioral health assessment",
      "Brief individual therapy",
      "Medication consultation",
      "Specialty referrals",
    ],
    image: "/images/mental-health.webp",
  },
];

export const locations: Location[] = [
  {
    slug: "northline-medical-center",
    name: "Northline Medical Center",
    neighborhood: "Northline",
    city: "Avenbrook, OR",
    address: "1246 Northline Avenue, Avenbrook, OR 97018",
    phone: "(503) 555-0136",
    phoneHref: "tel:+15035550136",
    hours: ["Monday-Friday, 7:30 AM-6:00 PM", "Saturday, 8:00 AM-1:00 PM"],
    services: ["Primary care", "Cardiology", "Laboratory services"],
    image: "/images/northline-clinic.webp",
  },
  {
    slug: "willow-park-clinic",
    name: "Willow Park Clinic",
    neighborhood: "Willow Park",
    city: "Bellmere, OR",
    address: "88 Linden Walk, Bellmere, OR 97042",
    phone: "(503) 555-0158",
    phoneHref: "tel:+15035550158",
    hours: ["Monday-Friday, 8:00 AM-6:00 PM"],
    services: ["Primary care", "Women's health", "Mental health"],
    image: "/images/willow-park-clinic.webp",
  },
  {
    slug: "harbor-point-clinic",
    name: "Harbor Point Clinic",
    neighborhood: "Harbor Point",
    city: "Cedar Bay, OR",
    address: "410 Tidal Way, Cedar Bay, OR 97061",
    phone: "(503) 555-0174",
    phoneHref: "tel:+15035550174",
    hours: ["Monday-Friday, 8:00 AM-7:00 PM", "Sunday, 9:00 AM-2:00 PM"],
    services: ["Urgent care", "Primary care", "Orthopedics"],
    image: "/images/harbor-point-clinic.webp",
  },
];

export const doctors: Doctor[] = [
  {
    slug: "maya-ellison",
    name: "Maya Ellison",
    credentials: "MD",
    specialty: "Primary care",
    bio: "Dr. Ellison focuses on preventive care, clear communication, and long-term patient relationships.",
    languages: ["English", "Spanish"],
    locationSlug: "northline-medical-center",
    image: "/images/doctor-maya-ellison.webp",
  },
  {
    slug: "jonah-bell",
    name: "Jonah Bell",
    credentials: "DO",
    specialty: "Sports medicine",
    bio: "Dr. Bell helps active adults understand injuries, recovery options, and safe returns to movement.",
    languages: ["English", "Japanese"],
    locationSlug: "harbor-point-clinic",
    image: "/images/doctor-jonah-bell.webp",
  },
  {
    slug: "leena-park",
    name: "Leena Park",
    credentials: "MD",
    specialty: "Cardiology",
    bio: "Dr. Park brings a prevention-first approach to heart health and coordinates closely with primary care.",
    languages: ["English", "Korean"],
    locationSlug: "northline-medical-center",
    image: "/images/doctor-leena-park.webp",
  },
  {
    slug: "imani-reed",
    name: "Imani Reed",
    credentials: "LCSW",
    specialty: "Mental health",
    bio: "Imani supports adults navigating stress, anxiety, changing relationships, and major life transitions.",
    languages: ["English"],
    locationSlug: "willow-park-clinic",
    image: "/images/doctor-imani-reed.webp",
  },
  {
    slug: "sofia-marin",
    name: "Sofia Marin",
    credentials: "MD",
    specialty: "Women's health",
    bio: "Dr. Marin provides thoughtful preventive and reproductive health care across life stages.",
    languages: ["English", "Spanish"],
    locationSlug: "willow-park-clinic",
    image: "/images/doctor-sofia-marin.webp",
  },
  {
    slug: "owen-rhodes",
    name: "Owen Rhodes",
    credentials: "PA-C",
    specialty: "Urgent care",
    bio: "Owen provides efficient same-day evaluation with practical guidance for follow-up care.",
    languages: ["English", "American Sign Language"],
    locationSlug: "harbor-point-clinic",
    image: "/images/doctor-owen-rhodes.webp",
  },
];

export const resources: Resource[] = [
  {
    slug: "prepare-for-primary-care",
    title: "Getting more from a primary care visit",
    summary:
      "Simple ways to prepare, communicate clearly, and leave with a next step you understand.",
    reviewed: "Jul 18, 2026",
    reviewedIso: "2026-07-18",
    reviewer: "Maya Ellison, MD",
    image: "/images/resource-primary-care.webp",
    sections: [
      {
        heading: "Before the visit",
        body: "Write down your main concern, recent changes, and current medications. Bring the questions that matter most to you.",
      },
      {
        heading: "During the conversation",
        body: "Ask for unfamiliar terms to be explained and repeat the plan back in your own words. Clear understanding is part of good care.",
      },
      {
        heading: "Before you leave",
        body: "Confirm what happens next, when to expect results, and who to contact if your symptoms change.",
      },
    ],
  },
  {
    slug: "when-virtual-care-fits",
    title: "When virtual care is a good fit",
    summary:
      "Understand what a video visit can address and when an in-person evaluation may be more useful.",
    reviewed: "Jul 12, 2026",
    reviewedIso: "2026-07-12",
    reviewer: "Maya Ellison, MD",
    image: "/images/resource-virtual-care.webp",
    sections: [
      {
        heading: "Good reasons for a virtual visit",
        body: "Follow-up conversations, medication questions, and some everyday concerns can often begin by video.",
      },
      {
        heading: "When in-person care helps",
        body: "A clinician may recommend an in-person exam, testing, or urgent evaluation when physical findings are important.",
      },
      {
        heading: "Prepare your space",
        body: "Choose a private, well-lit place and have your medications, recent readings, and questions nearby.",
      },
    ],
  },
  {
    slug: "new-prescription-questions",
    title: "Questions to ask about a new prescription",
    summary:
      "A practical conversation guide for understanding how a medication fits into your care.",
    reviewed: "Jun 29, 2026",
    reviewedIso: "2026-06-29",
    reviewer: "Leena Park, MD",
    image: "/images/resource-medication.webp",
    sections: [
      {
        heading: "Understand the purpose",
        body: "Ask what the medication is intended to help with and how you will know whether it is working.",
      },
      {
        heading: "Know what to expect",
        body: "Discuss common side effects, timing, food considerations, and what should prompt a call to your care team.",
      },
      {
        heading: "Keep the list current",
        body: "Share all prescriptions, over-the-counter medicines, and supplements with every clinician involved in your care.",
      },
    ],
  },
  {
    slug: "understanding-care-costs",
    title: "A clearer way to think about care costs",
    summary:
      "Terms and questions that can make insurance and billing conversations easier to follow.",
    reviewed: "Jun 21, 2026",
    reviewedIso: "2026-06-21",
    reviewer: "Astera Health Editorial Team",
    image: "/images/resource-care-costs.webp",
    sections: [
      {
        heading: "Start with your plan",
        body: "Coverage, deductibles, and network rules vary. Your plan documents and member service team are the source for benefit details.",
      },
      {
        heading: "Ask for an estimate",
        body: "For planned services, request an estimate and ask what is included. An estimate is not a final bill.",
      },
      {
        heading: "Get billing support",
        body: "If something is unclear, contact the billing team before ignoring a statement. Questions are easier to resolve early.",
      },
    ],
  },
];

export const insurancePartners = [
  "Alder Health Plan",
  "Civicwell Benefits",
  "Northstar Cooperative",
  "Openfield Health",
  "Juniper Family Plans",
  "Morrowline Administrators",
] as const;

export const patientExperience = [
  {
    quote:
      "I left knowing who would call, what I needed to do, and when to follow up. That clarity mattered.",
    name: "Elena V.",
    context: "Primary care patient",
  },
  {
    quote:
      "The team explained what could happen by video and what needed an in-person visit before I booked.",
    name: "Marcus T.",
    context: "Virtual care patient",
  },
] as const;

export const organizationMeasures = [
  { value: "3", label: "connected neighborhood clinics" },
  { value: "6", label: "coordinated areas of care" },
  { value: "2", label: "languages beyond English represented in care teams" },
] as const;

export const recognition = [
  {
    year: "2026",
    title: "Clear Care Communication Mark",
    organization: "Fictional Avenbrook Health Design Council",
  },
  {
    year: "2025",
    title: "Community Access Practice Citation",
    organization: "Fictional Oregon Care Collaborative",
  },
] as const;

export const appointmentFaqs = [
  {
    question: "What should I have ready when I call?",
    answer:
      "Have your contact details, the reason for your visit, preferred clinic, and insurance information available. Do not send private medical information by email.",
  },
  {
    question: "Can I request a specific clinician?",
    answer:
      "Yes. Availability varies, and the care support team can also suggest another clinician with a similar area of focus.",
  },
  {
    question: "What if I am not sure which type of care I need?",
    answer:
      "Start with care support. They can help identify a reasonable scheduling path, but they do not provide emergency triage through this website.",
  },
  {
    question: "How do I change or cancel a visit?",
    answer:
      "Call the fictional care support line. A production implementation would connect this path to an authenticated scheduling system.",
  },
] as const;

export function getLocation(slug: string) {
  return locations.find((location) => location.slug === slug);
}
