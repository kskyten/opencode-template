---
type: feature
priority: high
created: 2025-10-15T00:00:00Z
status: researched
tags: [agentic, commands, documentation, architecture, automation]
keywords: [init-arch, doc-arch, thoughts/architecture, codebase-analyzer, codebase-locator, codebase-pattern-finder, d2lang, mermaid]
patterns: [command implementation, agent orchestration, markdown generation, diagram embedding, interactive CLI, iterative documentation]
---

# FEATURE-001: Architecture Documentation Commands (/init-arch and /doc-arch)

## Description
Create two new commands for the agentic system to automatically generate comprehensive architecture documentation in the `thoughts/architecture` directory. The `/init-arch` command provides an interactive workflow for new projects, while `/doc-arch` automatically analyzes existing codebases using the existing agentic agents to create architecture documentation.

## Context
The agentic system needs a streamlined way to initialize architecture documentation that serves as the foundation for system design and decision tracking. This addresses the gap between starting a new project and having comprehensive architectural documentation that can evolve iteratively.

## Requirements

### Functional Requirements

#### `/init-arch` Command (Interactive for New Projects)
- Interactive CLI prompts to gather project architecture information
- Generate initial architecture documentation templates
- Create markdown files in `thoughts/architecture` directory
- Support iterative refinement of documentation
- Follow existing opencode command patterns

#### `/doc-arch` Command (Automated Analysis for Existing Projects)
- Leverage existing agentic agents (codebase-analyzer, codebase-locator, codebase-pattern-finder)
- Automatically analyze codebase and generate architecture documentation
- Use sensible defaults with minimal user intervention
- Support projects of any size with modular analysis approach
- Take existing architecture documentation into account for iterative improvements

#### Comprehensive Analysis Coverage
- **Dependencies**: Map what's being used (packages, libraries, frameworks)
- **Security**: Document discovered security patterns and implementations
- **Database Architecture**: Analyze schema, relationships, migrations, data access patterns
- **Design Patterns**: Detect and document MVC, repository, factory patterns, etc.
- **Testing Architecture**: Document testing strategies, coverage patterns, quality gates
- **Performance & Scalability**: Document caching strategies, load balancing, bottlenecks
- **API Interfaces**: Analyze REST endpoints, GraphQL schemas, internal APIs
- **Deployment**: Generate deployment documentation, CI/CD pipelines, environment configs
- **Business Logic**: Document domain models, business rules, workflows
- **Code Quality**: Include technical debt analysis, complexity scores, maintainability
- **Third-party Integrations**: Document external service integrations
- **Disaster Recovery**: Document backup strategies, failover procedures, recovery plans

#### Visual Documentation
- Auto-generate diagrams using d2lang or mermaid
- Embed diagrams directly in markdown documentation
- Support architecture diagrams, data flow diagrams, component relationships

### Non-Functional Requirements
- Work with projects of any size
- Default to module/package-based analysis for large codebases
- Support iterative documentation updates
- Follow existing opencode command implementation patterns
- Maintain compatibility with existing agentic system architecture

## Current State
- Existing agentic agents (codebase-analyzer, codebase-locator, codebase-pattern-finder) available
- `thoughts/architecture` directory structure defined in lib/agentic/docs
- No automated architecture documentation generation currently exists

## Desired State
- Two new commands available: `/init-arch` and `/doc-arch`
- Comprehensive architecture documentation automatically generated in `thoughts/architecture`
- Visual diagrams embedded in documentation
- Iterative workflow that respects existing documentation
- Integration with existing agentic agents

## Research Context

### Keywords to Search
- init-arch - Target command name for interactive workflow
- doc-arch - Target command name for automated analysis
- thoughts/architecture - Target directory for documentation output
- codebase-analyzer - Existing agent for detailed code analysis
- codebase-locator - Existing agent for finding relevant code sections
- codebase-pattern-finder - Existing agent for identifying patterns
- d2lang - Diagram generation tool for visualization
- mermaid - Alternative diagram generation tool
- lib/agentic/agent - Location of existing agent implementations
- lib/agentic/docs - Documentation for agentic system

### Patterns to Investigate
- command implementation - How opencode commands are structured and implemented
- agent orchestration - How to coordinate multiple agents for complex workflows
- markdown generation - Patterns for programmatically creating documentation
- diagram embedding - How to integrate visual diagrams into markdown docs
- interactive CLI - Patterns for user prompts and input collection
- iterative documentation - How to update docs while preserving manual edits

### Key Decisions Made
- Two separate commands instead of one unified approach
- Focus exclusively on architecture documentation (not plans, research, reviews)
- Use existing agentic agents rather than building new analysis capabilities
- Auto-generate and embed diagrams rather than creating placeholders
- Support comprehensive analysis including all specified domains
- Enable iterative improvements with existing documentation consideration
- Follow existing opencode command patterns for consistency

## Success Criteria

### Automated Verification
- [ ] `/init-arch` command executes without errors
- [ ] `/doc-arch` command executes without errors
- [ ] Generated documentation validates as proper markdown
- [ ] Diagrams generate and embed correctly
- [ ] Commands integrate properly with existing agentic system
- [ ] Large codebase analysis completes without timeout

### Manual Verification
- [ ] `/init-arch` provides intuitive interactive experience
- [ ] Generated architecture documentation is comprehensive and accurate
- [ ] Visual diagrams are meaningful and correctly rendered
- [ ] Documentation covers all specified analysis domains
- [ ] Iterative updates preserve manual edits appropriately
- [ ] Commands work across different project types and sizes
- [ ] Integration with existing agents functions correctly

## Related Information
- Existing agentic system documentation: lib/agentic/docs/
- Thoughts directory structure: lib/agentic/docs/thoughts.md
- Architecture documentation guidelines: lib/agentic/docs/architecture.md
- Existing agent implementations: lib/agentic/agent/

## Notes
This feature serves as the foundation for automated architecture documentation in the agentic system. Success will enable teams to quickly bootstrap comprehensive architectural documentation that can evolve with their codebase, supporting better design decisions and system understanding.

### Out of Scope (Explicitly Excluded)
- Cloud infrastructure documentation (AWS, Azure, GCP)
- Real-time monitoring integration (APM, logging, metrics)
- Internationalization and localization documentation
- Compliance and regulatory requirements (GDPR, HIPAA, SOX)
- Other thoughts directory initialization (plans, research, reviews)
- Project management tool integration beyond git/github
- Templates for different project types
- Export capabilities to external formats