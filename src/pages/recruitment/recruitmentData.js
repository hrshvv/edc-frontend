import {
  FileText,
  Brain,
  Cpu,
  Target,
  Award,
  Terminal,
  Palette,
  Video,
  Megaphone,
} from 'lucide-react';

export const C = {
  royalBlue: '#0038FF',
  deepNavy: '#001A99',
  midnightNavy: '#00126B',
  lime: '#CCFF00',
  neonLime: '#D4FF26',
  white: '#FFFFFF',
  offWhite: '#F3F4F2',
};

export const TIMELINE_DATA_1ST = [
  {
    stage: 'Application Stage',
    date: '7-12 Oct',
    activity: 'REGISTRATION (Application Stage)',
    mode: 'Online',
    icon: FileText,
    desc: 'Fill out the registration form.',
  },
  {
    stage: 'Round 1',
    date: 'TBA',
    activity: 'ROUND 1: APTITUDE',
    mode: 'Online',
    icon: Brain,
    desc: 'Basic assessment of logical thinking and problem-solving.',
  },
  {
    stage: 'Round 2',
    date: 'TBA',
    activity: 'ROUND 2: TASK',
    mode: 'Online',
    icon: Cpu,
    desc: 'Complete a team-specific task to showcase creativity, initiative, and practical thinking.',
  },
  {
    stage: 'Round 3',
    date: 'TBA',
    activity: 'ROUND 3: GD + PI',
    mode: 'OFFLINE',
    icon: Target,
    desc: 'Demonstrate communication, confidence, teamwork, and willingness to contribute.',
  },
  {
    stage: 'Final Stage',
    date: 'TBA',
    activity: 'FINAL SELECTION & ONBOARDING',
    mode: 'Internal',
    icon: Award,
    desc: 'Consolidated performance results announced. Welcome to EDC, your journey begins.',
  },
];

export const TIMELINE_DATA_2ND = [
  {
    stage: 'Application Stage',
    date: '7-12 Oct',
    activity: 'REGISTRATION (Application Stage)',
    mode: 'Online',
    icon: FileText,
    desc: 'Submit the registration form and required details.',
  },
  {
    stage: 'Round 1',
    date: 'TBA',
    activity: 'ROUND 1: RESUME SHORTLISTING',
    mode: 'Online',
    icon: Brain,
    desc: 'Applications reviewed based on experience, projects, interests, and potential.',
  },
  {
    stage: 'Round 2',
    date: 'TBA',
    activity: 'ROUND 2: TASK',
    mode: 'Online',
    icon: Cpu,
    desc: 'Showcase your skills, creativity, and ability to turn ideas into action.',
  },
  {
    stage: 'Round 3',
    date: 'TBA',
    activity: 'ROUND 3: GD + PI',
    mode: 'OFFLINE',
    icon: Target,
    desc: 'Demonstrate communication, role suitability, teamwork, and commitment.',
  },
  {
    stage: 'Final Stage',
    date: 'TBA',
    activity: 'FINAL SELECTION & ONBOARDING',
    mode: 'Internal',
    icon: Award,
    desc: 'Consolidated performance results announced. Welcome to EDC, your journey begins.',
  },
];

export const TEAMS = [
  {
    title: 'Technical',
    icon: Terminal,
    color: '#CCFF00',
    desc: 'Development, problem-solving, debugging, or technical execution task.',
  },
  {
    title: 'Design',
    icon: Palette,
    color: '#CCFF00',
    desc: 'Poster, social media creative, branding, or other visual design task.',
  },
  {
    title: 'Social Media / Video',
    icon: Video,
    color: '#CCFF00',
    desc: 'Content, campaign, video/reel, social media, or marketing task.',
  },
  {
    title: 'Operations',
    icon: Megaphone,
    color: '#CCFF00',
    desc: 'Liaisoning, Outreach, T&E, C&D & Marketing: event planning, logistics, coordination.',
  },
];

export const FAQ_DATA = [
  {
    q: 'Is the recruitment process the same for 1st and 2nd year students?',
    a: 'No. 1st years go through Round 1 (Aptitude test), while 2nd years go through Round 1 (Resume Shortlisting). Both cohorts then advance to Round 2 (Team Task) and Round 3 (Offline GD + PI).',
  },
  {
    q: 'Can I apply for more than one team?',
    a: 'You will indicate your team preference during registration. The task round will be based on your preferred team.',
  },
  {
    q: 'What does the Task Round assess?',
    a: 'Execution, creativity, role-specific skills, problem-solving, and attention to detail. Each team has a different task format.',
  },
  {
    q: 'When and where does the GD + PI happen?',
    a: 'Round 3 (GD + PI) is conducted offline (Dates TBA) on campus, with GD and PI running in parallel.',
  },
  {
    q: 'How is the final selection decided?',
    a: 'For 1st Years: Round 1 (Aptitude) + Round 2 (Task) + Round 3 (GD + PI). For 2nd Years: Round 1 (Resume Shortlisting) + Round 2 (Task) + Round 3 (GD + PI). The recruitment committee consolidates performance across all rounds.',
  },
];

export const MEMORY_CATEGORIES = ['All', 'Team', 'Events', 'Culture', 'Workshops'];

export const EDC_MEMORIES = [
  {
    id: 1,
    title: 'The Official EDC Family Cohort',
    subtitle: '50+ Innovators, Mentors & Faculty Coordinators',
    category: 'Team',
    tag: 'Annual Portrait',
    image: '/images/1.jpg',
    caption:
      'Faculty coordinators, student leads, and members gathered for the annual university portrait outside campus.',
  },
  {
    id: 2,
    title: "Founder's Pit '26 Finale",
    subtitle: 'Flagship Startup Simulation',
    category: 'Events',
    tag: 'Flagship Finale',
    image: '/images/Founder_s%20Pit.jpeg',
    caption:
      'Post-event euphoria: orchestrating a campus-wide startup simulation across 5 high-stakes rounds with 100+ students.',
  },
  {
    id: 3,
    title: 'The Blue Brigade',
    subtitle: 'Campus Steps Gathering',
    category: 'Culture',
    tag: 'Squad Spirit',
    image: '/images/2.png',
    caption:
      'Squad on the campus steps in iconic navy EDC polos, gearing up for recruitment season.',
  },
  {
    id: 4,
    title: 'UI/UX Design Studio',
    subtitle: 'Hands-on Skill Sprint',
    category: 'Workshops',
    tag: 'Design Lab',
    image: '/images/UI-UX_workshop.jpg',
    caption:
      'Hands-on design sprints where aspiring builders master user experience, wireframing, and product craft.',
  },
  {
    id: 5,
    title: 'Auditorium Keynote Energy',
    subtitle: 'National Entrepreneurship Challenge',
    category: 'Events',
    tag: 'Eureka! Stage',
    image: '/images/eureka%20(2).jpeg',
    caption:
      'A packed lecture hall hanging onto every word during keynote sessions and collegiate startup pitches.',
  },
  {
    id: 6,
    title: 'Distinguished Dignitaries & Mentors',
    subtitle: 'Inaugural Summit Ceremony',
    category: 'Team',
    tag: 'Leadership',
    image: '/images/Founder_s%20Pit%20image%202.jpeg',
    caption:
      'Academic deans, faculty advisors, and keynote guests inaugurating the flagship cell summit.',
  },
];
