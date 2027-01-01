export interface CourseLesson {
  id: string;
  title: string;
  type: 'video' | 'reading' | 'quiz' | 'problem';
  duration: string;
  xp: number;
  completed: boolean;
  questionCount?: number;
  score?: string;
}

export interface CourseModule {
  id: string;
  title: string;
  lessons: CourseLesson[];
}

export interface Course {
  slug: string;
  code: string;
  shortBadge: string;
  title: string;
  instructor: string;
  category: string;
  description: string;
  progress: number;
  totalLessons: number;
  completedLessons: number;
  duration: string;
  enrolledCount: number;
  xpTotal: number;
  status: 'In progress' | 'Completed' | 'Available';
  isEnrolled: boolean;
  modules: CourseModule[];
}

export const COURSES: Course[] = [
  {
    slug: 'placement-readiness-system-2024-2028-batch',
    code: 'PRS-2028',
    shortBadge: 'PRS',
    title: 'Placement Readiness System (2024–2028 Batch)',
    instructor: 'Dept. of Training & Placement',
    category: 'Placement & Career',
    description:
      'End-to-end 13-activity placement readiness pipeline covering psychometric profiling, aptitude benchmarks, coding readiness, and AI interviews.',
    progress: 30,
    totalLessons: 18,
    completedLessons: 5,
    duration: '14h 20m',
    enrolledCount: 3349,
    xpTotal: 1000,
    status: 'In progress',
    isEnrolled: true,
    modules: [
      {
        id: 'm1',
        title: 'Module 1: Baseline & Psychometric Discovery',
        lessons: [
          { id: 'prs-1', title: 'Orientation to PRS 2028 Funnel', type: 'video', duration: '12m', xp: 50, completed: true },
          { id: 'prs-2', title: 'BFI-2 & Career Values Assessment', type: 'reading', duration: '15m', xp: 100, completed: true },
          { id: 'prs-3', title: 'Pre-Aptitude Diagnostic Quiz', type: 'quiz', duration: '45m', xp: 150, completed: true, questionCount: 30, score: '54.3%' },
        ],
      },
      {
        id: 'm2',
        title: 'Module 2: Technical & Aptitude Acceleration',
        lessons: [
          { id: 'prs-4', title: 'Quantitative Speed Techniques', type: 'video', duration: '24m', xp: 80, completed: true },
          { id: 'prs-5', title: 'Data Interpretation Drill', type: 'quiz', duration: '30m', xp: 120, completed: false, questionCount: 20 },
          { id: 'prs-6', title: 'Two-Pointer Optimization Practice', type: 'problem', duration: '40m', xp: 100, completed: true },
        ],
      },
    ],
  },
  {
    slug: 'competitive-coding',
    code: 'CC-204',
    shortBadge: 'CC',
    title: 'Competitive Coding & Algorithmic Problem Solving',
    instructor: 'Prof. Rajeshwari K',
    category: 'Competitive Programming',
    description:
      'Master data structures, dynamic programming, graph algorithms, and contest strategy with CIE-aligned lab assessments.',
    progress: 68,
    totalLessons: 32,
    completedLessons: 22,
    duration: '26h 45m',
    enrolledCount: 1476,
    xpTotal: 1000,
    status: 'In progress',
    isEnrolled: true,
    modules: [
      {
        id: 'cc-m1',
        title: 'Module 1: Arrays, Hashing & Sliding Window',
        lessons: [
          { id: 'cc-1', title: 'Prefix Sums & Difference Arrays', type: 'video', duration: '22m', xp: 60, completed: true },
          { id: 'cc-2', title: 'Sliding Window Invariants', type: 'video', duration: '28m', xp: 70, completed: true },
          { id: 'cc-3', title: 'CIE-1 Practice Assessment', type: 'quiz', duration: '45m', xp: 150, completed: true, questionCount: 15, score: '88.0%' },
        ],
      },
      {
        id: 'cc-m2',
        title: 'Module 2: Trees, Graphs & Shortest Paths',
        lessons: [
          { id: 'cc-4', title: 'BFS, DFS & Topological Sort', type: 'video', duration: '34m', xp: 80, completed: true },
          { id: 'cc-5', title: 'Dijkstra & Bellman-Ford', type: 'video', duration: '30m', xp: 80, completed: false },
          { id: 'cc-6', title: 'Shortest Path in Weighted Grid', type: 'problem', duration: '45m', xp: 120, completed: false },
        ],
      },
    ],
  },
  {
    slug: '23cv5hsevs',
    code: '23CV5HSEVS',
    shortBadge: 'ES',
    title: 'Environmental Studies & Sustainability',
    instructor: 'Dr. Ananya Deshmukh',
    category: 'Humanities & Science',
    description:
      'Ecosystems, biodiversity, environmental pollution control, sustainable engineering, and SDG-aligned Alternate Assessment Tasks (AAT).',
    progress: 84,
    totalLessons: 20,
    completedLessons: 17,
    duration: '12h 10m',
    enrolledCount: 3364,
    xpTotal: 100,
    status: 'In progress',
    isEnrolled: true,
    modules: [
      {
        id: 'es-m1',
        title: 'Module 1: Ecosystems & Natural Resources',
        lessons: [
          { id: 'es-1', title: 'Ecosystem Structure & Energy Flow', type: 'video', duration: '18m', xp: 20, completed: true },
          { id: 'es-2', title: 'Water & Energy Conservation', type: 'reading', duration: '12m', xp: 15, completed: true },
          { id: 'es-3', title: 'Module 1 Concept Check', type: 'quiz', duration: '20m', xp: 25, completed: true, questionCount: 10, score: '90.0%' },
        ],
      },
      {
        id: 'es-m2',
        title: 'Module 2: Sustainable Engineering & Policy',
        lessons: [
          { id: 'es-4', title: 'Carbon Footprint & Life Cycle Analysis', type: 'video', duration: '21m', xp: 20, completed: true },
          { id: 'es-5', title: 'UN SDGs in Urban Infrastructure', type: 'reading', duration: '14m', xp: 20, completed: false },
        ],
      },
    ],
  },
  {
    slug: 'system-design-foundations',
    code: '24CS6SD01',
    shortBadge: 'SD',
    title: 'System Design & Distributed Architecture',
    instructor: 'Prof. Vikram Rao',
    category: 'Core CS',
    description:
      'Caching, sharding, load balancing, message queues, and high-availability microservices for product engineering roles.',
    progress: 0,
    totalLessons: 24,
    completedLessons: 0,
    duration: '18h 00m',
    enrolledCount: 1920,
    xpTotal: 800,
    status: 'Available',
    isEnrolled: false,
    modules: [
      {
        id: 'sd-m1',
        title: 'Module 1: Scalability Fundamentals',
        lessons: [
          { id: 'sd-1', title: 'Horizontal vs Vertical Scaling', type: 'video', duration: '20m', xp: 50, completed: false },
          { id: 'sd-2', title: 'Consistent Hashing Deep Dive', type: 'reading', duration: '18m', xp: 50, completed: false },
        ],
      },
    ],
  },
];

export interface CodingProblem {
  slug: string;
  title: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced' | 'Expert';
  topic: string;
  category: string;
  collection: string;
  status: 'Solved' | 'Attempted' | 'Todo';
  xp: number;
  acceptance: string;
  verified: boolean;
  description: string;
  constraints: string[];
  examples: { input: string; output: string; explanation: string }[];
  starterCode: Record<string, string>;
  referenceCode: string;
}

import { EXAM_CODING_PROBLEMS } from './contestExamData';

export const PROBLEMS: CodingProblem[] = EXAM_CODING_PROBLEMS.map((p) => ({
  slug: p.slug,
  title: p.title,
  difficulty: p.difficulty,
  topic: p.tags.slice(0, 2).join(', '),
  category: p.tags.includes('operating-systems') ? 'Operating Systems' : 'Algorithms & Data Structures',
  collection: 'Previous CIE-3 & OS26 Contest Problems',
  status: p.slug === 'os26-31-head-in-order' ? 'Solved' : 'Todo',
  xp: p.points,
  acceptance: p.slug === 'os26-32-follow-the-fat-chain' ? '58.8%' : '64.2%',
  verified: true,
  description: p.statement,
  constraints: p.constraints,
  examples: p.samples.map((s) => ({
    input: s.input,
    output: s.output,
    explanation: s.explanation || '',
  })),
  starterCode: p.starterCode,
  referenceCode: p.starterCode.Python,
}));

export const NOTIFICATIONS = [
  {
    id: 'n1',
    title: 'Enrolled in Placement Readiness System (2024–2028 Batch)',
    description: 'You now have access to all 13 placement funnel activities and PRS tracking.',
    date: 'Dec 28, 2026',
    read: false,
    href: '/courses/placement-readiness-system-2024-2028-batch',
  },
  {
    id: 'n2',
    title: 'CIE-1 Competitive Coding grades published',
    description: 'Your score of 22.0 / 25 (88.0%) has been recorded in My Grades.',
    date: 'Dec 24, 2026',
    read: false,
    href: '/courses/competitive-coding/grades',
  },
  {
    id: 'n3',
    title: 'New badge earned: Skill Specialist (Rare)',
    description: 'Awarded for reaching 85%+ mastery across 13 core competencies.',
    date: 'Dec 19, 2026',
    read: true,
    href: '/profile#badges',
  },
];

export const LEADERBOARD_STUDENTS = [
  { rank: 1, name: 'Aarav Kulkarni', initials: 'AK', branch: 'CSE', batch: 'Batch 2028', section: 'CSE-2028-J', xp: 14820, cci: 912, tier: 'Platinum' },
  { rank: 2, name: 'Diya Nair', initials: 'DN', branch: 'CSE', batch: 'Batch 2028', section: 'CSE-2028-500>', xp: 13950, cci: 878, tier: 'Platinum' },
  { rank: 3, name: 'Rohan Sharma', initials: 'RS', branch: 'ISE', batch: 'Batch 2028', section: 'CSE-2028-J', xp: 12410, cci: 824, tier: 'Gold' },
  { rank: 4, name: 'Meera Iyer', initials: 'MI', branch: 'CSE', batch: 'Batch 2028', section: 'CSE-2028-500>', xp: 11280, cci: 760, tier: 'Gold' },
  { rank: 5, name: 'Karthik Hegde', initials: 'KH', branch: 'AIML', batch: 'Batch 2028', section: 'CSE-2028-J', xp: 10640, cci: 715, tier: 'Gold' },
  { rank: 1024, name: 'Satyavati', initials: 'SA', branch: 'CSE', batch: 'Batch 2028', section: 'CSE-2028-J', xp: 8640, cci: 91, tier: 'Silver Verified', isMe: true },
];

export const CONTESTS = [
  {
    id: 'cmx71i24l1j20ul3msngj7jlf',
    title: 'SEE Examination A to K Section',
    subtitle: 'CCO SEB A to K Section January 2027',
    type: 'ICPC',
    status: 'Live now',
    access: 'Course',
    duration: '2h 30m',
    problemsCount: 6,
    participants: 752,
    course: 'Competitive Coding',
    proctored: true,
    startTime: '2 Jan 2027, 8:30 am',
    organizer: 'Admin',
    myRank: 48,
    myScore: '300 / 600',
    integrity: 100,
  },
  {
    id: 'cmw3goegp0rrm12h6oqf0iku2',
    title: 'CCO SEB A to K Section',
    subtitle: 'CCO SEB A to K Section January 2027',
    type: 'ICPC',
    status: 'Ended',
    access: 'Course',
    duration: '2h 30m',
    problemsCount: 6,
    participants: 752,
    course: 'Competitive Coding',
    proctored: true,
    startTime: '2 Jan 2027, 8:30 am',
    organizer: 'Admin',
    myRank: 107,
    myScore: '300',
    integrity: 100,
  },
  {
    id: 'cie-3-coding-mock',
    title: 'SEB A to K Section Practice Mock',
    subtitle: 'CCO SEB A to K Section Practice',
    type: 'ICPC',
    status: 'Upcoming',
    access: 'Course',
    duration: '2h 30m',
    problemsCount: 6,
    participants: 752,
    course: 'Competitive Coding',
    proctored: true,
    startTime: '2 Jan 2027, 8:30 am',
    organizer: 'Dept. of CSE',
    myRank: null,
    myScore: null,
    integrity: 100,
  },
];

export const PRS_ACTIVITIES = [
  { id: 'a1', title: 'Psychometric Profile (BFI-2)', semester: 'Sem 4', weight: '10%', status: 'Completed', score: '79 / 100', link: '/placement/me/psychometric' },
  { id: 'a2', title: 'Pre-Aptitude Diagnostic', semester: 'Sem 4', weight: '8%', status: 'Completed', score: '54.3 / 100', link: '/placement/me/aptitude' },
  { id: 'a3', title: 'Career Plan (Blueprint)', semester: 'Sem 4', weight: '15%', status: 'In Progress', score: 'Pending', link: '/career-studio' },
  { id: 'a4', title: 'Coding Readiness Benchmark', semester: 'Sem 4', weight: '12%', status: 'Completed', score: '93 / 100', link: '/analytics' },
  { id: 'a5', title: 'Student Project Portfolio #1', semester: 'Sem 4', weight: '10%', status: 'Completed', score: 'Verified', link: '/my-prs/projects' },
  { id: 'a6', title: 'AI Technical Interview #1', semester: 'Sem 5', weight: '8%', status: 'Not Started', score: '—', link: '/interviews' },
  { id: 'a7', title: 'Progress Review 1', semester: 'Sem 5', weight: '2%', status: 'Locked (Sem 5)', score: '—', link: '/career-studio' },
  { id: 'a8', title: 'Mid-Aptitude Assessment', semester: 'Sem 5', weight: '6%', status: 'Locked (Sem 5)', score: '—', link: '/placement/me/aptitude' },
  { id: 'a9', title: 'Company Pack Practice', semester: 'Sem 5', weight: '5%', status: 'In Progress', score: '2 / 10', link: '/placement/company-prep' },
  { id: 'a10', title: 'Progress Review 2', semester: 'Sem 6', weight: '2%', status: 'Locked (Sem 6)', score: '—', link: '/career-studio' },
  { id: 'a11', title: 'Industry Readiness Verification Lab', semester: 'Sem 6', weight: '8%', status: 'Available', score: '62 / 100', link: '/placement/me/irs' },
  { id: 'a12', title: 'Post-Aptitude Final Benchmark', semester: 'Sem 6', weight: '7%', status: 'Locked (Sem 6)', score: '—', link: '/placement/me/aptitude' },
  { id: 'a13', title: 'Final Mock Placement Panel', semester: 'Sem 7', weight: '7%', status: 'Locked (Sem 7)', score: '—', link: '/interviews' },
];

export const COMPANY_PACKS = [
  {
    id: 'google-sde-1',
    company: 'Google',
    title: 'Software Engineer (University Grad / Intern)',
    role: 'SDE',
    tags: ['Graphs', 'Dynamic Programming', 'System Design', 'Googleyness'],
    recommended: true,
    questionCount: 24,
    questions: [
      { id: 'q-1', category: 'Coding', title: 'Find Median from Data Stream', difficulty: 'Advanced', source: 'Verified Campus 2026', confidence: 'High', answer: 'Maintain two heaps: a max-heap for the lower half and a min-heap for the upper half. Rebalance so size differs by at most 1.' },
      { id: 'q-2', category: 'System Design', title: 'Design a Distributed Rate Limiter', difficulty: 'Intermediate', source: 'L3/Intern Loop', confidence: 'High', answer: 'Use Redis + Token Bucket or Sliding Window Counter via Lua scripts for atomic checks across API gateway nodes.' },
      { id: 'q-3', category: 'Behavioral', title: 'Tell me about a time you resolved a technical disagreement', difficulty: 'Beginner', source: 'Googleyness Rubric', confidence: 'Medium', answer: 'Structure with STAR: focus on data-driven benchmarks, listening to trade-offs, and aligning on measurable reliability goals.' },
    ],
  },
  {
    id: 'amazon-sde-intern',
    company: 'Amazon',
    title: 'SDE Intern & SDE-1 Leadership + DSA Pack',
    role: 'SDE',
    tags: ['Trees', 'Sliding Window', 'Leadership Principles'],
    recommended: true,
    questionCount: 18,
    questions: [
      { id: 'q-4', category: 'Coding', title: 'Rotting Oranges (Multi-source BFS)', difficulty: 'Intermediate', source: 'OA 2026', confidence: 'High', answer: 'Enqueue all initially rotten oranges at t=0 and run level-order BFS tracking remaining fresh count.' },
      { id: 'q-5', category: 'Technical', title: 'Explain Indexing & B+ Trees in Relational DBs', difficulty: 'Intermediate', source: 'CS Fundamentals', confidence: 'High', answer: 'B+ trees keep all data pointers in leaf nodes linked sequentially, enabling fast range scans and high fan-out.' },
    ],
  },
  {
    id: 'atlassian-swe',
    company: 'Atlassian',
    title: 'Associate Software Engineer · Craft & Code Design',
    role: 'Backend',
    tags: ['OOP', 'Rate Limiter', 'Concurrency'],
    recommended: false,
    questionCount: 15,
    questions: [
      { id: 'q-6', category: 'Coding', title: 'Design a Snake Game with Collision Rules', difficulty: 'Intermediate', source: 'Machine Coding', confidence: 'High', answer: 'Use a Deque for snake body segments and a HashSet of coordinates for O(1) self-collision detection.' },
    ],
  },
];

export const COLLABORATORY_PROJECTS = [
  {
    slug: 'ai-campus-energy-digital-twin',
    title: 'AI-Driven Campus Energy Digital Twin',
    summary: 'Build a real-time energy forecasting and anomaly detection platform using BMSCE smart meter telemetry.',
    disciplines: ['Computer Science', 'Electrical', 'Data Science'],
    type: 'RESEARCH',
    mode: 'ONSITE',
    duration: '6 Months',
    stipend: '₹8,000 / month',
    deadline: 'Jan 20, 2027',
    faculty: 'Dr. Kavitha S (Dept. of CSE)',
    roles: [
      { id: 'r1', title: 'ML Pipeline Engineer', seats: 2, tasks: 'Time-series forecasting with Temporal Fusion Transformers', skills: ['Python (Advanced)', 'PyTorch (Intermediate)'] },
      { id: 'r2', title: 'Full-Stack Dashboard Developer', seats: 1, tasks: 'Interactive 3D/chart telemetry UI & WebSocket ingestion', skills: ['React (Intermediate)', 'TypeScript (Intermediate)'] },
    ],
  },
  {
    slug: 'kannada-asr-accessibility-suite',
    title: 'Low-Resource Kannada ASR Accessibility Suite',
    summary: 'Fine-tune Whisper/Conformer speech models for classroom lecture transcription and bilingual captions.',
    disciplines: ['AI & ML', 'Linguistics', 'Software Engineering'],
    type: 'APPLIED',
    mode: 'HYBRID',
    duration: '4 Months',
    stipend: '₹6,000 / month',
    deadline: 'Feb 02, 2027',
    faculty: 'Prof. Raghavendra M (AI Lab)',
    roles: [
      { id: 'r3', title: 'Speech Modeling Intern', seats: 2, tasks: 'Dataset curation, CTC/Whisper fine-tuning, WER evaluation', skills: ['Python (Intermediate)', 'Audio DSP (Beginner)'] },
    ],
  },
];
