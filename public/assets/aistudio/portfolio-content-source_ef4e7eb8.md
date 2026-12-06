# Javeriya Taj --- Portfolio Content Source

> Master content source for a recruiter-facing Java Backend Engineer
> portfolio. Keep this document as the single source of truth when
> updating the website. Do not publish confidential employer
> information, internal screenshots, production data, or private
> architecture.

## 1. Identity and positioning

**Name:** Javeriya Taj\
**Professional headline:** Java Backend Engineer\
**Experience:** 2.8 years\
**Location:** Bengaluru, Karnataka, India\
**Current employer:** NextTrial AI\
**Current designation from resume:** Software Engineer I\
**Employment dates:** April 2024 -- Present

**Short positioning statement**

Java Backend Engineer with 2.8 years of experience developing and
maintaining backend applications using Java, Spring Boot, REST APIs,
microservices, and relational databases. Experience includes PostgreSQL,
MySQL, Elasticsearch, backend integrations, data synchronization, query
analysis and optimization, workflow automation, production debugging,
and Docker-based deployments.

**Hero headline**

Building reliable backend systems through APIs, database engineering,
and practical problem-solving.

**Hero supporting line**

Java · Spring Boot · REST APIs · Microservices · PostgreSQL · MySQL ·
Elasticsearch · Docker

## 2. Public profile links

-   GitHub: https://github.com/Javeriya2/
-   LinkedIn: https://www.linkedin.com/in/javeriya-taj/
-   LeetCode: https://leetcode.com/u/SilentStack/
-   Email: javeriyataj34@gmail.com
-   Phone: +91 6360352006

Use a professional portrait in the hero section. The photograph has not
yet been supplied; do not generate or invent a portrait. Add the user's
chosen photograph later.

## 3. Professional experience

### NextTrial AI --- Software Engineer I (Backend)

**April 2024 -- Present \| Bengaluru, Karnataka**

Use the following as the portfolio's experience summary. Confirm every
bullet reflects the user's actual contribution before publishing.

1.  Developed and maintained RESTful APIs using Java and Spring Boot in
    a microservices-based architecture, implementing backend business
    logic, database operations, and service integrations across
    application modules.
2.  Implemented soft-delete functionality using Hibernate/JPA
    interceptors and audit logging, preserving historical records while
    supporting data-retention and audit requirements.
3.  Implemented database integrations using PostgreSQL, MySQL, and
    Elasticsearch, including search queries, aggregations, and data
    retrieval for application reporting.
4.  Worked on PostgreSQL-to-Elasticsearch data synchronization,
    implementing record validation, duplicate checks, and controlled
    batch updates to maintain consistency between source and search
    databases.
5.  Developed and maintained scheduled jobs using Quartz Scheduler to
    automate recurring data synchronization and processing tasks,
    including job execution tracking and failure handling.
6.  Analyzed and optimized database queries by identifying N+1 query
    issues, slow-running queries, and inefficient data-fetching
    patterns, applying query and indexing optimizations to improve
    database performance and API response times.
7.  Contributed to backend module and database design, including schema
    structuring, entity relationships, API interactions, and reusable
    business logic, following object-oriented design principles.
8.  Implemented multi-step BPMN workflows using Activiti and Drools for
    automated assessment and validation logic, maintaining workflow
    execution and audit trails.
9.  Investigated production issues by analyzing application logs and JVM
    Garbage Collection logs, troubleshooting backend failures, and
    implementing fixes.
10. Supported Docker-based deployments and production releases across
    AWS environments, including configuration changes, hotfix testing,
    debugging, UAT, and go-live activities.

**Suggested experience presentation:** Show 6--8 concise bullets on the
main page. Put the additional implementation detail in an expandable
"Engineering work" section. Do not imply sole ownership of an entire
platform or architecture unless confirmed.

## 4. Technical skills

### Languages and backend

-   Java
-   Spring Boot
-   Spring Security
-   Spring MVC
-   REST APIs
-   Hibernate
-   JPA
-   JUnit

### Databases and search

-   PostgreSQL
-   MySQL
-   Elasticsearch
-   SQL
-   BigQuery

### Backend engineering concepts and tools

-   Microservices
-   Database schema design
-   Entity relationships
-   Soft delete and audit logging
-   N+1 query analysis
-   Query and index optimization
-   PostgreSQL-to-Elasticsearch synchronization
-   Quartz Scheduler
-   Activiti BPMN
-   Drools rules engine
-   Redis

### Cloud, deployment and developer tools

-   Docker
-   AWS: S3, EC2, ECS, EMR, ECR (resume describes team deployment
    exposure)
-   GCP: Vertex AI, Cloud Run, BigQuery
-   Maven
-   Git and GitHub
-   IntelliJ IDEA
-   Eclipse
-   Postman
-   VS Code
-   Jira
-   Linux

### AI/LLM tools listed in resume

-   Google Gemini
-   Vertex AI
-   Structured Outputs
-   Claude Code
-   Antigravity

Only label a skill "hands-on professional experience" when that
accurately reflects the user's work. Separate professional experience,
project experience, and familiarity where appropriate.

## 5. Featured project --- Smart GPay

### Smart GPay: Natural Language UPI Payment Assistant

**Patchamomma 2026**

**One-line summary**

An LLM-powered UPI payment assistant that interprets natural-language
payment requests and connects structured intent parsing with backend
transaction workflows, audit tracking, and transaction analytics.

**Technology stack (as stated in resume)**

-   Spring Boot
-   PostgreSQL
-   Vertex AI
-   Google Gemini LLM
-   BigQuery
-   Google Cloud Run
-   Docker

**Project details from resume**

1.  Designed an end-to-end backend system for an LLM-powered payment
    assistant and architected a relational schema supporting
    transactions with compliance tracking and audit logging.
2.  Integrated Google Gemini LLM via Vertex AI ResponseSchema for
    natural-language-to-UPI operation parsing, implementing structured
    output validation and fallback error handling for reliability.
3.  Built a real-time transaction analytics pipeline using BigQuery and
    Cloud Run, connecting a Reporting Engine API for executive
    dashboards and regulatory compliance reporting.
4.  Deployed a serverless backend on Google Cloud Run with auto-scaling
    via Docker and documented the architecture for maintainability.

**Links**

-   GitHub source code: https://github.com/Javeriya2/smart-gpay
-   Live project URL:
    https://ais-pre-y7axbb26y2zgj5kr77v5zb-149249617137.asia-east1.run.app
-   Demo video: https://youtu.be/sFOiWEzSd4Y

**Suggested case-study layout**

-   Problem / motivation: Explain the user problem the natural-language
    UPI assistant is intended to address. Ask Javeriya to confirm the
    exact problem statement before publishing.
-   System overview: Show the user request → Spring Boot backend →
    Vertex AI / Gemini structured intent parsing → validation and
    fallback handling → transaction-related backend flow → PostgreSQL
    persistence → BigQuery analytics / Reporting Engine API.
-   Data layer: Explain the relational schema, transaction records,
    compliance tracking, and audit logging using only details that can
    be verified from the source code or by Javeriya.
-   AI integration: Explain the Vertex AI ResponseSchema integration,
    structured output validation, and fallback error handling.
-   Analytics and deployment: Explain BigQuery, Cloud Run, Docker, and
    the reporting pipeline.
-   Evidence: Link to GitHub repository, live project and demo video.

**Important accuracy note:** The resume says "real-time transaction
analytics pipeline," "executive dashboards," "regulatory compliance
reporting," and "auto-scaling." Keep these descriptions only if the
implementation and demo substantiate them. Do not invent payment-rail
integrations, bank connectivity, real-money processing, security
certifications, production users, transaction volumes, or performance
figures. Clearly label a demo or simulation if that is what the project
is.

## 6. Personal project --- Food Recipe Web Application

**Technology stack:** Java, Spring MVC, Hibernate, JPA, MySQL, HTML,
CSS.

**Description**

A multi-user recipe platform with account dashboards, secure login, and
CRUD operations. Users can share and publish recipes, discover publicly
available recipes, and view aggregated dashboards.

**Resume source-code link:** https://github.com/Javeriya2/food-recipe

## 7. Education

**SJC Institute of Technology, Bangalore**\
2019 -- 2023\
B.Tech in Computer Science & Engineering\
CGPA: 8.3/10

Verify the exact degree title against the certificate before publishing.
Use the credential's official wording consistently.

## 8. Certifications

-   Java Offline Course --- X-workz
-   Spring Framework Essentials --- Udemy
-   Java Development and Testing --- Great Learning
-   Microsoft Azure Fundamentals --- AI and ML Track

## 9. Recognition

**Best Performer Award --- NextTrial AI**

## 10. Recommended technical case studies

Create separate case-study pages or cards for these topics. Each page
should distinguish what Javeriya personally implemented from team-level
architecture.

### A. REST APIs and microservices

Explain the API responsibilities, service boundaries, request/response
flow, validation, database interactions, and integration points. Do not
invent service names or protocols.

### B. PostgreSQL-to-Elasticsearch synchronization

Explain source and target responsibilities, record validation, duplicate
checks, batch updates, consistency considerations, error handling, and
execution tracking. Confirm the exact batch size, scheduling trigger,
retry approach, and status model before adding them.

### C. Soft delete and audit logging

Explain why records are logically deleted rather than physically
removed, how Hibernate/JPA interceptors participate, what audit
information is captured, and how deleted records are excluded from
ordinary reads. Confirm exact fields and interceptor behaviour before
publishing.

### D. Database query analysis and optimization

Explain how N+1 query patterns and slow-running queries were identified,
what profiling or SQL inspection methods were used, and which
query/index changes were applied. Do not claim a numerical performance
improvement unless measured and documented.

### E. Quartz scheduled processing

Explain the recurring job purpose, trigger configuration, execution
tracking, failure handling, and duplicate-execution safeguards only to
the extent actually implemented.

### F. BPMN and Drools

Explain the multi-step workflow, assessment/validation rules, decision
points, and audit trail. Confirm whether Activiti was the BPMN engine
used in the specific workflow before naming it.

### G. Production debugging

Explain a sanitized example of investigating a production issue using
application logs and JVM GC logs. Remove customer names, case data,
internal URLs, identifiers, screenshots, and proprietary implementation
details.

## 11. Main navigation and recruiter journey

1.  Home
2.  About
3.  Experience
4.  Engineering Deep Dives
5.  Projects
6.  Skills
7.  Education & Recognition
8.  Contact

Recruiter should be able to find the resume, LinkedIn, GitHub, LeetCode,
email, and featured project links without hunting.

## 12. Content and privacy rules

-   Do not publish employer source code, screenshots, customer data,
    production records, private URLs, credentials, internal
    architecture, or confidential documents.
-   Use sanitized, illustrative diagrams for employer work.
-   Do not invent metrics, testimonials, users, certifications, project
    outcomes, or responsibilities.
-   Do not call the Smart GPay project a live payment product unless the
    actual implementation supports that description.
-   Do not display a fake profile photograph.
-   Do not expose API keys or secrets in client-side code.
-   Make every external link open the correct destination.
-   Add a visible "Download Resume" button only after the current PDF is
    supplied and tested.
-   Ensure all website content is editable and mobile responsive.
