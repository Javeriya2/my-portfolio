# Smart GPay --- Portfolio Case Study Source

## Project identity

**Project:** Smart GPay: Natural Language UPI Payment Assistant\
**Context:** Patchamomma 2026\
**Primary stack:** Spring Boot, PostgreSQL, Vertex AI, Google Gemini
LLM, BigQuery, Google Cloud Run, Docker

## Project links

-   Source code: https://github.com/Javeriya2/smart-gpay
-   Live application:
    https://ais-pre-y7axbb26y2zgj5kr77v5zb-149249617137.asia-east1.run.app
-   Demo video: https://youtu.be/sFOiWEzSd4Y

## Portfolio summary

Smart GPay is an LLM-powered UPI payment assistant project. Its backend
combines natural-language operation parsing through Google Gemini on
Vertex AI with structured output validation and fallback error handling.
The project also includes a relational data model for transactions with
compliance tracking and audit logging, plus a BigQuery-based analytics
pipeline connected to a Reporting Engine API.

## Work described in the resume

### Backend system and data model

Designed an end-to-end backend system for an LLM-powered payment
assistant and architected a relational schema supporting transactions
with compliance tracking and audit logging.

### LLM integration

Integrated Google Gemini LLM via Vertex AI ResponseSchema for
natural-language-to-UPI operation parsing. Implemented structured output
validation and fallback error handling for reliability.

### Analytics and reporting

Built a transaction analytics pipeline using BigQuery and Cloud Run.
Connected a Reporting Engine API for executive dashboards and regulatory
compliance reporting.

### Deployment

Deployed the serverless backend on Google Cloud Run with auto-scaling
via Docker and documented the architecture for maintainability.

## Suggested portfolio diagram

Use a clean conceptual diagram with these elements:

1.  User enters a natural-language request.
2.  Spring Boot backend receives and processes the request.
3.  Vertex AI / Gemini performs structured intent parsing using
    ResponseSchema.
4.  Backend validates structured output and applies fallback error
    handling.
5.  Transaction-related backend workflow is represented.
6.  PostgreSQL stores relational transaction data and audit/compliance
    tracking.
7.  BigQuery supports transaction analytics.
8.  Reporting Engine API supports dashboards/reporting.
9.  Cloud Run hosts the backend deployment; Docker is part of the
    deployment stack.

**Diagram label:** Conceptual architecture based on the project
description. Verify component boundaries and data flows against the
repository before presenting as an exact implementation diagram.

## Demo links and calls to action

-   "Explore source code" → GitHub repository
-   "Open live project" → deployed project URL
-   "Watch demo" → YouTube video

## Verify before publishing

Please confirm: - Whether the live URL is currently accessible and safe
to show publicly. - Whether the project performs simulated UPI actions
or integrates with an actual payment rail. - What the exact
request/response structure is for Vertex AI ResponseSchema. - Whether
the analytics pipeline is streaming, near-real-time, or batch-based. -
What data is stored in PostgreSQL and what is sent to BigQuery. - What
the Reporting Engine API does and whether it is part of this
repository. - Whether auto-scaling was configured and observed in the
deployed Cloud Run service. - Which parts of the architecture were
implemented individually versus collaboratively.

Do not claim real-money transfers, bank/NPCI integrations, production
transaction volume, certified compliance, or security guarantees unless
independently verified.
