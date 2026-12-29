# AWS Student Builder Group at AIU

Complete six-page static frontend built with Astro, TypeScript and Tailwind CSS. All project files are saved in this AWS website folder.

## Preview and build

```sh
npm ci
npm run dev
```

Open the address printed by Astro, normally http://127.0.0.1:4321/.

```sh
npm run check
npm run build
npm run verify
npm run preview
```

The build is generated in `dist/`. Verification checks all six routes, internal references, page metadata, heading counts, active navigation, assets and anchors. It also checks the exact two-step joining flow, invitation ID, Meetup URL and certificate message on Home and Join Us.

## Finished pages

| Page | Route |
| --- | --- |
| Home | `/` |
| About Us | `/about` |
| Our Team | `/team` |
| Events | `/events` |
| Join Us | `/join` |
| Contact | `/contact` |

The landing page uses a community-focused design: oversized type, original builder-themed artwork, warm paper surfaces and a purple identity. The removed badge stays removed. Navigation uses real pages, with active states and a keyboard-accessible mobile menu.

## Final packages

- `release/aws-sbg-aiu-site.zip`: static build, with `index.html` at the archive root.
- `release/aws-sbg-aiu-source.zip`: source, configuration, lockfile, design references, brief and release notes. Run `npm ci` after extraction.

Use a static host supporting directory index routes, for example `/about` from `/about/index.html`. If CloudFront points directly to a private S3 REST origin, configure directory-index routing before deployment. No AWS resources were created or modified.

## Update approved content

- Name, official email, social URLs, AWS Builder Center invitation, Meetup group and the two joining steps: `src/data/site.ts`.
- Manually maintained events: `src/content/events/index.ts`.
- Approved committee names, roles, photographs and optional profile links: `src/content/team/index.ts`.
- Proposed mission and vision, explicitly labelled as drafts: `src/pages/about.astro`.
- Temporary wordmark: `src/components/layout/Brand.astro`.

Missing official details produce clear coming-soon or empty states. No fictional people, dates, statistics, contact details or registration URLs are presented as official content. Rebuild after changing content and as events pass their dates.

## Joining the club

Students complete both steps:

1. [Sign up on AWS Builder Center](https://builder.aws.com?inviteId=c6fba1fa-dab2-4fca-b28e-7090f0955538).
2. [Join the club on Meetup](https://www.meetup.com/aws-sbg-at-albukhary-international-university/).

Members receive a certificate of membership upon joining, as confirmed by the club. The site explains this benefit; certificate issuance is managed by the club, not automated by this static frontend.

The shared joining component is `src/components/ui/MembershipSteps.astro`. It appears on both Home and Join Us. The site has no login, backend, database, internal registration, contact form or personal-data collection.

## Design and assets

The redesign synthesizes UI, UX, interaction, and dual-theme design patterns from **65+ student tech clubs, university CS societies, collegiate hackathons, and developer ecosystems** (anchored by Hack Club, MLH, Cornell AppDev, and HackIllinois); see `design/RESEARCH_50_CLUBS.md` and `design/INSPIRATION.md`.

- **Official Dual-Theme Brand Identity:** Precision vector SVGs recreating the official AWS SBG · Albukhary International University geometric emblem for dark and light themes are saved in `public/logo/aws-sbg-dark.svg`, `public/logo/aws-sbg-light.svg`, `public/logo/aws-sbg-mark.svg`, and `public/favicon.svg`.
- **Dark-First with Light Parity:** Includes an accessible dark/light theme switcher in the sticky glass navbar with zero-flash persistence.
- **Interactive Experience:** Features an interactive Cloud Builder Studio hero with animated AWS serverless topology, cursor-reactive spotlight bento cards, interactive AWS learning tracks, a holographic membership certificate preview, and accessible FAQ accordions.
- **Fonts:** Manrope and Inter are served locally via `@fontsource`. Original copy, layout composition, and bespoke SVG artwork were created specifically for AIU. Other clubs’ photographs, branding, testimonials, and statistics were not used.

The original Figma reference predates the landing-page redesign. Earlier tool limits prevented syncing final changes; old exports remain under `design/archive/` as historical references.

See `RELEASE_NOTES.md` for validation results and remaining content/dependency notes. The supplied brief is preserved in `SPECIFICATION.md`
