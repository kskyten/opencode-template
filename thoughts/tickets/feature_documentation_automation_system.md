---
type: feature
priority: high
created: 2025-10-15T10:30:00Z
status: researched
tags: [documentation, automation, tgdp, agents, commands, workflow]
keywords: [doc-ticket, doc-research, doc-plan, doc-write, doc-review, tgdp-templates, frontmatter, metadata, cross-referencing, jupyter, marimo, mkdocs]
patterns: [multi-stage-workflow, agent-automation, template-generation, content-extraction, semantic-relationships]
---

# FEATURE-001: Documentation Automation System with TGDP Integration

## Description
Design and implement a comprehensive documentation automation system using OpenCode agents and commands that follows TGDP (The Good Docs Project) guidelines. The system provides a structured five-stage workflow (ticket → research → plan → write → review) with specialized commands and agents for creating, cross-referencing, and managing technical documentation.

## Context
Current documentation processes lack standardization and automation. The system should leverage existing TGDP templates and OpenCode's agentic architecture to create a streamlined workflow for technical writers and developers. This builds on existing drafts at `lib/opencode-docs/template/.opencode` and integrates with the comprehensive template system outlined in the implementation plan.

## Requirements

### Functional Requirements

#### Core Commands
- `/doc-ticket` - Create documentation tickets with requirements and context
- `/doc-research` - Research existing content and identify relationships
- `/doc-plan` - Generate documentation plans based on research
- `/doc-write` - Create documentation content using templates
- `/doc-review` - Provide framework for human review and validation

#### Documentation Type Support
- Support all TGDP documentation types: concept, tutorial, how-to, api-reference, reference, troubleshooting
- Commands should be agnostic to documentation type and reference TGDP templates dynamically
- Allow customization of TGDP templates for project-specific needs

#### Content Source Integration
- Extract how-to guides from test code using LLM analysis
- Decompose Jupyter and Marimo notebooks into separate documentation types
- Integrate with existing agentic agents: codebase-analyzer, codebase-locator, codebase-pattern-finder, thoughts-locator, thoughts-analyzer
- Extract content from code comments, README files, and inline documentation

#### Cross-Referencing and Relationships
- Automated cross-reference detection and link generation
- Semantic relationship understanding between documentation types
- Suggest new concept documentation during research/planning phases
- Validate content consistency according to TGDP guidelines

#### Workflow State Management
- Use intermediate markdown files with frontmatter metadata for LLM context
- Documentation tickets track workflow state progression
- Support workflow interruption and resumption through saved state
- Human intervention points at each stage

### Non-Functional Requirements
- Single project scope initially (not multi-repository)
- Output only to Markdown format for MkDocs processing
- Generate files for MkDocs without managing MkDocs configuration
- Leverage existing OpenCode agent architecture patterns
- Use git for version control and template versioning
- Human review framework over automated quality checks

## Current State
- Existing documentation command drafts at `lib/opencode-docs/template/.opencode/command/`
- Existing documentation agent drafts at `lib/opencode-docs/template/.opencode/agent/`
- TGDP templates available at `lib/tgdp-templates/`
- Existing agentic agent patterns in `lib/agentic/agent/`
- Comprehensive implementation plan at `thoughts/plans/comprehensive_agentic_copier_template_implementation.md`

## Desired State
A fully functional documentation automation system with:
- Five specialized commands implementing the complete workflow
- Flexible agents that adapt to different documentation types using TGDP templates
- Automated content extraction from multiple sources
- Intelligent cross-referencing and relationship management
- Rich metadata schema enabling complex queries and workflows
- Seamless integration with MkDocs and existing development workflows

## Research Context

### Keywords to Search
- doc-ticket, doc-research, doc-plan, doc-write, doc-review - Core command specifications
- tgdp-templates - Template structure and guidelines reference
- frontmatter, metadata - Schema design patterns for documentation
- codebase-analyzer, codebase-locator - Existing agent patterns to model
- jupyter, marimo - Notebook parsing and content extraction
- cross-referencing, semantic-relationships - Link generation algorithms
- mkdocs - Integration requirements and output format specifications

### Patterns to Investigate
- multi-stage-workflow - How existing commands implement staged processes
- agent-automation - Patterns for LLM-driven content analysis and generation
- template-generation - Dynamic template selection and customization
- content-extraction - Methods for parsing notebooks, tests, and code
- semantic-relationships - Document relationship modeling and detection
- metadata-schema - Frontmatter design for rich querying capabilities

### Key Decisions Made
- Use TGDP templates as foundation with customization support
- Implement five-stage workflow with specific OpenCode commands
- Leverage existing agentic agents rather than creating new ones
- Support Jupyter and Marimo notebooks primarily
- Generate Markdown files for MkDocs processing only
- Single-project scope for initial implementation
- Human review framework over automated quality validation
- Git-based version control for templates and documentation
- Intermediate markdown files for workflow state management

## Success Criteria

### Automated Verification
- [ ] All five commands (`/doc-*`) execute without errors
- [ ] Commands integrate successfully with existing agentic agents
- [ ] Generated documentation follows TGDP template structure
- [ ] Frontmatter metadata validates against defined schema
- [ ] Cross-references generate valid links between documents
- [ ] Content extraction works for Jupyter and Marimo notebooks
- [ ] Output files integrate correctly with MkDocs

### Manual Verification
- [ ] Complete workflow produces high-quality documentation
- [ ] Cross-references are semantically accurate and helpful
- [ ] Template customization works for project-specific needs
- [ ] Workflow state management allows resumption after interruption
- [ ] Content extraction captures relevant information from source materials
- [ ] Review framework provides adequate human oversight capabilities
- [ ] System handles all supported TGDP documentation types correctly

## Related Information
- Base implementation plan: `thoughts/plans/comprehensive_agentic_copier_template_implementation.md`
- Existing documentation command drafts: `lib/opencode-docs/template/.opencode/command/`
- Existing documentation agent drafts: `lib/opencode-docs/template/.opencode/agent/`
- TGDP templates: `lib/tgdp-templates/`
- Existing agents: `lib/agentic/agent/`
- Similar ticket command: `lib/agentic/command/ticket.md`

## Notes
This feature represents a significant enhancement to OpenCode's capabilities, creating a specialized documentation authoring and management system. The implementation should follow established patterns from the existing agentic architecture while introducing new capabilities for content analysis, template management, and workflow orchestration.

The system design should prioritize flexibility and extensibility, allowing for future enhancements like multi-project support, additional content sources, and more sophisticated automation features while maintaining the core principle of human oversight and control over the documentation process.
