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
    id: 'algoviz-dsa-visualizer',
    title: 'AlgoViz — Graph & Sorting Visualizer',
    category: 'DSA',
    year: '2026',
    featured: true,
    shortDescription:
      'Visualized Dijkstra, BFS, DFS, Merge Sort, and Quick Sort with live comparison counters and step-by-step state transitions.',
    fullDescription:
      'AlgoViz translates core Data Structures and Algorithms into real-time visual state transitions. Users can compare time complexities, inspect node traversal orders, and step through sorting and shortest-path algorithms.',
    techStack: ['React', 'JavaScript', 'C++', 'Algorithms', 'Tailwind CSS'],
    image: './images/project_telemetry_canvas_1796892006296.jpg',
    imageAlt:
      'Interactive algorithm visualizer displaying graph traversal and sorting bars',
    githubUrl: 'https://github.com/AnkitBharti612/algoviz-dsa',
    liveUrl: 'https://github.com/AnkitBharti612/algoviz-dsa',
    highlights: [
      'Visualized Dijkstra, BFS, and DFS shortest-path algorithms with live comparison counters.',
      'Animated Merge Sort and Quick Sort recursion states with step-by-step execution controls.',
      'Decoupled algorithm logic from React UI rendering for predictable, frame-accurate transitions.',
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
    githubUrl: 'https://github.com/AnkitBharti612/melodywave-player',
    liveUrl: 'https://github.com/AnkitBharti612/melodywave-player',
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