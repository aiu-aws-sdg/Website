# Community landing-page update

## Delivered

- Home, About Us, Our Team, Events, Join Us and Contact routes.
- AWS Student Builder Group at AIU identity, with AWS SBG · AIU compact wordmark.
- Removed the outlined identity badge above the homepage hero heading.
- Redesigned community-focused homepage with original builder-desk artwork, large typography, warm paper sections and purple accents.
- Shared two-step membership section on Home and Join Us: AWS Builder Center signup, then Meetup membership, using the exact supplied links.
- Membership certificate benefit stated clearly after the joining steps.
- Updated Meetup links in the footer, Contact and Events pages.
- Shared responsive navigation, active states, footer, reusable cards and inner-page sections.
- Reusable, manually maintained event and team content structures.
- Deliberate empty states remain for unannounced events, unpublished profiles and unconfirmed email details. Obsolete membership-opening placeholders have been removed.
- Static-site and source ZIP archives in `release/`.

## Validation

- `npm run check`: 0 errors, 0 warnings, 0 hints across 25 files.
- `npm run build`: six static pages generated successfully.
- `npm run verify`: six routes and 150 internal references passed, including metadata, navigation, assets and anchors. Assertions also verify exactly two joining steps, the unchanged Builder Center invite ID, the official Meetup URL and certificate information on Home and Join Us.
- Browser review of the changed Home and Join Us pages at 375, 768, 1024 and 1440px: no horizontal overflow or overflowing headings, paragraphs or buttons. Contact also passed checks at 768 and 1024px. The remaining pages retain the previously tested layouts.
- Visual review of the redesigned homepage on desktop and mobile, including its membership section.
- The primary homepage action navigates to `/join#join-steps`. Both membership actions preserve their exact destinations and open in new tabs.
- No browser console errors observed.
- Removed badge and previous group names are absent from current source and build.

This is a functional and responsive frontend review, not a complete WCAG certification or field Core Web Vitals measurement.

## Content needed before public launch

The Builder Center invitation and Meetup group are now confirmed and configured. The approved group logo, contact email, any additional social channels, committee information and permissioned photographs are still needed. Confirm the proposed mission/vision statements. No unconfirmed event dates or member profiles have been invented.

## Dependency and design notes

The existing npm audit report is saved at `design/dependency-audit.json`. It records five transitive advisories (two high and three moderate) in the Astro SVG-processing dependency chain. The available current Astro version was installed during this task; no forced downgrades or unverified major dependency overrides were applied. These advisories require review before claiming the toolchain is fully cleared.

The Figma reference predates this landing-page redesign. The prior Starter-plan limit prevented syncing final changes; the current deliverable is the Astro source and production build. Archived PNGs are historical references.

Visual references: [Hack Club](https://hackclub.com/) (primary), [MLH](https://www.mlh.com/) and [Cornell AppDev](https://www.cornellappdev.com/). New copy, CSS illustration and layout composition were created specifically for the AIU community.

No AWS deployment was performed. Git publishing is handled separately from the static frontend build.
