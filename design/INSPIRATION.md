# Community landing-page direction

The user selected [Hack Club](https://hackclub.com/) as the primary reference, alongside [Major League Hacking](https://www.mlh.com/) and [Cornell AppDev](https://www.cornellappdev.com/).

- Hack Club: large expressive typography, a welcoming tone and playful visual storytelling.
- MLH: a strong invitation to participate and clear activity-focused calls to action.
- Cornell AppDev: a concise community introduction and a visible sense of belonging.

The AIU implementation uses original copy, a distinct purple-and-paper palette, a CSS builder-desk illustration and a reusable joining section. The existing local cloud SVG is reused as part of the illustration. No other club's photographs, logo, testimonials, member numbers or event claims are presented as AIU content.

## Confirmed joining requirements

1. Sign up on AWS Builder Center using the exact invitation supplied by the club.
2. Join the official AIU Meetup club.

The invitation and Meetup URLs are maintained centrally in `src/data/site.ts`, alongside the two joining-step definitions. Members receive a certificate of membership upon joining, as confirmed by the user. This frontend communicates the benefit and does not automate certificate issuance.

The current source and production build supersede the earlier Figma layout and archived exports.
