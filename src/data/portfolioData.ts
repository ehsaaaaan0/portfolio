export interface ExperienceRole {
  id: string;
  company: string;
  location: string;
  role: string;
  period: string;
  highlights: string[];
  stack: string[];
}

export type ProjectCategory = 'all' | 'backend' | 'android' | 'ai-tooling';

export interface FeaturedProject {
  id: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, 'all'>;
  categoryLabel: string;
  description: string;
  architectureNote: string;
  stack: string[];
  githubUrl?: string;
  secondaryGithubUrl?: string;
  sourceBadge: string;
  previewType: 'microservices' | 'aroom' | 'ecommerce' | 'fitme' | 'gitcontext' | 'binview';
  highlights: string[];
}

export interface GitHubRepoItem {
  name: string;
  full_name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  fork: boolean;
  pushed_at: string;
}

export interface OpenSourceContribution {
  id: string;
  repo: string;
  title: string;
  url: string;
  kind: 'pr' | 'issue';
  status: 'merged' | 'open' | 'closed';
  date: string;
  summary: string;
}

export interface ResearchItem {
  id: string;
  title: string;
  metric: string;
  metricLabel: string;
  summary: string;
  tags: string[];
  visualType: 'qat' | 'apk';
}

export const PROFILE = {
  name: 'Ehsan Abid',
  mark: 'Ehsan.',
  roleLine1: 'Backend & Mobile',
  roleLine2: 'Systems Engineer.',
  location: 'Vienna, Austria',
  availability: 'MSc CS @ University of Vienna · Open to Roles',
  email: 'ehsanabid0@gmail.com',
  githubUsername: 'ehsaaaaan0',
  githubUrl: 'https://github.com/ehsaaaaan0',
  linkedinHandle: 'in/ehsanabid0',
  linkedinUrl: 'https://www.linkedin.com/in/ehsanabid0',
  resumePdfUrl: `${import.meta.env.BASE_URL}Ehsan-Abid-CV.pdf`,
  resumeDownloadName: 'Ehsan_Abid_Resume.pdf',
  summary:
    'I engineer resilient Spring Boot microservices, native Kotlin & Jetpack Compose apps, and static analysis tooling for Infrastructure as Code and Android security.',
  githubBio:
    'Software Engineer | Java & Spring Boot Developer | Android App Developer | Backend & Mobile Solutions | Open to Opportunities',
};

export const CORE_PILLARS = [
  {
    id: 'backend',
    code: '01',
    title: 'Distributed Backend',
    subtitle: 'Spring Boot · Kafka · gRPC · AWS',
    metrics: [
      { label: 'Messaging', value: 'Kafka + gRPC' },
      { label: 'Persistence', value: 'PostgreSQL ACID' },
      { label: 'Delivery', value: 'Docker · AWS · CI/CD' },
    ],
    nodes: ['JWT Gateway', 'gRPC Core', 'Kafka Bus', 'Postgres'],
  },
  {
    id: 'android',
    code: '02',
    title: 'Native Android & AR',
    subtitle: 'Kotlin · Jetpack Compose · ARCore · ML Kit',
    metrics: [
      { label: 'Architecture', value: 'MVVM · Clean · Hilt' },
      { label: 'Offline', value: 'Room + Retrofit' },
      { label: 'Edge AI', value: 'ARCore · ML Kit' },
    ],
    nodes: ['Compose UI', 'Flow State', 'Hilt DI', 'Room Cache'],
  },
  {
    id: 'research',
    code: '03',
    title: 'Static Analysis & AI',
    subtitle: 'IaC Thesis · APK Bytecode · PyTorch QAT',
    metrics: [
      { label: 'MSc Thesis', value: 'IaC Static Analysis' },
      { label: 'QAT Accuracy', value: 'Up to 99.2%' },
      { label: 'APK Scanner', value: '30 Real APKs' },
    ],
    nodes: ['AST / IR', 'Rule Engine', 'Bytecode', 'PyTorch QAT'],
  },
] as const;

export const EXPERIENCE_ITEMS: ExperienceRole[] = [
  {
    id: 'devpedia-backend',
    company: 'The DeveloperPedia',
    location: 'Lahore, Pakistan',
    role: 'Backend Developer',
    period: 'May 2023 – Jan 2024',
    highlights: [
      'Built REST APIs and event-driven microservices with Spring Boot, Java and Kotlin; Apache Kafka for asynchronous messaging, PostgreSQL with JPA/Hibernate for data access.',
      'Rebuilt the data synchronization engine with transaction management and ACID-compliant design, cutting sync failures in production.',
      'Improved API latency with request caching and profiling; JUnit and Mockito tests, CI/CD with Git and Gradle. Also helped on the Android app, fixing bugs and reviewing mobile code.',
    ],
    stack: ['Spring Boot', 'Java', 'Kotlin', 'Apache Kafka', 'PostgreSQL', 'JPA/Hibernate', 'JUnit', 'Mockito', 'Gradle'],
  },
  {
    id: 'devpedia-android',
    company: 'The DeveloperPedia',
    location: 'Lahore, Pakistan',
    role: 'Android Developer',
    period: 'Jan 2023 – Apr 2023',
    highlights: [
      'Developed Android features with Kotlin, Jetpack Compose and Flutter; coroutines and Flow for network calls and background work.',
      'Fixed production bugs and improved stability and crash-free sessions across Android devices.',
    ],
    stack: ['Kotlin', 'Jetpack Compose', 'Flutter', 'Coroutines', 'Flow'],
  },
  {
    id: 'canva-solutions',
    company: 'Canva Solutions',
    location: 'Sargodha, Pakistan',
    role: 'Android Developer',
    period: 'Jun 2022 – Jan 2023',
    highlights: [
      'Worked on production Android apps used by real customers; built features, fixed bugs and shipped through release cycles.',
      'Refactored code to MVVM with dependency injection (Dagger/Hilt), clean architecture and SOLID principles.',
      'JUnit and Mockito unit tests with Crashlytics monitoring to cut post-release defects; Retrofit and Room for offline-first data.',
    ],
    stack: ['Kotlin', 'Java', 'MVVM', 'Dagger/Hilt', 'Clean Architecture', 'Retrofit', 'Room', 'Crashlytics'],
  },
];

export const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    id: 'distributed-microservices',
    title: 'Distributed Microservices Platform',
    subtitle: 'Event-Driven Cloud Architecture',
    category: 'backend',
    categoryLabel: 'Backend & Cloud',
    description:
      'Microservices system with gRPC service calls, Kafka event streaming and a JWT API gateway, deployed on AWS via CloudFormation.',
    architectureNote:
      'Decoupled service boundaries using synchronous gRPC for low-latency RPCs and Kafka topics for eventual consistency across containerized AWS workloads.',
    stack: ['Spring Boot', 'Apache Kafka', 'gRPC', 'PostgreSQL', 'Docker', 'AWS'],
    githubUrl: 'https://github.com/ehsaaaaan0/Management-System-with-Microservices-Java-Spring-Boot-AWS',
    secondaryGithubUrl: 'https://github.com/ehsaaaaan0/Java-Full-Stack-Spring-Boot-AI-Microservice-Project-Spring-Boot-Keycloak-React',
    sourceBadge: 'Resume + GitHub',
    previewType: 'microservices',
    highlights: [
      'JWT-authenticated API gateway routing across isolated Spring Boot services',
      'Inter-service gRPC contracts paired with Kafka asynchronous event streams',
      'Infrastructure provisioned on AWS using CloudFormation & Docker containers',
    ],
  },
  {
    id: 'aroom',
    title: 'ARoom',
    subtitle: '3D Augmented Reality Interior Preview',
    category: 'android',
    categoryLabel: 'Android & AR',
    description:
      'App for previewing 3D furniture models in real rooms using ARCore, with reactive UI state via Kotlin Flow, Hilt DI, and Firebase.',
    architectureNote:
      'Combines ARCore spatial plane detection and Sceneform rendering with unidirectional Kotlin Flow UI state and Hilt dependency injection.',
    stack: ['Kotlin', 'Jetpack Compose', 'ARCore', 'Hilt', 'Firebase', 'Kotlin Flow'],
    githubUrl: 'https://github.com/ehsaaaaan0/ARoom',
    sourceBadge: 'Resume + GitHub',
    previewType: 'aroom',
    highlights: [
      'Real-time plane anchoring to place and inspect 3D furniture models in physical space',
      'Reactive UI state management driven by Kotlin Flow & Jetpack Compose',
      'Hilt dependency injection with Firebase-backed 3D catalog sync',
    ],
  },
  {
    id: 'multivendor-ecommerce',
    title: 'Multivendor eCommerce App',
    subtitle: 'Offline-First Android Commerce',
    category: 'android',
    categoryLabel: 'Android & Mobile',
    description:
      'Offline-first shopping app with Room caching and real-time vendor dashboard sync over REST APIs using clean MVVM architecture.',
    architectureNote:
      'Single source of truth powered by Room database backing Retrofit network synchronization so buyers browse seamlessly even under unstable connectivity.',
    stack: ['Kotlin', 'Room', 'Retrofit', 'MVVM', 'REST APIs'],
    sourceBadge: 'Resume Project',
    previewType: 'ecommerce',
    highlights: [
      'Offline-first Room persistence layer with deterministic cache invalidation',
      'Real-time vendor inventory & order dashboard sync via Retrofit REST endpoints',
      'Testable MVVM presentation state cleanly separated from data repositories',
    ],
  },
  {
    id: 'fitme',
    title: 'FitMe',
    subtitle: 'On-Device ML Pose Tracking',
    category: 'android',
    categoryLabel: 'Android & Edge ML',
    description:
      'Workout tracking app with on-device ML Kit pose detection for real-time form feedback and Firebase workout telemetry.',
    architectureNote:
      'Executes frame-by-frame skeletal landmark inference locally on-device with ML Kit to eliminate cloud round-trip latency during exercise reps.',
    stack: ['Kotlin', 'ML Kit', 'Firebase', 'CameraX'],
    sourceBadge: 'Resume Project',
    previewType: 'fitme',
    highlights: [
      'Real-time skeletal keypoint detection running entirely on-device via ML Kit',
      'Instant posture angle evaluation and live rep-form feedback',
      'Cloud workout history and session progress synchronized with Firebase',
    ],
  },
  {
    id: 'gitcontext',
    title: 'GitContext',
    subtitle: 'Vector-Indexed Codebase Companion',
    category: 'ai-tooling',
    categoryLabel: 'AI & Developer Tooling',
    description:
      'Full-stack codebase companion that indexes GitHub repositories into high-dimensional vector space for navigating architecture with line-level citation accuracy.',
    architectureNote:
      'Bridges natural-language architectural queries and AST/chunked repository embeddings so answers cite exact files and line ranges.',
    stack: ['TypeScript', 'Vector Search', 'GitHub API', 'Full-Stack'],
    githubUrl: 'https://github.com/ehsaaaaan0/GitContext',
    sourceBadge: 'GitHub Featured',
    previewType: 'gitcontext',
    highlights: [
      'Indexes full GitHub repositories into high-dimensional vector embeddings',
      'Architectural exploration with exact file-path and line-level citations',
      'Built in TypeScript for reliable schema boundaries and fast query execution',
    ],
  },
  {
    id: 'binview',
    title: 'BinView — Binary File Viewer',
    subtitle: 'Android Raw Hex & PDF Inspector',
    category: 'android',
    categoryLabel: 'Android Utility',
    description:
      'Android application for developers and analysts to inspect raw binary data of any device file and export structured views or PDF documents.',
    architectureNote:
      'Streams arbitrary device files into paged hexadecimal and ASCII inspection buffers without exhausting mobile heap memory.',
    stack: ['Java', 'Android SDK', 'Binary I/O', 'PDF Generation'],
    githubUrl: 'https://github.com/ehsaaaaan0/Binary-File-Viewer',
    sourceBadge: 'GitHub Featured',
    previewType: 'binview',
    highlights: [
      'Inspect raw hex bytes and decoded representations for any on-device file',
      'Converts parsed binary views into human-readable formats and PDF reports',
      'Built in Java with memory-conscious streaming buffers for large files',
    ],
  },
];

export const SEED_GITHUB_USER = {
  login: 'ehsaaaaan0',
  name: 'ehsan0',
  bio: PROFILE.githubBio,
  location: 'Vienna, Austria',
  public_repos: 33,
  followers: 1,
  following: 1,
  html_url: 'https://github.com/ehsaaaaan0',
  avatar_url: 'https://avatars.githubusercontent.com/u/104595541?v=4',
};

export const SEED_GITHUB_REPOS: GitHubRepoItem[] = [
  {
    name: 'GitContext',
    full_name: 'ehsaaaaan0/GitContext',
    description:
      'Full-stack codebase companion indexing GitHub repositories into high-dimensional vector space with line-level citation accuracy.',
    html_url: 'https://github.com/ehsaaaaan0/GitContext',
    homepage: null,
    language: 'TypeScript',
    stargazers_count: 0,
    forks_count: 0,
    fork: false,
    pushed_at: '2026-11-08T00:18:26Z',
  },
  {
    name: 'MindForge',
    full_name: 'ehsaaaaan0/MindForge',
    description: 'Full Stack React Project (Agentic App Builder) - Next JS, Supabase, TypeScript, Cline, Shadcn.',
    html_url: 'https://github.com/ehsaaaaan0/MindForge',
    homepage: null,
    language: 'TypeScript',
    stargazers_count: 0,
    forks_count: 0,
    fork: false,
    pushed_at: '2026-07-09T18:28:11Z',
  },
  {
    name: 'Java-Full-Stack-Spring-Boot-AI-Microservice-Project-Spring-Boot-Keycloak-React',
    full_name: 'ehsaaaaan0/Java-Full-Stack-Spring-Boot-AI-Microservice-Project-Spring-Boot-Keycloak-React',
    description: 'Spring Boot AI Microservice architecture with Keycloak authentication and React client.',
    html_url: 'https://github.com/ehsaaaaan0/Java-Full-Stack-Spring-Boot-AI-Microservice-Project-Spring-Boot-Keycloak-React',
    homepage: null,
    language: 'Java',
    stargazers_count: 0,
    forks_count: 0,
    fork: false,
    pushed_at: '2026-06-07T22:50:22Z',
  },
  {
    name: 'Management-System-with-Microservices-Java-Spring-Boot-AWS',
    full_name: 'ehsaaaaan0/Management-System-with-Microservices-Java-Spring-Boot-AWS',
    description: 'Production-Ready Patient Management System with Microservices: Java, Spring Boot, AWS.',
    html_url: 'https://github.com/ehsaaaaan0/Management-System-with-Microservices-Java-Spring-Boot-AWS',
    homepage: null,
    language: 'Java',
    stargazers_count: 0,
    forks_count: 0,
    fork: false,
    pushed_at: '2026-04-11T17:32:00Z',
  },
  {
    name: 'ARoom',
    full_name: 'ehsaaaaan0/ARoom',
    description: 'ARoom bridges furniture shopping with Kotlin, Sceneform/ARCore, Hilt DI, and Firebase.',
    html_url: 'https://github.com/ehsaaaaan0/ARoom',
    homepage: null,
    language: 'Kotlin',
    stargazers_count: 0,
    forks_count: 0,
    fork: false,
    pushed_at: '2026-01-11T15:27:22Z',
  },
  {
    name: 'Urdu-Custom-Keyboard',
    full_name: 'ehsaaaaan0/Urdu-Custom-Keyboard',
    description: 'Specialized Android Input Method Editor (IME) featuring Noto Nastaliq Urdu font and custom layout.',
    html_url: 'https://github.com/ehsaaaaan0/Urdu-Custom-Keyboard',
    homepage: null,
    language: 'Java',
    stargazers_count: 0,
    forks_count: 0,
    fork: false,
    pushed_at: '2026-01-08T18:04:38Z',
  },
  {
    name: 'Binary-File-Viewer',
    full_name: 'ehsaaaaan0/Binary-File-Viewer',
    description: 'BinView: Android application to explore, analyze, and convert raw binary files into human-readable formats or PDFs.',
    html_url: 'https://github.com/ehsaaaaan0/Binary-File-Viewer',
    homepage: null,
    language: 'Java',
    stargazers_count: 0,
    forks_count: 0,
    fork: false,
    pushed_at: '2026-01-08T17:26:20Z',
  },
  {
    name: 'Task-Management-App-Using-Flutter-Riverpod-2.0',
    full_name: 'ehsaaaaan0/Task-Management-App-Using-Flutter-Riverpod-2.0',
    description: 'Task Management App using Flutter Riverpod 2.0 with local notifications and SQLite.',
    html_url: 'https://github.com/ehsaaaaan0/Task-Management-App-Using-Flutter-Riverpod-2.0',
    homepage: null,
    language: 'Dart',
    stargazers_count: 0,
    forks_count: 0,
    fork: false,
    pushed_at: '2024-09-03T16:32:21Z',
  },
  {
    name: 'time-tracker',
    full_name: 'ehsaaaaan0/time-tracker',
    description: 'Android time tracking application helping users manage projects and track hours efficiently.',
    html_url: 'https://github.com/ehsaaaaan0/time-tracker',
    homepage: null,
    language: 'Java',
    stargazers_count: 0,
    forks_count: 0,
    fork: false,
    pushed_at: '2026-01-09T16:54:32Z',
  },
  {
    name: 'beeride',
    full_name: 'ehsaaaaan0/beeride',
    description: 'Cross-platform Flutter/Dart mobility application.',
    html_url: 'https://github.com/ehsaaaaan0/beeride',
    homepage: null,
    language: 'Dart',
    stargazers_count: 1,
    forks_count: 0,
    fork: false,
    pushed_at: '2023-01-02T07:45:10Z',
  },
];

export const SEED_OPEN_SOURCE: OpenSourceContribution[] = [
  {
    id: 'openultron-124',
    repo: 'codeWithNitish01/OpenUltron',
    title: 'feat: add HUD hands-free toggle (fixes #102)',
    url: 'https://github.com/codeWithNitish01/OpenUltron/pull/124',
    kind: 'pr',
    status: 'merged',
    date: '2026-12-20',
    summary: 'Implemented hands-free toggle control directly in the neural-orb HUD.',
  },
  {
    id: 'openultron-118',
    repo: 'codeWithNitish01/OpenUltron',
    title: 'fix: speed up Ollama fallback and skip dead OmniRoute port (#102)',
    url: 'https://github.com/codeWithNitish01/OpenUltron/pull/118',
    kind: 'pr',
    status: 'merged',
    date: '2026-12-21',
    summary: 'Eliminated timeout stalls when switching from unreachable routing endpoints to local Ollama.',
  },
  {
    id: 'openultron-143',
    repo: 'codeWithNitish01/OpenUltron',
    title: 'fix(android): address phone link and key storage security feedback (refs #136)',
    url: 'https://github.com/codeWithNitish01/OpenUltron/pull/143',
    kind: 'pr',
    status: 'open',
    date: '2026-12-21',
    summary: 'Hardened Android companion key storage and device pairing validation.',
  },
  {
    id: 'openultron-101',
    repo: 'codeWithNitish01/OpenUltron',
    title: 'fix: boost quiet wake bursts and harden HUD mic fallback (#77)',
    url: 'https://github.com/codeWithNitish01/OpenUltron/pull/101',
    kind: 'pr',
    status: 'open',
    date: '2026-12-19',
    summary: 'Improved low-amplitude wake word capture and audio device fallback handling.',
  },
  {
    id: 'solidtime-1449',
    repo: 'solidtime-io/solidtime',
    title: 'keep current page in project list after edits',
    url: 'https://github.com/solidtime-io/solidtime/pull/1449',
    kind: 'pr',
    status: 'open',
    date: '2026-12-11',
    summary: 'Preserved pagination cursor state across project edits in the open-source time tracker.',
  },
  {
    id: 'quarkus-33528',
    repo: 'quarkusio/quarkus',
    title: 'fix and document console-aliases.txt (#33528)',
    url: 'https://github.com/quarkusio/quarkus/issues/33528',
    kind: 'issue',
    status: 'open',
    date: '2026-12-21',
    summary: 'Contributed troubleshooting notes and documentation context to Quarkus CLI console aliases.',
  },
];

export const EDUCATION_ITEMS = [
  {
    id: 'univie',
    institution: 'University of Vienna',
    location: 'Vienna, Austria',
    degree: 'MSc Computer Science',
    period: '2024 – Present',
    thesis: 'Thesis: Static Analysis for Infrastructure as Code / IaC',
  },
  {
    id: 'uol',
    institution: 'University of Lahore',
    location: 'Lahore, Pakistan',
    degree: 'BS Software Engineering',
    period: '2018 – 2022',
    thesis: 'Core foundations in distributed systems, software architecture, and algorithms.',
  },
];

export const RESEARCH_SPOTLIGHTS: ResearchItem[] = [
  {
    id: 'qat-oscillation',
    title: 'QAT Oscillation Analysis',
    metric: '99.2%',
    metricLabel: 'Test Accuracy',
    summary:
      'PyTorch quantization-aware training of ResNet-18 and MobileNetV2 on MNIST and CIFAR, tracking latent weight oscillation dynamics during training.',
    tags: ['PyTorch', 'ResNet-18', 'MobileNetV2', 'MNIST / CIFAR', 'QAT'],
    visualType: 'qat',
  },
  {
    id: 'apk-obfuscation',
    title: 'APK Bytecode Obfuscation Detector',
    metric: '30 APKs',
    metricLabel: 'Real-World Corpus',
    summary:
      'Static analysis tool that disassembles Android APKs to uncover hidden control-flow and identifier obfuscation patterns that standard scanners miss.',
    tags: ['Static Analysis', 'Android Bytecode', 'Disassembly', 'Security'],
    visualType: 'apk',
  },
];

export const SKILL_GROUPS = [
  {
    id: 'languages',
    label: 'Languages',
    items: ['Java', 'Kotlin', 'Python', 'SQL', 'JavaScript', 'TypeScript', 'Dart'],
  },
  {
    id: 'backend',
    label: 'Backend & Cloud',
    items: [
      'Spring Boot',
      'REST APIs',
      'Microservices',
      'Apache Kafka',
      'PostgreSQL',
      'JPA/Hibernate',
      'Docker',
      'AWS',
      'CI/CD',
      'Git',
      'Gradle',
      'Maven',
    ],
  },
  {
    id: 'mobile',
    label: 'Android & Mobile',
    items: [
      'Android SDK',
      'Jetpack Compose',
      'Kotlin Coroutines',
      'Flow',
      'MVVM',
      'Clean Architecture',
      'Dagger/Hilt',
      'Retrofit',
      'Room',
      'Firebase',
    ],
  },
  {
    id: 'quality-web',
    label: 'Web, Testing & Tooling',
    items: [
      'React',
      'JUnit',
      'Mockito',
      'TDD',
      'IntelliJ IDEA',
      'Android Studio',
      'Postman',
      'Jira',
      'Agile/Scrum',
    ],
  },
];

export const SPOKEN_LANGUAGES = [
  { language: 'English', level: 'C1 — Full Professional' },
  { language: 'German', level: 'A2 — Elementary' },
];

export const INTERESTS = [
  'Open-source contribution',
  'Building Android apps',
  'Java and Android community',
];
