# Astera Health Healthcare Blueprint

HubZero's canonical Healthcare blueprint, expressed through the Minimal design
language. It demonstrates a complete, production-oriented healthcare
information architecture without pretending to operate a real clinical or
scheduling backend.

Astera Health is fictional. Every person, organization, facility, address,
phone number, insurance plan, and piece of editorial content in this repository
was created for this demonstration.

## Experience

The blueprint supports the patient journey from initial uncertainty through a
clear care starting point:

- Care and service discovery with dedicated service pages
- Clinician directory with complete fictional profiles
- Clinic directory with hours, services, and contact details
- Virtual care education with honest limitations
- Insurance, cost, appointment, and accessibility guidance
- Clinician-reviewed fictional health resources
- About, careers, contact, privacy, terms, 404, loading, and error experiences

The design uses restrained evergreen and mineral tones, one 8px corner system,
natural-light editorial photography, minimal borders, almost no shadow, and
small purposeful motion with reduced-motion support.

## Development

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open `http://localhost:3000`.

## Verification

Run every release command:

```bash
npm run lint
npm run typecheck
npm run build
```

## Customization

Brand identity, contact details, editorial settings, services, clinicians,
locations, insurance plans, and health resources are isolated under
`src/config/`. Brand rationale and usage guidance are documented in
[`BRAND.md`](./BRAND.md).

1. Update `src/config/site.ts` for brand and site-wide metadata.
2. Update `src/config/content.ts` for healthcare content and directory records.
3. Update `src/config/navigation.ts` for primary and footer navigation.
4. Replace files under `public/brand/` and `public/images/` while preserving
   configured paths or updating the corresponding configuration values.
5. Adjust semantic tokens in `src/styles/tokens.css` to personalize the Minimal
   visual system.

Large content blocks should remain configuration-driven. Reuse layout and
shared components before introducing blueprint-specific alternatives.

## Structure

```text
src/app/                 Routes, metadata, and framework lifecycle pages
src/components/layout/   Shared shell and structural primitives
src/components/shared/   Reusable healthcare-neutral page patterns
src/components/ui/       Small interaction primitives
src/config/              Brand, navigation, and fictional content
src/seo/                 Metadata, JSON-LD, robots, and sitemap infrastructure
src/styles/              Semantic design tokens
public/brand/            Logo, mark, favicon, touch icon, and Open Graph image
public/images/           Generated fictional healthcare photography
```

## Content and functionality policy

This repository deliberately uses telephone, email, and informational links
instead of fake submissions or persistence. A client implementation should
connect appointment, record, portal, analytics, consent, and messaging
experiences to real reviewed systems before launch.

Health content here is illustrative and is not medical advice. Real healthcare
projects require clinical, privacy, security, accessibility, and legal review.

## HubZero

This repository is a HubZero Focused Blueprint built on Blueprint Base and
Blueprint Core. The fictional Astera Health brand exists only to demonstrate
the reusable Healthcare architecture.

Learn more at [hubzero.in](https://hubzero.in).
