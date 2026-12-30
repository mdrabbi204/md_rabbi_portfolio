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
  headline: 'I build software that has to get the numbers right.',
  intro:
    'Regulatory reporting, approval workflows and financial data processing for banks, built with PHP, Laravel, CodeIgniter and SQL Server.',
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
  { value: '3+ years', label: 'building banking and enterprise software' },
  { value: 'systems', label: 'professional systems supported or built' },
  { value: 'repos', label: 'public projects with source code' },
  { value: '1 paper', label: 'published with IEEE, on blockchain loan approval' },
];

/** The hero console: one report followed from database to regulator. */
export const pipeline = [
  {
    id: 'query',
    label: 'Query',
    file: 'unreported.sql',
    lang: 'sql',
    note: 'Pull every transaction in the period that has not been reported yet.',
    code: `SELECT t.txn_id, t.amount, t.currency,
       c.country_code
FROM   dbo.fx_transactions AS t
JOIN   dbo.customers AS c
  ON   c.id = t.customer_id
WHERE  t.value_date BETWEEN @from AND @to
  AND  t.reported_at IS NULL
ORDER BY t.value_date;`,
  },
  {
    id: 'validate',
    label: 'Validate',
    file: 'ReportBuilder.php',
    lang: 'php',
    note: 'Check each row against the rules. Problems are flagged, never dropped.',
    code: `foreach ($rows as $row) {
    $errors = $this->rules->check($row);

    if ($errors !== []) {
        $report->flag($row->txn_id, $errors);
        continue;
    }

    $report->accept($row);
}`,
  },
  {
    id: 'approve',
    label: 'Approve',
    file: 'ApprovalService.php',
    lang: 'php',
    note: 'A second person signs off, and the audit trail records who and when.',
    code: `if ($checker->id === $report->maker_id) {
    throw new SamePersonException();
}

$report->approveBy($checker);

$this->audit->record(
    'report.approved', $report, $checker
);`,
  },
  {
    id: 'export',
    label: 'Export',
    file: 'return.xml',
    lang: 'xml',
    note: 'Write the file in the exact format the regulator accepts.',
    code: `<return type="FX" period="2026-11">
  <transaction id="TX-10482">
    <amount currency="USD">12500.00</amount>
    <country>SG</country>
    <status>accepted</status>
  </transaction>
  <summary accepted="1" flagged="0" />
</return>`,
  },
];

export const about = {
  lead:
    'In banking software, a report that is almost right is wrong. That shapes how I work: understand the rule first, validate every row, and leave a trail someone else can follow.',
  story: [
    'I am a software engineer in Dhaka. Since June 2023 I have worked on systems banks use to report foreign exchange, credit, investment and anti-money-laundering data to Bangladesh Bank. I started as an Assistant Programmer and moved up to Associate Programmer in January 2026.',
    'Most of my day is PHP and SQL Server: new modules, slow queries, production issues and the UAT rounds in between. I am comfortable in modern frameworks and in older code that still has to run tomorrow morning.',
    'Outside work I build full applications to go deeper, including a Laravel and React planner and a CodeIgniter API with a full end-to-end test suite. I want to keep building reliable business systems, reporting platforms and modern web applications.',
  ],
  principles: [
    { title: 'Learn the rule before the code', text: 'I start with the business requirement, the data and the edge cases, and only then design the schema and workflow.' },
    { title: 'Make every change traceable', text: 'Maker and checker roles, permissions and audit logs belong in the design from the start.' },
    { title: 'Leave it easier to maintain', text: 'Clear structure, tested modules and documentation, whether the code is new or ten years old.' },
  ],
};

/** `core` marks the main stack. `personal` marks skills used in personal projects. */
export const skills = [
  { title: 'Languages', core: ['PHP', 'T-SQL', 'JavaScript'], items: ['HTML5', 'CSS3'], personal: ['TypeScript', 'Kotlin'] },
  { title: 'Backend', core: ['CodeIgniter 3', 'Laravel', 'REST APIs'], items: ['MVC', 'Authentication', 'Role-based access', 'Batch processing'], personal: ['JWT'] },
  { title: 'Databases', core: ['Microsoft SQL Server'], items: ['Query optimization', 'Stored procedures', 'Indexing', 'Database design', 'MySQL'], personal: ['Firestore'] },
  { title: 'Frontend', core: ['jQuery'], items: ['AJAX', 'Bootstrap', 'Tailwind CSS', 'Responsive design'], personal: ['React', 'Vite', 'Jetpack Compose'] },
  { title: 'Reporting and data', core: ['PhpSpreadsheet'], items: ['Excel import and export', 'CSV', 'XML', 'PDF reports', 'Data validation'], personal: ['Recharts'] },
  { title: 'Delivery and tools', core: ['Git'], items: ['SVN', 'Unit testing', 'Functional testing', 'UAT support', 'Production deployment', 'Technical documentation'], personal: ['Composer', 'Vercel'] },
];

/** Large cards. `system` opens a professional system; `repo` links to source code. */
export const featured = [
  {
    preview: 'fx',
    system: 'fx-return',
    title: 'FX Return Reporting',
    text: 'Automates the foreign exchange returns banks submit to Bangladesh Bank. Every schedule, statement, text file and XML file comes from one place.',
    role: 'Product support and new modules',
    tags: ['PHP', 'CodeIgniter', 'SQL Server', 'XML'],
  },
  {
    preview: 'goaml',
    system: 'goaml-middleware',
    title: 'goAML Middleware',
    text: 'Connects a core banking system to the goAML portal. It maps transactions to the regulator’s codes and generates currency transaction reports.',
    role: 'Product support and new modules',
    tags: ['PHP', 'SQL Server', 'XML', 'AML compliance'],
  },
];

export const repos = [
  {
    preview: 'api',
    name: 'ci3-jwt-rest-api',
    title: 'Employee Manager API',
    text: 'A CodeIgniter 3 web app and JSON API with careful authentication: short-lived tokens, refresh rotation and rules checked on every record.',
    features: ['Reusing an old refresh token revokes the whole token family', 'Admin, manager and viewer roles with record ownership', '109 end-to-end checks over HTTP and the database'],
    tags: ['PHP', 'CodeIgniter 3', 'JWT', 'MySQL'],
    language: 'PHP',
  },
  {
    preview: 'planner',
    name: 'life_balance',
    title: 'LifeBalance',
    text: 'A daily planner built around prayer times, which are calculated from your coordinates. The schedule moves and splits around them.',
    features: ['Laravel API with a React and TypeScript frontend', 'Scoring, streaks and reports with CSV and PDF export', '21 backend tests with 189 assertions'],
    tags: ['Laravel', 'React', 'TypeScript', 'MySQL'],
    language: 'TypeScript',
  },
  {
    preview: 'phone',
    name: 'hospital_findings_app',
    title: 'MedCare BD',
    text: 'An Android app for finding hospitals, doctors and diagnostic centers in Dhaka, with test comparison and emergency contacts.',
    features: ['Jetpack Compose interface with a Room database', 'Firebase sign-in and Firestore security rules', 'Google Maps and location support'],
    tags: ['Kotlin', 'Jetpack Compose', 'Room', 'Firebase'],
    language: 'Kotlin',
  },
];

/** Shown in the GitHub list next to `repos`. */
export const otherRepos = [
  { name: 'md_rabbi_portfolio', text: 'This website. Static HTML, CSS and JavaScript with no runtime dependencies.', language: 'JavaScript' },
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
        'Develop, test and maintain banking applications with senior developers and technical leads',
        'Implement features, enhancements and fixes based on business and regulatory requirements',
        'Write and optimize SQL Server queries for financial data processing and reporting',
        'Investigate and resolve production and UAT issues',
        'Take part in code reviews and maintain technical documentation',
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
        'Prepared test data and supported functional testing',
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

export const workflow = [
  { title: 'Version control', text: 'Git for personal work, Git and SVN at work' },
  { title: 'Local setup', text: 'WAMP, Composer, Node.js and npm' },
  { title: 'Testing', text: 'End-to-end and feature tests against a real database' },
  { title: 'Interests', text: 'API security, SQL performance and reporting pipelines' },
];
