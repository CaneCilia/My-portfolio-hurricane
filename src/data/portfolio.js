/*
 * Single source of truth for the terminal's knowledge base.
 *
 * Everything here mirrors what the page actually renders. The terminal used to
 * carry its own hand-written copy, which had drifted into placeholder text
 * (wrong college, wrong CGPA, invented projects and employers, example.com
 * contacts) — so both the CLI commands and the RAG context fed to Gemini were
 * answering from fiction. Keep this file in step with the components when the
 * portfolio changes.
 */

const PROFILE = {
  name: 'Kanishkar R',
  headline: 'Artificial Intelligence & Machine Learning engineering student',
  summary:
    "Kanishkar R is an Artificial Intelligence & Machine Learning engineering student who turns ideas into practical software. His focus is Agentic AI, LLMs, RAG pipelines and intelligent automation — building AI systems that reason, plan and assist users. He also builds Android and full-stack applications, and enjoys PC building and computer hardware.",
  approach:
    'Analyses a problem from several angles before implementing, and values preparation, continuous improvement and learning through experimentation.',
  vision:
    'To become a skilled AI and Software Engineer contributing to intelligent products that create real-world impact.',
  location: 'Salem, Tamil Nadu, India',
  metrics: ['10+ projects completed', '3+ developer programs', '5+ certifications'],
};

const CONTACT = {
  email: 'kanew.gdg@gmail.com',
  phone: '+91 70109 99821',
  location: 'Salem, Tamil Nadu, India',
  github: 'https://github.com/CaneCilia',
  linkedin: 'https://www.linkedin.com/in/kanishkar42/',
};

const EDUCATION = [
  {
    degree: 'B.E Artificial Intelligence and Machine Learning',
    institution: 'Sona College of Technology, Salem',
    duration: '2022 - 2026',
    grade: 'CGPA: 8.05 / 10',
    notes:
      'Specialised in AI, automation and advanced software architectures. Active organiser in the Computer Science Association.',
  },
  {
    degree: 'Diploma in Computer Engineering',
    institution: 'CSI Polytechnic College, Salem',
    duration: '2020 - 2023',
    grade: 'CGPA: 9.0 / 10',
    notes: 'Core grounding in data structures, database systems and software engineering practice.',
  },
];

const INTERNSHIPS = [
  {
    role: 'AI Engineer Intern',
    company: 'Space Marvel AI',
    duration: 'Oct 2025 - Mar 2026',
    tech: ['Python', 'LLMs', 'AI Agents', 'Generative AI', 'Machine Learning'],
    detail:
      'Developed AI-powered agents for intelligent automation and task execution, implemented modern AI technologies end to end, and collaborated on AI system development and model integration.',
  },
  {
    role: 'Android Developer Intern',
    company: 'Weefy',
    duration: 'Jan 2025 - Mar 2025',
    tech: ['Android', 'Java', 'Kotlin', 'Firebase', 'SQLite'],
    detail:
      'Built Android applications for entrepreneurs and small businesses, working with the product manager on interactive software and user-facing features.',
  },
  {
    role: 'Project Intern',
    company: 'Centre for Health Research and Innovation',
    duration: 'Jul 2024 - Jan 2025',
    tech: ['Java', 'Python', 'SQL', 'Android', 'Healthcare Software'],
    detail:
      'Developed healthcare software for research projects, supporting ophthalmology and laboratory management solutions alongside researchers.',
  },
];

const { allProjects } = require('./projects');
const PROJECTS = allProjects.map(({ title, category, technologies, desc }) => ({
  title, domain: category, tech: technologies, detail: desc,
}));

const PUBLICATIONS = [
  {
    title: 'AI-Powered Flight Assistant for NORDO Aviation',
    venue: "ICCISS'26 – Computational Intelligence, Security and Systems",
    organizer: 'Department of CSE, Sona College of Technology',
    date: 'March 2026',
    status: 'Presented',
    detail:
      'An Agentic AI flight assistant giving pilots real-time emergency decision support during communication-loss scenarios, with a RAG pipeline over flight manuals and an adaptive agentic UI.',
  },
  {
    title: 'Cost-Efficient Transformer-Based Demand Forecasting for Retail SMEs',
    venue: 'ICMMCISD 2026 – Mathematical Modelling & Computational Intelligence',
    organizer: 'Vellore Institute of Technology (VIT) & University of Queensland',
    date: 'June 2026',
    status: 'Presented',
    detail:
      'A lightweight transformer framework for demand forecasting and inventory replenishment in small-to-medium retail, achieving a 14% forecasting error reduction with low-parameter local deployment.',
  },
];

const CERTIFICATIONS = [
  { name: 'Oracle Cloud Infrastructure AI Foundations Associate', org: 'Oracle', date: 'Oct 2025' },
  { name: 'Machine Learning Operations (MLOps) for Generative AI', org: 'Google', date: 'Jul 2025' },
  { name: 'Use Machine Learning APIs on Google Cloud', org: 'Google', date: 'Jun 2025' },
  { name: 'Principles of Generative AI', org: 'Infosys Springboard', date: 'Jun 2025' },
  { name: 'MongoDB Basics for Students', org: 'MongoDB', date: 'Jun 2025' },
  { name: 'AWS APAC - Solutions Architecture Job Simulation', org: 'Forage', date: 'Jun 2025' },
  { name: 'Networking Basics', org: 'Cisco', date: 'Feb 2025' },
  { name: 'Data Analytics Essentials', org: 'Cisco', date: 'Feb 2025' },
  { name: 'Git Training - Version Controller', org: 'Simplilearn', date: 'Mar 2025' },
  { name: 'UiPath Automation Explorer Training', org: 'UiPath', date: 'Oct 2024' },
];

const SKILLS = [
  {
    id: 'ai',
    group: 'Applied AI',
    items: ['Python', 'AI Agents', 'RAG', 'LangGraph', 'LangChain', 'Gemini'],
    headline: 'Finding the right context',
    description: 'I build assistants that look up relevant material before answering a question. In my aviation prototype, that means retrieving a checklist from flight manuals.',
    examples: [
      ['nordo', 'Retrieving checklists for a simulated loss of radio contact'],
      ['copyright-chatbot', 'Exploring copyright questions about YouTube videos'],
    ],
  },
  {
    id: 'ml',
    group: 'Machine learning',
    items: ['TensorFlow', 'PyTorch', 'OpenCV', 'Pandas', 'YOLOv5'],
    headline: 'Working with images and sensor data',
    description: 'I use models to spot patterns in engine readings and to describe images. For image captioning, I paired an object detector with a sequence model that generates a sentence.',
    examples: [
      ['image-captioning', 'Turning detected objects into image captions'],
      ['predictive-maintenance', 'Identifying potential engine faults'],
    ],
  },
  {
    id: 'apps',
    group: 'Web & mobile',
    items: ['React', 'React Native', 'TypeScript', 'Flutter', 'Expo', 'Android Studio', 'Java'],
    headline: 'Building for everyday routines',
    description: 'I design mobile apps around a task someone repeats. In DayFrame, the daily action is taking one photo. In ElevenExpense, it’s logging a purchase, even without a connection.',
    examples: [
      ['dayframe', 'Keeping a daily photo journal'],
      ['eleven-expense', 'Recording expenses offline'],
    ],
  },
  {
    id: 'services',
    group: 'APIs & databases',
    items: ['REST APIs', 'FastAPI', 'Node.js', 'Express', 'MongoDB', 'SQLite', 'Firebase'],
    headline: 'Deciding where data belongs',
    description: 'I use a shared backend when a team needs to review feedback together. For a personal journal, local storage lets people search captions without sending them to a server.',
    examples: [
      ['meeting-quality', 'Collecting and reviewing meeting feedback'],
      ['dayframe', 'Searching captions on the device with SQLite FTS5'],
    ],
  },
  {
    id: 'systems',
    group: 'Programming & hardware',
    items: ['C', 'Java', 'Python', 'Data Structures & Algorithms', 'Embedded Systems', 'Arduino'],
    headline: 'From sensor inputs to software',
    description: 'I’ve worked with Arduino prototypes, sensor calibration and interrupts. In Python, I use those same skills in handling inputs and checking data quality before a model runs.',
    examples: [
      ['predictive-maintenance', 'Preparing vehicle data for prediction'],
      ['landone', 'Combining soil images with growing conditions'],
    ],
  },
  {
    id: 'delivery',
    group: 'Cloud & delivery',
    items: ['Google Cloud', 'AWS', 'Git & GitHub', 'CI/CD', 'Debugging & QA', 'Vercel'],
    headline: 'Checking changes before release',
    description: 'I use feature branches and pull requests to review changes. For this portfolio, I check the production build, test the navigation and inspect the preview at phone and desktop widths.',
    examples: [],
  },
];

const EVENTS = [
  {
    title: "Appathon '25",
    role: 'Event Organizer',
    date: 'April 2025',
    scale: '100+ participants',
  },
  {
    title: 'Google Developer Groups - Build with AI',
    role: 'Event Organizer',
    date: 'March 11, 2025',
    scale: '80+ participants',
  },
];

/* ---------------------------------------------------------------------------
 * Formatters — the CLI output and the RAG context are both derived from the
 * data above, so they can never disagree with each other or with the page.
 * ------------------------------------------------------------------------- */

const bullet = (lines) => lines.map((l) => `  ${l}`).join('\n');

const format = {
  about: () =>
    `${PROFILE.name} — ${PROFILE.headline}\n\n${PROFILE.summary}\n\nHow he works: ${PROFILE.approach}\nGoal: ${PROFILE.vision}\nBased in ${PROFILE.location}.`,

  skills: () =>
    'Technical Stack:\n' +
    SKILLS.map((s) => `\n${s.group}:\n${bullet(s.items.map((i) => `- ${i}`))}`).join(''),

  projects: () =>
    'Projects:\n' +
    PROJECTS.map(
      (p, i) =>
        `\n${i + 1}. ${p.title}  [${p.domain}]\n${bullet([p.detail, `Stack: ${p.tech.join(', ')}`])}`
    ).join(''),

  internships: () =>
    'Experience:\n' +
    INTERNSHIPS.map(
      (j) => `\n- ${j.role} @ ${j.company}  (${j.duration})\n${bullet([j.detail, `Stack: ${j.tech.join(', ')}`])}`
    ).join(''),

  education: () =>
    'Education:\n' +
    EDUCATION.map((e) => `\n- ${e.degree}\n${bullet([`${e.institution}  (${e.duration})`, e.grade, e.notes])}`).join(''),

  publications: () =>
    'Research & Publications:\n' +
    PUBLICATIONS.map(
      (p) => `\n- "${p.title}"\n${bullet([`${p.venue}`, `${p.organizer} · ${p.date} · ${p.status}`, p.detail])}`
    ).join(''),

  certifications: () =>
    `Certifications (${CERTIFICATIONS.length}):\n` +
    bullet(CERTIFICATIONS.map((c) => `- ${c.name} — ${c.org} (${c.date})`)),

  events: () =>
    'Events Organised:\n' + bullet(EVENTS.map((e) => `- ${e.title} — ${e.role}, ${e.date} (${e.scale})`)),

  contact: () =>
    'Contact:\n' +
    bullet([
      `- Email:    ${CONTACT.email}`,
      `- Phone:    ${CONTACT.phone}`,
      `- Location: ${CONTACT.location}`,
      `- GitHub:   ${CONTACT.github}`,
      `- LinkedIn: ${CONTACT.linkedin}`,
    ]),
};

/*
 * Retrieval documents. `section` is the anchor id on the page, so a strong
 * match can also scroll the user to the relevant part of the portfolio.
 */
const PORTFOLIO_DB = [
  {
    id: 'about',
    section: 'about',
    title: `About ${PROFILE.name}`,
    keywords: 'who is kanishkar bio profile summary introduction himself yourself background interests hobbies pc building',
    content: format.about(),
  },
  {
    id: 'skills',
    section: 'skills',
    title: 'Technical Skills & Stack',
    keywords: 'skills stack technologies languages frameworks tools python java flutter android langchain rag aws gcp mongodb git',
    content: format.skills(),
  },
  {
    id: 'projects',
    section: 'projects',
    title: 'Projects',
    keywords: 'projects work built portfolio ' + PROJECTS.map(p => p.title.toLowerCase()).join(' '),
    content: format.projects(),
  },
  {
    id: 'internships',
    section: 'internships',
    title: 'Work Experience & Internships',
    keywords:
      'intern interned interning internship internships experience job work worked employment company employer space marvel weefy chri healthcare android engineer',
    content: format.internships(),
  },
  {
    id: 'education',
    section: 'education',
    title: 'Education & Academics',
    keywords:
      'education college university degree school study studies studied studying graduate cgpa gpa grade marks sona salem diploma polytechnic',
    content: format.education(),
  },
  {
    id: 'publications',
    section: 'publications',
    title: 'Research & Publications',
    keywords:
      'research publication publications paper papers conference journal publish published iccis icmmcisd transformer forecasting nordo',
    content: format.publications(),
  },
  {
    id: 'certifications',
    section: 'certifications',
    title: 'Certifications & Credentials',
    keywords:
      'certification certifications certificate certified credential credentials course courses oracle google cisco mongodb aws forage uipath simplilearn infosys',
    content: format.certifications(),
  },
  {
    id: 'events',
    section: 'events',
    title: 'Events & Community',
    keywords: 'event organizer organised community appathon google developer groups gdg build with ai volunteer leadership',
    content: format.events(),
  },
  {
    id: 'contact',
    section: 'contact',
    title: 'Contact Details & Social Profiles',
    keywords: 'contact email phone reach hire mail gmail number linkedin github location address where based',
    content: format.contact(),
  },
];

/* The full portfolio, for grounding the LLM on cross-section questions. */
const FULL_CONTEXT = PORTFOLIO_DB.map((d) => `[${d.title}]\n${d.content}`).join('\n\n');

module.exports = {
  PROFILE, CONTACT, EDUCATION, INTERNSHIPS, PROJECTS, PUBLICATIONS,
  CERTIFICATIONS, SKILLS, EVENTS, format, PORTFOLIO_DB, FULL_CONTEXT,
};
