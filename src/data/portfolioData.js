/**
 * ============================================================================
 * PERSONAL PORTFOLIO DATA — `src/data/portfolioData.js`
 * ============================================================================
 * Single source of truth for PROFILE, HERO_METRICS, ABOUT_CONTENT, PROJECTS,
 * SKILL_GROUPS, EXPERIENCE, and EDUCATION.
 * ============================================================================
 */

/**
 * 1. PERSONAL PROFILE & CONTACT DETAILS & HERO IMAGE
 */
export const PROFILE = {
  name: 'Ankit Bharti',
  role: 'Software Developer — DSA, Web Programming & SQL',
  location: 'India',
  timezone: 'IST (UTC+5:30)',
  availability: 'Open to Software Engineering Internships',
  email: 'ankitbharti612@gmail.com',
  githubUrl: 'https://github.com/AnkitBharti612',
  linkedinUrl: 'https://www.linkedin.com/in/ankit-bharti-589bb2354/',
  portfolioUrl: 'https://ankitbharti.dev',
  leetcodeUrl: 'https://leetcode.com',
  heroImage: './images/hero_studio_portrait_1796892007680.jpg',
  heroImageAlt: 'Ankit Bharti writing code and building software',
  heroImages: [
    {
      src: './images/hero_studio_portrait_1796892007680.jpg',
      alt: 'Ankit Bharti writing code and building software',
    },
  ],
  headline: 'Building efficient software with clean code, DSA, and web technologies.',
  subheadline:
    'Software developer specializing in Data Structures & Algorithms (C++, C, Java), full-stack web programming (React, Node.js, Python), and MySQL database systems.',
};

/**
 * 2. HERO KEY METRICS
 */
export const HERO_METRICS = [
  { label: 'DSA Coding Streak', value: '100+ Days' },
  { label: 'Software Projects', value: '5' },
  { label: 'Languages (C++, C, Java, Python, JS, SQL)', value: '6' },
  { label: 'Hackathon Sprint', value: 'SIH 2026' },
];

/**
 * 3. ABOUT BIO & ENGINEERING PRINCIPLES
 */
export const ABOUT_CONTENT = {
  lead: 'Software developer focused on algorithmic efficiency, clean backend architecture, and responsive web programming.',
  paragraphs: [
    'Working across Data Structures & Algorithms in C++, C, and Java alongside full-stack web development with React, Node.js, Express, Python, and MySQL.',
    'From implementing AVL trees, dynamic programming, and graph traversals from scratch to designing normalized SQL schemas and REST APIs, every project prioritizes time/space complexity, predictable state, and clean modular code.',
  ],
  principles: [
    {
      number: '01.',
      title: 'Algorithmic Efficiency',
      detail:
        'Optimizing time and space complexity using the right data structures, graph traversals, and dynamic programming patterns before scaling.',
    },
    {
      number: '02.',
      title: 'Clean Modular Architecture',
      detail:
        'Decoupling frontend React component state from backend REST APIs and business logic for predictable, maintainable codebases.',
    },
    {
      number: '03.',
      title: 'Data Integrity & SQL Rigor',
      detail:
        'Designing normalized MySQL schemas, composite indexes, parameterized queries, and ACID-compliant transactions from the ground up.',
    },
  ],
};

/**
 * 4. PROJECT FILTER TABS & CASE STUDIES
 */
export const PROJECT_CATEGORIES = [
  'All',
  'DSA',
  'Full-Stack',
  'Frontend',
  'Database',
];

export const PROJECTS = [
  {
    id: 'student-management-system',
    title: 'Student Course Registration System',
    category: 'Java',
    year: '2026',
    featured: true,
    shortDescription:
      'Modular 10-class Java OOP console system featuring dual Admin/Student authentication, 6-rule course enrollment validation (20-credit cap, prerequisites, seat capacity), academic summaries, and multi-file CSV/TXT persistence.',
    fullDescription:
      'Engineered as a 3rd-semester Object-Oriented Programming mini-project at NIT Srinagar, this console-based Java application models real-world semester course registration and academic record management. Rather than placing logic inside a monolithic main() method, the codebase enforces clean Separation of Concerns across 10 modular classes and interfaces—decoupling role-based login (Login.java), interactive CLI menu routing (App.java), domain entities (Abstract Person, Student, Course, Displayable interface), business rule validation (RegistrationSystem.java), custom exception handling (RegistrationException.java), and multi-file persistence (FileManager.java).',
    techStack: [
      'Java (JDK)',
      'OOP (Abstract Class & Interface)',
      'Collections (ArrayList & HashMap)',
      'Custom Exception Handling',
      'CSV & TXT File I/O',
    ],
    image:
      'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80',
    imageAlt:
      'Java console architecture and CLI preview for Student Course Registration System',
    githubUrl: 'https://github.com/AnkitBharti612/Student-Management-System',
    liveUrl: '#/projects/student-management-system',
    highlights: [
      'Role-Based Authentication & Credential Management (Login.java): Implements a top-level gateway supporting Admin Login, Student Login, and password updates backed by persistent credentials.csv and student_passwords.txt stores.',
      '6-Rule Registration Validation Engine (RegistrationSystem.java): Enforces student existence, course validity, duplicate enrollment checks, prerequisite completion, a 20-credit semester ceiling, and seat capacity limits using custom RegistrationException.',
      'Polymorphic Domain Modeling (Person, Student, Course, Displayable): Uses an abstract Person base class for inheritance and a Displayable interface overridden across entities for runtime polymorphism.',
      'Automated Multi-File Persistence (FileManager.java): Synchronizes student profiles, course catalogues, and enrollment mappings across students.csv, courses.csv, and registrations.csv on startup, manual save, and logout.',
    ],
    reportSections: [
      {
        heading: '1. Problem Statement & Objective',
        body: 'Institutional semester registration requires strict academic rule enforcement rather than arbitrary course selection. This system automates student onboarding, course catalogue management, prerequisite verification, 20-credit semester caps, and seat capacity tracking in a zero-database Java console environment while guaranteeing data durability across JVM restarts.',
      },
      {
        heading: '2. 10-Module Object-Oriented Architecture',
        items: [
          'Main.java & Login.java — Entry point and authentication controller managing Admin/Student sessions and password resets.',
          'App.java — Interactive 10-option CLI router dispatching student, course, summary, and persistence commands.',
          'Person.java (Abstract) & Student.java — Models common identity attributes via inheritance alongside Roll Number, department, semester, completed courses, and active enrollments.',
          'Course.java & Displayable.java (Interface) — Encapsulates course code, credits, prerequisite code, and max capacity while implementing polymorphic display contracts.',
          'RegistrationSystem.java & RegistrationException.java — Core engine backed by ArrayList and HashMap that validates all 6 enrollment rules and throws domain-specific exceptions on violations.',
          'FileManager.java — Handles structured CSV and TXT read/write persistence across 5 storage files on startup, save, and logout.',
        ],
      },
      {
        heading: '3. 6-Point Enrollment Validation Rules',
        items: [
          'Student & Course Existence — Verifies both Student ID and Course Code exist in active memory maps.',
          'Duplicate Prevention — Blocks re-enrolling a student in an already registered course.',
          'Prerequisite Verification — Confirms required prerequisite courses appear in the student’s completed history.',
          '20-Credit Semester Ceiling — Rejects enrollments that push total registered credits above 20.',
          'Seat Capacity Enforcement — Prevents registration once enrolled count reaches maximum course capacity.',
        ],
      },
      {
        heading: '4. Persistent Data Stores (CSV & TXT)',
        items: [
          'students.csv — Stores unique Roll Numbers, names, departments, semesters, and completed prerequisites.',
          'courses.csv — Maintains course codes, titles, credit weights, prerequisites, and seat limits.',
          'registrations.csv — Persists active student-to-course enrollment mappings.',
          'credentials.csv & student_passwords.txt — Stores encrypted/managed admin and student login credentials.',
        ],
      },
    ],
  },
  {
    id: 'fullstack-task-api',
    title: 'TaskFlow Full-Stack Manager',
    category: 'Full-Stack',
    year: '2025',
    featured: true,
    shortDescription:
      'Built a CRUD task platform with normalized MySQL tables, indexed lookups, JWT auth, and paginated REST APIs.',
    fullDescription:
      'TaskFlow combines a component-driven React frontend with a structured Node.js/Express backend and relational MySQL database built around clean REST conventions, input validation, and indexed SQL queries.',
    techStack: ['React', 'Node.js', 'Express', 'MySQL', 'REST API'],
    image: './images/project_editorial_reader_1796892007326.jpg',
    imageAlt:
      'TaskFlow full-stack web application dashboard with structured task lists',
    githubUrl: 'https://github.com/AnkitBharti612/taskflow-fullstack',
    liveUrl: 'https://github.com/AnkitBharti612/taskflow-fullstack',
    highlights: [
      'Designed normalized MySQL tables with foreign-key constraints and indexed lookup columns.',
      'Built parameterized SQL queries and paginated REST endpoints supporting filtering and status updates.',
      'Implemented stateless JWT authentication and protected client-side routes.',
    ],
  },
  {
    id: 'melodywave-music-player',
    title: 'MelodyWave Web Audio Player',
    category: 'Frontend',
    year: '2026',
    featured: true,
    shortDescription:
      'Engineered a responsive music player with custom playback controls, seek-bar sync, and modular playlist state hooks.',
    fullDescription:
      'MelodyWave is a client-side web audio application built with modular React components. It manages real-time playback state, track switching, seek-bar synchronization, and dynamic playlist rendering via the HTML5 Audio API.',
    techStack: ['React', 'JavaScript', 'HTML5 Audio API', 'CSS3'],
    image: './images/project_audio_synthesizer_1796892007490.jpg',
    imageAlt:
      'MelodyWave React music player interface displaying active track controls and sidebar playlist',
    githubUrl: 'https://github.com/AnkitBharti612/Collage-Project-Web-Development.git',
    liveUrl: 'https://ankitbharti612.github.io/Collage-Project-Web-Development/',
    highlights: [
      'Built custom play, pause, next/previous track, and real-time seek-bar sync using React hooks.',
      'Structured modular sidebar playlist and state management for instant track switching.',
      'Engineered responsive CSS layouts across desktop and mobile viewports.',
    ],
  },
  {
    id: 'python-sql-inventory',
    title: 'PySQL Data & Inventory Engine',
    category: 'Database',
    year: '2025',
    featured: false,
    shortDescription:
      'Automated CSV-to-MySQL batch ingestion and multi-table JOIN queries with parameterized connectors and ACID rollbacks.',
    fullDescription:
      'Built with Python and MySQL, this engine handles batch CSV-to-SQL ingestion, schema validation, and multi-table JOIN aggregations for fast backend reporting.',
    techStack: ['Python', 'MySQL', 'SQL'],
    image: './images/project_spatial_mapping_1796892009913.jpg',
    imageAlt:
      'Database schema and relational query analytics view for PySQL Inventory Engine',
    githubUrl: 'https://github.com/AnkitBharti612/pysql-inventory-engine',
    liveUrl: 'https://github.com/AnkitBharti612/pysql-inventory-engine',
    highlights: [
      'Automated CSV-to-MySQL batch ingestion with parameterized connectors to prevent SQL injection.',
      'Optimized multi-table JOIN and GROUP BY reporting queries using composite indexes.',
      'Enforced ACID transaction rollbacks to guarantee data consistency during bulk updates.',
    ],
  },
  {
    id: 'dsa-cpp-java-archive',
    title: 'DSA & Systems Implementations',
    category: 'DSA',
    year: '2025',
    featured: false,
    shortDescription:
      'Optimized C++, C, and Java implementations of AVL trees, dynamic programming, graph algorithms, and sorting.',
    fullDescription:
      'A structured repository of complexity-analyzed implementations covering Dynamic Programming, Trees, Graphs, Backtracking, and core C/C++ data structures built from scratch.',
    techStack: ['C++', 'C', 'Java', 'DSA', 'STL'],
    image: './images/project_design_system_1796892007009.jpg',
    imageAlt:
      'Structured code documentation for C++, C, and Java data structures and algorithms',
    githubUrl: 'https://github.com/AnkitBharti612/dsa-implementations',
    liveUrl: 'https://github.com/AnkitBharti612/dsa-implementations',
    highlights: [
      'Implemented self-balancing AVL Trees, Merge Sort, and Quick Sort from scratch in C and C++.',
      'Documented time and space complexity trade-offs across 0/1 Knapsack, Catalan BSTs, and Graph problems.',
      'Includes recursive, memoized, and iterative Dynamic Programming templates in C++ and Java.',
    ],
  },
];

/**
 * 5. TECHNICAL SKILLS
 */
export const SKILL_GROUPS = [
  {
    id: 'languages',
    title: 'Languages',
    summary: 'Systems, object-oriented, scripting, and query languages.',
    items: [
      { name: 'C++ (STL)', context: 'Dynamic programming, graphs, trees & competitive coding' },
      { name: 'C', context: 'Pointers, manual memory management & core data structures' },
      { name: 'Java', context: 'Object-oriented programming & Collections framework' },
      { name: 'Python', context: 'Scripting, data ingestion & backend automation' },
      { name: 'JavaScript (ES6+)', context: 'Modern async JS, DOM & modular UI logic' },
      { name: 'SQL', context: 'Relational querying, aggregations & schema constraints' },
      { name: 'HTML5', context: 'Semantic markup & HTML5 Audio API' },
      { name: 'CSS3', context: 'Responsive Flexbox & CSS Grid layouts' },
    ],
  },
  {
    id: 'web-backend',
    title: 'Web & Backend',
    summary: 'Component-driven interfaces and RESTful backend services.',
    items: [
      { name: 'React', context: 'Custom hooks, modular components & state architecture' },
      { name: 'Node.js', context: 'Event-driven backend services & runtime tooling' },
      { name: 'Express', context: 'RESTful routing, CRUD endpoints & middleware' },
      { name: 'REST APIs', context: 'Paginated endpoints, validation & clean status handling' },
      { name: 'Tailwind CSS', context: 'Utility-first responsive UI styling' },
      { name: 'Vite', context: 'Fast frontend bundling & dev workflows' },
      { name: 'JWT Auth', context: 'Stateless authentication & protected routes' },
    ],
  },
  {
    id: 'databases',
    title: 'Databases',
    summary: 'Relational schema design, query optimization, and transactions.',
    items: [
      { name: 'MySQL', context: 'Relational database architecture & connectors' },
      { name: 'Schema Normalization', context: '3NF table design & foreign-key integrity' },
      { name: 'Indexing', context: 'Composite & lookup indexes for fast queries' },
      { name: 'JOINs', context: 'Multi-table relational queries & aggregations' },
      { name: 'ACID Transactions', context: 'Atomic commits & rollback consistency' },
    ],
  },
  {
    id: 'core-tools',
    title: 'Core & Tools',
    summary: 'Computer science fundamentals and developer workflows.',
    items: [
      { name: 'DSA (DP, Graphs, Trees)', context: 'Time/space complexity optimization & algorithmic patterns' },
      { name: 'Operating Systems', context: 'Scheduling, synchronization, deadlocks & memory management' },
      { name: 'Git', context: 'Branching, merging & version history management' },
      { name: 'GitHub', context: 'Collaborative repositories & pull request workflows' },
      { name: 'Linux CLI', context: 'Shell navigation, scripting & environment tooling' },
    ],
  },
];

/**
 * 6. TECHNICAL EXPERIENCE & CODING TIMELINE
 */
export const EXPERIENCE = [
  {
    id: 'exp-sih',
    role: 'Full-Stack Developer (Participant)',
    organization: 'Smart India Hackathon (SIH 2026)',
    period: '2026',
    location: 'India',
    description:
      'Built a full-stack prototype in a 36-hour sprint using React, Java, Python, and MySQL.',
    outcomes: [
      'Built a full-stack prototype in a 36-hour sprint using React, Java, Python, and MySQL.',
      'Designed normalized MySQL schemas, REST endpoints, and parameterized SQL queries via Git/GitHub.',
    ],
  },
  {
    id: 'exp-dsa-cp',
    role: 'Competitive Programmer & DSA Practitioner',
    organization: 'LeetCode, Codeforces & GeeksforGeeks',
    period: '2025 — Present',
    location: 'Remote',
    description:
      'Consistent algorithmic problem-solving and data structure implementation in C++, C, and Java.',
    outcomes: [
      'Solved Dynamic Programming, Graph, Tree, and Sliding Window problems in C++ and Java.',
      'Implemented AVL Trees, Merge Sort, Quick Sort, and 0/1 Knapsack from scratch in C/C++.',
    ],
  },
];

/**
 * 7. EDUCATION
 */
export const EDUCATION = [
  {
    id: 'edu-nit-srinagar',
    degree: 'B.Tech in Information Technology',
    institution: 'National Institute of Technology (NIT) Srinagar',
    period: '2025 — 2029',
    details:
      'Coursework: DSA (C++, C, Java), Operating Systems, DBMS (MySQL), Python, Web Programming.',
  },
];