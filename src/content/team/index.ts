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
        name: 'TS. Mohd Zulkifli',
        position: 'Faculty Advisor · AIU',
        tier: 'advisor',
        tierLabel: 'Faculty Advisor',
        biography: 'Academic mentor guiding community governance, university coordination, and student growth.',
        // image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=640&h=640&q=80',
        image: `${import.meta.env.BASE_URL}/images/team/faculty-advisor.jpg`,
        isPlaceholder: false,
        // isPlaceholder: true,
    },

    // 1 Club Leader
    {
        name: 'Bilal',
        position: 'AWS SBG Lead · AIU',
        tier: 'leader',
        tierLabel: 'Club Leader',
        biography: 'Leads chapter direction, AWS community collaboration, and student builder initiatives on campus.',
        image: `${import.meta.env.BASE_URL}/images/team/Bilal.jpg`,
        isPlaceholder: false,
        githubUrl: 'https://github.com/Sobilo34',
    },

    // 5 Core Team Members
    {
        name: 'Ali Btisam',
        position: 'Technical & Cloud Lead',
        tier: 'core',
        tierLabel: 'Core Team',
        biography: 'Designs hands-on AWS workshop architectures, cloud labs, and technical learning tracks.',
        image: `${import.meta.env.BASE_URL}/images/team/Ali.jpg`,
        isPlaceholder: false,
        githubUrl: 'https://github.com/aliibtisam1001',
    },
    {
        name: 'Alham Azhar',
        position: 'Assistant Technical Lead',
        tier: 'core',
        tierLabel: 'Core Team',
        biography: 'Supports cloud workshop delivery, lab troubleshooting, and student technical mentorship.',
        image: `${import.meta.env.BASE_URL}/images/team/Alham.jpg`,
        isPlaceholder: false,
        linkedinUrl: 'https://www.linkedin.com/in/alham-azhar/',
        githubUrl: 'https://github.com/mr-alham',
    },
    {
        name: 'Duaa Mohammed',
        position: 'General Secretary',
        tier: 'core',
        tierLabel: 'Core Team',
        biography: 'Coordinates club meetings, event schedules, and student engagement initiatives.',
        image: `${import.meta.env.BASE_URL}/images/team/Duaa.jpg`,
        isPlaceholder: false,
    },
    {
        name: 'Jumairah Shaffri',
        position: 'Director of Marketing & Media',
        tier: 'core',
        tierLabel: 'Core Team',
        biography: 'Leads social media campaigns, event promotions, and visual content creation for the chapter.',
        image: `${import.meta.env.BASE_URL}/images/team/Jumairah.jpg`,
        isPlaceholder: false,
    },
    {
        name: 'Hamdha Banu',
        position: 'Director of Events',
        tier: 'core',
        tierLabel: 'Core Team',
        biography: 'Organizes AWS workshops, hackathons, and student builder competitions on campus.',
        image: `${import.meta.env.BASE_URL}/images/team/Hamdha.jpg`,
        isPlaceholder: false,
    },

    // 6 Executive Team Members
    {
        name: 'Bangura',
        position: 'Event Team',
        tier: 'executive',
        tierLabel: 'Executive Team',
        biography: 'Assists with event planning, logistics, and student engagement during AWS chapter activities.',
        image: `${import.meta.env.BASE_URL}/images/team/Bangura.jpg`,
        isPlaceholder: false,
    },
    {
        name: 'Nur Syafiqah',
        position: 'Event Team',
        tier: 'executive',
        tierLabel: 'Executive Team',
        biography: 'Supports event coordination, session facilitation, and hands-on workshop assistance for student builders.',
        image: `${import.meta.env.BASE_URL}/images/team/Syafiqah.png`,
        isPlaceholder: false,
    },
    {
        name: 'Habeebat',
        position: 'Marketing Team',
        tier: 'executive',
        tierLabel: 'Executive Team',
        biography: 'Assists with social media campaigns, content creation, and promotional activities for AWS chapter events.',
        image: `${import.meta.env.BASE_URL}/images/team/Habeebat.jpg`,
        isPlaceholder: false,
    },
    {
        name: 'Abdulazeez',
        position: 'Content & Social Coordinator',
        tier: 'executive',
        tierLabel: 'Executive Team',
        biography: 'Manages content creation, social media updates, and community engagement for the AWS chapter.',
        image: `${import.meta.env.BASE_URL}/images/team/Abdulazeez.jpeg`,
        isPlaceholder: false,
    },
    {
        name: 'Aqeel Maseroor',
        position: 'Technical Team',
        tier: 'executive',
        tierLabel: 'Executive Team',
        biography: 'Supports technical workshops, cloud labs, and hands-on learning sessions for student builders.',
        image: `${import.meta.env.BASE_URL}/images/team/Aqeel.jpg`,
        isPlaceholder: false,
    },
    {
        name: 'Sajjad',
        position: 'Assistant Secretary',
        tier: 'executive',
        tierLabel: 'Executive Team',
        biography: 'Assists with administrative tasks, meeting coordination, and documentation for the AWS chapter.',
        image: `${import.meta.env.BASE_URL}/images/team/Sajjad.jpg`,
        isPlaceholder: false,
    },
];
