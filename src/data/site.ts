/**
 * Single source of truth for the site's identity, navigation and content.
 * Update text here rather than in the page templates.
 *
 * CV-sourced facts were imported from Ibrahim-Rufai-Ahmad-CV.pdf (12 Nov 2026).
 * Anything still unconfirmed is tracked in PROFILE_QUESTIONS.md at the project root.
 */

export const site = {
  /** Full name as it appears on the CV. */
  name: "Ibrahim Ahmad Rufa'i",
  /** Used for the logo tile, favicon and orbit mark. */
  monogram: 'IA',
  /** Short line used under the wordmark in the footer. */
  tagline: 'Physics, AI data quality and careful measurement.',
  /** Used in meta descriptions and structured data. */
  role: 'AI training data contributor, Hausa language specialist and physics student',
  /** Headline from the CV. */
  headlineRole:
    'AI Training Data Contributor · Hausa Language Specialist · Data Annotation & Quality Assurance',
  description:
    "Personal website of Ibrahim Ahmad Rufa'i — AI training data contributor, native Hausa speaker and B.Sc. Physics student in Kaduna State, Nigeria.",
  location: 'Kaduna State, Nigeria',
  /** Change this once a custom domain is connected. */
  url: 'https://khaleelu9.github.io',
  github: 'https://github.com/Khaleelu9',
  githubHandle: 'Khaleelu9',
  /** Confirmed in the user's message; see PROFILE_QUESTIONS.md for the CV spelling mismatch. */
  email: 'iahmadruai635@gmail.com',
  /** Printed on the CV. Kept separate until the spelling difference is confirmed. */
  cvEmail: 'iahmadrufai635@gmail.com',
  /** Published because it is listed on the CV. */
  phone: '0913 085 2020',
  phoneHref: 'tel:+2349130852020',
  linkedin: 'https://www.linkedin.com/in/ibrahim-ahmad-rufai-749138383/',
  /** From the CV's Additional Information section. */
  availability: '10+ hours per week; flexible across time zones',
  timeZone: 'WAT (UTC+1)',
  workAuthorisation: 'Legally authorised to work as a contractor in Nigeria',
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
/* CV facts                                                            */
/* ------------------------------------------------------------------ */

export const education = {
  degree: 'B.Sc. Physics',
  institution: 'Ahmadu Bello University, Zaria, Kaduna State',
  status: 'In progress · 300 level · Expected graduation 2028',
  detail:
    'Coursework develops quantitative problem solving, data interpretation and analytical reasoning applied to ambiguous or incomplete information.',
} as const;

export const coreCompetencies = {
  dataAi: [
    'Data annotation and labelling (text and audio)',
    'AI response evaluation and pairwise comparison',
    'Audio recording and voice data collection',
    'Quality assurance and error identification',
    'Guideline and rubric adherence',
    'Dataset consistency checks',
  ],
  languages: [
    'Hausa (native)',
    'English (professional)',
    'Arabic (conversational)',
    'Hausa–English transcription, translation and proofreading',
  ],
  professional: [
    'Critical thinking and problem solving',
    'Analytical reasoning',
    'Attention to detail',
    'Independent remote work',
    'Time management and deadline delivery',
    'Clear written communication',
  ],
} as const;

/* ------------------------------------------------------------------ */
/* Home                                                                */
/* ------------------------------------------------------------------ */

export const facts = [
  { label: 'Based in', value: 'Kaduna State' },
  { label: 'Working', value: 'AI training data' },
  { label: 'Studying', value: 'B.Sc. Physics' },
  { label: 'Building', value: 'Jabir Social Research' },
] as const;

export const disciplines = [
  {
    icon: 'spark',
    title: 'AI data & evaluation',
    body: 'I annotate text and audio, compare AI responses against written rubrics, collect speech data and check completed batches before delivery. Most of this work happens remotely, against clear targets.',
    href: '/experience',
    linkLabel: 'See the contract work',
  },
  {
    icon: 'globe',
    title: 'Languages & quality',
    body: 'Hausa is my native language; English is professional working proficiency and Arabic is conversational. I apply specifications consistently and catch errors before they reach a dataset.',
    href: '/skills',
    linkLabel: 'See languages & skills',
  },
  {
    icon: 'atom',
    title: 'Physics & reasoning',
    body: 'I am a 300-level B.Sc. Physics student at Ahmadu Bello University, Zaria, expected to graduate in 2028. The degree trains quantitative problem solving and careful interpretation of incomplete data.',
    href: '/about',
    linkLabel: 'Read about my education',
  },
] as const;

export const currently = [
  {
    label: 'Working',
    body: 'AI training data contributor at Hypa Intelligence — remote contract, May 2026 to present.',
  },
  {
    label: 'Studying',
    body: 'B.Sc. Physics at Ahmadu Bello University, Zaria; building Jabir Social Research alongside it.',
  },
  {
    label: 'Open to',
    body: 'Remote annotation, evaluation and quality-assurance work, plus research collaborations.',
  },
] as const;

/* ------------------------------------------------------------------ */
/* About                                                               */
/* ------------------------------------------------------------------ */

export const aboutParagraphs = [
  "I am Ibrahim Ahmad Rufa'i, a physics student at Ahmadu Bello University, Zaria, and an AI training data contributor working remotely from Kaduna State, Nigeria. I like work where the standard is written down, the reasoning is checkable, and the result has to hold up outside the classroom.",
  'Since May 2026 I have worked with Hypa Intelligence on multilingual annotation, AI response evaluation, audio data collection and quality assurance. As a native Hausa speaker with professional English and conversational Arabic, I can work across languages while applying project rubrics consistently across large batches.',
  'My B.Sc. Physics course at Ahmadu Bello University, Zaria, Kaduna State is currently at 300 level, with expected graduation in 2028. It develops quantitative problem solving, data interpretation and analytical reasoning — especially useful when information is ambiguous or incomplete. Earlier, during an industrial training placement (SIWES) at the Nigerian Geological Agency in Kaduna, I was exposed to XRF/XRD workflows, drilling activities and the discipline of technical records.',
  'Alongside contracted work I build Jabir Social Research, a privacy-conscious AI assistant under development, and tutor primary and junior-secondary learners in mathematics. I read about geopolitics and philosophy, and go hiking when I can. I would rather understand a small number of things deeply than collect certificates.',
] as const;

export const principles = [
  {
    title: 'Apply the written standard',
    body: 'A rubric is only useful if it is applied the same way on the first item and the thousandth. I check against the specification, not memory.',
  },
  {
    title: 'Verify before claiming',
    body: 'I test what I build and I would rather say “I am learning this” than overstate what I can do.',
  },
  {
    title: 'Catch errors before delivery',
    body: 'Quality assurance is part of the work, not an afterthought. A batch is finished when it has been checked.',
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
    role: 'AI Training Data Contributor',
    org: 'Hypa Intelligence',
    location: 'Remote',
    type: 'Contract · Data & AI',
    status: 'May 2026 – Present',
    summary:
      'Seven months of remote contract work across multilingual annotation, AI response evaluation, audio data collection and quality assurance, delivered against written rubrics and volume targets.',
    points: [
      'Evaluated and compared AI-generated responses against detailed project rubrics, identifying factual errors, inconsistencies and failures to follow instructions.',
      'Annotated and labelled text and audio data for multilingual AI training projects, maintaining labelling consistency across high-volume batches.',
      'Recorded and submitted English and Arabic audio data for speech-model training, following strict recording and quality specifications.',
      'Performed quality assurance on completed work before submission, detecting and correcting errors before delivery.',
      'Passed a formal Hausa-language proficiency assessment as part of project qualification.',
      'Consistently met task targets and deadlines while working independently and fully remotely.',
    ],
    tags: [
      'Data annotation',
      'AI response evaluation',
      'Audio collection',
      'Quality assurance',
      'Hausa · English · Arabic',
    ],
    takeaway:
      'Accuracy at scale comes from applying the same written standard every time, then checking again before delivery.',
  },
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
      'Building outside contracted work: a privacy-conscious AI research assistant, this website, and a steady stream of smaller experiments.',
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

export type Level =
  | 'native'
  | 'building'
  | 'working'
  | 'conversational'
  | 'learning'
  | 'exposure';

export const levelLabels: Record<Level, string> = {
  native: 'Native speaker',
  building: 'Building with',
  working: 'Working knowledge',
  conversational: 'Conversational',
  learning: 'Learning now',
  exposure: 'Professional exposure',
};

export const skillGroups: {
  title: string;
  note: string;
  items: { name: string; level: Level; detail: string }[];
}[] = [
  {
    title: 'AI data & evaluation',
    note: 'The work I do currently, against written rubrics and volume targets.',
    items: [
      {
        name: 'Data annotation & labelling',
        level: 'building',
        detail: 'Text and audio labelling for multilingual AI training projects, kept consistent across large batches.',
      },
      {
        name: 'AI response evaluation',
        level: 'building',
        detail: 'Pairwise comparison of AI answers against rubrics; factual errors, inconsistencies and instruction failures.',
      },
      {
        name: 'Audio data collection',
        level: 'building',
        detail: 'Recorded English and Arabic speech data to strict recording and quality specifications.',
      },
      {
        name: 'Quality assurance',
        level: 'working',
        detail: 'Checked completed work before submission and corrected errors before delivery.',
      },
      {
        name: 'Guideline & rubric adherence',
        level: 'working',
        detail: 'Applied written specifications consistently across batches and flagged ambiguous cases.',
      },
    ],
  },
  {
    title: 'Languages & translation',
    note: 'Confirmed levels from the CV, including the formal Hausa assessment.',
    items: [
      {
        name: 'Hausa',
        level: 'native',
        detail: 'Native speaker (C2); passed a formal Hausa-language proficiency assessment.',
      },
      {
        name: 'English',
        level: 'working',
        detail: 'Professional working proficiency (B2); reads, writes and communicates clearly in a work context.',
      },
      {
        name: 'Arabic',
        level: 'conversational',
        detail: 'Understands and speaks conversationally; recorded Arabic audio for speech-model training.',
      },
      {
        name: 'Hausa–English transcription',
        level: 'working',
        detail: 'Transcription, translation and proofreading across the two languages.',
      },
    ],
  },
  {
    title: 'Programming & runtime',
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
        name: 'Remote delivery',
        level: 'working',
        detail: 'Independent work to targets and deadlines across time zones.',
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
  'Rubric & guideline adherence',
  'Data quality checks',
  'Bilingual annotation',
  'Analytical reasoning',
  'Attention to detail',
  'Independent remote delivery',
  'Clear written communication',
  'Deadline discipline',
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
      'Jabir is a personal project exploring what a trustworthy AI assistant looks like when it touches real platforms. The design treats research as read-only by default and makes every external action an explicit, visible decision. Experience evaluating AI responses and applying rubrics feeds directly into how I think about its safeguards. It is under active development — not a finished commercial product.',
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
    body: 'How systems reason, use tools and stay under human control. Evaluating their answers is part of the day job.',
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
    title: 'Languages & current affairs',
    body: 'Hausa, English and Arabic in use — plus how technology, resources and power shape the world.',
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
    items: ['B.Sc. Physics — 300 level', 'AI agent design and tool use', 'Web fundamentals'],
  },
  {
    title: 'Building now',
    items: ['Jabir Social Research', 'This website', 'Small Python and Node.js tools'],
  },
  {
    title: 'Exploring next',
    items: ['Data analysis with Python', 'Systems-level programming', 'Cybersecurity lab practice'],
  },
] as const;

/* ------------------------------------------------------------------ */
/* Contact                                                             */
/* ------------------------------------------------------------------ */

export const contact = {
  intro:
    'Email is the quickest route; GitHub works too. I am based in Kaduna State and available for remote work across time zones.',
  openTo: [
    'Remote AI data annotation, evaluation and QA contracts',
    'Hausa–English language, transcription and proofreading work',
    'Research collaborations and student opportunities',
    'Conversations about AI, physics, security or philosophy',
    'Feedback on a project — especially the parts that do not work',
    'Developer-platform reviews and formal enquiries',
  ],
  note: `Phone is listed because it appears on the CV; email is preferred for written enquiries. Availability: ${site.availability}. Based in ${site.location} (${site.timeZone}), fully remote. ${site.workAuthorisation}.`,
} as const;

export const cv = {
  profile:
    'AI training data contributor with seven months of remote contract experience across multilingual annotation, AI response evaluation, audio data collection and quality assurance. Native Hausa speaker with professional English and a B.Sc. Physics background that supports structured, evidence-based reasoning and precise application of detailed specifications. Works independently to high-volume targets, applies written rubrics consistently across large batches, and identifies errors before delivery rather than after.',
  updated: 'November 2026',
} as const;
