export type TeamTier = 'advisor' | 'leader' | 'core' | 'executive';

export interface TeamMember {
  name: string;
  position: string;
  tier: TeamTier;
  tierLabel: string;
  biography?: string;
  image?: string;
  linkedinUrl?: string;
  githubUrl?: string;
  isPlaceholder?: boolean;
}

// ============================================================================
// COMMITTEE STRUCTURE: 1 Faculty Advisor + 12 Student Members
// (1 Club Leader, 5 Core Team Members, 6 Executive Team Members)
// Replace placeholder names, roles, and photo URLs with approved details.
// ============================================================================

export const team: TeamMember[] = [
  // 1 Faculty Advisor
  {
    name: 'Faculty Advisor',
    position: 'Faculty Advisor · AIU',
    tier: 'advisor',
    tierLabel: 'Faculty Advisor',
    biography: 'Academic mentor guiding community governance, university coordination, and student growth.',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=640&h=640&q=80',
    isPlaceholder: true,
  },

  // 1 Club Leader
  {
    name: 'Club Leader',
    position: 'AWS SBG Lead · AIU',
    tier: 'leader',
    tierLabel: 'Club Leader',
    biography: 'Leads chapter direction, AWS community collaboration, and student builder initiatives on campus.',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=640&h=640&q=80',
    isPlaceholder: true,
  },

  // 5 Core Team Members
  {
    name: 'Core Member 01',
    position: 'Technical & Cloud Lead',
    tier: 'core',
    tierLabel: 'Core Team',
    biography: 'Designs hands-on AWS workshop architectures, cloud labs, and technical learning tracks.',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=640&h=640&q=80',
    isPlaceholder: true,
  },
  {
    name: 'Core Member 02',
    position: 'Operations & Events Lead',
    tier: 'core',
    tierLabel: 'Core Team',
    biography: 'Coordinates campus workshops, Meetup schedules, and smooth session logistics.',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=640&h=640&q=80',
    isPlaceholder: true,
  },
  {
    name: 'Core Member 03',
    position: 'Community & Membership Lead',
    tier: 'core',
    tierLabel: 'Core Team',
    biography: 'Welcomes new AIU builders, manages onboarding, and nurtures peer learning circles.',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=640&h=640&q=80',
    isPlaceholder: true,
  },
  {
    name: 'Core Member 04',
    position: 'Design & Media Lead',
    tier: 'core',
    tierLabel: 'Core Team',
    biography: 'Shapes club visual identity, event photography, and community storytelling.',
    image: 'https://images.unsplash.com/photo-1519345182560-3f2917c472ef?auto=format&fit=crop&w=640&h=640&q=80',
    isPlaceholder: true,
  },
  {
    name: 'Core Member 05',
    position: 'Partnerships & Outreach Lead',
    tier: 'core',
    tierLabel: 'Core Team',
    biography: 'Connects the chapter with university clubs, guest speakers, and developer communities.',
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=640&h=640&q=80',
    isPlaceholder: true,
  },

  // 6 Executive Team Members
  {
    name: 'Executive Member 01',
    position: 'Cloud Workshop Facilitator',
    tier: 'executive',
    tierLabel: 'Executive Team',
    biography: 'Supports live lab exercises and helps beginners troubleshoot cloud setups.',
    image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=640&h=640&q=80',
    isPlaceholder: true,
  },
  {
    name: 'Executive Member 02',
    position: 'Frontend & Web Coordinator',
    tier: 'executive',
    tierLabel: 'Executive Team',
    biography: 'Maintains club web content, event updates, and digital community resources.',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=640&h=640&q=80',
    isPlaceholder: true,
  },
  {
    name: 'Executive Member 03',
    position: 'Event Logistics Coordinator',
    tier: 'executive',
    tierLabel: 'Executive Team',
    biography: 'Prepares rooms, check-ins, and hands-on campus build night setups.',
    image: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=640&h=640&q=80',
    isPlaceholder: true,
  },
  {
    name: 'Executive Member 04',
    position: 'Content & Social Coordinator',
    tier: 'executive',
    tierLabel: 'Executive Team',
    biography: 'Captures session recaps, announcements, and student builder highlights.',
    image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=640&h=640&q=80',
    isPlaceholder: true,
  },
  {
    name: 'Executive Member 05',
    position: 'Study Circle Coordinator',
    tier: 'executive',
    tierLabel: 'Executive Team',
    biography: 'Organizes peer study groups and beginner Q&A tables across faculties.',
    image: 'https://images.unsplash.com/photo-1499996860823-5214fcc65f8f?auto=format&fit=crop&w=640&h=640&q=80',
    isPlaceholder: true,
  },
  {
    name: 'Executive Member 06',
    position: 'Documentation & Archive Lead',
    tier: 'executive',
    tierLabel: 'Executive Team',
    biography: 'Curates workshop guides, architecture notes, and post-event summaries.',
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=640&h=640&q=80',
    isPlaceholder: true,
  },
];
