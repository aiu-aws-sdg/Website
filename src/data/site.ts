// Replace null values only with approved official details.
const builderCenterUrl = 'https://builder.aws.com?inviteId=c6fba1fa-dab2-4fca-b28e-7090f0955538';
const meetupUrl = 'https://www.meetup.com/aws-sbg-at-albukhary-international-university/';
const whatsappUrl = 'https://chat.whatsapp.com/KPDfZfNhSvUD0tAUUi5SvV';

export const site = {
  name: 'AWS Student Builder Group at AIU',
  shortName: 'AWS SBG',
  university: 'Albukhary International University',
  location: 'Alor Setar, Kedah, Malaysia',
  builderCenterUrl,
  meetupUrl,
  whatsappUrl,
  whatsappConfirmed: true,
  /**
   * Optional webhook endpoint (e.g. AWS API Gateway + Lambda + SES, or Formspree)
   * to dispatch the automated 2-step joining instructions email.
   * When null, the static site redirects cleanly to /join/confirmed with instructions.
   */
  joinEmailEndpoint: null as string | null,
  foundingDeadline: '31 January 2027',
  email: null as string | null,
  socials: [{ label: 'Meetup', url: meetupUrl }] as { label: string; url: string }[],
};

export const joiningSteps = [
  {
    number: '01',
    platform: 'AWS BUILDER CENTER',
    title: 'Claim your builder profile.',
    description: 'Sign up on AWS Builder Center using our official community invitation link included in your join instructions email.',
    action: 'Sign up on AWS Builder Center',
    href: builderCenterUrl,
  },
  {
    number: '02',
    platform: 'OFFICIAL MEETUP CLUB',
    title: 'Join the AIU chapter.',
    description: 'Join our club on Meetup to RSVP for hands-on workshops, community sessions, and campus announcements.',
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
  { label: 'Donate', href: '/donate' },
  { label: 'Contact', href: '/contact' },
];

// Replace placeholder bank details below with the official confirmed club account.
export const donation = {
  isConfirmed: false,
  bankName: 'Bank Islam / Maybank (Update with official bank name)',
  accountName: 'AWS Student Builder Group at AIU',
  accountNumber: '0000 0000 0000 (Pending official account number)',
  swiftCode: 'Optional · Add SWIFT/BIC for international transfers',
  reference: 'AWS-SBG-AIU Support',
  note: 'Bank details shown above are placeholders—update them in src/data/site.ts once confirmed by the club treasurer.',
};

export const features = [
  {
    number: '01',
    tag: 'LEARN',
    title: 'Turn curiosity into real cloud skill.',
    description: 'Move beyond slides with guided AWS labs, architecture walkthroughs, and peer-led technical sessions built for students.',
  },
  {
    number: '02',
    tag: 'BUILD',
    title: 'Ship real projects with friends.',
    description: 'Experiment with serverless APIs, static sites, containers, and cloud AI alongside fellow AIU students who love figuring things out.',
  },
  {
    number: '03',
    tag: 'CONNECT',
    title: 'Find your builder circle at AIU.',
    description: 'Meet curious minds across faculties, collaborate on community sessions, and plug into the wider AWS developer network.',
  },
];

export const highlights = [
  {
    number: '01',
    title: 'Hands-on workshops',
    description: 'Interactive lab sessions where you deploy real cloud services step-by-step instead of just watching slides.',
    label: 'LEARN BY DOING',
  },
  {
    number: '02',
    title: 'Community sessions',
    description: 'Open peer discussions, study circles, and architecture showcases where every question is welcome.',
    label: 'GROW THROUGH SHARING',
  },
];

export interface LearningTrack {
  id: string;
  code: string;
  name: string;
  level: string;
  summary: string;
  services: string[];
  outcome: string;
  command: string;
}

export const learningTracks: LearningTrack[] = [
  {
    id: 'foundations',
    code: 'TRK-01',
    name: 'Cloud Foundations',
    level: 'Beginner friendly',
    summary: 'Start from zero. Understand global regions, IAM security fundamentals, virtual networks, and how modern web apps run on AWS.',
    services: ['IAM', 'Amazon S3', 'CloudFront', 'Amazon EC2', 'VPC'],
    outcome: 'Deploy your first globally cached static site with clean cloud security habits.',
    command: 'aws s3 sync ./dist s3://aiu-builder-site --delete',
  },
  {
    id: 'serverless',
    code: 'TRK-02',
    name: 'Serverless & APIs',
    level: 'Hands-on builders',
    summary: 'Build fast, event-driven backends without managing servers. Connect HTTP APIs, functions, and NoSQL databases in minutes.',
    services: ['AWS Lambda', 'API Gateway', 'DynamoDB', 'EventBridge', 'SQS'],
    outcome: 'Architect scalable student apps that stay lightweight and pay-per-request.',
    command: 'sam deploy --guided --stack-name aiu-campus-api',
  },
  {
    id: 'devops',
    code: 'TRK-03',
    name: 'DevOps & Infrastructure as Code',
    level: 'Systems & workflows',
    summary: 'Automate repeatable deployments with code, containers, CI/CD pipelines, and observability dashboards.',
    services: ['AWS CDK', 'CloudFormation', 'Amazon ECS', 'GitHub Actions', 'CloudWatch'],
    outcome: 'Define cloud environments in TypeScript and ship confidently with automated checks.',
    command: 'npx cdk deploy AiuBuilderStack --require-approval never',
  },
  {
    id: 'ai-data',
    code: 'TRK-04',
    name: 'AI & Data on AWS',
    level: 'Next-gen exploration',
    summary: 'Explore applied generative AI, data pipelines, and intelligent workflows responsibly using managed AWS tooling.',
    services: ['Amazon Bedrock', 'SageMaker', 'Amazon Athena', 'AWS Glue', 'OpenSearch'],
    outcome: 'Prototype intelligent cloud assistants and data-backed campus experiments.',
    command: 'aws bedrock list-foundation-models --region us-east-1',
  },
];

export const marqueeItems = [
  'LEARN BY DOING',
  'CLOUD ARCHITECTURE',
  'SERVERLESS SYSTEMS',
  'STUDENT-LED AT AIU',
  'OPEN TO ALL MAJORS',
  'HANDS-ON WORKSHOPS',
  'AWS BUILDER CENTER',
  'BUILD WITH FRIENDS',
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const faqs: FaqItem[] = [
  {
    question: 'Do I need prior AWS or coding experience to join?',
    answer: 'Not at all. AWS Student Builder Group at AIU welcomes complete beginners alongside experienced student developers. Every workshop starts with clear fundamentals and peer support.',
  },
  {
    question: 'How does the joining process work?',
    answer: 'Enter your email address in the join bar and click "Request Join Instructions". You will receive our two-step joining guide (AWS Builder Center signup + AIU Meetup registration) and immediately see our confirmation page with the invite link to our WhatsApp Community.',
  },
  {
    question: 'Who receives the Founding Member certificate of membership?',
    answer: 'The certificate of membership is awarded exclusively to Founding Members who join on or before 31 January 2027. Students who join after 31 January 2027 are still warmly welcome to participate in all community events, though they will not be regarded as Founding Members.',
  },
  {
    question: 'Who is eligible to become a member?',
    answer: 'Any student at Albukhary International University who is curious about cloud computing, software engineering, data, design, or technology is welcome—regardless of faculty or year of study.',
  },
  {
    question: 'How do I register for workshops and sessions?',
    answer: 'All event registrations are handled externally through our official AIU Meetup page. Once an event is confirmed, it appears on our Events page with a direct link to register on Meetup.',
  },
];
