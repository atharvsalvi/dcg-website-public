export type Takeaway = {
  icon: string; // lucide icon name, used as label
  title: string;
  desc: string;
};

export type PastEvent = {
  slug: string;
  tag: string;
  title: string;
  subtitle: string;
  date: string;
  speaker?: string;
  speakerRole?: string;
  speakerLinkedin?: string;
  coverImage?: string;       // path relative to /public, e.g. '/images/bootcamp.jpg'
  galleryImages?: string[];  // additional gallery images
  overview: string;
  highlights: string[];
  takeaways: Takeaway[];
  impact: string;
  acknowledgement: string;
  closingLine?: string;
};

export const PAST_EVENTS: PastEvent[] = [
  {
    slug: 'placement-strategy-masterclass',
    tag: 'Guest Lecture · AY 2025–26',
    title: 'Placement & Strategy Masterclass',
    subtitle: 'First Event of the Year',
    date: 'AY 2025–26',
    speaker: 'Mr. Deven Shah',
    speakerRole: 'Industry Expert · Placement Strategist',
    coverImage: '/images/placement.png', 
    galleryImages: [],
    overview:
      'DJS Consulting Group successfully conducted its first event of the year. The Placement & Strategy Masterclass was aimed at equipping students with the skills and insights needed to navigate the placement journey effectively.',
    highlights: [
      'The masterclass witnessed an enthusiastic turnout with active participation and engaging discussions throughout.',
      'Mr. Shah provided practical advice supported by real-world examples and structured frameworks.',
      'Students gained a clear understanding of what companies truly look for in candidates.',
      'As our first event, it marked a strong start for the team, showcasing seamless coordination and execution by both the Core and Co-Committee members.',
    ],
    takeaways: [
      {
        icon: 'FileText',
        title: 'Crafting Impactful Resumes',
        desc: 'Structured frameworks to present your story the way recruiters actually read them.',
      },
      {
        icon: 'Target',
        title: 'Mastering Interview Strategies',
        desc: 'From behavioural rounds to case-study stress tests—techniques to stay sharp under pressure.',
      },
      {
        icon: 'TrendingUp',
        title: 'Developing In-Demand Skills',
        desc: 'Identifying and building the professional competencies top firms consistently seek.',
      },
      {
        icon: 'Star',
        title: 'Standing Out in Competitive Scenarios',
        desc: 'Practical tactics to differentiate yourself before and during the placement process.',
      },
    ],
    impact:
      'The session offered students a clear roadmap to approach placements with confidence and clarity. Attendees gained actionable insights on positioning themselves as strong candidates for top firms.',
    acknowledgement:
      'We extend our sincere gratitude to Mr. Deven Shah for guiding our students and to all participants for their enthusiasm and engagement.',
    closingLine: 'Think Strategically. Win Confidently.',
  },
  {
    slug: 'nexus-consulting-simulation',
    tag: 'Consulting Simulation · Insignia',
    title: 'NEXUS – Consulting Simulation Challenge',
    subtitle: 'Insignia · Experiential Learning',
    date: 'Insignia',
    coverImage: '/images/nexus1.png', 
    galleryImages: [
      '/images/nexus1.png',
      '/images/nexus2.png',
      '/images/nexus3.png',
      '/images/nexus6.jpg',
      '/images/nexus7.jpg',
      '/images/nexus8.jpg',
      '/images/nexus9.jpg',
    ],
    overview:
      'NEXUS was an immersive consulting experience designed to give participants a real-world glimpse into the consulting domain. Rather than a traditional session, the event focused on hands-on learning through practical problem-solving and team collaboration.',
    highlights: [
      'Participants engaged in a dynamic environment combining structured thinking with real business challenges.',
      'Working in teams, they tackled problems presented by a startup, simulating real consulting scenarios.',
      'The event encouraged critical thinking, collaboration, and effective communication under pressure.',
      'Participants brainstormed solutions and presented actionable strategies—mirroring real consulting workflows.',
    ],
    takeaways: [
      {
        icon: 'FileText',
        title: 'Consulting Fundamentals',
        desc: 'An introduction to the core principles and frameworks that drive real consulting engagements.',
      },
      {
        icon: 'Target',
        title: 'Live Startup Pitch',
        desc: 'A real-world startup presented their challenges live, giving participants authentic problem statements.',
      },
      {
        icon: 'TrendingUp',
        title: 'Team Strategy Building',
        desc: 'Teams collaborated to build actionable strategies under time constraints and competitive pressure.',
      },
      {
        icon: 'Star',
        title: 'Idea Presentation',
        desc: 'Participants pitched their solutions in structured presentations, sharpening communication and persuasion skills.',
      },
    ],
    impact:
      'NEXUS successfully created a platform for experiential learning, reinforcing the idea that the most effective way to understand consulting is by actively practicing it.',
    acknowledgement:
      'We extend our appreciation to all participants for their enthusiasm and contributions, which made the event highly engaging and impactful.',
    closingLine: 'Consult. Collaborate. Conquer.',
  },
];
