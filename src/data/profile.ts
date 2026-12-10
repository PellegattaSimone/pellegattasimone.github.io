export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  year: string;
  category: 'HPC & Systems' | 'Quantum & Math' | 'AI & Robotics' | 'Security & Web' | 'Tools';
  featured: boolean;
  statusBadge?: string;
  roleBadge?: string;
  labType?:
    | 'movhex'
    | 'shor'
    | 'mesos'
    | 'asl'
    | 'typed'
    | 'naopoint'
    | 'nomenclatures'
    | 'talonis'
    | 'packron';
  summary: string;
  architecture: string;
  highlights: string[];
  stack: string[];
  links: { label: string; url: string }[];
  availabilityNote?: string;
}

export interface JourneyStop {
  id: string;
  city: string;
  country: string;
  countryCode: string;
  period: string;
  institution: string;
  role: string;
  highlight: string;
  story: string;
  stampLabel: string;
  /** SVG coordinates inside viewBox 0 0 800 560 */
  x: number;
  y: number;
  order: number;
  tag: 'Roots' | 'Degree' | 'Exchange' | 'Competition' | 'Program' | 'Work';
}

export interface TimelineEntry {
  id: string;
  period: string;
  title: string;
  organization: string;
  location: string;
  kind: 'Academic' | 'Engineering' | 'Leadership';
  badge?: string;
  description: string;
  skills?: string[];
  link?: { label: string; url: string };
}

export interface AwardItem {
  id: string;
  year: string;
  title: string;
  issuer: string;
  location: string;
  category: 'Scholarship' | 'Competition' | 'Academic' | 'Robotics';
  summary: string;
  link?: { label: string; url: string };
}

export interface LanguageItem {
  code: string;
  name: string;
  nativeName: string;
  level: string;
  percent: number;
  greeting: string;
  funNote: string;
}

export interface SkillGroup {
  category: string;
  items: { name: string; focus: string; projectIds: string[] }[];
}

export interface EasterEggDef {
  id: string;
  title: string;
  badge: string;
  hint: string;
  unlockedMessage: string;
}

export const PROFILE = {
  name: 'Simone Pellegatta',
  shortName: 'SP',
  domain: 'simonepellegatta.com',
  email: 'pellegattasimone@outlook.com',
  cvUrl: '/Simone_Pellegatta_CV.pdf',
  cvFilename: 'Simone_Pellegatta_CV.pdf',
  github: 'https://github.com/PellegattaSimone',
  githubHandle: 'PellegattaSimone',
  linkedin: 'https://linkedin.com/in/simonepellegatta',
  linkedinHandle: 'in/simonepellegatta',
  locations: 'Milan, Italy · Espoo, Finland',
  tagline: 'Understanding computing from the metal up — across clouds, clusters, and qubits.',
  bioLead:
    'I’m an Italian computer engineering student pursuing a Double M.Sc. in Cloud & Network Infrastructures and High-Performance Computing between Politecnico di Milano and Aalto University.',
  bioSecond:
    'I enjoy writing fast C/C++ algorithms, building distributed systems, exploring quantum computing, and working on industrial OT cybersecurity at Talonis — balanced by international exchanges, piano, motorcycles, and salsa nights.',
  rotatingRoles: [
    'Cloud & HPC Student',
    'Co-Founder @ Talonis',
    'Distributed Systems & C++',
    'Quantum Computing Explorer',
    'PoliMi × Aalto Double M.Sc.',
  ],
  focusPillars: [
    { title: 'Cloud & HPC', detail: 'Scalable networks, clusters & low-level performance' },
    { title: 'Distributed Systems', detail: 'Fault-tolerant protocols, MVC & C/C++ routing' },
    { title: 'Quantum & Math', detail: 'Order-finding, QFT & computational complexity' },
    { title: 'Security & OT', detail: 'Industrial validation (Talonis), web hardening & CTFs' },
  ],
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'talonis',
    title: 'Talonis',
    subtitle: 'Sovereign, Non-Destructive OT Security Validation',
    year: '2026',
    category: 'Security & Web',
    featured: true,
    statusBadge: 'EARLY STAGE',
    roleBadge: 'Co-Founder',
    labType: 'talonis',
    summary:
      'Early-stage venture co-founded at Politecnico di Milano building on-premise, non-destructive OT cybersecurity validation and EU NIS2, CRA, and IEC 62443 compliance automation for European energy and industrial systems.',
    architecture:
      '100% air-gapped local execution pairing lightweight open-weight reasoning with deterministic non-AI safety guardrails (locked scopes, protocol allow-lists, kill-switches) grounded in MITRE ATT&CK for ICS, Modbus TCP, IEC 61850, and IEC 104.',
    highlights: [
      'Co-founded by six Politecnico di Milano engineers bridging Cybersecurity, HPC, AI, CS, and Energy Engineering',
      'Passive-by-default topology & FAT/SAT pre-commissioning validation with zero live PLC downtime risk',
      'Maps verified IT/OT findings into traceable NIS2 (D.Lgs. 138/2024), CRA, and IEC 62443 audit evidence',
    ],
    stack: ['OT Security', 'HPC', 'On-Prem AI', 'NIS2 / IEC 62443', 'ICS Protocols'],
    links: [
      { label: 'Website — talonis.org', url: 'https://talonis.org/' },
      { label: 'GitHub Org (talonis-polimi)', url: 'https://github.com/talonis-polimi' },
    ],
  },
  {
    id: 'packron',
    title: 'PackrOn',
    subtitle: 'AI-Powered Road-Trip & City Itinerary Planner',
    year: '2026',
    category: 'Security & Web',
    featured: true,
    statusBadge: 'LIVE APP',
    roleBadge: 'Co-Creator',
    labType: 'packron',
    summary:
      'Live full-stack web application co-created with a friend to generate editable multi-stop road trips and city itineraries with interactive Leaflet maps, fuel/toll cost estimates, saved accounts, public sharing, and printable PDFs.',
    architecture:
      'Built on Next.js App Router, React, TypeScript, Tailwind CSS, and Leaflet maps, powered by Google Gemini itinerary generation, Supabase Auth & Postgres migrations, Vitest tests, and full English/Italian localization.',
    highlights: [
      'Deployed live on Vercel in both English and Italian with light/dark themes',
      'AI-assisted stop alternatives, place descriptions, route visualization, and fuel/toll cost breakdowns',
      'Supabase Auth & Postgres persistence with shareable public trip links and PDF export',
    ],
    stack: ['Next.js', 'TypeScript', 'React', 'Supabase', 'Leaflet', 'Gemini AI'],
    links: [
      { label: 'Open Live App (packron.vercel.app)', url: 'https://packron.vercel.app/en' },
      { label: 'GitHub Repository', url: 'https://github.com/gCascone01/PackrOn' },
    ],
  },
  {
    id: 'movhex',
    title: 'Movhex',
    subtitle: 'Dynamic Hexagonal Grid Routing Engine',
    year: '2025',
    category: 'HPC & Systems',
    featured: true,
    labType: 'movhex',
    summary:
      'High-performance routing engine written in C and C++ over a dynamic hexagonal grid map with mutable terrain costs and one-way air routes.',
    architecture:
      'Built for Politecnico di Milano’s Algorithms & Data Structures capstone under strict latency and memory budgets: flat contiguous hex storage, custom binary heap priority queue, and incremental route cache invalidation.',
    highlights: [
      'Optimized Dijkstra shortest-path queries across large dynamic hexagonal topologies',
      'Cache-friendly memory layout with O(1) axial-to-flat coordinate indexing',
      'Supports dynamic terrain weight updates and directed long-range air links',
    ],
    stack: ['C', 'C++', 'Dijkstra', 'Algorithms', 'Memory Optimization'],
    links: [],
    availabilityNote: 'Academic source code available upon request.',
  },
  {
    id: 'shor',
    title: "Shor's Algorithm",
    subtitle: 'Quantum Order-Finding & Cryptographic Analysis',
    year: '2024',
    category: 'Quantum & Math',
    featured: true,
    labType: 'shor',
    summary:
      'Co-authored theoretical and practical study dissecting Shor’s quantum factoring algorithm, modular exponentiation, Quantum Fourier Transform (QFT), and implications for RSA cryptography.',
    architecture:
      'Pairs rigorous number-theoretic proofs with executable MATLAB & Python circuit simulations published on MATLAB Central File Exchange as part of “Quantum Computing: A Practical Perspective”.',
    highlights: [
      'Deep analysis of quantum phase estimation & period-finding complexity bounds',
      'End-to-end MATLAB & Python simulation demonstrating semiprime factorization',
      'Published PDF technical monograph & reproducible notebooks on MATLAB Central',
    ],
    stack: ['MATLAB', 'Python', 'LaTeX', 'Quantum Computing', 'Cryptography'],
    links: [
      {
        label: 'PDF Report (MATLAB Central)',
        url: 'https://it.mathworks.com/matlabcentral/fileexchange/182539-shor-s-algorithm',
      },
      {
        label: 'Course Project',
        url: 'https://www.mathworks.com/matlabcentral/fileexchange/181988-quantum-computing-a-practical-perspective',
      },
    ],
  },
  {
    id: 'mesos',
    title: 'Mesos',
    subtitle: 'Distributed Client-Server Board Game Engine',
    year: '2026',
    category: 'HPC & Systems',
    featured: true,
    labType: 'mesos',
    summary:
      'B.Sc. Software Engineering capstone: a fault-tolerant distributed implementation of the Mesos board game with dual TCP Socket & Java RMI networking, MVC architecture, CLI/JavaFX GUI clients, and MySQL leaderboard.',
    architecture:
      'Decoupled Model-View-Controller core communicating across pluggable TCP Socket (port 1235) and Java RMI transports, backed by local crash-recovery state snapshots and optional MySQL ranking persistence.',
    highlights: [
      'Real-time multi-client synchronization over both TCP Sockets and Java RMI',
      'Server state persistence for seamless crash recovery on restart',
      'Graceful client disconnection detection + global MySQL ranking database',
    ],
    stack: ['Java', 'TCP Sockets', 'Java RMI', 'MVC', 'MySQL', 'JavaFX'],
    links: [
      {
        label: 'GitHub Repository',
        url: 'https://github.com/PellegattaSimone/ing-sw-2026-bettarello-bosetti-pellegatta-tonielli',
      },
    ],
  },
  {
    id: 'asl-recognition',
    title: 'ASL Sign Recognition',
    subtitle: 'Real-Time Vision & Dual-Python ML Pipeline',
    year: '2026',
    category: 'AI & Robotics',
    featured: true,
    labType: 'asl',
    summary:
      'Real-time American Sign Language recognition and text-to-speech translator bridging 32-bit LabVIEW Community Edition with a 64-bit PyTorch & Hugging Face inference server.',
    architecture:
      'Solves the 32-bit LabVIEW vs. 64-bit PyTorch ABI barrier via an OpenCV webcam capture front panel, a lightweight 32-bit Python HTTP bridge, a 64-bit Flask + PyTorch Transformer server, and integrated pyttsx3 speech synthesis.',
    highlights: [
      'Dual-architecture split (32-bit LabVIEW client ↔ 64-bit PyTorch server) bridging ABI constraints',
      'Uses open-source OpenCV wrappers instead of proprietary NI-IMAQdx drivers',
      'Supports live webcam & static input, left/right hand switching, and spoken TTS output',
    ],
    stack: ['Python', 'PyTorch', 'LabVIEW', 'OpenCV', 'Flask', 'Hugging Face'],
    links: [
      {
        label: 'GitHub Repository',
        url: 'https://github.com/PellegattaSimone/sign-recognition-labview',
      },
      {
        label: 'Project Showcase',
        url: 'https://tinyurl.com/sign-language-recognition',
      },
    ],
  },
  {
    id: 'typed-online',
    title: 'typed.online',
    subtitle: 'Security-Hardened Anonymous Q&A Platform',
    year: '2023',
    category: 'Security & Web',
    featured: true,
    labType: 'typed',
    summary:
      'Full-stack anonymous messaging, Q&A, and “Crushbox” social platform engineered with defensive back-end practices to neutralize XSS, SQL injection, and token tampering.',
    architecture:
      'Modular PHP & MySQL backend with strict input sanitization, prepared statements, one-time token validation, moderation workflows, and zero-IP anonymity hygiene.',
    highlights: [
      'Hardened against XSS and SQL injection via strict escaping & parameterized queries',
      'One-time & expiring token validation for anonymous link flows and authentication',
      'User profiles, Crushbox submissions, moderation dashboard, and mail notifications',
    ],
    stack: ['PHP', 'MySQL', 'JavaScript', 'HTML/CSS', 'Web Security'],
    links: [
      {
        label: 'GitHub Repository',
        url: 'https://github.com/PellegattaSimone/typed.online',
      },
    ],
  },
  {
    id: 'naopoint',
    title: 'NaoPoint',
    subtitle: 'Humanoid Robot Interactive Museum Info-Point',
    year: '2022',
    category: 'AI & Robotics',
    featured: true,
    labType: 'naopoint',
    summary:
      'Multi-node robotics ecosystem built for the Italian NAO Challenge (National Finalists), turning a humanoid NAO robot into an offline interactive guide with TV screen and hologram projection for Civico Museo Setificio Monti.',
    architecture:
      'Orchestrates sub-modules housed in the NaoPoint GitHub Organization — Controller, TvScreen, FlaskRequest, Hologram, and FieraOggiono — over a self-hosted local network using Choregraphe, NAOqi SDK, Python/Flask, Apache, and VLC.',
    highlights: [
      'National Finalist at NAO Challenge 2022 in Genoa representing I.I.S.S. Vittorio Bachelet',
      'Works 100% offline over LAN across single or multi-PC museum kiosks',
      '5 modular repositories under the dedicated NaoPoint GitHub Organization',
    ],
    stack: ['Python', 'NAOqi SDK', 'Flask', 'JavaScript', 'Robotics'],
    links: [
      {
        label: 'NaoPoint GitHub Org (5 Repos)',
        url: 'https://github.com/NaoPoint',
      },
      {
        label: 'Main Launcher Repo',
        url: 'https://github.com/PellegattaSimone/NaoPoint',
      },
    ],
  },
  {
    id: 'hashcode-judge',
    title: 'Hash Code 2020 Judge',
    subtitle: 'Offline Local Scoring Engine in C++',
    year: '2021',
    category: 'HPC & Systems',
    featured: false,
    summary:
      'Fast local C++ verifier replicating Google Hash Code 2020’s judge system so competitive teams can benchmark solution files offline without uploading.',
    architecture: 'Zero-dependency C++ parser and constraint validator mirroring the exact official competition scoring rules.',
    highlights: [
      'Validates output format & computes exact competition scores in milliseconds',
      'Built to accelerate rapid heuristic iteration during team contests',
    ],
    stack: ['C++', 'Competitive Coding', 'Algorithms'],
    links: [
      {
        label: 'GitHub Repository',
        url: 'https://github.com/PellegattaSimone/Hash-Code-2020-Score-Calculator',
      },
    ],
  },
  {
    id: 'nomenclatures',
    title: 'Nomenclatures',
    subtitle: 'Italian Inorganic Chemistry Naming Solver',
    year: '2021',
    category: 'Quantum & Math',
    featured: false,
    labType: 'nomenclatures',
    summary:
      'Python utility that parses chemical formulas of binary and ternary inorganic compounds and generates Traditional, IUPAC, and Stock nomenclatures in Italian.',
    architecture: 'Rule-based oxidation-state solver with periodic table valence database and morphological Italian suffix generator.',
    highlights: [
      'Outputs Traditional, IUPAC, and Stock names side-by-side',
      'Handles binary oxides, hydrides, salts, hydroxides, and ternary oxyacids',
    ],
    stack: ['Python', 'Parsing', 'Chemistry'],
    links: [
      {
        label: 'GitHub Repository',
        url: 'https://github.com/PellegattaSimone/Nomenclatures',
      },
    ],
  },
  {
    id: 'trip-calculator',
    title: 'TripCalculator',
    subtitle: 'Cross-Platform Fuel & Road-Trip Cost Estimator',
    year: '2022',
    category: 'Tools',
    featured: false,
    summary:
      'Clean Dart / Flutter mobile utility to split and estimate trip costs from distance, vehicle fuel efficiency, and fuel type — an early predecessor to PackrOn.',
    architecture: 'Reactive Flutter interface built for quick road-trip planning with instant currency/fuel recalculation.',
    highlights: [
      'Supports custom fuel consumption curves and fuel prices',
      'Built during early mobile app engineering exploration with Dart & Flutter',
    ],
    stack: ['Dart', 'Flutter', 'Mobile'],
    links: [
      {
        label: 'GitHub Repository',
        url: 'https://github.com/PellegattaSimone/TripCalculator',
      },
    ],
  },
  {
    id: 'ahk-tools',
    title: 'AutoHotKey-Tools',
    subtitle: 'Windows 11 Power-User Automation Suite',
    year: '2022',
    category: 'Tools',
    featured: false,
    summary:
      'Lightweight AutoHotkey scripts adding smooth touch-style scrolling, instant selected-text Google search, and one-key translation shortcuts on Windows 11.',
    architecture: 'Low-overhead native Windows keyboard/mouse hook scripts designed to eliminate repetitive context switching.',
    highlights: [
      'Instant highlight-to-search and highlight-to-translate bindings',
      'Customizable gesture/touch-scroll helpers for productivity',
    ],
    stack: ['AutoHotkey', 'Windows', 'Productivity'],
    links: [
      {
        label: 'GitHub Repository',
        url: 'https://github.com/PellegattaSimone/AutoHotKey-Tools',
      },
    ],
  },
];

export const JOURNEY_STOPS: JourneyStop[] = [
  {
    id: 'oggiono',
    city: 'Oggiono & Lecco',
    country: 'Italy',
    countryCode: 'IT',
    period: '2018 – 2023',
    institution: 'I.I.S.S. Vittorio Bachelet · Industry Internship',
    role: 'Scientific Diploma (100/100) · Head Student Rep · Software Dev Intern',
    highlight: '100/100 Diploma · NAO Challenge Team · First Industry Code',
    story:
      'Where it all started: graduated 100/100 in Scientific Studies, led the student body as Head Student Representative, interned across P&C System Innovation Group, ProntoPack, and Novatex, and reached national semifinals in Physics, Italian, and Informatics Olympiads.',
    stampLabel: 'ORIGIN · 100/100',
    x: 378,
    y: 356,
    order: 1,
    tag: 'Roots',
  },
  {
    id: 'genoa',
    city: 'Genoa',
    country: 'Italy',
    countryCode: 'IT',
    period: '2022',
    institution: 'NAO Challenge Italy',
    role: 'National Finalist — Humanoid Robotics',
    highlight: 'NaoPoint Museum Robot + Hologram System',
    story:
      'Competed at the Italian NAO Challenge National Finals with our custom NaoPoint multi-PC museum guide & hologram architecture built for Civico Museo Setificio Monti.',
    stampLabel: 'FINALS · ROBOTICS',
    x: 356,
    y: 378,
    order: 2,
    tag: 'Competition',
  },
  {
    id: 'naples',
    city: 'Naples',
    country: 'Italy',
    countryCode: 'IT',
    period: 'Sep 2022',
    institution: 'SNS & SSM Orientation Week',
    role: 'Merit-Selected Participant',
    highlight: 'Orientation week hosted by SNS & SSM',
    story:
      'Admitted via national merit selection to the orientation week organized by Scuola Normale Superiore (SNS) and Scuola Superiore Meridionale (SSM), attending lectures across physics, mathematics, and computing.',
    stampLabel: 'SNS / SSM · 2022',
    x: 432,
    y: 444,
    order: 3,
    tag: 'Program',
  },
  {
    id: 'milan',
    city: 'Milan',
    country: 'Italy',
    countryCode: 'IT',
    period: '2023 – Present',
    institution: 'Politecnico di Milano · Talonis',
    role: 'B.Sc. & Double M.Sc. · Co-Founder @ Talonis · Tutor',
    highlight: 'B.Sc. in Engineering of Computing Systems · Double M.Sc. · Talonis',
    story:
      'My main academic base: completed my B.Sc. in Engineering of Computing Systems at Politecnico di Milano, tutored younger CS students, co-founded Talonis with fellow PoliMi engineers, and started my Double M.Sc. here.',
    stampLabel: 'POLIMI · MILAN',
    x: 372,
    y: 368,
    order: 4,
    tag: 'Degree',
  },
  {
    id: 'mallorca',
    city: 'Font de sa Cala, Mallorca',
    country: 'Spain',
    countryCode: 'ES',
    period: '2024',
    institution: 'For Fun Animation S.a. · Beach Club Font de sa Cala',
    role: 'Touristic Entertainer (Resort Animation)',
    highlight: 'Stage Presence, Sports & Multilingual Energy in Mallorca',
    story:
      'Worked as a resort entertainer with For Fun Animation S.a. at Beach Club Font de sa Cala on the east coast of Mallorca (Capdepera) — running daytime sports, live evening shows, and connecting daily with international guests in Italian, English, Spanish, and German.',
    stampLabel: 'MALLORCA · ES',
    x: 286,
    y: 452,
    order: 5,
    tag: 'Work',
  },
  {
    id: 'luxembourg',
    city: 'Esch-sur-Alzette',
    country: 'Luxembourg',
    countryCode: 'LU',
    period: 'Feb – Jul 2025',
    institution: 'University of Luxembourg',
    role: 'Erasmus+ Exchange Student · Computer Science',
    highlight: 'First Erasmus+ Exchange in the Heart of Europe',
    story:
      'Spent a semester immersed in Computer Science at the University of Luxembourg — collaborating with an international cohort, practicing French & German, and broadening my European research perspective.',
    stampLabel: 'ERASMUS+ · LUX',
    x: 328,
    y: 292,
    order: 6,
    tag: 'Exchange',
  },
  {
    id: 'pisa',
    city: 'Pisa',
    country: 'Italy',
    countryCode: 'IT',
    period: 'Nov 2025',
    institution: 'SWERC 2025 (ICPC Regional)',
    role: 'Politecnico di Milano Competitive Programming Representative',
    highlight: 'Qualified via ITACPC to Southwestern European Finals',
    story:
      'Qualified through ITACPC to represent Politecnico di Milano at SWERC 2025 in Pisa — five intense hours of algorithmic problem-solving against top university teams across Southwestern Europe.',
    stampLabel: 'SWERC · ICPC',
    x: 386,
    y: 400,
    order: 7,
    tag: 'Competition',
  },
  {
    id: 'delft',
    city: 'Delft',
    country: 'Netherlands',
    countryCode: 'NL',
    period: 'Mar 2026',
    institution: 'TU Delft (Delft University of Technology)',
    role: 'ATHENS Programme Participant',
    highlight: 'Intensive European Engineering Week · Grade 9/10',
    story:
      'Joined the European ATHENS exchange week at TU Delft, completing an intensive advanced engineering course with a final grade of 9/10 while biking between canals and labs.',
    stampLabel: 'ATHENS · 9/10',
    x: 306,
    y: 245,
    order: 8,
    tag: 'Program',
  },
  {
    id: 'patras',
    city: 'Patras',
    country: 'Greece',
    countryCode: 'GR',
    period: 'Feb – Jul 2026',
    institution: 'University of Patras',
    role: 'Erasmus+ Exchange · Electrical & Computer Engineering',
    highlight: 'Second Erasmus+ · Deep-Dive ECE & ASL LabVIEW/PyTorch',
    story:
      'Completed a second Erasmus+ exchange in Electrical & Computer Engineering at the University of Patras, bridging low-level instrumentation, LabVIEW vision pipelines, and Mediterranean culture.',
    stampLabel: 'ERASMUS+ · PATRAS',
    x: 548,
    y: 486,
    order: 9,
    tag: 'Exchange',
  },
  {
    id: 'espoo',
    city: 'Espoo / Helsinki',
    country: 'Finland',
    countryCode: 'FI',
    period: '2026 – 2028',
    institution: 'Aalto University',
    role: 'Double M.Sc. in Cloud & Network Infrastructures and HPC',
    highlight: '28DIGITAL Master School Excellence Scholarship (Full Waiver + Stipend)',
    story:
      'Awarded the competitive 28DIGITAL Master School Excellence Scholarship (full tuition waiver and living allowance) for the Double M.Sc. joining Politecnico di Milano and Aalto University in Cloud Infrastructures & HPC.',
    stampLabel: 'AALTO · 28DIGITAL',
    x: 534,
    y: 120,
    order: 10,
    tag: 'Degree',
  },
];

export const TIMELINE: TimelineEntry[] = [
  {
    id: 'talonis-venture',
    period: '2026 – Present',
    title: 'Co-Founder — OT Cybersecurity & HPC',
    organization: 'Talonis',
    location: 'Milan, Italy',
    kind: 'Engineering',
    badge: 'Early-Stage Venture',
    description:
      'Co-founding an early-stage deep-tech initiative born at Politecnico di Milano focused on sovereign, on-premise, non-destructive OT security validation and automated EU NIS2, CRA, and IEC 62443 compliance for European industrial and energy systems.',
    skills: ['OT Security', 'HPC', 'On-Prem AI', 'NIS2 / IEC 62443'],
    link: { label: 'talonis.org', url: 'https://talonis.org/' },
  },
  {
    id: 'double-msc',
    period: 'Aug 2026 – Jul 2028',
    title: 'Double M.Sc. in Cloud & Network Infrastructures and HPC',
    organization: 'Politecnico di Milano & Aalto University',
    location: 'Milan, Italy — Espoo, Finland',
    kind: 'Academic',
    badge: '28DIGITAL Excellence Scholarship',
    description:
      '28DIGITAL Master School (formerly EIT Digital) double degree focusing on scalable cloud architectures, distributed networks, and high-performance computing systems.',
    skills: ['HPC', 'Cloud Infrastructure', 'Distributed Systems', 'Networks'],
  },
  {
    id: 'admin-polimi',
    period: 'Aug 2026 – Present',
    title: 'Administrative Services Support',
    organization: 'Politecnico di Milano',
    location: 'Milan, Italy',
    kind: 'Engineering',
    description:
      'Selected to support Politecnico di Milano university offices with structured data management, operational workflows, and campus student services.',
    skills: ['Data Management', 'Operations', 'Communication'],
  },
  {
    id: 'bsc-polimi',
    period: 'Jul 2023 – Sep 2026',
    title: 'B.Sc. in Engineering of Computing Systems',
    organization: 'Politecnico di Milano',
    location: 'Milan, Italy',
    kind: 'Academic',
    badge: '110/110',
    description:
      'Completed the Bachelor’s program in Engineering of Computing Systems, alongside two Erasmus+ exchanges (Luxembourg and Patras) and an ATHENS course at TU Delft.',
    skills: ['C', 'C++', 'Java', 'Algorithms', 'Computer Architecture', 'OS'],
  },
  {
    id: 'academic-tutor',
    period: 'Nov 2025 – Feb 2026',
    title: 'Academic Tutor — Computer Science Courses',
    organization: 'Politecnico di Milano',
    location: 'Milan, Italy',
    kind: 'Engineering',
    description:
      'Mentored Bachelor’s students across multiple core Computer Science courses, breaking down memory management, algorithms, and debugging into intuitive mental models.',
    skills: ['Teaching', 'C', 'Algorithms', 'Mentoring'],
  },
  {
    id: 'hospitality',
    period: 'Sep 2023 – Feb 2025',
    title: 'Brand Ambassador · Touristic Entertainer · Bartender',
    organization: 'School Mission S.r.l., For Fun Animation S.a., Orsa Maggiore S.r.l.',
    location: 'Italy & Mallorca, Spain',
    kind: 'Leadership',
    description:
      'Public-facing roles across Italy and Beach Club Font de sa Cala in Mallorca (with For Fun Animation S.a.) — leading live resort entertainment, brand activations, and hospitality in multiple languages.',
    skills: ['Public Speaking', 'Multilingual Teamwork', 'Event Leadership'],
  },
  {
    id: 'student-rep',
    period: 'Oct 2022 – Jun 2023',
    title: 'Head Student Representative',
    organization: 'I.I.S.S. Vittorio Bachelet',
    location: 'Oggiono, Italy',
    kind: 'Leadership',
    description:
      'Elected to represent the student body, organizing school-wide cultural initiatives and acting as the bridge between students, faculty, and school administration.',
    skills: ['Leadership', 'Event Coordination', 'Governance'],
  },
  {
    id: 'high-school',
    period: 'Sep 2018 – Jul 2023',
    title: 'High School Diploma, Scientific Studies',
    organization: 'I.I.S.S. Vittorio Bachelet',
    location: 'Oggiono, Italy',
    kind: 'Academic',
    badge: '100/100',
    description:
      'Graduated 100/100 while competing in national Physics, Italian, and Informatics Olympiads, reaching the NAO Challenge national finals, and earning national merit admission to SNS & SSM Orientation Week.',
    skills: ['Mathematics', 'Physics', 'Informatics', 'Robotics'],
  },
  {
    id: 'swe-intern',
    period: 'Apr 2021 – Mar 2022',
    title: 'Software Development Intern',
    organization: 'P&C System Innovation Group · ProntoPack S.p.A. · Novatex S.p.A.',
    location: 'Lecco, Italy',
    kind: 'Engineering',
    description:
      'Year-long industry software engineering internship spanning three enterprise environments, building practical tools and learning production development workflows early on.',
    skills: ['Software Engineering', 'C#', 'Web Dev', 'SQL'],
  },
];

export const AWARDS: AwardItem[] = [
  {
    id: '28digital',
    year: '2026–2028',
    title: '28DIGITAL Master School Excellence Scholarship',
    issuer: '28DIGITAL (formerly EIT Digital)',
    location: 'Espoo, Finland',
    category: 'Scholarship',
    summary: 'Full tuition fee waiver and monthly living allowance awarded for the Double M.Sc. at PoliMi & Aalto University.',
  },
  {
    id: 'swerc',
    year: 'Nov 2025',
    title: 'SWERC 2025 Regional Finalist',
    issuer: 'ICPC / ITACPC · Politecnico di Milano',
    location: 'Pisa, Italy',
    category: 'Competition',
    summary: 'Qualified via ITACPC to represent Politecnico di Milano at the Southwestern European Regional Contest.',
  },
  {
    id: 'best-freshman',
    year: '2024',
    title: 'Best Freshman Award “Migliori Matricole Fondo Giovani”',
    issuer: 'Politecnico di Milano',
    location: 'Milan, Italy',
    category: 'Academic',
    summary: 'Awarded to the top-performing first-year students of the academic year at Politecnico di Milano.',
  },
  {
    id: 'merit-exemption',
    year: '2023–2025',
    title: 'Merit-Based Tuition Fee Exemption',
    issuer: 'Politecnico di Milano',
    location: 'Milan, Italy',
    category: 'Scholarship',
    summary: 'Consecutive tuition fee exemptions granted on academic performance during the B.Sc. program.',
  },
  {
    id: 'reply-ctf',
    year: 'Oct 2023',
    title: 'Reply Cybersecurity Challenge — Winning PoliMi Teams',
    issuer: 'Reply / Politecnico di Milano',
    location: 'Online',
    category: 'Competition',
    summary: 'Competed in Capture-The-Flag security challenges as part of the winning teams representing Politecnico di Milano.',
  },
  {
    id: 'olympiads',
    year: '2022–2023',
    title: 'National Olympiads Semifinalist (Physics, Italian & Informatics)',
    issuer: 'Italian National Olympiad Committees',
    location: 'Oggiono, Italy',
    category: 'Competition',
    summary: 'Reached national semifinals simultaneously across three distinct disciplines: Physics, Informatics, and Italian.',
  },
  {
    id: 'sns-ssm',
    year: 'Sep 2022',
    title: 'SNS & SSM Orientation Week',
    issuer: 'Scuola Normale Superiore & Scuola Superiore Meridionale',
    location: 'Naples, Italy',
    category: 'Academic',
    summary: 'Admitted via national merit selection to an interdisciplinary orientation week hosted by SNS and SSM.',
  },
  {
    id: 'nao-challenge',
    year: '2022',
    title: 'NAO Challenge — National Finalist',
    issuer: 'Scuola di Robotica · Italian Robotics Competition',
    location: 'Genoa, Italy',
    category: 'Robotics',
    summary: 'Reached the Italian National Finals with the NaoPoint interactive humanoid museum guide and hologram platform.',
    link: { label: 'Explore NaoPoint GitHub Org', url: 'https://github.com/NaoPoint' },
  },
  {
    id: 'bocconi-math',
    year: 'May 2019',
    title: 'International Championship of Mathematics — National Finalist',
    issuer: 'Bocconi University (PRISTEM)',
    location: 'Milan, Italy',
    category: 'Competition',
    summary: 'National finalist in the Italian Mathematical Games Championship organized by Bocconi University.',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Systems & Core Languages',
    items: [
      { name: 'C', focus: 'Low-level memory, pointers & fast routing engines', projectIds: ['movhex'] },
      { name: 'C++', focus: 'Competitive programming (SWERC) & high-throughput engines', projectIds: ['movhex', 'hashcode-judge'] },
      { name: 'Java', focus: 'Distributed MVC, TCP Sockets, Java RMI & JavaFX', projectIds: ['mesos'] },
      { name: 'Python', focus: 'PyTorch ML servers, Flask APIs, Quantum & scripting', projectIds: ['asl-recognition', 'shor', 'naopoint', 'nomenclatures'] },
      { name: 'C#', focus: 'Enterprise software internship & .NET tooling', projectIds: [] },
      { name: 'SQL / Postgres', focus: 'MySQL rankings, Supabase Postgres migrations & parameterized queries', projectIds: ['packron', 'mesos', 'typed-online'] },
    ],
  },
  {
    category: 'Web, Mobile & Scientific',
    items: [
      { name: 'TypeScript & JS', focus: 'Full-stack Next.js/React web apps & robotics dashboards', projectIds: ['packron', 'typed-online', 'naopoint'] },
      { name: 'React & Next.js', focus: 'Production interactive web applications, Leaflet maps & SSR', projectIds: ['packron'] },
      { name: 'PHP', focus: 'Full-stack backend architecture & input sanitization', projectIds: ['typed-online'] },
      { name: 'Dart / Flutter', focus: 'Cross-platform mobile utilities', projectIds: ['trip-calculator'] },
      { name: 'MATLAB', focus: 'Quantum circuit modeling & numerical analysis', projectIds: ['shor'] },
      { name: 'LaTeX', focus: 'Publication-grade technical monographs & proofs', projectIds: ['shor'] },
    ],
  },
  {
    category: 'Infrastructure, Security & Domains',
    items: [
      { name: 'Cybersecurity (OT & CTF)', focus: 'Non-destructive ICS/OT validation (Talonis), XSS/SQLi defense & CTFs', projectIds: ['talonis', 'typed-online', 'shor'] },
      { name: 'Docker & Git', focus: 'Reproducible builds, CI/CD & collaborative engineering', projectIds: ['talonis', 'packron', 'mesos', 'asl-recognition'] },
      { name: 'TCP Sockets & RMI', focus: 'Low-latency client-server sync & recovery protocols', projectIds: ['mesos'] },
      { name: 'PyTorch & OpenCV', focus: 'Real-time computer vision & transformer inference', projectIds: ['asl-recognition'] },
      { name: 'NAOqi SDK & LabVIEW', focus: 'Humanoid robotics orchestration & instrumentation', projectIds: ['naopoint', 'asl-recognition'] },
      { name: 'Supabase & AI APIs', focus: 'Auth, Postgres persistence & structured LLM generation', projectIds: ['packron'] },
    ],
  },
];

export const CERTIFICATIONS = [
  { name: 'ICDL IT Security', issuer: 'AICA / ICDL' },
  { name: 'ICDL Full Standard', issuer: 'AICA / ICDL' },
  { name: 'PoliCollege Python Programming', issuer: 'Politecnico di Milano' },
  { name: 'PoliCollege App Development', issuer: 'Politecnico di Milano' },
  { name: 'Trinity College GESE', issuer: 'Trinity College London' },
  { name: 'Startup Bootcamp', issuer: 'Entrepreneurship Track' },
];

export const SPOKEN_LANGUAGES: LanguageItem[] = [
  {
    code: 'IT',
    name: 'Italian',
    nativeName: 'Italiano',
    level: 'Native',
    percent: 100,
    greeting: 'Ciao! Tra algoritmi in C++, reti cloud e un buon espresso, sono sempre pronto a costruire qualcosa di veloce.',
    funNote: 'Born & raised near Lake Como / Milan — speaks with hands automatically enabled.',
  },
  {
    code: 'EN',
    name: 'English',
    nativeName: 'English',
    level: 'C1',
    percent: 80,
    greeting: 'Hey there! Always happy to chat about HPC, distributed systems, quantum algorithms, or a good CTF.',
    funNote: 'Daily academic & working language across PoliMi, Aalto, TU Delft, Patras & Luxembourg.',
  },
  {
    code: 'ES',
    name: 'Spanish',
    nativeName: 'Español',
    level: 'B2',
    percent: 62,
    greeting: '¡Hola! Entre código, viajes, salsa y bachata, siempre hay algo nuevo que aprender.',
    funNote: 'Practiced working in Font de sa Cala, Mallorca, and on late-night Latin dance floors.',
  },
  {
    code: 'DE',
    name: 'German',
    nativeName: 'Deutsch',
    level: 'B1',
    percent: 44,
    greeting: 'Hallo! Ich mag saubere Architektur, schnelle Systeme und internationale Teams.',
    funNote: 'Practiced around Luxembourg, Mallorca resort guests, and DACH road trips.',
  },
  {
    code: 'FR',
    name: 'French',
    nativeName: 'Français',
    level: 'A2',
    percent: 26,
    greeting: 'Salut ! Toujours curieux de découvrir de nouveaux systèmes, de nouvelles villes et de nouvelles langues.',
    funNote: 'Started in middle school and dusted off during my Erasmus+ semester in Esch-sur-Alzette, Luxembourg.',
  },
];

export const VOLUNTEERING = [
  {
    org: 'AVIS',
    fullName: 'Associazione Volontari Italiani del Sangue',
    role: 'Regular Blood Donor & Volunteer',
    description:
      'Active regular blood donor with AVIS — one of the simplest, highest-impact habits anyone healthy can keep.',
    impact: 'Every donation can help save up to three lives.',
  },
  {
    org: 'ADMO',
    fullName: 'Associazione Donatori Midollo Osseo',
    role: 'Registered Bone Marrow Donor Volunteer',
    description:
      'Typified and registered in the Italian Bone Marrow Donor Registry (IBMDR) through ADMO to stand ready for a genetic match.',
    impact: 'Genetic matches are as rare as 1 in 100,000 — every new donor widens hope.',
  },
];

export const HOBBIES = [
  {
    id: 'travel',
    name: 'International Travel',
    emoji: '✈️',
    quip: '5 universities, PackrOn road-trip plans, and a passport that refuses to sit still.',
  },
  {
    id: 'dance',
    name: 'Salsa & Bachata',
    emoji: '💃',
    quip: '1-2-3, pause, 5-6-7 — basically low-latency synchronization with better music.',
  },
  {
    id: 'piano',
    name: 'Playing Piano',
    emoji: '🎹',
    quip: 'Try the playable synth right beside this card — bonus points if you find a groove.',
  },
  {
    id: 'motorcycles',
    name: 'Motorcycles',
    emoji: '🏍️',
    quip: 'Lake Como mountain hairpins > highway straight lines. Every single time.',
  },
  {
    id: 'tennis',
    name: 'Tennis',
    emoji: '🎾',
    quip: 'Spin, geometry, and split-second decision trees on clay or hard court.',
  },
  {
    id: 'swim-fit',
    name: 'Swimming & Fitness',
    emoji: '🏊',
    quip: 'Best garbage collector for clearing mental cache after debugging C++ pointers.',
  },
];

export const EASTER_EGGS: EasterEggDef[] = [
  {
    id: 'konami',
    title: 'Quantum Overdrive',
    badge: '↑↑↓↓←→←→BA',
    hint: 'Enter the classic Konami Code on your keyboard anywhere on the site.',
    unlockedMessage: 'Konami Code accepted! Secret Quantum Overdrive theme unlocked.',
  },
  {
    id: 'ctf-flag',
    title: 'CTF Flag Hunter',
    badge: 'SP{...}',
    hint: 'Inspect the HTML source or DevTools Console for a Base64 clue, then submit it in the Terminal (Ctrl+K) with `flag <value>`.',
    unlockedMessage: 'Flag verified! True CTF spirit — Reply Challenge would be proud.',
  },
  {
    id: 'portrait-vibe',
    title: 'Full Spectrum',
    badge: '5× Lens',
    hint: 'Explore all 5 engineering & life focus lenses on Simone’s Hero dossier card.',
    unlockedMessage: 'Full Spectrum explored! From bare-metal HPC and Talonis OT security to piano & travel.',
  },
  {
    id: 'piano-maestro',
    title: 'Midnight Pianist',
    badge: '🎹 6+ Notes',
    hint: 'Play at least 6 notes (or press “Play Riff”) on the Web Audio Piano in the Beyond Code section.',
    unlockedMessage: 'Bravo! Acoustic harmony achieved via pure Web Audio oscillators.',
  },
  {
    id: 'quantum-cracker',
    title: 'RSA Breaker',
    badge: 'Factor N',
    hint: 'Open the Shor’s Algorithm interactive lab and run quantum factorization on a semiprime.',
    unlockedMessage: 'Semiprime factored! Shor’s period-finding subroutine collapsed cleanly.',
  },
  {
    id: 'movhex-max',
    title: 'Hex Labyrinth Master',
    badge: 'Max Path',
    hint: 'In the Movhex lab, turn off the Air Route and sculpt walls (×) and mountains (4) to engineer the highest possible finite Dijkstra shortest-path cost from S to G.',
    unlockedMessage: 'Exact global optimum reached (cost 65 across 16 mountains + G) — only 2 symmetric snake-in-the-box paths achieve it out of 5.5 × 10¹⁵ board states!',
  },
  {
    id: 'root-hire',
    title: 'Root Access Granted',
    badge: 'sudo hire',
    hint: 'Open the built-in shell (Ctrl+K / Cmd+K) and try an ambitious sudo command.',
    unlockedMessage: 'sudo hire simone -> exit code 0. Espresso & onboarding ready!',
  },
];
