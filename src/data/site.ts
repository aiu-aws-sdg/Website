// Replace null values only with approved official details.
const builderCenterUrl = 'https://builder.aws.com?inviteId=c6fba1fa-dab2-4fca-b28e-7090f0955538';
const meetupUrl = 'https://www.meetup.com/aws-sbg-at-albukhary-international-university/';

export const site = {
  name: 'AWS Student Builder Group at AIU',
  university: 'Albukhary International University',
  builderCenterUrl,
  meetupUrl,
  email: null as string | null,
  socials: [{ label: 'Meetup', url: meetupUrl }] as { label: string; url: string }[],
};

export const joiningSteps = [
  {
    number: '01',
    platform: 'AWS BUILDER CENTER',
    title: 'Start your builder journey.',
    description: 'Sign up on AWS Builder Center using our community invitation link.',
    action: 'Sign up on AWS Builder Center',
    href: builderCenterUrl,
  },
  {
    number: '02',
    platform: 'OUR MEETUP CLUB',
    title: 'Find your people at AIU.',
    description: 'Join our club on Meetup to connect with the community and follow upcoming activities.',
    action: 'Join our club on Meetup',
    href: meetupUrl,
  },
];

// Shared route definitions for the complete static website.
export const navigation = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/about' },
  { label: 'Our Team', href: '/team' },
  { label: 'Events', href: '/events' },
  { label: 'Contact', href: '/contact' },
];

export const features = [
  { number: '01', tag: 'LEARN', title: 'Turn curiosity into capability.', description: 'Explore AWS and cloud technologies through practical workshops and hands-on learning.' },
  { number: '02', tag: 'BUILD', title: 'Ideas are better together.', description: 'Collaborate with fellow students, experiment with new tools and build your technical confidence.' },
  { number: '03', tag: 'CONNECT', title: 'Find your kind of people.', description: 'Meet curious minds at AIU and connect with the wider developer community.' },
];

export const highlights = [
  { number: '01', title: 'Hands-on workshops', description: 'A space to explore cloud concepts by putting them into practice.', label: 'LEARN BY DOING' },
  { number: '02', title: 'Community sessions', description: 'An opportunity to share ideas, ask questions and grow together.', label: 'GROW THROUGH SHARING' },
];
