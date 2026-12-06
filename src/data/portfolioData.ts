export interface ExperienceContribution {
  id: string;
  category: 'APIs & Architecture' | 'Data & Search' | 'Workflows & Operations';
  summary: string;
  detail: string;
  technologies: string[];
}

export interface SkillGroup {
  id: string;
  category: string;
  items: {
    name: string;
    context: 'Production' | 'Project' | 'Tooling';
    note?: string;
  }[];
}

export interface ArchitectureNode {
  id: string;
  label: string;
  sublabel: string;
  layer: 'client' | 'api' | 'ai' | 'data' | 'analytics' | 'infra';
  role: string;
  details: string[];
}

export const PROFILE = {
  name: 'Javeriya Taj',
  title: 'Java Backend Engineer',
  experienceLabel: '2.8 years',
  company: 'NextTrial AI',
  roleAtCompany: 'Software Engineer I (Backend)',
  durationAtCompany: 'April 2024 – Present',
  location: 'Bengaluru, Karnataka, India',
  shortLocation: 'Bengaluru, India',
  email: 'javeriyataj34@gmail.com',
  phone: '+91 6360352006',
  photoUrl: '/assets/aistudio/Javeriya_professional_photo_c877e5d1.jpeg',
  resumeUrl: '/assets/aistudio/Javeriya_2026_Backend_Engineer_00502e20.pdf',
  resumeFileName: 'Javeriya_Taj_Java_Backend_Engineer_Resume.pdf',
  links: {
    github: 'https://github.com/Javeriya2/',
    linkedin: 'https://www.linkedin.com/in/javeriya-taj/',
    leetcode: 'https://leetcode.com/u/SilentStack/',
  },
  hero: {
    greeting: "Hi, I'm Javeriya Taj.",
    headline:
      'Building reliable backend systems through clean APIs, database engineering and practical problem-solving.',
    supportingText:
      'Java Backend Engineer with 2.8 years of experience developing backend applications using Java, Spring Boot, REST APIs, microservices and database technologies.',
    positioning:
      'Java Backend Engineer building reliable backend applications, designing APIs, optimizing database operations, and solving real-world engineering problems.',
    tags: [
      'Java',
      'Spring Boot',
      'Microservices',
      'PostgreSQL',
      'MySQL',
      'Elasticsearch',
      'Redis',
      'Docker',
      'AWS',
    ],
  },
};

export const ABOUT_DATA = {
  lead: 'I am a practical backend engineer who enjoys understanding how systems work internally—from REST controller contracts and ORM query execution plans to data synchronization pipelines and JVM diagnostics.',
  paragraphs: [
    'With 2.8 years of experience building Java and Spring Boot applications, my day-to-day work centers on designing and maintaining RESTful APIs within microservices architectures, modeling relational schemas, and integrating PostgreSQL, MySQL, and Elasticsearch.',
    'Beyond feature delivery, I spend significant time analyzing query execution behavior—catching N+1 fetch patterns, reviewing indexing strategies, implementing Hibernate/JPA soft-delete interceptors, and automating recurring synchronization tasks with Quartz Scheduler.',
    'When production issues surface, I investigate application logs and JVM Garbage Collection logs to isolate root causes, validate hotfixes, and support Docker-based deployments. Outside of daily engineering work, I actively study Low-Level Design, SOLID principles, and data structures to write cleaner, more maintainable systems.',
  ],
  focusAreas: [
    {
      title: 'Backend Services & APIs',
      description:
        'Designing clean controller-service-repository boundaries, validation contracts, and multi-step BPMN/Drools workflows in Java and Spring Boot.',
    },
    {
      title: 'Databases & Search Sync',
      description:
        'Working across PostgreSQL, MySQL, and Elasticsearch—structuring schemas, optimizing slow queries, and maintaining batch synchronization pipelines.',
    },
    {
      title: 'Production Reliability',
      description:
        'Troubleshooting backend failures through application and JVM GC log analysis, supporting Docker deployments, UAT, hotfixes, and production releases.',
    },
  ],
};

export const EXPERIENCE_CONTRIBUTIONS: ExperienceContribution[] = [
  {
    id: 'rest-microservices',
    category: 'APIs & Architecture',
    summary:
      'Developed and maintained RESTful APIs using Java and Spring Boot in a microservices-based architecture, implementing backend business logic, database operations and service integrations across application modules.',
    detail:
      'Structured modular backend endpoints with clear separation between HTTP request handling, business validation, transactional service orchestration, and repository access.',
    technologies: ['Java', 'Spring Boot', 'REST APIs', 'Microservices'],
  },
  {
    id: 'db-integrations',
    category: 'Data & Search',
    summary:
      'Implemented database integrations using PostgreSQL, MySQL and Elasticsearch, including search queries, aggregations and data retrieval for application reporting.',
    detail:
      'Built data retrieval queries and search aggregations tailored to application reporting views while keeping transactional relational stores and search indices aligned.',
    technologies: ['PostgreSQL', 'MySQL', 'Elasticsearch'],
  },
  {
    id: 'soft-delete',
    category: 'Data & Search',
    summary:
      'Implemented soft-delete functionality using Hibernate/JPA interceptors and audit logging, preserving historical records while supporting data retention and audit requirements.',
    detail:
      'Ensured logical deletion updates lifecycle flags and writes audit metadata instead of physically purging rows, keeping historical records traceable and excluded from standard reads.',
    technologies: ['Hibernate', 'JPA Interceptors', 'Audit Logging'],
  },
  {
    id: 'pg-es-sync',
    category: 'Data & Search',
    summary:
      'Worked on PostgreSQL-to-Elasticsearch data synchronization, implementing record validation, duplicate checks and batch updates. Used Quartz Scheduler for recurring synchronization and processing tasks.',
    detail:
      'Automated periodic synchronization jobs with record validation, duplicate detection, controlled batch updates, job execution tracking, and failure handling.',
    technologies: ['PostgreSQL', 'Elasticsearch', 'Quartz Scheduler', 'Batch Processing'],
  },
  {
    id: 'query-optimization',
    category: 'Data & Search',
    summary:
      'Analyzed and optimized database queries by identifying N+1 query issues, slow-running queries and inefficient data-fetching patterns, applying query and indexing optimizations to improve database performance and API response times.',
    detail:
      'Inspected generated SQL statements and entity fetch behavior to replace repeated per-entity lookups with targeted fetch strategies and appropriate database indexes.',
    technologies: ['SQL', 'Hibernate/JPA', 'Indexing', 'Query Analysis'],
  },
  {
    id: 'module-db-design',
    category: 'APIs & Architecture',
    summary:
      'Contributed to backend module and database design, including schema structuring, entity relationships, API interactions and reusable business logic, following object-oriented design principles.',
    detail:
      'Modeled table relationships, foreign-key boundaries, and reusable service components to keep modules cohesive as application requirements evolved.',
    technologies: ['OOP', 'Schema Design', 'Entity Modeling', 'Java'],
  },
  {
    id: 'bpmn-drools',
    category: 'Workflows & Operations',
    summary:
      'Implemented multi-step BPMN workflows using Activiti and Drools for automated assessment and validation logic, maintaining workflow execution and audit trails.',
    detail:
      'Connected multi-stage process steps with rule-based validation evaluations while recording execution state transitions for traceability.',
    technologies: ['Activiti', 'BPMN', 'Drools'],
  },
  {
    id: 'prod-debugging',
    category: 'Workflows & Operations',
    summary:
      'Investigated production issues by analyzing application logs and JVM Garbage Collection logs, troubleshooting backend failures and implementing fixes. Supported Docker-based deployments, AWS environments, hotfixes and production releases.',
    detail:
      'Diagnosed runtime errors and memory/GC behavior from production logs, validated hotfix builds through UAT, and supported containerized release cycles.',
    technologies: ['JVM GC Logs', 'Docker', 'AWS', 'Production Support'],
  },
];

export const SMART_GPAY_PROJECT = {
  title: 'Smart GPay: Natural Language UPI Payment Assistant',
  subtitle: 'Patchamomma 2026 · Featured Backend & AI Systems Project',
  disclaimer:
    'Simulated / Prototype Payment Workflow — This project models natural-language UPI operation parsing, validation, compliance tracking, and transaction analytics. It does not connect to live banking networks or execute real money transfers.',
  overview:
    'Smart GPay is an LLM-powered UPI payment assistant designed around a structured Java/Spring Boot backend. It interprets natural-language payment requests using Google Gemini on Vertex AI with strict ResponseSchema enforcement, validates parsed intent before persistence, records relational transaction and audit trails in PostgreSQL, and feeds transaction analytics to BigQuery and a Reporting Engine API.',
  problem:
    'Conventional payment flows require users to navigate rigid multi-screen forms for routine transfers and lookups. Conversely, passing raw user prompts directly to an LLM introduces unvalidated outputs and unreliable downstream execution. Smart GPay bridges natural language input with deterministic backend validation, structured schemas, and traceable database state.',
  keyFeatures: [
    'End-to-end Spring Boot backend processing natural-language payment intent into structured transaction operations.',
    'Google Gemini LLM integration via Vertex AI ResponseSchema for deterministic JSON intent extraction.',
    'Structured output validation and fallback error handling to reject malformed or ambiguous requests safely.',
    'Relational PostgreSQL schema supporting transaction records, compliance tracking fields, and audit logging.',
    'BigQuery + Cloud Run transaction analytics pipeline connected to a Reporting Engine API for executive dashboards and compliance reporting.',
    'Containerized deployment on Google Cloud Run with Docker and documented architecture for maintainability.',
  ],
  techStack: [
    'Java',
    'Spring Boot',
    'PostgreSQL',
    'Vertex AI',
    'Google Gemini LLM',
    'BigQuery',
    'Google Cloud Run',
    'Docker',
  ],
  links: {
    github: 'https://github.com/Javeriya2/smart-gpay',
    live: 'https://ais-pre-y7axbb26y2zgj5kr77v5zb-149249617137.asia-east1.run.app',
    demoVideo: 'https://youtu.be/sFOiWEzSd4Y',
  },
  implementationPillars: [
    {
      title: 'Backend Implementation & Data Architecture',
      points: [
        'Designed the Spring Boot service layers separating request ingestion, AI intent parsing, validation, and transaction persistence.',
        'Architected the PostgreSQL relational schema to store transaction state alongside compliance tracking metadata and immutable audit log entries.',
      ],
    },
    {
      title: 'Gemini & Vertex AI ResponseSchema Integration',
      points: [
        'Configured Vertex AI ResponseSchema to constrain Gemini outputs to a typed JSON contract representing UPI operations (action type, recipient identifier, amount, and remarks).',
        'Added server-side structured output validation and fallback error handling so invalid or incomplete LLM responses never mutate transaction state.',
      ],
    },
    {
      title: 'Analytics Pipeline & Cloud Run Deployment',
      points: [
        'Built a transaction analytics pipeline using BigQuery and Cloud Run, exposing aggregated insights through a Reporting Engine API.',
        'Packaged the Spring Boot backend with Docker for serverless deployment on Google Cloud Run with auto-scaling support.',
      ],
    },
  ],
  architectureNodes: [
    {
      id: 'user-input',
      label: 'Natural Language Input',
      sublabel: 'User Prompt',
      layer: 'client',
      role: 'Captures conversational payment requests (e.g., recipient, amount, or status inquiry).',
      details: [
        'Accepts free-form natural language payment instructions from the user interface.',
        'Forwards request payloads over HTTPS to the Spring Boot backend.',
      ],
    },
    {
      id: 'spring-boot',
      label: 'Spring Boot Backend',
      sublabel: 'Cloud Run · Docker',
      layer: 'api',
      role: 'Core orchestration service running in a containerized Cloud Run environment.',
      details: [
        'Handles API routing, request validation, and orchestration between AI parsing and data stores.',
        'Deployed as a Docker container on Google Cloud Run.',
      ],
    },
    {
      id: 'vertex-gemini',
      label: 'Vertex AI + Gemini LLM',
      sublabel: 'ResponseSchema',
      layer: 'ai',
      role: 'Parses natural language into a strictly typed UPI operation schema.',
      details: [
        'Uses Vertex AI ResponseSchema to enforce structured JSON output fields.',
        'Eliminates free-text ambiguity before backend business rules evaluate the operation.',
      ],
    },
    {
      id: 'validation-fallback',
      label: 'Validation & Fallback',
      sublabel: 'Guardrail Layer',
      layer: 'api',
      role: 'Verifies parsed intent fields, bounds, and triggers fallback responses on error.',
      details: [
        'Checks required fields (operation type, amount validity, target identifier) on the server.',
        'Handles ambiguous prompts or AI parsing failures gracefully without partial writes.',
      ],
    },
    {
      id: 'postgres',
      label: 'PostgreSQL',
      sublabel: 'Transactions & Audit',
      layer: 'data',
      role: 'Relational source of truth for simulated transactions, compliance fields, and audit logs.',
      details: [
        'Persists normalized transaction records with compliance tracking attributes.',
        'Records audit log entries for traceability of parsed intent and workflow outcomes.',
      ],
    },
    {
      id: 'bigquery-reporting',
      label: 'BigQuery & Reporting API',
      sublabel: 'Analytics Pipeline',
      layer: 'analytics',
      role: 'Aggregates transaction telemetry for executive dashboards and compliance reporting.',
      details: [
        'Connects transaction events to BigQuery for analytical querying.',
        'Serves summarized views via the Reporting Engine API.',
      ],
    },
  ] as ArchitectureNode[],
  intentSamples: [
    {
      prompt: 'Send 500 rupees to Ananya for dinner split',
      parsedJson: `{
  "intent": "INITIATE_UPI_TRANSFER",
  "recipientName": "Ananya",
  "amount": 500.00,
  "currency": "INR",
  "note": "dinner split",
  "confidenceStatus": "VALIDATED_SCHEMA",
  "executionMode": "SIMULATED_WORKFLOW"
}`,
      validationNote:
        'Schema fields verified: positive numeric amount, non-empty recipient, supported intent enum. Ready for simulated transaction workflow & audit log entry.',
    },
    {
      prompt: 'Pay electricity bill to BESCOM',
      parsedJson: `{
  "intent": "INCOMPLETE_TRANSFER_REQUEST",
  "recipientName": "BESCOM",
  "amount": null,
  "currency": "INR",
  "note": "electricity bill",
  "confidenceStatus": "REQUIRES_CLARIFICATION",
  "fallbackAction": "PROMPT_FOR_AMOUNT"
}`,
      validationNote:
        'Fallback handler triggered: amount is missing from natural-language input. Backend rejects transaction execution and requests user clarification.',
    },
  ],
};

export const OTHER_PROJECTS = [
  {
    id: 'food-recipe',
    title: 'Food Recipe Web Application',
    type: 'Personal Project',
    stack: ['Java', 'Spring MVC', 'Hibernate', 'JPA', 'MySQL', 'HTML', 'CSS'],
    summary:
      'Independently designed and built a multi-user recipe platform featuring secure login, personal account dashboards, and full CRUD operations.',
    highlights: [
      'Implemented user authentication and personal account dashboards for managing authored recipes.',
      'Built full Create, Read, Update, and Delete workflows backed by Hibernate/JPA and MySQL.',
      'Enabled recipe publication, public recipe discovery, and aggregated recipe dashboards.',
    ],
    githubUrl: 'https://github.com/Javeriya2/food-recipe',
    liveUrl: null as string | null,
    livePlaceholderNote: 'Deployment link not provided in resume (source code available on GitHub)',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'languages',
    category: 'Languages',
    items: [
      { name: 'Java', context: 'Production', note: 'Core backend development' },
      { name: 'SQL', context: 'Production', note: 'Queries, joins & indexing' },
    ],
  },
  {
    id: 'backend',
    category: 'Backend Frameworks & APIs',
    items: [
      { name: 'Spring Boot', context: 'Production', note: 'Microservices & REST APIs' },
      { name: 'Spring MVC', context: 'Project', note: 'Web MVC controllers' },
      { name: 'Spring Security', context: 'Project', note: 'Auth & access control' },
      { name: 'REST APIs', context: 'Production', note: 'Endpoint contracts & integrations' },
      { name: 'Hibernate', context: 'Production', note: 'ORM, interceptors & fetch tuning' },
      { name: 'JPA', context: 'Production', note: 'Entity lifecycle & repositories' },
    ],
  },
  {
    id: 'databases',
    category: 'Databases & Search',
    items: [
      { name: 'PostgreSQL', context: 'Production', note: 'Primary relational store' },
      { name: 'MySQL', context: 'Production', note: 'Relational integration & reporting' },
      { name: 'Elasticsearch', context: 'Production', note: 'Search, aggregations & sync' },
      { name: 'BigQuery', context: 'Project', note: 'Transaction analytics pipeline' },
    ],
  },
  {
    id: 'caching',
    category: 'Caching',
    items: [{ name: 'Redis', context: 'Production', note: 'Backend caching layer' }],
  },
  {
    id: 'workflow',
    category: 'Workflow & Scheduling',
    items: [
      { name: 'Activiti', context: 'Production', note: 'Multi-step BPMN execution' },
      { name: 'BPMN', context: 'Production', note: 'Automated process flows' },
      { name: 'Drools', context: 'Production', note: 'Rule-based assessments' },
      { name: 'Quartz Scheduler', context: 'Production', note: 'Recurring sync jobs' },
    ],
  },
  {
    id: 'cloud',
    category: 'Cloud & DevOps',
    items: [
      { name: 'Docker', context: 'Production', note: 'Containerized deployments' },
      { name: 'AWS (EC2, S3, ECS, EMR, ECR)', context: 'Production', note: 'Team deployment exposure' },
      { name: 'Google Cloud (Cloud Run, Vertex AI)', context: 'Project', note: 'Serverless & LLM hosting' },
    ],
  },
  {
    id: 'testing',
    category: 'Testing',
    items: [{ name: 'JUnit', context: 'Production', note: 'Unit testing Java services' }],
  },
  {
    id: 'tools',
    category: 'Developer Tools',
    items: [
      { name: 'Git & GitHub', context: 'Tooling' },
      { name: 'Maven', context: 'Tooling' },
      { name: 'IntelliJ IDEA', context: 'Tooling' },
      { name: 'Postman', context: 'Tooling' },
      { name: 'Eclipse', context: 'Tooling' },
      { name: 'JIRA', context: 'Tooling' },
      { name: 'Linux', context: 'Tooling' },
    ],
  },
];

export const EDUCATION_DATA = {
  degree: 'Bachelor of Engineering in Computer Science and Engineering',
  institution: 'S J C Institute of Technology, Bengaluru',
  duration: '2019 – 2023',
  cgpa: '8.34 / 10',
  honors: [
    {
      title: 'Best Performer Award',
      issuer: 'NextTrial AI',
      description: 'Recognized for backend engineering contributions and delivery at NextTrial AI.',
    },
  ],
  certifications: [
    {
      title: 'Java Offline Course',
      provider: 'X-workz',
    },
    {
      title: 'Spring Framework Essentials',
      provider: 'Udemy',
    },
    {
      title: 'Java Development and Testing',
      provider: 'Great Learning',
    },
    {
      title: 'Microsoft Azure Fundamentals — AI and ML Track',
      provider: 'Microsoft',
    },
  ],
};

export const MINDSET_DATA = {
  title: 'Engineering Mindset',
  subtitle: 'Continuous Study in Low-Level Design & Core Problem Solving',
  disclaimer:
    'Presented as an active, ongoing area of deliberate study and engineering growth alongside daily backend production work.',
  topics: [
    {
      name: 'Object-Oriented Programming',
      focus: 'Encapsulation, composition over inheritance, and clean domain abstractions in Java.',
    },
    {
      name: 'SOLID Principles',
      focus: 'Single-responsibility services, dependency inversion, and extensible interfaces.',
    },
    {
      name: 'Low-Level Design (LLD)',
      focus: 'Translating product requirements into cohesive classes, state transitions, and extensible modules.',
    },
    {
      name: 'Design Patterns',
      focus: 'Practical usage of Strategy, Factory, Builder, Interceptor, and Repository patterns.',
    },
    {
      name: 'Database Schema Design',
      focus: 'Normalization trade-offs, foreign-key integrity, audit columns, and index-aware modeling.',
    },
    {
      name: 'API Design',
      focus: 'Consistent resource contracts, validation boundaries, idempotency awareness, and clear error payloads.',
    },
    {
      name: 'Data Structures & Algorithms',
      focus: 'Regular problem-solving practice focused on time/space trade-offs and clean implementations.',
    },
  ],
};
