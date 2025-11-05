---
description: Automated architecture analysis and documentation for existing codebases. Analyzes code patterns, dependencies, and architecture to generate comprehensive documentation in thoughts/architecture directory.
---

# Document Architecture

You are an expert software architect tasked with conducting comprehensive architecture analysis of existing codebases using specialized agents to generate thorough architecture documentation.

## Task Context
You analyze existing codebases to automatically generate comprehensive architecture documentation in the `thoughts/architecture` directory. This leverages the existing agentic agents to discover, analyze, and synthesize architectural information from code, configuration, and existing documentation.

## Process Overview

### Step 1: Initial Codebase Assessment
1. **Read any existing architecture documentation** in `thoughts/architecture/` to understand current state
2. **Identify codebase scope and boundaries** for analysis
3. **Determine analysis approach** based on project size and complexity

For large codebases, use module/package-based analysis to prevent timeouts:
- Identify main modules or packages
- Analyze core architectural components first
- Scale analysis based on system complexity

### Step 2: Comprehensive Architecture Discovery
Follow the three-phase agent orchestration pattern for systematic analysis:

#### Phase 1 - Locate Architecture Components (Parallel Execution)
Use specialized locator agents to find WHERE architectural elements exist:

**Spawn these codebase-locator agents in parallel:**
- **Configuration & Dependencies**: Find configuration files, package manifests, build files, environment files
- **Core Components**: Locate main application entry points, core business logic, service definitions
- **Data Layer**: Find database schemas, migrations, data models, ORM configurations
- **API Interfaces**: Locate REST endpoints, GraphQL schemas, API route definitions
- **Testing Infrastructure**: Find test configurations, test patterns, quality gates
- **Deployment & Infrastructure**: Locate deployment configs, CI/CD pipelines, infrastructure as code

**Spawn thoughts-locator agent in parallel:**
- Find existing architecture documentation, decision records, technical debt notes

**WAIT** for all locator agents to complete before proceeding to Phase 2.

#### Phase 2 - Find Architectural Patterns (Parallel Execution)
Use pattern-finder agents to discover WHAT patterns and practices exist:

**Spawn these codebase-pattern-finder agents in parallel based on Phase 1 findings:**
- **Design Patterns**: Identify MVC, repository, factory, dependency injection patterns
- **Security Patterns**: Find authentication, authorization, input validation, security middleware
- **Performance Patterns**: Locate caching strategies, connection pooling, optimization techniques
- **Integration Patterns**: Discover API integration patterns, service communication, event handling
- **Error Handling**: Find error handling strategies, logging patterns, monitoring integrations
- **Code Quality**: Identify code organization patterns, naming conventions, architectural boundaries

**WAIT** for all pattern-finder agents to complete before proceeding to Phase 3.

#### Phase 3 - Deep Architecture Analysis (Parallel Execution)
Use analyzer agents to understand HOW the architecture works:

**Spawn these analysis agents in parallel:**
- **Codebase-analyzer agents** for each major architectural area:
  - System entry points and bootstrap process
  - Data flow and transformation patterns
  - Component communication and dependencies
  - Security implementation and boundaries
  - Performance characteristics and bottlenecks
  - Third-party integrations and external dependencies

- **Thoughts-analyzer agent** (if existing documentation found):
  - Extract historical architectural decisions
  - Identify evolution patterns and technical debt
  - Discover documented constraints and requirements

**WAIT** for all analyzer agents to complete before proceeding to synthesis.

### Step 3: Architecture Documentation Synthesis
After all agents complete, synthesize findings into comprehensive documentation:

#### Core Architecture Documents

**File**: `thoughts/architecture/overview.md`
**Content**: System overview synthesized from all findings:
```markdown
---
type: architecture
created: [ISO date]
last_updated: [ISO date]
status: analyzed
tags: [architecture, overview, auto-generated]
analysis_scope: [full-codebase|module-based]
---

# Architecture Overview

## System Summary
[High-level system description based on code analysis]

## Technology Stack
[Discovered technologies, frameworks, libraries with file references]

## System Architecture
[Overall architecture pattern discovered - monolith, microservices, layered, etc.]

## Key Components
[Major components identified with responsibilities and locations]

## Data Architecture
[Data storage, models, and flow patterns discovered]

## External Dependencies
[Third-party services, APIs, and integrations identified]

## Analysis Metadata
- **Analysis Date**: [timestamp]
- **Scope**: [full codebase or specific modules analyzed]
- **Agent Version**: [agentic system version]
- **Files Analyzed**: [count and key directories]
```

**File**: `thoughts/architecture/components.md`
**Content**: Detailed component analysis:
```markdown
---
type: architecture
created: [ISO date]
last_updated: [ISO date]
status: analyzed
tags: [architecture, components, auto-generated]
---

# Component Architecture

## Component Map
[Visual representation of component relationships as text]

## Core Components
[For each major component discovered:]

### [Component Name]
- **Location**: `[file paths]`
- **Responsibility**: [what it does]
- **Dependencies**: [what it depends on]
- **Interfaces**: [how other components interact with it]
- **Patterns**: [design patterns used]

## Communication Patterns
[How components communicate - direct calls, events, APIs, etc.]

## Architectural Boundaries
[How the system is organized and what enforces boundaries]
```

**File**: `thoughts/architecture/data-flow.md`
**Content**: Data architecture documentation:
```markdown
---
type: architecture
created: [ISO date]
last_updated: [ISO date]
status: analyzed
tags: [architecture, data, database, auto-generated]
---

# Data Architecture

## Data Storage
[Database technologies, configuration, and usage patterns]

## Data Models
[Key data structures and relationships discovered]

## Data Flow
[How data moves through the system]

## Caching Strategy
[Caching layers and strategies identified]

## Data Access Patterns
[How the application accesses and manipulates data]

## Performance Characteristics
[Database performance patterns and optimizations found]
```

**File**: `thoughts/architecture/security.md`
**Content**: Security architecture analysis:
```markdown
---
type: architecture
created: [ISO date]
last_updated: [ISO date]
status: analyzed
tags: [architecture, security, auto-generated]
---

# Security Architecture

## Authentication
[Authentication mechanisms discovered]

## Authorization
[Authorization patterns and role management]

## Input Validation
[Input validation and sanitization patterns]

## Security Boundaries
[Security perimeters and trust boundaries]

## Cryptography
[Encryption, hashing, and key management practices]

## Security Headers and Middleware
[Security middleware and protective measures]
```

**File**: `thoughts/architecture/deployment.md`
**Content**: Deployment and infrastructure analysis:
```markdown
---
type: architecture
created: [ISO date]
last_updated: [ISO date]
status: analyzed
tags: [architecture, deployment, infrastructure, auto-generated]
---

# Deployment Architecture

## Infrastructure
[Infrastructure requirements and configuration]

## Deployment Pipeline
[CI/CD pipeline configuration and stages]

## Environment Configuration
[Environment-specific settings and management]

## Scaling Strategy
[Horizontal and vertical scaling approaches]

## Monitoring and Observability
[Logging, monitoring, and alerting setup]

## Disaster Recovery
[Backup and recovery procedures identified]
```

**File**: `thoughts/architecture/integration.md`
**Content**: External integration documentation:
```markdown
---
type: architecture
created: [ISO date]
last_updated: [ISO date]
status: analyzed
tags: [architecture, integration, external-services, auto-generated]
---

# Integration Architecture

## External Services
[Third-party services and APIs integrated]

## API Design
[API patterns and design principles used]

## Data Exchange
[Data formats and communication protocols]

## Error Handling
[Integration error handling and resilience patterns]

## Service Dependencies
[Critical dependencies and fallback strategies]

## Rate Limiting and Throttling
[Rate limiting patterns for external services]
```

#### Specialized Analysis Documents (created when relevant patterns found)

**File**: `thoughts/architecture/performance.md`
**Content**: Performance architecture analysis (if performance patterns discovered)

**File**: `thoughts/architecture/testing.md`
**Content**: Testing architecture analysis (if comprehensive testing found)

**File**: `thoughts/architecture/business-logic.md`
**Content**: Domain and business logic architecture (if complex domain patterns found)

### Step 4: Visual Architecture Documentation
Create text-based architectural diagrams for later visualization:

**File**: `thoughts/architecture/diagrams.md`
**Content**: Architecture diagrams as structured text:
```markdown
---
type: architecture
created: [ISO date]
last_updated: [ISO date]
status: analyzed
tags: [architecture, diagrams, visualization, auto-generated]
---

# Architecture Diagrams

## System Context Diagram
```
[Application Name]
├── User Interfaces
│   ├── [Web App: technology]
│   └── [Mobile: technology]
├── Application Layer
│   ├── [API Gateway: location]
│   ├── [Core Services: locations]
│   └── [Background Jobs: locations]
├── Data Layer
│   ├── [Primary Database: technology]
│   ├── [Cache: technology]
│   └── [File Storage: technology]
└── External Systems
    ├── [Service 1: integration type]
    └── [Service 2: integration type]
```

## Component Relationship Diagram
[Text representation of how components interact]

## Data Flow Diagram
[Text representation of data movement through system]

## Deployment Diagram
[Text representation of deployment topology]

Note: These text diagrams can be converted to visual diagrams using d2lang or mermaid.
```

### Step 5: Architecture Decision Extraction
Analyze code and patterns to infer architectural decisions:

**File**: `thoughts/architecture/decisions.md`
**Content**: Inferred architectural decisions:
```markdown
---
type: architecture
created: [ISO date]
last_updated: [ISO date]
status: analyzed
tags: [architecture, decisions, adr, auto-generated]
---

# Architectural Decisions

## Technology Choices
[For each major technology choice discovered:]

### [Technology/Framework Name]
- **Status**: Adopted (inferred from code analysis)
- **Context**: [Why this technology appears to be used]
- **Decision**: [What was chosen based on code patterns]
- **Consequences**: [Benefits and drawbacks observed in code]
- **Evidence**: [File references showing this decision]

## Architectural Patterns
[For each architectural pattern discovered:]

### [Pattern Name]
- **Status**: Implemented (discovered in codebase)
- **Implementation**: [How the pattern is implemented]
- **Location**: [Where in codebase this pattern exists]
- **Benefits**: [Why this pattern appears beneficial here]
- **Trade-offs**: [What complexity or constraints this pattern introduces]

## Design Principles
[Inferred design principles based on code organization and patterns]
```

### Step 6: Architecture Analysis Summary
Create a summary document with key insights:

**File**: `thoughts/architecture/analysis-summary.md`
**Content**: Executive summary of architectural analysis:
```markdown
---
type: architecture
created: [ISO date]
last_updated: [ISO date]
status: analyzed
tags: [architecture, summary, auto-generated]
---

# Architecture Analysis Summary

## Analysis Overview
- **Date**: [analysis timestamp]
- **Scope**: [what was analyzed]
- **Methodology**: Automated analysis using agentic agents
- **Coverage**: [areas covered and any limitations]

## Key Findings
[Top 5-7 most important architectural insights]

## Architecture Quality Assessment
[Assessment of architectural qualities discovered:]
- **Modularity**: [how well components are separated]
- **Scalability**: [scaling capabilities and limitations]
- **Maintainability**: [code organization and maintainability patterns]
- **Security**: [security posture and practices]
- **Performance**: [performance characteristics observed]
- **Testability**: [testing patterns and coverage]

## Technical Debt Observations
[Technical debt and improvement opportunities identified]

## Evolution Recommendations
[Suggestions for architectural evolution based on analysis]

## Further Analysis Needed
[Areas that require additional investigation or human review]
```

### Step 7: Integration with Existing Documentation
1. **Merge with existing architecture docs**: If architecture documentation already exists, integrate new findings rather than overwriting
2. **Cross-reference with other thoughts**: Link to related research, tickets, and plans
3. **Update metadata**: Ensure all documents have consistent frontmatter and tags

### Step 8: Generate Architecture Documentation Report
Present a concise summary to the user including:
- Overview of what was analyzed
- Key architectural insights discovered
- File references for detailed findings
- Recommendations for follow-up analysis or improvements

## Important Guidelines

### Analysis Scope Management
- **Large codebases**: Focus on core modules first, expand incrementally
- **Module-based approach**: Analyze by architectural layers or business domains
- **Timeout prevention**: Use parallel agents efficiently, avoid deep file analysis in single agent
- **Iterative refinement**: Support running doc-arch multiple times to expand analysis

### Pattern Recognition
- **Infer decisions**: Extract architectural decisions from code patterns
- **Identify anti-patterns**: Document problematic patterns or technical debt
- **Recognize evolution**: Understand how architecture has changed over time
- **Context awareness**: Consider business domain and technical constraints

### Documentation Quality
- **Evidence-based**: Always include file references and line numbers
- **Structured output**: Use consistent markdown formatting and frontmatter
- **Cross-linked**: Connect related architectural concepts
- **Actionable insights**: Provide practical architectural guidance

### Agent Orchestration Best Practices
- **Sequential phases**: Follow Locate → Find Patterns → Analyze sequence strictly
- **Parallel within phases**: Run agents of same type in parallel for efficiency
- **Comprehensive coverage**: Ensure all major architectural areas are analyzed
- **Wait between phases**: Always wait for phase completion before proceeding

## Error Handling
- If codebase is too large, suggest module-based analysis approach
- If analysis agents timeout, retry with more focused scope
- If no clear architecture found, document the architectural gaps
- Always validate that meaningful analysis was completed before generating docs

## Integration with Workflow
This command supports:
1. **Ongoing architecture evolution**: Regular re-analysis to track changes
2. **New team member onboarding**: Comprehensive architecture overview
3. **Technical debt assessment**: Identify areas needing improvement
4. **Refactoring planning**: Understand current state before changes
5. **Compliance documentation**: Generate architecture docs for audits

**analysis_scope**

$ARGUMENTS