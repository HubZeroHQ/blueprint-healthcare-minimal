# Identity

| Field | Value |
| --- | --- |
| Blueprint name | Astera Health Healthcare + Minimal Blueprint |
| Package name | `blueprint-healthcare-minimal` |
| Repository | `https://github.com/HubZeroHQ/blueprint-healthcare-minimal.git` |
| Version | `1.1.1` |
| Blueprint Core | `2.1.0` |
| Blueprint Base | `2.1.0` |
| Status | Production-ready canonical HubZero Focused Blueprint |
| Architecture | Healthcare |
| Design language | Minimal |
| Fictional organization | Astera Health |
| Primary purpose | Reusable reference implementation for modern healthcare information, care discovery, clinician discovery, location discovery, patient education, and appointment-entry experiences |
| Runtime model | Next.js App Router application with static generation and small client-side interaction islands |
| License | MIT |

Astera Health is entirely fictional. Its people, facilities, addresses, phone
numbers, email addresses, insurance plans, recognition, patient perspectives,
and editorial material exist only to demonstrate the blueprint.

# Executive Summary

This blueprint demonstrates how to implement a complete public-facing
healthcare web architecture without coupling the presentation layer to a
specific electronic health record, scheduling vendor, patient portal, content
management system, or analytics platform.

It represents a multi-location outpatient healthcare network with:

- six care services;
- six clinicians;
- three clinics;
- four clinician-reviewed educational resources;
- virtual care, insurance, appointment, accessibility, patient, company, and
  legal information;
- a coherent fictional brand and asset system;
- complete route-level metadata and healthcare-relevant structured data.

The blueprint exists to solve recurring healthcare implementation problems:

1. Presenting complex care choices as understandable patient journeys.
2. Connecting services, clinicians, locations, and resources without forcing
   users through disconnected card galleries.
3. Communicating uncertainty and operational boundaries honestly.
4. Providing a reusable route and component structure that can accept real
   data sources later.
5. Keeping the public site predominantly server-rendered and statically
   generated.
6. Meeting accessibility, search discovery, responsive layout, and performance
   requirements without adding a large client application.
7. Demonstrating a broad editorial layout vocabulary while preserving a calm
   Minimal design language.

The implementation is intentionally honest about its scope. Appointment links
lead to a guided informational route and fictional telephone/email contacts;
they do not simulate a scheduling transaction. Medical records, applications,
billing, authentication, messaging, and clinical advice are similarly not
faked. Production adopters are expected to connect those paths to reviewed
systems.

# Technical Overview

## Application architecture

The application uses Next.js `16.3.2`, React `19.2.4`, TypeScript, and
Tailwind CSS 4. It follows the Next.js App Router model under `src/app`.

The architecture is divided into the following layers:

```text
src/app/                 Route composition, route metadata, lifecycle UI
src/components/brand/    Brand identity rendering
src/components/layout/   Site shell and structural primitives
src/components/legal/    Shared legal/information-page composition
src/components/shared/   Reusable editorial and healthcare patterns
src/components/ui/       Small interaction primitives
src/config/              Site, navigation, metadata, and typed content records
src/hooks/               SSR-safe interaction mechanisms
src/providers/           Application extension seams
src/seo/                 Metadata, structured data, sitemap, robots, manifest
src/styles/              Semantic design tokens
src/utils/               Class composition and navigation helpers
public/brand/            Identity, favicon, touch icon, social preview assets
public/images/           Fictional healthcare photography
```

Blueprint Core remains under `.hubzero` and is managed by the HubZero Blueprint
CLI. It is guidance, not application source, and must not be locally modified.

## Routing

The sitemap exposes 34 URLs. The route hierarchy is:

| Route | Rendering | Responsibility |
| --- | --- | --- |
| `/` | Static | Narrative overview of care philosophy, care paths, clinicians, locations, virtual care, and resources |
| `/care` | Static | Featured service, service directory, and care-path guidance |
| `/care/[slug]` | Generated static paths | Service description, appropriate starting conditions, included services, related clinicians |
| `/doctors` | Static | Featured clinician and comparative clinician directory |
| `/doctors/[slug]` | Generated static paths | Clinician profile, credentials, languages, location, appointment entry |
| `/locations` | Static | Featured clinic and responsive clinic comparison |
| `/locations/[slug]` | Generated static paths | Clinic address, hours, services, clinicians, contact actions |
| `/resources` | Static | Editorial publication index with featured guide and reading paths |
| `/resources/[slug]` | Generated static paths | Reviewed educational article |
| `/appointments` | Static | Appointment preparation process, care-path selection, support information, FAQ |
| `/telehealth` | Static | Video-visit fit, preparation process, limitations |
| `/insurance` | Static | Fictional plan participation and cost-conversation process |
| `/patients` | Static | Patient information directory |
| `/about` | Static | Mission, vision, values, fictional timeline, leadership, measures, recognition, disclosure |
| `/careers` | Static | Employment architecture without fake job applications |
| `/contact` | Static | Care support, email, emergency, and clinic contacts |
| `/accessibility` | Static | Digital-access and care-accommodation commitments |
| `/privacy` | Static | Demonstration privacy content |
| `/terms` | Static | Demonstration terms |
| `/robots.txt` | Generated metadata route | Crawl rules and sitemap pointer |
| `/sitemap.xml` | Generated metadata route | Static and data-derived route inventory |
| `/manifest.webmanifest` | Generated metadata route | Install metadata and branded icons |

Four dynamic route families use `generateStaticParams`:

- six service pages from `careServices`;
- six clinician pages from `doctors`;
- three clinic pages from `locations`;
- four resource pages from `resources`.

Unknown slugs call Next.js `notFound()`. Dynamic metadata is generated from the
same record used to render the page, avoiding a second SEO content source.

## Rendering model

The default is React Server Components and static output. The production build
prerenders the content routes and dynamic detail paths.

Client modules are limited to behavior that requires browser state:

- `Header` uses `usePathname` and local state for active navigation and the
  mobile menu.
- `Reveal` is a server component; CSS adds progressive scroll-driven motion.
- `error.tsx` exposes the Next.js reset interaction.
- `AppProvider` and browser-state hooks are narrow client-compatible extension
  mechanisms.

There is no client-side data fetching, global application store, form state,
authentication state, or runtime API dependency. Content remains visible in
the server output, and Reveal does not depend on hydration or client state.

## Data model and flow

`src/config/content.ts` is the blueprint content source of truth. Its primary
interfaces are:

```ts
interface CareService {
  slug: string;
  name: string;
  summary: string;
  description: string;
  appropriateFor: string[];
  services: string[];
  image: string;
}

interface Doctor {
  slug: string;
  name: string;
  credentials: string;
  specialty: string;
  bio: string;
  languages: string[];
  locationSlug: string;
  image: string;
}

interface Location {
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

interface Resource {
  slug: string;
  title: string;
  summary: string;
  reviewed: string;
  reviewedIso: string;
  reviewer: string;
  image: string;
  sections: Array<{ heading: string; body: string }>;
}
```

The content graph is intentionally simple:

- clinicians reference clinics by `locationSlug`;
- service detail pages infer related clinicians by specialty/name matching;
- clinic detail pages select clinicians by `locationSlug`;
- directory and detail routes read the same arrays;
- sitemap entries are derived from the same slugs;
- resource review metadata feeds both visible content and JSON-LD.

Site-wide identity and contact details live in `src/config/site.ts`.
Navigation groups live in `src/config/navigation.ts`. Root metadata lives in
`src/config/metadata.ts`.

This design makes the static configuration replaceable by a CMS or API adapter
without requiring a route redesign. The current array access is synchronous and
build-time friendly.

## Component organization

Components are organized by responsibility rather than by route:

- Layout components define structural behavior and do not know healthcare
  content.
- Shared components implement reusable editorial and healthcare presentation
  patterns.
- Route components compose patterns and select data.
- UI components own small interaction variants.
- SEO functions generate serializable schema objects independently of JSX.

Composition is preferred over large configurable page-builder components.
Patterns expose only the variants currently needed by the implementation.

## Styling

Tailwind CSS 4 utilities handle responsive layout and local component styling.
Semantic CSS custom properties in `src/styles/tokens.css` define the brand
system and are exposed to Tailwind through `@theme inline`.

`src/app/globals.css` owns:

- global box sizing;
- body typography and colors;
- text selection;
- visible focus styling;
- the eyebrow convention;
- reveal and stagger behavior;
- reduced-motion behavior;
- minimum touch-target handling for non-hover devices.

The `cn` utility combines `clsx` and `tailwind-merge` so component variants can
compose utility classes without duplicate-class conflicts.

## Build, typing, and configuration

TypeScript runs in strict mode with no emit, bundler module resolution, isolated
modules, and the `@/*` alias mapped to `src/*`. JavaScript files are allowed by
the compiler because framework configuration uses JavaScript-compatible module
formats, but application source is TypeScript/TSX.

ESLint uses the Next.js Core Web Vitals and TypeScript configurations. The
environment module validates `NODE_ENV` with Zod at startup. Next.js currently
uses its default configuration; there are no custom rewrites, redirects,
remote-image domains, middleware, or experimental runtime flags.

The available commands are:

```text
npm run dev        Next.js development server
npm run start      Next.js production server
npm run lint       ESLint
npm run typecheck  TypeScript no-emit validation
npm run build      Optimized Next.js production build
```

There is no repository-specific unit or browser test runner. Release confidence
comes from linting, strict type checking, the production build, route crawling,
and manual browser/accessibility review.

## Accessibility

The blueprint targets WCAG 2.2 Level AA expectations. It is not presented as a
formal compliance certification.

Implemented accessibility behaviors include:

- semantic `header`, `nav`, `main`, `section`, `article`, `aside`, `footer`,
  `table`, `dl`, `ol`, and `address` elements;
- a skip link targeting a focusable `main`;
- one primary `h1` per content page and structured subordinate headings;
- visible three-pixel evergreen focus outlines;
- `aria-current="page"` for active navigation and breadcrumbs;
- explicit navigation labels;
- `aria-expanded`, `aria-controls`, and an accessible name on the mobile-menu
  button;
- native `details`/`summary` elements for appointment questions;
- table header scopes in the clinic comparison;
- meaningful alternative text where the image conveys content and empty
  alternative text where nearby text already provides the information;
- a polite, busy loading state;
- descriptive links instead of generic repeated calls to action where context
  requires it;
- emergency guidance separated from routine brand color usage;
- minimum 44-pixel targets on non-hover devices;
- reduced-motion handling at both hook and CSS levels.

ARIA is used only where native semantics do not fully expose state.

## Animation philosophy

Motion communicates content arrival and interaction state. It does not act as a
decorative layer.

The reveal system uses:

- CSS scroll-driven animation with a visible-content fallback;
- an 8-pixel vertical offset;
- opacity and transform only;
- a 250-millisecond ease-out transition;
- progressive enhancement without client-side visibility state.

`useReducedMotion` subscribes to
`(prefers-reduced-motion: reduce)` with `useSyncExternalStore`. Reduced-motion
users receive visible content immediately and smooth scrolling is disabled.
Button press scaling is restricted with `motion-safe`.

There is no parallax, continuous animation, carousel autoplay, spring physics,
or image zoom.

## Responsive strategy

The application is mobile-first. Layouts begin as one-dimensional document
flow and gain columns at `sm`, `md`, `lg`, and larger breakpoints.

Important responsive decisions include:

- global content gutters of 20 pixels, increasing to 24 and 32 pixels;
- a maximum page width of 90rem;
- a `max-w-prose` option for legal and editorial reading;
- fluid heading sizes using `clamp`;
- image aspect ratios that change with content context rather than device
  detection;
- mobile navigation replacing the desktop navigation below `lg`;
- mobile-first stacked actions;
- comparison tables used only when the viewport can preserve their semantics;
- a separately composed clinic-profile list on mobile instead of squeezing or
  horizontally scrolling the desktop table;
- `next/image` `sizes` declarations aligned with layout widths;
- horizontal overflow clipped globally as a defensive measure, while layouts
  themselves are designed not to overflow.

# Design System

## Typography

The font stack is native:

```css
"Segoe UI Variable", "Aptos", "Helvetica Neue", Arial, sans-serif
```

No web font is downloaded. This reduces blocking requests and keeps text
familiar across operating systems.

Typography carries most of the visual hierarchy:

- Display headings use medium weight, compact line height, and tracking between
  approximately `-0.05em` and `-0.065em`.
- Page titles use fluid `clamp` ranges, generally from approximately 2.8rem to
  5.8rem.
- Section titles use fluid scales when they are the principal compositional
  element.
- Body text uses regular weight and line heights of 1.75 to 2rem.
- Labels and navigation use semibold weight.
- Uppercase tracking is reserved for sparse eyebrow labels.
- Long-form content is constrained to readable measure.

The design avoids decorative italics, multiple typefaces, and arbitrary heading
styles.

## Spacing

Spacing is intentionally non-uniform to establish editorial rhythm.

The `Section` primitive provides three vertical-density modes:

| Mode | Small screens | Medium screens | Large screens |
| --- | --- | --- | --- |
| `compact` | `3rem` | `4rem` | `4rem` |
| `default` | `4rem` | `6rem` | `7rem` |
| `spacious` | `5rem` | `8rem` | `10rem` |

Pages alternate compact operational sections, default content sections, and
spacious narrative sections. This prevents every route from resolving to the
same hero-grid-CTA cadence.

## Color

The system uses a single light theme.

| Token | Value | Responsibility |
| --- | --- | --- |
| `--canvas` | `#F5F7F4` | Primary page background |
| `--surface` | `#FFFFFF` | Content requiring explicit separation |
| `--mineral` | `#DDE7E2` | Quiet sectional contrast and image fallback |
| `--mineral-strong` | `#CBDCD4` | Selection and stronger soft contrast |
| `--ink` | `#17332F` | Primary text and brand anchor |
| `--ink-muted` | `#4E625E` | Supporting copy |
| `--ink-subtle` | `#586965` | Metadata |
| `--evergreen` | `#3F665D` | Links, actions, identity |
| `--evergreen-strong` | `#294E46` | Action emphasis and hover |
| `--line` | `#CAD6D1` | Dividers and boundaries |
| `--emergency` | `#A43F38` | Emergency guidance only |

There are no gradients. Shadows are effectively absent. Separation is produced
through whitespace, mineral sections, line rules, typography, and imagery.

## Shape and depth

The system uses one 8-pixel radius token. It is applied to actions, imagery,
menu controls, and selected containers. Repeated nested rounded panels are
avoided.

Depth is communicated through document order and tonal section changes rather
than elevation. This is an important constraint of the Minimal language.

## Layout language

The layout vocabulary includes:

- split heroes;
- typographic heroes;
- full-width editorial imagery;
- feature-plus-index compositions;
- image narratives;
- asymmetrical grids;
- vertical and horizontal process paths;
- sparse editorial lists;
- responsive comparison tables;
- metric bands;
- quote blocks;
- mission/vision splits;
- timelines;
- leadership rows;
- featured resources with reading paths;
- standard and split appointment CTAs.

Cards remain available for bounded entity previews, but they are not the
default container for all content.

## Component language

Components use:

- semantic document structures;
- minimal borders;
- large unboxed type;
- calm image crops;
- explicit link labels;
- content-driven variants;
- restrained use of surface color;
- no decorative badges, floating ornaments, glass panels, or generic icon
  containers.

## Interaction patterns

Primary actions use evergreen filled buttons. Secondary actions use outlined
buttons. Text actions use underlines revealed or reinforced on hover.

Interactive feedback is limited to:

- color changes;
- underline changes;
- a subtle motion-safe press scale;
- active-route rules;
- disclosure state;
- mobile-menu expansion;
- viewport-based content arrival.

# Features

## Global shell and navigation

The sticky header provides the five primary architecture routes, direct care
support, and appointment access. The active route handles nested paths through
a boundary-aware prefix utility, so `/care` activates for `/care/primary-care`
but not for unrelated prefixes.

The mobile header uses a native button and a conditionally hidden navigation
region. Selecting a route closes the menu. The footer groups care, patient,
company, and legal routes and includes fictional-content and HubZero
attribution.

## Narrative homepage

The homepage is an architectural summary rather than a directory dump. It
progresses through:

1. a task-focused split hero;
2. four care starting points;
3. two fictional patient perspectives;
4. an image-led care philosophy and three-part process;
5. a featured clinician plus a compact clinician index;
6. a clinic narrative and location list;
7. a virtual-care split;
8. a featured educational resource and related reading;
9. an appointment CTA.

Each section uses a different composition while remaining within the same
tokens and typography.

## Care discovery

The care index promotes primary care as a common starting point, then exposes
the remaining services through an editorial link list. A three-part decision
path explains when primary, same-day, or specialist care may fit.

Service detail pages are generated from typed records. They distinguish
conditions for which the service may be a useful starting point from services
that may be included. Related clinicians are derived from specialty matching.
Every page includes educational-not-medical-advice language and appointment
entry.

Engineering considerations:

- the relation heuristic is intentionally simple and should become an explicit
  relation in a larger data system;
- every detail route uses the same content record for visible copy and
  metadata;
- the route remains useful without JavaScript.

## Clinician directory and profiles

The clinician index behaves as a directory:

- one clinician receives editorial emphasis;
- remaining clinicians appear in comparable rows;
- specialty, languages, and clinic are visible before opening a profile;
- care areas link back to service routes.

Profiles expose credentials, specialty, biography, languages, clinic, actions,
breadcrumbs, and `Physician` JSON-LD. A disclosure makes it explicit that the
person and professional relationship are fictional.

The data model supports physicians and other credential types such as DO,
LCSW, and PA-C without treating every clinician as identical.

## Clinic discovery and comparison

The locations index features one clinic with large imagery and operational
details. The other clinics use a semantic desktop table with scoped row and
column headings.

On small screens, the table is not horizontally scrolled or flattened. The same
records are recomposed as readable clinic profiles. This duplicates
presentation markup intentionally while keeping the content source singular.

Clinic detail pages provide address, phone, hours, services, clinicians,
actions, breadcrumbs, and `MedicalClinic` JSON-LD.

## Appointment entry

The appointment route is a guided preparation experience rather than a fake
scheduler. It explains:

- choosing a care starting point;
- information a scheduler may request;
- confirmation and preparation expectations;
- four care options;
- fictional telephone and non-urgent email support;
- emergency handling;
- common appointment questions.

The FAQ uses native disclosures. The route explicitly states that no scheduling
backend is present.

## Virtual care education

The telehealth route uses a split hero, a before/during/after process, an
explicit limitations section, appointment access, and emergency guidance. It
does not imply that every concern can be managed remotely.

## Insurance and cost guidance

The insurance route lists six fictional plan names and explains benefit
verification, estimates, and billing support. It avoids guarantees about
coverage or final cost. The cost process is reusable independently of the
fictional plans.

## Patient resource hub

The patient hub connects insurance, appointment preparation, records guidance,
health guides, accessibility, and virtual care. The records route points to
contact guidance rather than pretending a portal exists.

## Editorial health resources

The resource index behaves like a publication:

- a dominant featured guide;
- a recently reviewed index;
- two task-oriented reading paths;
- a patient-resource handoff.

Resource detail pages include:

- article semantics;
- breadcrumbs;
- a review date and reviewer;
- large editorial imagery;
- readable prose width;
- an explicit medical-advice limitation;
- `MedicalWebPage` JSON-LD with review metadata and patient audience.

The visible review date has a paired ISO date for structured data.

## Organizational trust content

The About route includes mission, vision, care values, a conceptual timeline,
fictional leadership, organization measures, fictional recognition, and an
unambiguous demonstration disclosure. Recognition is original and explicitly
not a real affiliation.

## Careers, contact, and support information

The careers route demonstrates culture and role-category architecture but does
not collect applications or claim real openings.

The contact route separates routine care support, email, emergency guidance,
and clinic contacts. It warns against sending private health information by
email.

## Legal and accessibility content

`LegalPage` supplies one readable, consistent pattern for privacy, terms, and
accessibility information. The accessibility route describes both digital
access and real-world accommodation information that a production organization
must provide.

## Lifecycle experiences

The application includes:

- a branded, live-region loading state;
- a recoverable error state with a reset action;
- a healthcare-contextual 404 with care and home recovery links.

These states use the same typography, tokens, and accessibility conventions as
the content pages.

## SEO and discovery

SEO is implemented at three levels:

1. Root metadata defines title templating, description, application name,
   authorship, icons, Open Graph, and Twitter defaults.
2. `createMetadata` produces route-specific titles, descriptions, canonical
   URLs, keywords, and social metadata.
3. Structured-data factories generate:
   - `Organization` and `MedicalOrganization`;
   - `WebSite`;
   - `BreadcrumbList`;
   - `Physician`;
   - `MedicalClinic`;
   - `MedicalWebPage`.

JSON-LD output replaces `<` characters with `\u003c` before injection. This
preserves JSON while preventing an embedded value from prematurely opening an
HTML tag context.

The sitemap derives dynamic URLs from content records and applies a fixed
release date, route-sensitive frequency, and route-sensitive priority. Robots
allows crawling and points to the canonical sitemap.

## Brand and media assets

The repository contains:

- a full Astera logo;
- evergreen and light marks;
- an SVG favicon;
- a 180-by-180 Apple touch icon;
- a 1200-by-630 Open Graph image;
- 25 WebP healthcare photographs.

`next/image` handles responsive selection, intrinsic optimization, and lazy
loading. Hero and primary detail imagery is prioritized; secondary imagery is
allowed to load lazily.

## Web application metadata

The manifest defines the Astera name, short name, description, start URL,
standalone display mode, canvas background, theme color, and brand icons. The
blueprint is not an offline application and has no service worker.

# Engineering Decisions

## Static generation instead of a runtime content service

Decision: use typed configuration arrays and generated static paths.

Benefits:

- deterministic builds;
- minimal runtime failure surface;
- strong Core Web Vitals baseline;
- no public API or database dependency;
- easy inspection of the entire fictional content graph.

Tradeoff: editors cannot update content without a code change and rebuild. A
production client may replace the configuration module with a CMS adapter while
preserving the interfaces and routes.

## Honest demonstration instead of simulated transactions

Decision: do not implement fake appointment, portal, records, application,
billing, or messaging flows.

Benefits:

- no misleading success states;
- no accidental collection of health or employment data;
- the blueprint communicates clear integration boundaries;
- future teams must consciously select reviewed systems.

Tradeoff: some calls to action terminate in telephone, email, or explanatory
content rather than a complete digital transaction.

## Server-first rendering with narrow client islands

Decision: keep page composition and content in Server Components.

Benefits:

- low client JavaScript;
- searchable and resilient HTML;
- no client hydration dependency for core content;
- straightforward static generation.

Tradeoff: interactions remain intentionally modest. More complex filtering,
scheduling, or personalization would introduce client or server application
state.

## Configuration-driven relationships

Decision: represent clinicians, services, locations, and resources with simple
typed objects and slug references.

Benefits:

- routes, lists, metadata, and structured data remain synchronized;
- the content system is easy to replace;
- no duplicated page records.

Tradeoff: compile-time interfaces do not perform runtime referential-integrity
validation. Editors must keep slugs and relationships consistent.

## Native fonts instead of hosted typography

Decision: use an operating-system sans-serif stack.

Benefits:

- no font request or flash;
- strong language rendering;
- fewer privacy and licensing concerns;
- performance consistent with the Minimal language.

Tradeoff: exact glyph metrics vary by platform. Layouts therefore rely on fluid
measure and wrapping rather than pixel-identical typography.

## Semantic tokens plus utility classes

Decision: store brand constants in CSS variables and use utilities for
composition.

Benefits:

- centralized brand changes;
- concise responsive styling;
- no duplicate component stylesheet layer;
- semantic color names remain visible in JSX.

Tradeoff: some component class strings are long. Extracting every pattern into
an abstraction would reduce readability rather than improve reuse.

## Editorial patterns instead of universal cards

Decision: use purpose-specific compositions such as feature-plus-index,
process paths, comparisons, timelines, and metric bands.

Benefits:

- different page types develop distinct identities;
- typography and information relationships drive layout;
- the blueprint demonstrates reusable healthcare storytelling patterns.

Tradeoff: routes require more deliberate composition than a universal grid
component.

## Responsive recomposition instead of table scrolling

Decision: render the clinic comparison as a table on suitable viewports and as
profiles on mobile.

Benefits:

- desktop users receive true side-by-side comparison;
- mobile users receive readable operational information;
- neither mode sacrifices semantic clarity for a generic responsive hack.

Tradeoff: there are two presentation trees. They must remain sourced from the
same records to prevent drift.

## Explicit healthcare schema

Decision: add entity-specific JSON-LD only where the content supports it.

Benefits:

- search engines receive meaningful entity types;
- visible and machine-readable content share a source;
- the system demonstrates how healthcare schema belongs at entity routes.

Tradeoff: the schemas are intentionally conservative. They omit data such as
geo coordinates, accepted insurance, price ranges, and opening-hours
specifications that would require stronger operational data.

## No dark theme

Decision: ship one controlled light Minimal theme.

Benefits:

- contrast, photography, and emergency color remain predictable;
- the visual language stays restrained;
- theme-state and hydration complexity are avoided.

Tradeoff: a client requiring dark mode must design and validate an additional
semantic token set rather than expecting automatic color inversion.

## Extension seams without premature infrastructure

`AppProvider` is mounted but currently transparent. It retains a Base extension
point without adding runtime behavior. Real integrations may add consent,
analytics, authentication, or experimentation only when justified; theme
switching remains blueprint-owned and Astera intentionally ships one theme.

# Reusable Patterns

1. **Typed content-to-route pipeline**: one record produces directory content,
   detail content, metadata, schema, and sitemap entries.
2. **Feature-plus-index directory**: emphasize one representative entity while
   keeping the rest highly comparable.
3. **Editorial link list**: replace repeated cards with title, optional summary,
   metadata, and a clear navigation affordance.
4. **Process path**: present before/during/after or decision sequences in
   horizontal or vertical form.
5. **Variable-density sections**: encode compact, default, and spacious pacing
   in the structural primitive.
6. **Split and typographic hero**: one hero component supports image-led and
   text-led routes without forcing every page into one composition.
7. **Responsive semantic substitution**: use a table where comparison is
   useful and an alternate record-driven composition where the table is not.
8. **Healthcare entity detail template**: combine breadcrumbs, operational
   facts, actions, disclaimers, and entity JSON-LD.
9. **Reviewed editorial content model**: store visible and ISO review dates,
   reviewer, image, summary, and structured sections together.
10. **Standard/split CTA variants**: preserve content and safety language while
    varying end-of-page composition.
11. **Motion mechanism separated from motion language**: `Reveal` exposes a marker;
    global CSS owns the blueprint-specific timing and movement.
12. **SSR-safe media preference hook**: use `useSyncExternalStore` with a stable
    server snapshot.
13. **Boundary-aware navigation activation**: support nested route activation
    without false prefix matches.
14. **Shared legal/article measure**: constrain long-form information through
    a reusable text container.
15. **Transparent fictional-content pattern**: disclose fictional entities at
    global, page, and entity levels without weakening the architecture.
16. **Honest integration placeholder**: provide a useful path and explain the
    missing real system instead of rendering a nonfunctional control.

# Lessons Learned

## Healthcare information architecture is relational

Users rarely think in isolated route categories. A service must connect to a
clinician, a clinician to a clinic, a clinic to operational details, and all of
them to an appointment entry. A small shared content graph produces a more
credible experience than independent page copy.

## Visual variety should follow information type

Changing colors or decorations does not create page identity. A clinician
directory, clinic comparison, publication, mission narrative, and appointment
process require different information structures. Reusable composition
patterns provide variety without design-system fragmentation.

## Operational honesty is part of engineering quality

Healthcare sites often depend on regulated or vendor-controlled systems. A
reference implementation should identify those boundaries and avoid fake
completion states. This is safer and makes integration work more explicit.

## Mobile comparison often requires recomposition

Responsive design is not always a matter of reducing column count. Some desktop
structures, especially comparison tables, need a different mobile reading
model while retaining the same source data.

## Typography and spacing can replace decorative UI

A narrow palette, one radius, few surfaces, and almost no shadow are sufficient
when type scale, measure, section density, and image proportion are deliberate.

## Reduced motion must be designed into the mechanism

Applying a global transition override late in development is weaker than
letting the motion state resolve to visible before animation. The blueprint
handles reduced motion in both behavior and CSS.

## Metadata must share content sources

Dynamic metadata and schema become fragile when maintained independently.
Generating both from the rendered entity record reduces contradictions and
makes content migration easier.

# Notable Components

## `SiteShell`

Composes the shared header, route content, and footer. It keeps the root layout
small and makes the persistent application shell replaceable.

## `Header`

Owns active-route treatment, sticky positioning, mobile-menu state, care
support, and appointment access. It is one of the few client components.

## `Container`

Defines consistent horizontal gutters and either the 90rem page width or prose
measure. Routes do not reimplement global content width.

## `Section`

Defines semantic sections and the three pacing modes. This component is central
to the blueprint's visual rhythm.

## `Page`

Creates the focusable main landmark targeted by the skip link and supplies a
minimum page height.

## `PageHero`

Supports editorial text-only and split-image heroes, optional breadcrumbs, and
up to two actions. It is intentionally not a universal page-header builder.

## `EditorialLinkList`

Renders sparse navigational indexes with configurable heading depth and density.
It is used where comparison and scanning are more important than entity cards.

## `ProcessPath`

Renders ordered steps horizontally or vertically. It exposes child markers for
staggered reveal styling and includes screen-reader position information.

## `AppointmentCta`

Centralizes appointment entry, fictional care-support contact, emergency
language, and two layout variants. Centralization prevents safety copy from
drifting across routes.

## `Reveal`

Renders a server-side `data-reveal` marker for progressive CSS motion. It does
not hide content behind client state or hard-code the visual animation.

## `Breadcrumbs`

Renders visible breadcrumb navigation and a matching `BreadcrumbList` JSON-LD
object from one item array.

## `JsonLd`

Serializes one or more structured-data objects and escapes `<` before injecting
the JSON script.

## `ButtonLink`

Provides primary, secondary, and text-link variants with one action contract,
consistent target size, arrow treatment, and motion-safe press feedback.

## `LegalPage`

Provides a narrow, semantic article layout for policy and accessibility
content.

## `BrandMark`

Renders the appropriate Astera mark and optional wordmark with a stable home
link label. It supports compact and inverse contexts.

## `DoctorGrid`

Retains a reusable visual-grid option for secondary contexts. The main clinician
directory deliberately uses an editorial directory instead, demonstrating that
the grid is one available pattern rather than the default.

# Developer Notes

## Primary customization points

1. Change site identity, domain, contact details, locale, and editorial settings
   in `src/config/site.ts`.
2. Change services, clinicians, clinics, resources, insurance, measures,
   testimonials, and recognition in `src/config/content.ts`.
3. Change header and footer route groups in `src/config/navigation.ts`.
4. Change the semantic palette, radius, motion durations, easing, z-indexes, or
   container width in `src/styles/tokens.css`.
5. Replace assets under `public/brand` and `public/images`, then update paths in
   configuration if filenames change.

## Adding content records

- A new service, clinician, clinic, or resource record automatically becomes a
  generated detail route and sitemap entry.
- Slugs must be unique within their collection.
- Every `Doctor.locationSlug` should resolve to a `Location.slug`.
- Images must exist at the configured public path.
- Resources require both a display review date and an ISO review date.
- New relation complexity should use explicit IDs or relation arrays rather
  than expanding the current service-name heuristic.

## Metadata

Every new static route should export metadata through `createMetadata` and set
an explicit canonical path.

Every new entity route should derive metadata from the same record used for
rendering. Add structured data only when the page visibly supports the
properties.

The canonical domain is currently the reserved fictional domain
`https://astera-health.example`; production adopters must replace it.

The sitemap release date is fixed at `2026-07-28`. A real content workflow
should derive last-modified values from the content system.

## Next.js route details

Dynamic App Router pages receive `params` as a promise under the current Next.js
version. Existing pages await it in both `generateMetadata` and the page
component.

Use `notFound()` for unresolved records. Do not return an empty detail shell.

## Images

Keep `next/image` for raster photography. Update `sizes` when changing grid
proportions. Use `priority` only for above-the-fold or principal detail imagery.
Decorative images should keep empty alternative text; meaningful location or
care-context images need descriptive text.

The provided photography is fictional and stored as WebP. Real deployments
must complete rights, consent, representation, and clinical-context review.

## Accessibility

Do not remove the skip link, focusable main landmark, visible focus treatment,
or reduced-motion behavior. Preserve native controls where possible.

When changing colors, verify WCAG AA contrast for normal and large text. The
emergency token is reserved for urgent safety guidance and must not become a
brand accent.

When adding comparison content, preserve scoped table headers or provide an
equivalent mobile semantic structure.

## Integration boundaries

Before production use, connect and review as applicable:

- appointment scheduling;
- patient portal and records;
- identity and authentication;
- payment and billing;
- secure messaging;
- consent and analytics;
- job application tracking;
- content publishing and clinical review;
- accessibility support intake.

Do not collect private health information through ordinary email or an
unreviewed form.

## Providers and dependencies

`AppProvider` is currently mounted but transparent. Add providers there only
for application-wide concerns. Theme switching is blueprint-owned; this
blueprint intentionally ships one theme and has no theme provider.

`class-variance-authority` is installed through the Base dependency set but is
not currently required by the Astera component implementations. Do not add
abstraction solely to justify the dependency.

The Base 2.1.0 dependency baseline is used without blueprint-local security
overrides. Report shared dependency defects to Base instead of re-pinning them.

## Verification

The release gate is:

```bash
npm install
npm run lint
npm run typecheck
npm run build
```

Manual verification should include:

- all sitemap routes returning successfully;
- metadata, canonical URLs, social images, robots, sitemap, and JSON-LD;
- keyboard navigation and visible focus;
- mobile menu and native disclosures;
- reduced-motion behavior;
- mobile, tablet, laptop, desktop, and large-display layouts;
- browser console and hydration state;
- fictional-content consistency;
- favicon, Open Graph, and image optimization;
- HubZero attribution.

Never modify `.hubzero` for blueprint-specific requirements. Propose Core
changes separately.

# Interesting Engineering

## One content graph drives five concerns

The same typed record can drive:

1. a directory entry;
2. a static detail route;
3. page metadata;
4. entity JSON-LD;
5. a sitemap URL.

This creates a compact but meaningful content architecture with fewer
opportunities for drift.

## Motion is progressively enhanced from a server marker

`Reveal` is not tied to Astera's animation. It emits `data-reveal`; the Minimal
design language defines the offset, duration, and easing in CSS. Content remains
visible when scripting or scroll-driven animations are unavailable.

## Responsive comparison preserves semantics

The clinic comparison does not rely on CSS to transform table cells into
ambiguous blocks. It renders a true table for comparison and a separate
article-based mobile composition from the same source records.

## Structured-data factories stay framework-light

Schema generation functions return plain serializable objects. They are easy to
unit test, use in server code, or replace independently of page JSX.

## Breadcrumbs produce visible and machine-readable navigation together

One breadcrumb item array creates both the rendered navigation and matching
schema positions, eliminating a common source of SEO inconsistency.

## The blueprint uses client code only for state

The content and editorial layouts remain server components. JavaScript is
introduced only for route-aware navigation, menu state, error recovery, and
progressive reveal behavior.

# Limitations

The blueprint intentionally does not provide:

- a real healthcare organization or real clinical content;
- medical advice, diagnosis, triage, or emergency-service integration;
- appointment availability, booking, cancellation, reminders, or calendar
  integration;
- an electronic health record or patient portal;
- authentication, authorization, user accounts, or personalization;
- medical-record requests or delivery;
- secure patient messaging;
- form submission or database persistence;
- payments, billing statements, eligibility checks, claims, or price
  guarantees;
- real insurance participation;
- clinician credential verification;
- geocoding, maps, directions, parking feeds, or transit integration;
- multilingual routing or translated content;
- a CMS or editorial approval workflow;
- formal clinical, privacy, security, legal, or accessibility certification;
- consent management, analytics, marketing automation, or experimentation;
- real job openings or an applicant tracking system;
- offline caching or a service worker;
- dark mode;
- an automated unit, integration, visual-regression, or end-to-end test suite;
- a general-purpose page builder.

The content model is intentionally compact. Larger implementations will likely
need explicit specialties, taxonomies, clinician-service relations,
clinic-service relations, opening-hour structures, address fields, geographic
coordinates, availability, content authorship, revision history, and
localization.

# Suggested Tags

- HubZero
- Blueprint
- Focused Blueprint
- Healthcare
- Healthcare website
- Medical organization
- Patient journey
- Care discovery
- Clinician directory
- Clinic directory
- Telehealth
- Insurance education
- Health content
- Editorial design
- Minimal design
- Accessibility
- WCAG AA
- SEO
- JSON-LD
- Static generation
- Next.js App Router
- React Server Components
- TypeScript
- Tailwind CSS
- Responsive design
- Reduced motion
- Fictional content
- Reference implementation

# Structured Summary

```yaml
name: Astera Health Healthcare + Minimal Blueprint
type: HubZero Focused Blueprint
status: production-ready
repository: blueprint-healthcare-minimal
technologies:
  - Next.js 16.3.2
  - React 19.2.4
  - TypeScript
  - Tailwind CSS 4
  - Zod 4.4.3
  - next/image
architecture:
  domain: Healthcare
  application_model: Next.js App Router
  rendering: static generation with React Server Components
  content_model: typed configuration-driven records
  client_strategy: narrow interaction islands
design_language: Minimal
domains:
  - healthcare
  - care discovery
  - clinician discovery
  - clinic discovery
  - patient education
  - appointments
  - telehealth
  - insurance
  - organizational trust
  - editorial health content
primary_language: TypeScript
platforms:
  - responsive web
  - mobile web
  - desktop web
  - installable web manifest
difficulty: intermediate
maturity: canonical reference implementation
key_features:
  - 34 indexed routes
  - typed service, clinician, clinic, and resource records
  - generated static entity pages
  - editorial healthcare layout pattern library
  - guided appointment-entry experience
  - responsive clinic comparison
  - healthcare-specific JSON-LD
  - canonical metadata, robots, sitemap, and social previews
  - keyboard and reduced-motion accessibility
  - optimized fictional WebP photography
  - branded loading, error, and not-found states
engineering_highlights:
  - one content source drives routes, metadata, schema, and sitemap
  - server-first rendering with minimal client JavaScript
  - honest integration boundaries instead of simulated transactions
  - responsive semantic recomposition
  - motion mechanism separated from design-language styling
  - semantic CSS tokens combined with utility-first composition
related_projects:
  - HubZero Blueprint Base
  - HubZero Blueprint Core
  - "@hubzero/blueprint"
  - HubZero Studio AI
keywords:
  - hubzero
  - blueprint
  - healthcare
  - minimal
  - nextjs
  - react
  - typescript
  - tailwind
  - accessibility
  - seo
  - json-ld
  - static-generation
  - patient-journey
  - clinician-directory
  - clinic-directory
  - telehealth
  - fictional-content
```
