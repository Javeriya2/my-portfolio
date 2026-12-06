export interface DeepDiveNode {
  id: string;
  label: string;
  sublabel: string;
  role: string;
  details: string[];
}

export interface DeepDiveCaseStudy {
  id: string;
  code: string;
  title: string;
  shortTitle: string;
  scopeType: string;
  verifiedScope: string;
  illustrativeScope: string;
  problemStatement: string;
  technicalContext: string;
  implementationApproach: string[];
  technologies: string[];
  staticFlow: string[];
  nodes: DeepDiveNode[];
  considerations: string[];
  whatILearned: string;
  hasQueryComparison?: boolean;
}

export const DEEP_DIVE_CASE_STUDIES: DeepDiveCaseStudy[] = [
  {
    id: 'microservices-rest',
    code: 'A',
    title: 'Microservices and REST API Development',
    shortTitle: 'Microservices & REST APIs',
    scopeType: 'Production Experience + Architectural Overview',
    verifiedScope:
      'Verified contribution: Developed and maintained RESTful APIs in Java & Spring Boot across application modules, handling business logic, database operations, and inter-module service integrations.',
    illustrativeScope:
      'Illustrative diagram: Generalized Controller–Service–Repository boundary shown below; internal company service names and endpoints are omitted.',
    problemStatement:
      'As backend capabilities span multiple functional modules, mixing HTTP transport concerns with business validation and persistence logic makes endpoints fragile, hard to test, and difficult to reuse.',
    technicalContext:
      'Within a microservices-based Spring Boot backend, each module exposes RESTful contracts to upstream consumers while coordinating database transactions and downstream service calls.',
    implementationApproach: [
      'Structured endpoints around clear controller, service, and repository responsibilities so request parsing and response serialization remain decoupled from domain rules.',
      'Implemented DTO boundaries and input validation at the controller layer before invoking transactional service methods.',
      'Encapsulated reusable business logic and relational persistence operations in service and repository components following object-oriented design principles.',
      'Integrated cross-module service interactions with explicit error handling so downstream failures surface cleanly.',
    ],
    technologies: ['Java', 'Spring Boot', 'REST APIs', 'Microservices', 'Hibernate / JPA', 'PostgreSQL'],
    staticFlow: [
      'API Consumer / Client',
      'REST Controller (Validation & DTO)',
      'Service Layer (Business Logic & Transactions)',
      'Repository / JPA Layer',
      'PostgreSQL / Downstream Service',
    ],
    nodes: [
      {
        id: 'client',
        label: 'API Consumer',
        sublabel: 'HTTP / JSON',
        role: 'Issues RESTful requests with structured JSON payloads and query parameters.',
        details: [
          'Consumes versioned or module-scoped REST endpoints.',
          'Receives standardized HTTP status codes and error structures.',
        ],
      },
      {
        id: 'controller',
        label: 'REST Controller',
        sublabel: 'Transport & Validation',
        role: 'Maps HTTP routes, validates request DTOs, and delegates to the service layer.',
        details: [
          'Keeps HTTP annotations and serialization isolated from business logic.',
          'Rejects malformed inputs early before opening database transactions.',
        ],
      },
      {
        id: 'service',
        label: 'Service Layer',
        sublabel: 'Business Rules',
        role: 'Coordinates domain logic, transaction boundaries, and reusable validations.',
        details: [
          'Maintains @Transactional boundaries across multi-step persistence.',
          'Orchestrates internal module logic and integrations with other services.',
        ],
      },
      {
        id: 'repository',
        label: 'Repository Layer',
        sublabel: 'Spring Data JPA',
        role: 'Translates domain queries into relational operations via Hibernate/JPA.',
        details: [
          'Handles entity persistence, custom queries, and projection reads.',
          'Respects entity relationships and soft-delete filters.',
        ],
      },
      {
        id: 'datastore',
        label: 'Database / Peer Service',
        sublabel: 'PostgreSQL / REST',
        role: 'Persists authoritative state or fulfills cross-module data requests.',
        details: [
          'Relational storage for transactional integrity.',
          'Downstream service integrations for module-specific workflows.',
        ],
      },
    ],
    considerations: [
      'Keep transaction boundaries at the service layer rather than holding open database connections during external network calls.',
      'Use DTO projections instead of exposing JPA entities directly in REST responses to avoid accidental lazy-loading failures or schema leakage.',
      'Design clear error contracts so callers can distinguish validation errors from transient downstream failures.',
    ],
    whatILearned:
      'Strict layer boundaries save significant debugging time later: when controllers stay thin and services own clear domain contracts, unit testing with JUnit and tracing production issues become dramatically simpler.',
  },
  {
    id: 'pg-to-es-sync',
    code: 'B',
    title: 'PostgreSQL to Elasticsearch Synchronization',
    shortTitle: 'PostgreSQL → Elasticsearch',
    scopeType: 'Production Experience + Sanitized Pipeline Diagram',
    verifiedScope:
      'Verified contribution: Worked on PostgreSQL-to-Elasticsearch data synchronization, implementing record validation, duplicate checks, batch updates, and Quartz Scheduler automation.',
    illustrativeScope:
      'Sanitized architecture: Represents the logical synchronization stages without disclosing proprietary schemas, cluster topology, or internal job parameters.',
    problemStatement:
      'Relational databases like PostgreSQL excel at transactional consistency, whereas complex full-text search and multi-field aggregations require Elasticsearch. Keeping the search index aligned with source records without duplicating documents or overwhelming either datastore requires controlled synchronization.',
    technicalContext:
      'Search and reporting features relied on Elasticsearch documents derived from transactional PostgreSQL / Aurora records. Synchronization needed to run reliably on a schedule while catching invalid or duplicate records before indexing.',
    implementationApproach: [
      'Designed recurring synchronization runs triggered via Quartz Scheduler to extract pending or updated source records.',
      'Applied record validation checks prior to indexing so incomplete or inconsistent records are flagged rather than silently corrupting search results.',
      'Implemented duplicate checks before writing to Elasticsearch to prevent redundant index documents during retries or overlapping windows.',
      'Grouped document writes into controlled batch updates and tracked job execution status for observability and recovery.',
    ],
    technologies: ['Java', 'Spring Boot', 'PostgreSQL', 'Elasticsearch', 'Quartz Scheduler', 'Batch Processing'],
    staticFlow: [
      'PostgreSQL / Aurora',
      'Java Synchronization Service',
      'Batch Processing',
      'Validation & Duplicate Checks',
      'Elasticsearch',
    ],
    nodes: [
      {
        id: 'pg-source',
        label: 'PostgreSQL / Aurora',
        sublabel: 'Source of Truth',
        role: 'Stores authoritative relational records and change timestamps/flags.',
        details: [
          'Queried in controlled slices rather than loading entire tables into memory.',
          'Maintains relational integrity across normalized tables.',
        ],
      },
      {
        id: 'sync-service',
        label: 'Java Sync Service',
        sublabel: 'Quartz Triggered',
        role: 'Coordinates scheduled extraction, transformation, and execution tracking.',
        details: [
          'Invoked on recurring schedules via Quartz Scheduler.',
          'Tracks execution progress and handles failures cleanly.',
        ],
      },
      {
        id: 'batch-proc',
        label: 'Batch Processor',
        sublabel: 'Controlled Chunks',
        role: 'Processes records in bounded batches to protect JVM heap and database I/O.',
        details: [
          'Prevents out-of-memory spikes during large catch-up runs.',
          'Isolates batch-level failures for targeted investigation.',
        ],
      },
      {
        id: 'validation',
        label: 'Validation & Dedup',
        sublabel: 'Integrity Gate',
        role: 'Validates required fields and checks for duplicate entries prior to indexing.',
        details: [
          'Verifies mandatory attributes and payload shape.',
          'Performs duplicate checks so re-processed records update idempotently.',
        ],
      },
      {
        id: 'es-target',
        label: 'Elasticsearch',
        sublabel: 'Search & Aggregations',
        role: 'Receives bulk/batch index updates to power fast search queries and reporting.',
        details: [
          'Supports low-latency filtering and aggregation queries.',
          'Stays eventually consistent with the relational source.',
        ],
      },
    ],
    considerations: [
      'Eventual consistency means the system must tolerate a bounded lag between relational commits and search visibility.',
      'Idempotent document IDs and duplicate checks are essential when jobs retry after transient network timeouts.',
      'Batch sizes must balance Elasticsearch bulk indexing throughput against JVM memory pressure.',
    ],
    whatILearned:
      'Synchronizing two different storage engines is mostly about defensive engineering—validating assumptions at every boundary, preventing duplicates on retry, and making job execution observable.',
  },
  {
    id: 'hibernate-soft-delete',
    code: 'C',
    title: 'Hibernate/JPA Soft Delete & Audit Logging',
    shortTitle: 'Hibernate Soft Delete',
    scopeType: 'Production Experience + Lifecycle Pattern',
    verifiedScope:
      'Verified contribution: Implemented soft-delete functionality using Hibernate/JPA interceptors and audit logging, preserving historical records for data retention and audit requirements.',
    illustrativeScope:
      'Illustrative lifecycle: Explains the general Hibernate/JPA interception and query-filtering mechanics without proprietary entity definitions.',
    problemStatement:
      'Hard-deleting rows with SQL DELETE destroys historical context needed for compliance, audit trails, and relational references. However, asking every developer to manually filter out deleted flags in every query is error-prone.',
    technicalContext:
      'Domain entities required retention of historical state and traceability of who/when deletions occurred, while standard application reads needed to treat logically deleted records as absent.',
    implementationApproach: [
      'Used Hibernate/JPA interceptor hooks to intercept entity deletion/state transitions and record audit logging metadata.',
      'Preserved historical records in the database using logical deletion state instead of physically removing rows.',
      'Separated standard active-record retrieval from audit/historical inspection paths so deleted records do not leak into normal API responses.',
    ],
    technologies: ['Java', 'Hibernate', 'JPA Interceptors', 'PostgreSQL', 'Audit Logging'],
    staticFlow: [
      'Delete / Update Request',
      'Service Layer',
      'Hibernate / JPA Interceptor',
      'Logical Flag Update + Audit Log Write',
      'Filtered Standard Reads',
    ],
    nodes: [
      {
        id: 'service-delete',
        label: 'Service Operation',
        sublabel: 'Domain Action',
        role: 'Initiates a delete or deactivation request within a transactional boundary.',
        details: [
          'Operates against standard JPA entity/repository interfaces.',
          'Supplies contextual user/actor metadata for auditing.',
        ],
      },
      {
        id: 'interceptor',
        label: 'JPA / Hibernate Interceptor',
        sublabel: 'Lifecycle Hook',
        role: 'Intercepts entity lifecycle events before SQL flush.',
        details: [
          'Centralizes soft-delete and audit field population in one reusable mechanism.',
          'Reduces boilerplate across multiple entity repositories.',
        ],
      },
      {
        id: 'audit-log',
        label: 'Audit Trail Persistence',
        sublabel: 'Retention Store',
        role: 'Captures historical record state and deletion metadata for auditability.',
        details: [
          'Preserves historical rows for compliance and troubleshooting.',
          'Maintains traceability across entity state changes.',
        ],
      },
      {
        id: 'read-filter',
        label: 'Filtered Retrieval',
        sublabel: 'Active Scope',
        role: 'Excludes logically deleted records from normal application queries.',
        details: [
          'Prevents deleted entities from appearing in everyday user workflows.',
          'Allows explicit audit queries when historical records are needed.',
        ],
      },
    ],
    considerations: [
      'Unique database constraints must account for soft-deleted rows (e.g., partial unique indexes on active rows) so re-creating a record does not collide.',
      'Cascading relationships require careful rules so soft-deleting a parent entity behaves predictably with child associations.',
      'Native SQL queries bypass ORM-level filters unless explicitly written with the deletion condition.',
    ],
    whatILearned:
      'Cross-cutting concerns like soft delete and auditing belong in centralized lifecycle hooks—but you still have to think through native SQL queries, unique constraints, and association cascades at the database level.',
  },
  {
    id: 'query-optimization',
    code: 'D',
    title: 'Database Query Analysis & Optimization',
    shortTitle: 'Query Optimization & N+1',
    scopeType: 'Production Experience + Educational SQL Comparison',
    verifiedScope:
      'Verified contribution: Identified N+1 query issues, slow-running queries, and inefficient data-fetching patterns; applied query and indexing optimizations to improve database performance and API response times.',
    illustrativeScope:
      'Educational illustration: The SQL before-and-after example below uses generic Order/Item tables to illustrate the N+1 pattern without disclosing proprietary schemas or fabricating benchmark timings.',
    problemStatement:
      'ORM convenience methods often mask expensive database behavior. A single API endpoint can silently trigger dozens or hundreds of round-trip queries (N+1) or perform full table scans when indexes and fetch strategies are misconfigured.',
    technicalContext:
      'During API profiling and log review, endpoints backed by Hibernate/JPA and relational queries exhibited redundant round-trips and slow query execution under growing data volumes.',
    implementationApproach: [
      'Enabled SQL logging and inspected executed queries per API request to spot N+1 patterns caused by lazy association access inside loops.',
      'Reviewed fetch strategies (lazy vs. eager loading) and replaced per-row lazy fetches with targeted JOIN FETCH or projection queries where appropriate.',
      'Analyzed slow-running SQL queries to identify missing or misaligned indexes on filter and join columns.',
      'Refactored inefficient data-fetching patterns to retrieve only required columns and rows in fewer database round-trips.',
    ],
    technologies: ['PostgreSQL', 'MySQL', 'Hibernate / JPA', 'SQL Indexing', 'Fetch Strategies'],
    staticFlow: [
      'SQL Log & Slow Query Inspection',
      'Identify N+1 & Full Table Scans',
      'Apply JOIN FETCH / Projections',
      'Add Targeted Composite Indexes',
      'Reduced Round-Trips & Faster APIs',
    ],
    nodes: [
      {
        id: 'inspection',
        label: 'SQL & Log Inspection',
        sublabel: 'Root Cause Detection',
        role: 'Captures Hibernate SQL counts and slow database queries per endpoint.',
        details: [
          'Detects repeated SELECT statements firing inside collection loops.',
          'Isolates high-latency queries with missing index coverage.',
        ],
      },
      {
        id: 'fetch-strategy',
        label: 'Fetch Strategy Tuning',
        sublabel: 'Lazy vs JOIN FETCH',
        role: 'Aligns ORM loading behavior with the actual data needed by each endpoint.',
        details: [
          'Avoids global EAGER fetching that pulls unneeded graphs everywhere.',
          'Uses explicit JOIN FETCH or DTO projections for read-heavy paths.',
        ],
      },
      {
        id: 'indexing',
        label: 'Indexing & SQL Refactor',
        sublabel: 'Query Plan Tuning',
        role: 'Adds indexes on selective WHERE/JOIN predicates and simplifies heavy queries.',
        details: [
          'Replaces unindexed sequential scans with indexed lookups.',
          'Limits fetched columns and applies pagination cleanly.',
        ],
      },
      {
        id: 'verified-outcome',
        label: 'Optimized Execution',
        sublabel: 'Fewer Round-Trips',
        role: 'Eliminates redundant query bursts and reduces database contention.',
        details: [
          'Collapses N+1 round-trips into bounded query execution.',
          'Improves overall API responsiveness under load.',
        ],
      },
    ],
    considerations: [
      'Never blindly switch @OneToMany associations to FetchType.EAGER globally—it causes Cartesian products and unexpected overhead on unrelated queries.',
      'Using JOIN FETCH together with collection pagination in Hibernate can trigger in-memory pagination warnings; use two-step ID queries or projections instead.',
      'Every added index speeds up reads at a small write cost, so index columns based on real query predicates.',
    ],
    whatILearned:
      'ORMs are productivity tools, not a replacement for understanding SQL execution. Looking at the actual queries emitted per request consistently uncovers the highest-leverage backend performance wins.',
    hasQueryComparison: true,
  },
  {
    id: 'quartz-scheduler',
    code: 'E',
    title: 'Quartz Scheduler & Recurring Jobs',
    shortTitle: 'Quartz Scheduler',
    scopeType: 'Production Experience + Scheduling Lifecycle',
    verifiedScope:
      'Verified contribution: Developed and maintained scheduled jobs using Quartz Scheduler to automate recurring data synchronization and processing tasks, including job execution tracking and failure handling.',
    illustrativeScope:
      'Illustrative lifecycle: Generalized Quartz trigger-to-job execution flow; proprietary cron intervals and cluster configuration details are omitted.',
    problemStatement:
      'Recurring backend synchronization and periodic processing tasks cannot rely on ad-hoc manual triggers or simple in-memory timers that lose state on restarts or fail silently.',
    technicalContext:
      'Background tasks such as PostgreSQL-to-Elasticsearch synchronization and recurring data workflows needed predictable scheduling, execution visibility, and structured error handling.',
    implementationApproach: [
      'Configured Quartz JobDetail and Trigger definitions to run recurring backend processing on defined intervals.',
      'Implemented structured job execution tracking to record when jobs start, complete, or encounter errors.',
      'Built failure handling within job execution paths so exceptions are logged with actionable context rather than silently halting future cycles.',
      'Designed job logic defensively to guard against overlapping or duplicate processing runs.',
    ],
    technologies: ['Java', 'Spring Boot', 'Quartz Scheduler', 'PostgreSQL', 'Elasticsearch'],
    staticFlow: [
      'Quartz Trigger / Cron Schedule',
      'Scheduler Dispatch',
      'Job Execution + Guard Check',
      'Batch Processing / Sync Logic',
      'Execution Tracking & Failure Handling',
    ],
    nodes: [
      {
        id: 'trigger',
        label: 'Quartz Trigger',
        sublabel: 'Schedule Definition',
        role: 'Determines when recurring jobs fire based on cron or interval rules.',
        details: [
          'Decouples timing configuration from the business logic inside the job.',
          'Supports predictable recurring execution windows.',
        ],
      },
      {
        id: 'job-detail',
        label: 'Job Execution Wrapper',
        sublabel: 'Lifecycle & Guard',
        role: 'Initializes job context, prevents conflicting runs, and tracks execution state.',
        details: [
          'Guards against duplicate/overlapping execution where supported.',
          'Initializes correlation/tracking records for observability.',
        ],
      },
      {
        id: 'worker-logic',
        label: 'Processing Service',
        sublabel: 'Sync / Assessment',
        role: 'Delegates actual work to Spring-managed transactional services.',
        details: [
          'Keeps Quartz job classes thin by delegating to testable service beans.',
          'Processes data in manageable batches.',
        ],
      },
      {
        id: 'tracking',
        label: 'Tracking & Error Handler',
        sublabel: 'Observability',
        role: 'Records execution outcomes and isolates failures for safe recovery.',
        details: [
          'Logs failures cleanly without crashing the scheduler thread pool.',
          'Persists job run status for operational visibility.',
        ],
      },
    ],
    considerations: [
      'Keep Quartz Job classes lightweight and delegate business logic to Spring services.',
      'Guard against concurrent execution (e.g., @DisallowConcurrentExecution or state checks) when a long-running sync could overlap the next trigger.',
      'Record explicit start, success, and failure markers so operators can verify whether a scheduled batch actually completed.',
    ],
    whatILearned:
      'Scheduled jobs run unattended, so observability and failure isolation matter just as much as the happy-path logic.',
  },
  {
    id: 'bpmn-drools',
    code: 'F',
    title: 'BPMN Workflows & Drools Rule Engine',
    shortTitle: 'BPMN & Drools',
    scopeType: 'Production Experience + Workflow Architecture',
    verifiedScope:
      'Verified contribution: Implemented multi-step BPMN workflows using Activiti and Drools for automated assessment and validation logic, maintaining workflow execution and audit trails.',
    illustrativeScope:
      'Illustrative flow: Demonstrates how multi-step BPMN orchestration pairs with Drools decision rules while keeping proprietary workflow definitions confidential.',
    problemStatement:
      'Hardcoding multi-stage approval, assessment, and branching validation rules inside nested Java if-else blocks makes business logic rigid and difficult to audit across workflow stages.',
    technicalContext:
      'Backend assessment processes required multi-step orchestration with clear state transitions, automated rule evaluation, and persistent audit trails.',
    implementationApproach: [
      'Modeled multi-step process flows in BPMN using Activiti to manage sequential tasks, decision gateways, and workflow state transitions.',
      'Integrated Drools rules to evaluate automated assessment and validation criteria cleanly outside core orchestration code.',
      'Persisted workflow execution history and decision outcomes to maintain complete audit trails.',
    ],
    technologies: ['Java', 'Spring Boot', 'Activiti', 'BPMN', 'Drools', 'Audit Trails'],
    staticFlow: [
      'Workflow Trigger Event',
      'Activiti BPMN Process Engine',
      'Service Task -> Drools Rule Evaluation',
      'Gateway Routing & Next Step',
      'Execution State & Audit Trail',
    ],
    nodes: [
      {
        id: 'wf-start',
        label: 'Workflow Trigger',
        sublabel: 'API / Domain Event',
        role: 'Starts a new BPMN process instance with initial context variables.',
        details: [
          'Passes structured case/assessment identifiers into the process engine.',
          'Creates a trackable process instance ID.',
        ],
      },
      {
        id: 'activiti-engine',
        label: 'Activiti BPMN Engine',
        sublabel: 'State Orchestrator',
        role: 'Executes process steps, service tasks, and conditional gateways.',
        details: [
          'Manages multi-step transitions reliably across synchronous and async steps.',
          'Persists process state between workflow stages.',
        ],
      },
      {
        id: 'drools-rules',
        label: 'Drools Rules Engine',
        sublabel: 'Validation & Scoring',
        role: 'Evaluates declarative assessment and validation rules against domain facts.',
        details: [
          'Separates changing validation rules from Java orchestration plumbing.',
          'Produces deterministic pass/fail or routing outcomes.',
        ],
      },
      {
        id: 'wf-audit',
        label: 'Execution Audit Trail',
        sublabel: 'Traceability',
        role: 'Logs each step transition and rule evaluation result.',
        details: [
          'Supports compliance and debugging by showing why a workflow took a given path.',
          'Preserves historical execution records.',
        ],
      },
    ],
    considerations: [
      'Keep workflow process variables compact—store identifiers and fetch full entities inside service tasks rather than serializing large graphs into engine tables.',
      'Version BPMN definitions carefully so in-flight process instances complete cleanly during deployments.',
      'Write focused unit tests for Drools rules independently of full BPMN execution.',
    ],
    whatILearned:
      'Separating process orchestration (BPMN) from business decision rules (Drools) makes complex multi-step assessments far easier to reason about and audit.',
  },
  {
    id: 'production-debugging',
    code: 'G',
    title: 'Production Debugging & JVM GC Investigation',
    shortTitle: 'Production Debugging',
    scopeType: 'Production Experience + Diagnostic Playbook',
    verifiedScope:
      'Verified contribution: Investigated production issues by analyzing application logs and JVM Garbage Collection logs, troubleshooting backend failures, implementing hotfixes, and supporting Docker/AWS releases.',
    illustrativeScope:
      'Sanitized workflow: Presents a generalized diagnostic approach without internal URLs, customer data, or proprietary log excerpts.',
    problemStatement:
      'Production incidents rarely reproduce cleanly on a local machine. Latency spikes, container restarts, or unexpected API failures require systematic diagnosis using runtime evidence.',
    technicalContext:
      'In containerized AWS/Docker backend environments, troubleshooting requires correlating application log traces with JVM Garbage Collection behavior and recent deployment changes.',
    implementationApproach: [
      'Analyzed structured application logs and stack traces to trace failing requests back to exact service boundaries, data anomalies, or timeout conditions.',
      'Inspected JVM Garbage Collection logs to check for excessive pause times, frequent full GCs, or heap pressure patterns affecting service responsiveness.',
      'Reproduced and isolated root causes in controlled test environments, implemented targeted hotfixes, and verified fixes through UAT prior to release.',
      'Supported Docker-based deployments and AWS environment configuration updates during release windows.',
    ],
    technologies: ['Java / JVM', 'GC Logs', 'Application Logs', 'Docker', 'AWS', 'Hotfixes & UAT'],
    staticFlow: [
      'Symptom Detection (Errors / Latency)',
      'Application Log & Stack Trace Analysis',
      'JVM GC Log & Heap Inspection',
      'Root Cause Fix & UAT Verification',
      'Docker / AWS Hotfix Deployment',
    ],
    nodes: [
      {
        id: 'symptom',
        label: 'Incident Signal',
        sublabel: 'API Error / Slowdown',
        role: 'Captures failing endpoint behavior, timeout reports, or container instability.',
        details: [
          'Establishes timeline, affected module, and whether the issue correlates with a release or traffic burst.',
        ],
      },
      {
        id: 'app-logs',
        label: 'Application Logs',
        sublabel: 'Exception Tracing',
        role: 'Reveals stack traces, SQL exceptions, null states, or downstream call failures.',
        details: [
          'Traces request lifecycle across controller, service, and persistence layers.',
          'Separates primary root exceptions from cascading secondary errors.',
        ],
      },
      {
        id: 'gc-logs',
        label: 'JVM GC Logs',
        sublabel: 'Memory & Pause Check',
        role: 'Identifies allocation pressure, memory leaks, or stop-the-world GC pauses.',
        details: [
          'Checks frequency and duration of young vs. old generation collections.',
          'Helps distinguish CPU/memory saturation from database lock delays.',
        ],
      },
      {
        id: 'hotfix-release',
        label: 'Fix, UAT & Release',
        sublabel: 'Docker / AWS',
        role: 'Validates targeted fix in UAT and deploys containerized build safely.',
        details: [
          'Applies minimal, well-tested hotfix changes.',
          'Verifies post-deployment logs to confirm resolution.',
        ],
      },
    ],
    considerations: [
      'Correlate timestamps across application logs, database slow logs, and GC pause events before assuming a single cause.',
      'Avoid guessing under pressure—verify whether latency stems from JVM memory pauses, thread starvation, or unindexed queries.',
      'Keep hotfixes focused and verify them in UAT before rolling out to production containers.',
    ],
    whatILearned:
      'Effective production debugging is methodical elimination: reading logs carefully, checking JVM memory behavior alongside SQL queries, and shipping verifiable, minimal fixes.',
  },
];
