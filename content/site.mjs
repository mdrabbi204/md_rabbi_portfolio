/**
 * All portfolio content except the professional systems (see systems.mjs).
 * After editing, run `node tools/build.mjs` to regenerate index.html.
 */

export const site = {
  url: 'https://mdrabbiportfolio.vercel.app',
  title: 'Md. Rabbi | Software Engineer, Banking & Enterprise Applications',
  description:
    'Md. Rabbi is a software engineer in Dhaka, Bangladesh, building banking and regulatory reporting systems with PHP, Laravel, CodeIgniter and SQL Server.',
  resume: 'assets/documents/resume.pdf',
};

export const profile = {
  name: 'Md. Rabbi',
  role: 'Software Engineer',
  location: 'Dhaka, Bangladesh',
  status: 'Available for projects',
  /** One entry per line on large screens. */
  headline: ['Turning complex problems', 'into elegant software.'],
  intro: 'I build regulatory reporting, approval workflows and financial data processing for banks, with PHP, Laravel, CodeIgniter and SQL Server.',
  photo: { src: 'assets/images/md-rabbi.webp', width: 800, height: 1029 },
};

/** Labels under the hero animation, from left to right. */
export const stream = ['Raw transactions', 'Validation', 'Report-ready data'];

export const contact = {
  email: 'md.rabbi.web@gmail.com',
  /**
   * Leave empty to open the visitor's email app with the message filled in.
   * Set to '/api/contact' once the email service is configured (see README).
   */
  endpoint: '',
};

export const links = {
  github: { label: 'GitHub', url: 'https://github.com/mdrabbi204', handle: 'mdrabbi204' },
  linkedin: { label: 'LinkedIn', url: 'https://www.linkedin.com/in/rabbi204/', handle: 'in/rabbi204' },
  whatsapp: { label: 'WhatsApp', url: 'https://wa.me/8801910597276', handle: '+880 1910-597276' },
};

/** `value: 'systems'` and `'repos'` are counted from the content at build time. */
export const facts = [
  { value: '3+ years', label: 'building enterprise software' },
  { value: 'systems', label: 'systems supported or built' },
  { value: 'repos', label: 'public repositories on GitHub' },
  { value: '1 paper', label: 'published with IEEE' },
];

export const about = {
  lead: 'In banking software, a report that is almost right is wrong. So I learn the rule first, validate every row, and leave a trail someone else can follow.',
  story: [
    'I am a software engineer in Dhaka. Since June 2023 I have worked on systems banks use to report foreign exchange, credit, investment and anti-money-laundering data to Bangladesh Bank. I started as an Assistant Programmer and became an Associate Programmer in January 2026.',
    'Most of my day is PHP and SQL Server: new modules, slow queries, production issues and UAT. Outside work I build complete applications to go deeper, from a Laravel and React planner to an API with its own end-to-end test suite.',
  ],
  principles: [
    { title: 'Learn the rule before the code', text: 'Start with the requirement, the data and the edge cases.' },
    { title: 'Make every change traceable', text: 'Design in maker and checker roles, permissions and audit logs.' },
    { title: 'Leave it easier to maintain', text: 'Clear structure, tested modules and documentation.' },
  ],
};

/**
 * `icon` is a key in tools/tech-icons.mjs or a symbol in tools/html.mjs.
 * `used` lists where a skill is used: ids from `projects` below, or 'work' for the day job.
 * `core` marks the main stack.
 */
export const skills = [
  {
    title: 'Languages',
    items: [
      { name: 'PHP', icon: 'php', core: true, used: ['work', 'fx', 'goaml', 'api', 'lifebalance'] },
      { name: 'T-SQL', icon: 'database', core: true, used: ['work', 'fx', 'goaml'] },
      { name: 'JavaScript', icon: 'javascript', core: true, used: ['work'] },
      { name: 'TypeScript', icon: 'typescript', used: ['lifebalance'] },
      { name: 'Kotlin', icon: 'kotlin', used: ['medcare'] },
      { name: 'HTML5', icon: 'html5', used: ['work', 'lifebalance', 'api'] },
      { name: 'CSS3', icon: 'css', used: ['work', 'lifebalance', 'api'] },
    ],
  },
  {
    title: 'Backend and frameworks',
    items: [
      { name: 'CodeIgniter 3', icon: 'codeigniter', core: true, used: ['work', 'fx', 'api'] },
      { name: 'Laravel', icon: 'laravel', core: true, used: ['work', 'lifebalance'] },
      { name: 'REST APIs', icon: 'server', core: true, used: ['work', 'api', 'lifebalance'] },
      { name: 'JWT', icon: 'shield', used: ['api'] },
      { name: 'Role-based access', icon: 'shield', used: ['work', 'api'] },
      { name: 'Batch processing', icon: 'layers', used: ['work'] },
    ],
  },
  {
    title: 'Frontend',
    items: [
      { name: 'jQuery', icon: 'jquery', core: true, used: ['work'] },
      { name: 'Bootstrap', icon: 'bootstrap', used: ['work', 'api'] },
      { name: 'Tailwind CSS', icon: 'tailwindcss', used: ['work', 'lifebalance'] },
      { name: 'React', icon: 'react', used: ['lifebalance'] },
      { name: 'Vite', icon: 'vite', used: ['lifebalance'] },
      { name: 'Jetpack Compose', icon: 'jetpackcompose', used: ['medcare'] },
    ],
  },
  {
    title: 'Databases',
    items: [
      { name: 'SQL Server', icon: 'database', core: true, used: ['work', 'fx', 'goaml'] },
      { name: 'MySQL', icon: 'database', used: ['work', 'api', 'lifebalance'] },
      { name: 'Firestore', icon: 'firebase', used: ['medcare'] },
      { name: 'Query optimization', icon: 'search', used: ['work'] },
      { name: 'Stored procedures', icon: 'code', used: ['work'] },
    ],
  },
  {
    title: 'Reporting and data',
    items: [
      { name: 'PhpSpreadsheet', icon: 'table', core: true, used: ['work'] },
      { name: 'XML', icon: 'code', used: ['work', 'fx', 'goaml'] },
      { name: 'PDF and CSV reports', icon: 'table', used: ['work', 'lifebalance'] },
      { name: 'Data validation', icon: 'check', used: ['work', 'goaml'] },
    ],
  },
  {
    title: 'Tools and delivery',
    items: [
      { name: 'Git', icon: 'git', core: true, used: ['work', 'lifebalance', 'api', 'medcare'] },
      { name: 'SVN', icon: 'subversion', used: ['work'] },
      { name: 'Composer', icon: 'layers', used: ['lifebalance', 'api'] },
      { name: 'Vercel', icon: 'vercel', used: [] },
      { name: 'Production deployment', icon: 'server', used: ['work'] },
    ],
  },
];

/**
 * Showcase, in display order. `repo` links to GitHub, `system` opens an entry in systems.mjs.
 * `size` is 'full', 'wide' or 'narrow'. Use `screens`, `image` or `cover` for the visual.
 */
export const projects = [
  {
    id: 'lifebalance',
    size: 'full',
    kind: 'Personal project',
    title: 'LifeBalance',
    text: 'A daily planner that arranges work, study and fitness around prayer times calculated from your coordinates.',
    features: ['Activities move or split when a prayer time falls inside them', 'Scores, streaks and reports, with CSV and PDF export', 'Laravel API and React frontend, with 21 backend tests'],
    tags: ['Laravel', 'React', 'TypeScript', 'MySQL'],
    repo: 'life_balance',
    screens: [
      { id: 'calendar', label: 'Calendar', src: 'assets/images/lifebalance-calendar.webp', alt: 'Week view with activities arranged around prayer times.' },
      { id: 'my-day', label: 'My Day', src: 'assets/images/lifebalance-my-day.webp', alt: 'Daily timeline listing the activities adjusted for prayer times.' },
      { id: 'reports', label: 'Reports', src: 'assets/images/lifebalance-reports.webp', alt: 'Thirty-day report with scores per area and a daily performance chart.' },
      { id: 'fitness', label: 'Fitness', src: 'assets/images/lifebalance-fitness.webp', alt: 'Running statistics with a weekly distance chart.' },
    ],
  },
  {
    id: 'fx',
    size: 'wide',
    kind: 'Banking',
    title: 'FX Return Reporting',
    text: 'Produces the foreign exchange returns banks submit to Bangladesh Bank, from schedules and statements to text and XML files.',
    tags: ['PHP', 'CodeIgniter', 'SQL Server', 'XML'],
    system: 'fx-return',
    cover: 'fx',
  },
  {
    id: 'goaml',
    size: 'narrow',
    kind: 'Banking',
    title: 'goAML Middleware',
    text: 'Connects a core banking system to the goAML portal and generates currency transaction reports.',
    tags: ['PHP', 'SQL Server', 'XML'],
    system: 'goaml-middleware',
    cover: 'goaml',
  },
  {
    id: 'medcare',
    size: 'narrow',
    kind: 'Personal project',
    title: 'MedCare BD',
    text: 'An Android app for finding hospitals, doctors and diagnostic centers in Dhaka, with emergency contacts.',
    tags: ['Kotlin', 'Jetpack Compose', 'Firebase'],
    repo: 'hospital_findings_app',
    image: { src: 'assets/images/medcare.webp', width: 1120, height: 625, alt: 'Artwork from the MedCare BD app: a hospital in front of a city skyline.' },
  },
  {
    id: 'api',
    size: 'wide',
    kind: 'Personal project',
    title: 'Employee Manager API',
    text: 'A web app and JSON API with rotating tokens and three user roles. Reusing an old token revokes the whole session family. 109 end-to-end checks cover it.',
    tags: ['PHP', 'CodeIgniter 3', 'JWT', 'MySQL'],
    repo: 'ci3-jwt-rest-api',
    image: { src: 'assets/images/employee-manager.webp', width: 1120, height: 700, alt: 'Employee list with search, status filter and employee records.' },
  },
];

/** GitHub list. Update dates and newer repositories are added in the browser. */
export const repos = [
  { name: 'life_balance', text: 'Laravel and React planner built around prayer times.', language: 'TypeScript' },
  { name: 'ci3-jwt-rest-api', text: 'CodeIgniter 3 app and API with rotating JWT sessions.', language: 'PHP' },
  { name: 'hospital_findings_app', text: 'Android app for hospitals, doctors and diagnostics.', language: 'Kotlin' },
  { name: 'md_rabbi_portfolio', text: 'This website, with no runtime dependencies.', language: 'JavaScript' },
];

export const experience = {
  company: 'MicroMac Techno Valley Ltd.',
  meta: 'Dhaka, Bangladesh. Full-time',
  roles: [
    {
      title: 'Associate Programmer',
      period: 'Jan 2026 to present',
      start: '2026-01',
      points: [
        'Develop, test and maintain banking applications',
        'Implement features, enhancements and fixes based on business and regulatory requirements',
        'Write and optimize SQL Server queries for financial data processing and reporting',
        'Investigate and resolve production and UAT issues',
      ],
    },
    {
      title: 'Assistant Programmer',
      period: 'Jun 2023 to Dec 2025',
      start: '2023-06',
      points: [
        'Supported features, fixes and enhancements using PHP, CodeIgniter and SQL Server',
        'Built report data processing and Excel export features with PhpSpreadsheet',
        'Carried out debugging, unit testing, defect reporting and routine maintenance',
      ],
    },
  ],
};

export const credentials = [
  { kind: 'Education', title: 'BSc in Computer Science and Engineering', text: 'Bangladesh University of Business and Technology (BUBT), 2017 to 2021. CGPA 3.60 out of 4.00.' },
  {
    kind: 'Publication',
    title: 'BLS: Bank Loan Sanction Using Blockchain Authenticity, Transparency and Reliability',
    text: 'IEEE, 2021.',
    link: { label: 'Read on IEEE Xplore', url: 'https://ieeexplore.ieee.org/document/9641104' },
  },
  { kind: 'Certification', title: 'Communication Masterclass by Tahsan Khan', text: '10 Minute School, January 2023. Credential ID 63c9596786c7c.' },
];
