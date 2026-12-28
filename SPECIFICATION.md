# AWS Student Builder Group at AIU
## Frontend Development Specification — V1

**Project:** Official AWS Student Builder Group at AIU Website  
**Primary responsibility:** Frontend development  
**Framework:** Astro  
**Language:** TypeScript  
**Styling:** Tailwind CSS  
**Design direction:** Modern AWS-inspired developer community  
**Primary colour:** AWS Purple

---

# 1. Project Overview

We are developing the official website for the AWS Student Builder Group at AIU at Albukhary International University (AIU).

The website should establish a professional digital presence for the community, help students discover our activities, introduce our committee and provide information about upcoming events and membership.

This is not intended to be a complex web application. It should be a fast, responsive, accessible and maintainable website.

### Main objectives

1. Present the identity and purpose of AWS Student Builder Group at AIU.
2. Help new students understand what the community does.
3. Showcase our committee and activities.
4. Display upcoming and previous events.
5. Provide a clear way for students to join the community.
6. Establish a professional presence for university administration, industry partners and external visitors.

### Important scope decision

We are building a focused V1.

The following features are NOT included:

- Learning Hub
- Projects showcase
- User authentication or login
- Member dashboard
- Database
- Admin dashboard
- Internal event registration system

Event registration will be handled externally through Meetup. The website will provide links to the relevant Meetup event.

Do not build additional features without discussing them with the technical team first.

---

# 2. Design Direction and Visual Identity

## Overall design

The website should feel like a modern AWS developer community.

The design should communicate:

- Technology and innovation
- Professionalism
- Community and collaboration
- Cloud computing
- Technical learning and development

We do not want a generic university club template or a complicated AWS Console replica.

### Visual direction

- Dark-first design.
- AWS Purple as the primary brand colour.
- Deep navy and charcoal backgrounds.
- White and light grey text.
- Purple highlights and subtle gradients.
- AWS Orange used sparingly for important accents and calls to action.
- Clean typography.
- Well-structured content sections.
- Subtle animations and interactions.
- Consistent spacing and alignment.

The interface should look polished without being visually crowded.

## Colour palette

Use these as the initial design tokens. The team can refine them during the design review.

| Token | Hex | Usage |
|---|---|---|
| Primary Purple | #8C4FFF | Main brand colour, buttons, highlights |
| Deep Purple | #5B2DBB | Hover states and emphasis |
| Dark Purple | #211A35 | Deep background sections |
| Main Background | #0F0D18 | Main website background |
| Secondary Background | #181522 | Cards and content sections |
| Elevated Surface | #231E30 | Panels and interactive elements |
| Primary Text | #F8F7FC | Main headings and body text |
| Secondary Text | #B8B2C8 | Supporting descriptions |
| Border | #373044 | Dividers and card borders |
| AWS Orange | #FF9900 | Small accents and selected CTAs |

### Colour usage rules

1. Purple is the primary identity colour.
2. Do not make every section purple.
3. Use dark backgrounds to establish contrast.
4. Use orange sparingly.
5. Avoid excessive gradients.
6. Maintain readable text contrast.
7. Keep buttons, links and interactive states visually consistent.

### Typography

Recommended fonts:

- Headings: Inter or Manrope.
- Body: Inter.
- Optional technical labels: JetBrains Mono.

Typography should establish a clear hierarchy:

- Large, prominent hero heading.
- Medium section headings.
- Readable body text.
- Small supporting labels and metadata.

Do not use too many different font sizes or weights.

---

# 3. Website Pages and Requirements

The website will initially contain six main pages:

1. Home
2. About Us
3. Our Team
4. Events
5. Join Us
6. Contact

All pages must share the same navigation, footer, typography, colour system and component styling.

## Page 1: Home

**Route:** `/`

The homepage is the most important page. It should immediately communicate who we are and what visitors can do.

### A. Navigation bar

Include:

- AWS Student Builder Group at AIU logo or temporary logo placeholder.
- Home
- About Us
- Our Team
- Events
- Join Us
- Contact

Requirements:

- Sticky or fixed navigation is acceptable if it works well.
- Active page should be identifiable.
- Mobile navigation should collapse into a menu.
- Join Us should be visually prominent.
- Navigation should remain consistent across all pages.

### B. Hero section

This should be the strongest visual section of the website.

Suggested content:

**Small label:**
AWS Student Builder Group at AIU · ALBUKHARY INTERNATIONAL UNIVERSITY

**Main heading:**
Building Tomorrow's Cloud Innovators.

**Description:**
A student-driven community exploring cloud technology, developing technical skills and creating opportunities through collaboration and hands-on learning.

**Primary CTA:** Join Our Community

**Secondary CTA:** Explore Our Activities

Visual direction:

- Large heading with clear hierarchy.
- Purple accent on selected words.
- Dark background.
- Subtle abstract cloud or network-inspired visual.
- Optional subtle geometric patterns.
- No generic stock photograph of people in an office.

The hero must work well on mobile without overwhelming the screen.

### C. Introduction section

Heading: More Than Just a Student Group.

Explain briefly what AWS Student Builder Group at AIU is and what students can gain from participating.

Possible content points:

- Explore AWS and cloud technologies.
- Learn through workshops and practical activities.
- Collaborate with other students.
- Build technical confidence.
- Connect with the wider developer community.

Use three or four compact feature cards.

### D. Events preview

Heading: What's Happening?

Display selected upcoming events.

Each event card should support:

- Event image or visual placeholder.
- Event title.
- Date.
- Short description.
- Event category.
- Register button or link.

The registration link should point to the corresponding Meetup event.

Include a View All Events link.

If there are no upcoming events, show a well-designed empty state rather than an empty section.

### E. Community highlights

Heading: Growing Together.

Show selected community activities, achievements or highlights.

Examples:

- Technical workshops.
- Community sessions.
- AWS learning activities.
- Collaborations.
- University events.

This content should be easy to update.

### F. Join section

Heading: Be Part of the Community.

Short description explaining why students should join.

CTA: Join Our Builder Community.

The CTA should link to the official membership or community joining channel once provided.

### G. Footer

Include:

- Logo.
- Short description.
- Quick navigation links.
- Official social media links.
- Contact email.
- University identification.
- Copyright information.

Do not invent social media URLs or official contact details. Use placeholders until confirmed.

---

## Page 2: About Us

**Route:** `/about`

Purpose: Explain the identity, purpose and direction of AWS Student Builder Group at AIU.

### Sections

1. Page introduction
2. Who We Are
3. Our Mission
4. Our Vision
5. What We Do
6. Community values
7. Join Our Community CTA

### Content direction

The page should explain:

- Why the student group exists.
- What it aims to achieve.
- How it supports students interested in AWS and cloud technologies.
- How it encourages collaboration and technical development.

Use a clean editorial layout.

Avoid excessive text. Break content into readable sections with appropriate visual elements.

---

## Page 3: Our Team

**Route:** `/team`

Purpose: Introduce the current committee and recognise the people responsible for the community.

### Page sections

1. Page heading and introduction.
2. Current committee members.
3. Optional adviser section.
4. Join the community CTA.

### Team member card

Each card should support:

- Profile photograph.
- Full name.
- Position.
- Short biography, optional.
- LinkedIn or GitHub link, optional.

Example layout:

[Profile Image]

**Member Name**

Position / Responsibility

[LinkedIn] [GitHub]

### Important requirements

- Use a consistent image ratio.
- Keep cards visually aligned.
- Do not display personal information without permission.
- Make the team content easy to update.
- Do not hardcode individual profile information into reusable components.

Use placeholder profiles during initial development.

---

## Page 4: Events

**Route:** `/events`

Purpose: Display upcoming and previous AWS Student Builder Group at AIU events.

### Page sections

1. Page introduction.
2. Upcoming events.
3. Past events.
4. Event participation CTA.

### Event card requirements

Each event should support:

- Event title.
- Event description.
- Event date.
- Event image.
- Event category.
- Location or online status.
- Meetup registration URL.

### Event behaviour

For upcoming events:

- Display a Register on Meetup button.
- Open the correct external Meetup event.

For past events:

- Display the event information.
- Optionally include photographs and a short recap.

### Data structure

Create a reusable event content structure.

Example:

```ts
export interface Event {
  title: string;
  slug: string;
  description: string;
  date: string;
  image?: string;
  category: string;
  location: string;
  meetupUrl?: string;
}
```

Use this structure to populate the event cards.

Do not build a Meetup API integration in V1. Event content can be maintained manually.

---

## Page 5: Join Us

**Route:** `/join`

Purpose: Convert interested visitors into community members.

### Sections

1. Welcome heading.
2. Why Join Our Builder Community?
3. What Members Can Expect.
4. Who Can Join?
5. How to Join.
6. Final CTA.

### Suggested benefits

- Learn about AWS and cloud computing.
- Participate in technical workshops.
- Meet students with similar interests.
- Collaborate on activities.
- Develop practical technical knowledge.
- Participate in community events.

The joining process should be clearly explained.

Use an external joining link once the official link is provided.

Do not implement an internal membership form or store personal information in V1.

---

## Page 6: Contact

**Route:** `/contact`

Purpose: Make it easy for students, university staff and external organisations to contact the group.

### Sections

1. Contact introduction.
2. Official email.
3. Social media links.
4. University information.
5. Optional location information.

Do not build a contact form that requires a backend.

Use direct email links such as `mailto:` and official social media links.

---

# 4. Shared Components

Build reusable components instead of independently styling every page.

Suggested components:

| Component | Responsibility |
|---|---|
| Navbar | Main navigation |
| MobileMenu | Responsive navigation |
| Footer | Shared footer |
| Hero | Reusable page hero |
| SectionHeading | Consistent section headings |
| EventCard | Event information |
| TeamCard | Committee profiles |
| FeatureCard | Community benefits |
| CTASection | Call-to-action section |
| SocialLinks | Social media links |
| Button | Consistent button styling |

Components should have clear props and reusable styles.

Avoid duplicating the same HTML and styling across different pages.

---

# 5. Frontend Technical Requirements

## Framework

Use Astro with TypeScript.

Why Astro:

- Static-first architecture.
- Excellent performance for content-focused websites.
- Minimal JavaScript by default.
- Simple deployment to S3 and CloudFront.
- Can support React components later if needed.
- Suitable for long-term maintainability.

Do not introduce Next.js or another framework without technical approval.

## Styling

Use Tailwind CSS.

Requirements:

- Consistent design tokens.
- Reusable utility patterns.
- Avoid excessive arbitrary values.
- Keep responsive styling consistent.
- Use CSS variables for important theme colours where appropriate.

## Project structure

Use a structure similar to:

```text
aws-sbg-aiu-website/
│
├── public/
│   ├── images/
│   ├── icons/
│   └── logo/
│
├── src/
│   ├── components/
│   │   ├── layout/
│   │   ├── ui/
│   │   ├── home/
│   │   ├── events/
│   │   └── team/
│   │
│   ├── layouts/
│   │   └── MainLayout.astro
│   │
│   ├── pages/
│   │   ├── index.astro
│   │   ├── about.astro
│   │   ├── team.astro
│   │   ├── events.astro
│   │   ├── join.astro
│   │   └── contact.astro
│   │
│   ├── content/
│   │   ├── events/
│   │   └── team/
│   │
│   ├── styles/
│   │   └── global.css
│   │
│   └── data/
│
├── tests/
├── astro.config.mjs
├── package.json
└── tsconfig.json
```

The structure can be adjusted when implementation begins, but maintain clear separation between pages, layouts, components, content and styles.

## Navigation and routing

Use Astro's file-based routing.

Expected routes:

```text
/
 /about
 /team
 /events
 /join
 /contact
```

Every page must have:

- Appropriate page title.
- Meta description.
- Consistent navigation.
- Consistent footer.
- Correct active navigation state.
- Working internal and external links.

---

# 6. Responsive Design

The website must work properly on:

- Mobile phones.
- Tablets.
- Laptops.
- Desktop screens.

Design mobile-first.

### Mobile requirements

- Collapsible navigation.
- Readable text without horizontal scrolling.
- Cards stacked vertically where appropriate.
- Properly sized buttons.
- Images that scale correctly.
- No overlapping sections.
- No content hidden outside the viewport.

### Desktop requirements

- Appropriate maximum content width.
- Balanced whitespace.
- Clear section separation.
- Consistent grid layouts.
- No excessively stretched text or cards.

Test at common viewport widths, including approximately 375px, 768px, 1024px and 1440px.

---

# 7. Accessibility and Performance

These are requirements, not optional enhancements.

## Accessibility

Target WCAG 2.2 AA.

Implement:

- Semantic HTML.
- Proper heading hierarchy.
- Keyboard-accessible navigation.
- Visible focus indicators.
- Descriptive image alt text.
- Sufficient colour contrast.
- Accessible button labels.
- Appropriate form labels if any forms are added later.

Do not rely on colour alone to communicate information.

## Performance

Target good Core Web Vitals:

- LCP: 2.5 seconds or less.
- INP: 200 milliseconds or less.
- CLS: 0.1 or less.

Implementation practices:

- Optimise image sizes.
- Use modern image formats where appropriate.
- Avoid unnecessary JavaScript.
- Avoid excessive animation libraries.
- Lazy-load non-critical images.
- Prevent layout shifts.
- Use appropriate font loading.
- Avoid oversized background videos.

---

# 8. Animation and Interaction

Animations should improve the experience, not distract from the content.

Acceptable examples:

- Subtle button hover effects.
- Smooth navigation transitions.
- Gentle card hover effects.
- Small section reveal animations.
- Subtle background visual movement.

Avoid:

- Excessive parallax.
- Constantly moving backgrounds.
- Large animated objects.
- Long page transitions.
- Animations that interfere with reading.

Respect the user's reduced-motion preference.

---

# 9. Content and Asset Requirements

The technical team will need official content before finalising the website.

Use clearly labelled placeholders until the content team provides approved material.

Required assets:

- Official AWS Student Builder Group at AIU logo or approved logo treatment.
- University logo, if permitted.
- Committee profile photographs.
- Committee names and positions.
- Official contact email.
- Social media URLs.
- Meetup group and event URLs.
- Event photographs.
- About Us content.
- Mission and vision statements.

Do not invent official information.

Keep content separate from component markup wherever practical, so future committees can update it without changing the entire layout.

---

# 10. Development Workflow

Follow the GitHub workflow agreed by the technical team.

1. Clone the repository.
2. Install dependencies.
3. Create a feature branch.
4. Develop the assigned component or page.
5. Test locally.
6. Commit changes with meaningful messages.
7. Push the feature branch.
8. Open a Pull Request.
9. Request a review.
10. Merge only after approval and successful checks.

Example branch names:

```text
feature/navbar
feature/homepage
feature/about-page
feature/team-page
feature/events-page
feature/join-page
feature/contact-page
```

Do not push directly to `main`.

Do not commit:

- `.env` files containing secrets.
- AWS credentials.
- Access tokens.
- Private personal information.
- Unapproved personal photographs.

---

# 11. Development Milestones

Work in the following order.

### Milestone 1 — Foundation

- Set up Astro and TypeScript.
- Configure Tailwind CSS.
- Create global theme variables.
- Establish the folder structure.
- Create the main layout.
- Implement typography and reusable buttons.
- Set up the navigation and footer.

**Expected result:** A working website foundation with the agreed design system.

### Milestone 2 — Homepage

- Implement navigation.
- Build the hero section.
- Build the introduction section.
- Build event previews.
- Build community highlights.
- Build the Join Us CTA.
- Complete the footer.

**Expected result:** A complete homepage.

### Milestone 3 — Remaining pages

- About Us.
- Our Team.
- Events.
- Join Us.
- Contact.

**Expected result:** All six routes working with consistent styling.

### Milestone 4 — Responsive refinement

- Mobile navigation.
- Responsive card layouts.
- Image optimisation.
- Spacing and typography refinement.
- Cross-device testing.

**Expected result:** Consistent experience across screen sizes.

### Milestone 5 — Quality assurance

- Test all links.
- Check navigation.
- Check accessibility.
- Check page metadata.
- Test loading performance.
- Check browser console errors.
- Verify the production build.

**Expected result:** Frontend ready for AWS deployment.

---

# 12. Definition of Done

The frontend is ready for review when:

- All six pages are implemented.
- All pages use the approved AWS Purple theme.
- Navigation works on mobile and desktop.
- Every page has a consistent layout.
- Components are reusable.
- No broken links or missing routes.
- No horizontal overflow on mobile.
- Images are optimised.
- Typography and contrast are consistent.
- Accessibility basics are implemented.
- No unnecessary JavaScript or dependencies.
- TypeScript and build checks pass.
- The project can be built successfully for static deployment.
- Content placeholders are clearly identified.

---

# 13. Important Instructions

1. Start with the design system and homepage, not all six pages simultaneously.
2. Get the homepage layout reviewed before duplicating the design across other pages.
3. Prioritise usability over visual effects.
4. Keep the implementation simple and maintainable.
5. Do not add backend functionality.
6. Do not introduce unnecessary dependencies.
7. Do not hardcode sensitive information.
8. Do not invent official group information.
9. Keep components reusable.
10. Discuss major design or architecture changes with the technical lead before implementing them.

**Final expectation:**

We want a professional, modern AWS student community website with a distinctive purple identity. It should be visually impressive, but more importantly, it must be intuitive, fast, responsive, secure by design and easy for future technical committees to maintain.

The first deliverable should be the design system, navigation and homepage. Once those are reviewed and approved, proceed with the remaining pages.