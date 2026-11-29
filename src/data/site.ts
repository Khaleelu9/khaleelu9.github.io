/**
 * Single source of truth for the site's identity, navigation and content.
 * Update text here rather than in the page templates.
 *
 * Anything marked `TODO(profile)` is intentionally unconfirmed and is tracked
 * in PROFILE_QUESTIONS.md at the project root.
 */

export const site = {
  /** Shown in the header wordmark, footer, page titles and structured data. */
  name: 'Khaleelu9',
  /** Used for the logo tile and the favicon. */
  monogram: 'K',
  /** Short line used under the wordmark in the footer. */
  tagline: 'Physics, software and the space between them.',
  /** Used in meta descriptions and structured data. */
  role: 'Physics student, software builder and AI researcher in progress',
  description:
    'Personal website of Khaleelu9 — a physics student in Nigeria exploring software engineering, artificial intelligence and computer systems, and building Jabir Social Research.',
  location: 'Nigeria',
  /** Change this once a custom domain is connected. */
  url: 'https://khaleelu9.github.io',
  github: 'https://github.com/Khaleelu9',
  githubHandle: 'Khaleelu9',
  /** Confirmed and published on the Contact page, CV and structured data. */
  email: 'iahmadruai635@gmail.com',
  /** Left empty until confirmed — the UI hides these gracefully. */
  linkedin: '',
  ogImage: '/og.png',
  themeColor: '#1e90d6',
  startYear: 2026,
} as const;

export const nav = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/experience', label: 'Experience' },
  { href: '/skills', label: 'Skills' },
  { href: '/projects', label: 'Projects' },
  { href: '/interests', label: 'Interests' },
  { href: '/contact', label: 'Contact' },
] as const;

export const footerNav = [
  { href: '/about', label: 'About' },
  { href: '/projects', label: 'Projects' },
  { href: '/cv', label: 'CV' },
  { href: '/contact', label: 'Contact' },
] as const;

export const legalNav = [
  { href: '/privacy', label: 'Privacy' },
  { href: '/terms', label: 'Terms' },
] as const;

/* ------------------------------------------------------------------ */
/* Home                                                                */
/* ------------------------------------------------------------------ */

export const facts = [
  { label: 'Based in', value: 'Nigeria' },
  { label: 'Studying', value: 'Physics' },
  { label: 'Focus', value: 'AI & software' },
  { label: 'Currently', value: 'Building Jabir' },
] as const;

export const disciplines = [
  {
    icon: 'code',
    title: 'Software & AI',
    body: 'I write Python and JavaScript, work with Git and the command line, and I am learning how AI agents are designed, constrained and shipped. I care about software that does one thing well.',
    href: '/skills',
    linkLabel: 'See my toolkit',
  },
  {
    icon: 'atom',
    title: 'Physics & the physical world',
    body: 'My degree trains me to model systems, handle uncertainty and trust measurement. Laboratory exposure at the Nigerian Geological Agency added a practical feel for instruments, samples and fieldwork.',
    href: '/experience',
    linkLabel: 'Read about the placement',
  },
  {
    icon: 'teach',
    title: 'Teaching & explaining',
    body: 'I have taught mathematics to primary and junior-secondary learners. Explaining an idea clearly is the fastest way to find out whether I actually understand it.',
    href: '/about',
    linkLabel: 'How I work',
  },
] as const;

export const currently = [
  {
    label: 'Building',
    body: 'Jabir Social Research — its local application, website and integration work.',
  },
  {
    label: 'Learning',
    body: 'AI agent design, modern web development and security fundamentals.',
  },
  {
    label: 'Open to',
    body: 'Conversations about physics, software, research and things worth building.',
  },
] as const;

/* ------------------------------------------------------------------ */
/* About                                                               */
/* ------------------------------------------------------------------ */

export const aboutParagraphs = [
  "I am a physics student in Nigeria with a habit of taking things apart to see how they work — sometimes literally, more often on a screen. Physics gives me the questions. Software gives me a way to test the answers.",
  'My technical work started with the fundamentals: Python, JavaScript and Node.js, Git, the command line, and the patience to read documentation until something makes sense. From there I moved into building — small tools first, then a full project with a local application, a website and a developer-platform integration plan.',
  'During an industrial training placement (SIWES) at the Nigerian Geological Agency in Kaduna, I worked in the Engineering Geology department and was exposed to laboratory analysis with XRF and XRD instruments, drilling-related activities and the documentation discipline that surrounds real geological work. It showed me what careful measurement looks like outside a classroom.',
  'Away from coursework I tutor primary and junior-secondary learners in mathematics, read about geopolitics and philosophy, and go hiking when I can. I would rather understand a small number of things deeply than collect certificates.',
] as const;

export const principles = [
  {
    title: 'Learn by building',
    body: 'A tutorial is a starting point. I understand a tool once I have used it to finish something real.',
  },
  {
    title: 'Verify before claiming',
    body: 'I test what I build and I would rather say “I am learning this” than overstate what I can do.',
  },
  {
    title: 'Privacy by default',
    body: 'Data collection should be a decision, not a default. I design with the smallest footprint that works.',
  },
  {
    title: 'Explain it simply',
    body: 'If I cannot explain an idea to a beginner, I probably do not understand it well enough yet.',
  },
] as const;

/* ------------------------------------------------------------------ */
/* Experience                                                          */
/* ------------------------------------------------------------------ */

export type Experience = {
  role: string;
  org: string;
  location?: string;
  type: string;
  status?: string;
  summary: string;
  points: string[];
  tags: string[];
  takeaway: string;
};

export const experience: Experience[] = [
  {
    role: 'Industrial Training (SIWES)',
    org: 'Nigerian Geological Agency',
    location: 'Kaduna, Nigeria',
    type: 'Engineering Geology',
    status: 'Completed',
    summary:
      'A supervised industrial placement inside the Engineering Geology department, where academic physics met working geological practice.',
    points: [
      'Exposure to laboratory analysis workflows using X-ray fluorescence (XRF) and X-ray diffraction (XRD) instruments.',
      'Observation of drilling-related activities, sample handling and field documentation.',
      'Technical record-keeping in an environment where traceability and measurement discipline matter.',
      'Working alongside geologists and technical staff in a professional, safety-conscious setting.',
    ],
    tags: ['XRF', 'XRD', 'Drilling', 'Sample handling', 'Technical documentation'],
    takeaway:
      'Real measurements carry responsibility. A result is only as good as the sample, the instrument and the record that connects them.',
  },
  {
    role: 'Teaching & Tutoring',
    org: 'Primary and junior-secondary learners',
    location: 'Nigeria',
    type: 'Mathematics',
    status: 'Ongoing',
    summary:
      'Mathematics support for younger learners, built around patience, worked examples and checking understanding rather than rushing ahead.',
    points: [
      'Breaking problems into steps a learner can follow on their own.',
      'Adapting explanations when the first one does not land.',
      'Building confidence alongside accuracy, especially for students who have decided they are “bad at maths”.',
    ],
    tags: ['Mathematics', 'Explanation', 'Mentoring'],
    takeaway:
      'Teaching exposes gaps in understanding faster than any exam. It is the most honest feedback I get.',
  },
  {
    role: 'Self-directed technical work',
    org: 'Independent projects and continuous learning',
    type: 'Software & AI',
    status: 'Ongoing',
    summary:
      'Building outside the classroom: a privacy-conscious AI research assistant, this website, and a steady stream of smaller experiments.',
    points: [
      'Designing and building the local application and public website for Jabir Social Research.',
      'Working with Git and GitHub for version control, issues and project history.',
      'Planning OAuth integration and developer-platform requirements before writing the integration.',
    ],
    tags: ['Python', 'JavaScript', 'Node.js', 'Git', 'OAuth'],
    takeaway:
      'Scope is the hard part. A small project finished and understood teaches more than a large one abandoned.',
  },
];

/* ------------------------------------------------------------------ */
/* Skills                                                              */
/* ------------------------------------------------------------------ */

export type Level = 'building' | 'working' | 'learning' | 'exposure';

export const levelLabels: Record<Level, string> = {
  building: 'Building with',
  working: 'Working knowledge',
  learning: 'Learning now',
  exposure: 'Professional exposure',
};

export const skillGroups: {
  title: string;
  note: string;
  items: { name: string; level: Level; detail: string }[];
}[] = [
  {
    title: 'Languages & runtime',
    note: 'The tools I reach for when I need to make something work.',
    items: [
      {
        name: 'Python',
        level: 'building',
        detail: 'Scripts, small applications and the local side of Jabir Social Research.',
      },
      {
        name: 'JavaScript',
        level: 'building',
        detail: 'Interactive interfaces and Node.js tooling; still deepening the fundamentals.',
      },
      {
        name: 'Node.js',
        level: 'building',
        detail: 'Local servers, scripts and build tooling for my own projects.',
      },
      {
        name: 'HTML & CSS',
        level: 'learning',
        detail: 'Responsive layouts and accessible interfaces — including this website.',
      },
    ],
  },
  {
    title: 'Tools & workflow',
    note: 'How the work gets organised, versioned and shipped.',
    items: [
      {
        name: 'Git & GitHub',
        level: 'building',
        detail: 'Commits, branches, issues and repositories for personal projects.',
      },
      {
        name: 'VS Code',
        level: 'building',
        detail: 'My main editor, configured for Python and JavaScript work.',
      },
      {
        name: 'Command line',
        level: 'building',
        detail: 'PowerShell on Windows for running, debugging and automating tasks.',
      },
      {
        name: 'Technical documentation',
        level: 'working',
        detail: 'Reading specifications closely and writing clear project notes.',
      },
    ],
  },
  {
    title: 'AI & integration',
    note: 'The area I am actively studying, with honest limits.',
    items: [
      {
        name: 'AI agent concepts',
        level: 'learning',
        detail: 'Tool use, permissions, approval gates and keeping humans in control.',
      },
      {
        name: 'LLM application design',
        level: 'learning',
        detail: 'Prompting, workflow design and privacy-aware data handling.',
      },
      {
        name: 'OAuth & APIs',
        level: 'learning',
        detail: 'Integration planning for developer platforms; not yet production experience.',
      },
    ],
  },
  {
    title: 'Science & laboratory',
    note: 'From the physics degree and the industrial placement.',
    items: [
      {
        name: 'XRF & XRD instruments',
        level: 'exposure',
        detail: 'Observed analysis workflows during SIWES at the Nigerian Geological Agency.',
      },
      {
        name: 'Geological sample workflows',
        level: 'exposure',
        detail: 'Sample handling, drilling context and chain-of-record practice.',
      },
      {
        name: 'Measurement & error',
        level: 'working',
        detail: 'Coursework grounding in units, uncertainty and experimental method.',
      },
    ],
  },
  {
    title: 'Security',
    note: 'Studied carefully, practised only with permission.',
    items: [
      {
        name: 'Cybersecurity fundamentals',
        level: 'learning',
        detail: 'Threat models, authentication and the ethics of probing systems.',
      },
      {
        name: 'Privacy engineering',
        level: 'learning',
        detail: 'Data minimisation and consent-first design, applied in Jabir.',
      },
    ],
  },
];

export const strengths = [
  'Structured problem solving',
  'Research and close reading',
  'Explaining technical ideas',
  'Documentation discipline',
  'Laboratory care',
  'Independent learning',
] as const;

/* ------------------------------------------------------------------ */
/* Projects                                                            */
/* ------------------------------------------------------------------ */

export type Project = {
  slug: string;
  name: string;
  status: string;
  year: string;
  summary: string;
  description: string;
  principles: { title: string; body: string }[];
  built: string[];
  tags: string[];
  repo?: string;
  featured?: boolean;
};

export const projects: Project[] = [
  {
    slug: 'jabir-social-research',
    name: 'Jabir Social Research',
    status: 'In development',
    year: 'Ongoing',
    summary:
      'A privacy-conscious, user-controlled assistant for research and social-media workflows. It reads by default, asks before it acts, and keeps the human in charge of anything consequential.',
    description:
      'Jabir is a personal project exploring what a trustworthy AI assistant looks like when it touches real platforms. The design treats research as read-only by default and makes every external action an explicit, visible decision. It is under active development — not a finished commercial product.',
    principles: [
      {
        title: 'Read-only by default',
        body: 'Research and analysis happen without changing anything on the platforms involved.',
      },
      {
        title: 'Explicit approval',
        body: 'Consequential actions require a fresh, specific decision from the person using it.',
      },
      {
        title: 'User-controlled data',
        body: 'Local-first storage, minimal collection and no silent background behaviour.',
      },
    ],
    built: [
      'A local application for running research workflows.',
      'A public project website and documentation.',
      'A GitHub repository with the project history and issues.',
      'OAuth integration planning and developer-platform setup.',
    ],
    tags: ['Python', 'JavaScript / Node.js', 'AI agents', 'OAuth', 'Privacy'],
    repo: 'https://github.com/Khaleelu9/jabir-social',
    featured: true,
  },
];

export const futureProjects = {
  title: 'Reserved for what comes next',
  body: 'I keep this space open on purpose. New work will appear here when it is real enough to show — a working prototype, a clear write-up, or both. No placeholder demos.',
} as const;

/* ------------------------------------------------------------------ */
/* Interests                                                           */
/* ------------------------------------------------------------------ */

export const interests = [
  {
    icon: 'spark',
    title: 'Artificial intelligence & agents',
    body: 'How systems reason, use tools and stay under human control. This is where most of my reading goes.',
  },
  {
    icon: 'code',
    title: 'Software engineering',
    body: 'Building applications that are small, legible and genuinely useful — and learning the craft behind them.',
  },
  {
    icon: 'shield',
    title: 'Cybersecurity & ethical hacking',
    body: 'Understanding systems by probing their limits, with permission, care and a clear ethical line.',
  },
  {
    icon: 'atom',
    title: 'Physics',
    body: 'The original source of my curiosity: mechanics, fields, materials and the discipline of measurement.',
  },
  {
    icon: 'globe',
    title: 'Geopolitics & current affairs',
    body: 'How technology, resources and power shape the world, especially across Africa and the developing world.',
  },
  {
    icon: 'book',
    title: 'Philosophy',
    body: 'Questions without clean answers: knowledge, ethics, mind, and what a good life actually looks like.',
  },
  {
    icon: 'trail',
    title: 'Hiking & exploration',
    body: 'Long walks, new terrain, and the particular clarity that arrives after a few hours outside.',
  },
  {
    icon: 'gear',
    title: 'How things work',
    body: 'From drilling rigs to language models. I like the layer underneath the layer.',
  },
] as const;

export const learningBoard = [
  {
    title: 'Studying now',
    items: ['Physics coursework', 'AI agent design and tool use', 'Web fundamentals'],
  },
  {
    title: 'Building now',
    items: ['Jabir Social Research', 'This website', 'Small Python and Node.js tools'],
  },
  {
    title: 'Exploring next',
    items: ['Cybersecurity lab practice', 'Systems-level programming', 'Data analysis with Python'],
  },
] as const;

/* ------------------------------------------------------------------ */
/* Contact                                                             */
/* ------------------------------------------------------------------ */

export const contact = {
  intro:
    'Email or GitHub both work. I read everything that arrives, even if a reply takes a few days during term time.',
  openTo: [
    'Research collaborations and student opportunities',
    'Conversations about AI, physics, security or philosophy',
    'Feedback on a project — especially the parts that do not work',
    'Developer-platform reviews and formal enquiries',
  ],
  note: 'For formal enquiries and developer-platform applications, use the email address above. For bug reports or project feedback, a GitHub issue is easier to track.',
} as const;

export const cv = {
  profile:
    'Physics student in Nigeria with hands-on exposure to geological laboratory work and a growing practice in software development. Comfortable with Python, JavaScript/Node.js, Git and the command line, and currently building a privacy-conscious AI research assistant. Interested in the intersection of physical reasoning, computation and artificial intelligence.',
  updated: 'November 2026',
} as const;
