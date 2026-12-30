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
  headline: 'Software engineer for banking and enterprise applications',
  intro: 'I build regulatory reporting, approval workflows and financial data processing with PHP, Laravel, CodeIgniter and SQL Server.',
  photo: { src: 'assets/images/md-rabbi.webp', width: 800, height: 1029 },
};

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
  { value: 'repos', label: 'public projects with source code' },
  { value: '1 paper', label: 'published with IEEE' },
];

export const about = {
  lead: 'In banking software, a report that is almost right is wrong.',
  story: [
    'Since June 2023 I have worked on systems banks use to report foreign exchange, credit, investment and anti-money-laundering data to Bangladesh Bank. Most of my day is PHP and SQL Server: new modules, slow queries, production issues and UAT.',
    'I want to keep building reliable business systems, reporting platforms and modern web applications.',
  ],
  principles: [
    { icon: 'search', title: 'Learn the rule before the code', text: 'Start with the requirement, the data and the edge cases.' },
    { icon: 'shield', title: 'Make every change traceable', text: 'Design in maker and checker roles, permissions and audit logs.' },
    { icon: 'layers', title: 'Leave it easier to maintain', text: 'Clear structure, tested modules and documentation.' },
  ],
};

/** `core` marks the main stack. `personal` marks skills used in personal projects. */
export const skills = [
  { icon: 'code', title: 'Languages', core: ['PHP', 'T-SQL', 'JavaScript'], items: ['HTML5', 'CSS3'], personal: ['TypeScript', 'Kotlin'] },
  { icon: 'server', title: 'Backend', core: ['CodeIgniter 3', 'Laravel', 'REST APIs'], items: ['MVC', 'Authentication', 'Role-based access', 'Batch processing'], personal: ['JWT'] },
  { icon: 'database', title: 'Databases', core: ['Microsoft SQL Server'], items: ['Query optimization', 'Stored procedures', 'Indexing', 'Database design', 'MySQL'], personal: ['Firestore'] },
  { icon: 'window', title: 'Frontend', core: ['jQuery'], items: ['AJAX', 'Bootstrap', 'Tailwind CSS', 'Responsive design'], personal: ['React', 'Vite', 'Jetpack Compose'] },
  { icon: 'table', title: 'Reporting and data', core: ['PhpSpreadsheet'], items: ['Excel import and export', 'CSV', 'XML', 'PDF reports', 'Data validation'], personal: ['Recharts'] },
  { icon: 'branch', title: 'Delivery and tools', core: ['Git'], items: ['SVN', 'Unit testing', 'Functional testing', 'UAT support', 'Production deployment', 'Technical documentation'], personal: ['Composer', 'Vercel'] },
];

/** Professional work, shown first. `system` opens an entry in systems.mjs. */
export const featured = [
  {
    cover: 'fx',
    system: 'fx-return',
    title: 'FX Return Reporting',
    text: 'Produces the foreign exchange returns banks submit to Bangladesh Bank, from schedules and statements to text and XML files.',
    tags: ['PHP', 'CodeIgniter', 'SQL Server', 'XML'],
  },
  {
    cover: 'goaml',
    system: 'goaml-middleware',
    title: 'goAML Middleware',
    text: 'Connects a core banking system to the goAML portal and generates currency transaction reports from its data.',
    tags: ['PHP', 'SQL Server', 'XML', 'AML compliance'],
  },
];

/** Public projects. `name` is the GitHub repository. */
export const repos = [
  {
    name: 'life_balance',
    title: 'LifeBalance',
    text: 'A daily planner that arranges work, study and fitness around calculated prayer times. Backed by 21 tests.',
    image: { src: 'assets/images/lifebalance.webp', width: 1120, height: 700, alt: 'LifeBalance weekly calendar, with activities arranged around prayer times.' },
    tags: ['Laravel', 'React', 'TypeScript', 'MySQL'],
  },
  {
    name: 'ci3-jwt-rest-api',
    title: 'Employee Manager API',
    text: 'A web app and JSON API with rotating tokens, three user roles and 109 end-to-end checks.',
    image: { src: 'assets/images/employee-manager.webp', width: 1120, height: 700, alt: 'Employee Manager list page with search, status filter and employee records.' },
    tags: ['PHP', 'CodeIgniter 3', 'JWT', 'MySQL'],
  },
  {
    name: 'hospital_findings_app',
    title: 'MedCare BD',
    text: 'An Android app for finding hospitals, doctors and diagnostic centers in Dhaka.',
    image: { src: 'assets/images/medcare.webp', width: 1120, height: 625, alt: 'Artwork from the MedCare BD app: a hospital in front of a city skyline.' },
    tags: ['Kotlin', 'Jetpack Compose', 'Firebase'],
  },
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
