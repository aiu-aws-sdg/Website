export interface ClubVideo {
    id: string;
    tag: string;
    title: string;
    description: string;
    duration: string;
    poster: string;
    posterAlt: string;
    /** Paste a YouTube/Vimeo embed URL (e.g. https://www.youtube.com/embed/VIDEO_ID) when ready. */
    embedUrl: string | null;
    /** Or place an MP4 in public/videos/ and set its path (e.g. /videos/welcome.mp4). */
    mp4Url: string | null;
    placeholderNote: string;
}

export interface ClubPhoto {
    id: string;
    src: string;
    alt: string;
    tag: string;
    title: string;
    caption: string;
    layout: 'wide' | 'standard';
}

// ============================================================================
// VERIFIED HIGH-RESOLUTION PLACEHOLDER PHOTOGRAPHY (UNSPLASH CDN)
// Swap any URL below with approved AIU campus photos in public/images/ anytime.
// ============================================================================

export const heroSlides: ClubPhoto[] = [
    {
        id: 'hero-lab',
        src: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1600&q=85',
        alt: 'University students collaborating enthusiastically around laptops on a sunlit campus table',
        tag: 'CLOUD LABS',
        title: 'Build together from day one',
        caption: 'Small-group tables where curious students deploy real AWS architectures together.',
        layout: 'wide',
    },
    {
        id: 'hero-code',
        src: 'https://images.unsplash.com/photo-1528901166007-3784c7dd3653?auto=format&fit=crop&w=1600&q=85',
        alt: 'Diverse software developers coding and pairing together on laptops',
        tag: 'PEER PAIRING',
        title: 'Learn faster in good company',
        caption: 'Pair programming, architecture walkthroughs, and supportive peer debugging.',
        layout: 'standard',
    },
    {
        id: 'hero-stage',
        src: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1600&q=85',
        alt: 'Audience of students and developers gathered at an energetic tech workshop event',
        tag: 'WORKSHOPS',
        title: 'Live campus talks & demos',
        caption: 'Interactive AWS sessions, lightning demos, and community nights.',
        layout: 'standard',
    },
    {
        id: 'hero-sprint',
        src: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1600&q=85',
        alt: 'Developers teaming up across laptops inside a vibrant modern hackathon space',
        tag: 'BUILD NIGHTS',
        title: 'Turn bold ideas into live apps',
        caption: 'High-energy student build sprints powered by curiosity and teamwork.',
        layout: 'wide',
    },
];

// ============================================================================
// IMPORTANT VIDEO SLOTS
// Replace embedUrl or mp4Url below to stream your official club videos.
// ============================================================================

export const featuredVideo: ClubVideo = {
    id: 'welcome-reel',
    tag: 'FEATURED REEL',
    title: 'Inside the AWS Student Builder Group at AIU',
    description:
        'A flagship widescreen slot reserved for your official club intro film—capturing campus workshops, hands-on AWS deployments, and the students building together at Albukhary International University.',
    duration: '02:15',
    poster: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1600&q=85',
    posterAlt: 'Students and builders gathered inside a lively tech workshop auditorium',
    embedUrl: null,
    mp4Url: null,
    placeholderNote: 'Ready for your official club intro video · add embedUrl or mp4Url in src/data/media.ts',
};

export const importantVideos: ClubVideo[] = [
    {
        id: 'orientation-walkthrough',
        tag: 'ORIENTATION',
        title: 'How to Join & Claim Your Builder Profile',
        description:
            'Step-by-step video walkthrough for new AIU students signing up on AWS Builder Center and Meetup.',
        duration: '01:45',
        poster: 'https://images.unsplash.com/photo-1528901166007-3784c7dd3653?auto=format&fit=crop&w=1200&q=85',
        posterAlt: 'Student developers pairing together on laptops during an onboarding session',
        embedUrl: null,
        mp4Url: null,
        placeholderNote: 'Slot 01 · Drop in your 2-step onboarding walkthrough video.',
    },
    {
        id: 'build-sprint-highlights',
        tag: 'WORKSHOP RECAP',
        title: 'Evening Build Nights & Architecture Labs',
        description:
            'Highlights from practical cloud sessions where students ship live serverless APIs and static web apps.',
        duration: '03:10',
        poster: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1200&q=85',
        posterAlt: 'Developers collaborating at glowing laptops during a campus coding sprint',
        embedUrl: null,
        mp4Url: null,
        placeholderNote: 'Slot 02 · Drop in your first workshop or hackathon recap film.',
    },
    {
        id: 'builder-voices',
        tag: 'MEMBER STORIES',
        title: 'Student Builder Voices Across AIU',
        description:
            'Hear directly from AIU students across majors sharing what inspired them to start learning cloud.',
        duration: '02:30',
        poster: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1200&q=85',
        posterAlt: 'Smiling university students sharing ideas around laptops on campus',
        embedUrl: null,
        mp4Url: null,
        placeholderNote: 'Slot 03 · Drop in short student interviews and community stories.',
    },
];

// ============================================================================
// TILTED POLAROID GALLERY ("DISCOVER THE JOY OF CLOUD, TOGETHER")
// ============================================================================

export const galleryPhotos: ClubPhoto[] = [
    {
        id: 'lab-collab',
        src: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=85',
        alt: 'University students collaborating around laptops on a bright wooden table',
        tag: 'CLOUD LABS',
        title: 'Hands-on architecture tables',
        caption: 'Small-group tables where students turn cloud diagrams into live deployments together.',
        layout: 'wide',
    },
    {
        id: 'campus-walk',
        src: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1200&q=85',
        alt: 'Smiling university students studying and laughing together in a campus lounge',
        tag: 'AIU CAMPUS',
        title: 'Rooted in our campus community',
        caption: 'Students from every faculty and background connecting across AIU.',
        layout: 'standard',
    },
    {
        id: 'studio-workshop',
        src: 'https://images.unsplash.com/photo-1531545514256-b1400bc00f31?auto=format&fit=crop&w=1200&q=85',
        alt: 'Diverse group of students gathered around a laptop discussing a technical demo',
        tag: 'PEER CIRCLES',
        title: 'Guided walkthroughs, zero gatekeeping',
        caption: 'Step-by-step cloud sessions designed so beginners and experienced coders both thrive.',
        layout: 'standard',
    },
    {
        id: 'evening-sprint',
        src: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1200&q=85',
        alt: 'Overhead view of student developers building software together across laptops',
        tag: 'BUILD NIGHTS',
        title: 'Energy that turns ideas into demos',
        caption: 'Collaborative build sprints focused on shipping real working prototypes together.',
        layout: 'wide',
    },
];

// ============================================================================
// INNER PAGE & SECTION VISUAL BANNERS
// ============================================================================

export const pageVisuals = {
    irlEventsBanner:
        'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1600&q=85',
    aboutBanner:
        'https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&w=1600&q=85',
    eventsVisual:
        `${import.meta.env.BASE_URL}/images/events-visual.jpg`,
    // 'https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&w=1200&q=85',
    eventsHero:
        'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1600&q=85',
    teamBanner:
        `${import.meta.env.BASE_URL}/images/team-banner.jpg`,
    joinHero:
        'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1600&q=85',
    contactHero:
        'https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&w=1600&q=85',
    donateHero:
        'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1600&q=85',
};
