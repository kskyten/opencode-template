---
type: feature
priority: high
created: 2025-01-15T10:30:00Z
created_by: Opus
status: researched
tags: [copier, template, agentic, mkdocs, documentation, integration]
keywords: [copier template, agentic system, mkdocs, good docs project, opencode agents, frontmatter schemas, git submodules]
patterns: [template structure, documentation integration, agent definitions, workflow automation]
---

# FEATURE-001: Comprehensive Agentic Copier Template System

## Description
Create a comprehensive Copier template that integrates the OpenCode LLM coding system with agentic framework, MkDocs documentation system, and Good Docs Project templates. This template will provide a structured, systematic approach to LLM-based coding that improves code quality through documented decisions, requirements analysis, scoping, and research.

## Context
LLM-based coding is often done in an unstructured way, leading to inconsistent quality and poor documentation. This template addresses the need for a systematic approach that works for both individual developers and teams, providing structured workflows for using OpenCode in a methodical manner.

## Requirements

### Functional Requirements
- Generate project structure with `docs/`, `thoughts/`, and `.opencode/` directories
- Include pre-configured OpenCode agents for common tasks (/ticket, /research, /plan)
- Integrate MkDocs with Good Docs Project templates
- Support both new and existing codebases
- Provide language-agnostic base system with specialization capabilities
- Include example tickets for common tasks to bootstrap the system
- Generate getting-started guide for first ticket → research → plan → implementation cycle
- Support migration of existing documentation into new structure
- Enable external dependency documentation through gitignored directories
- Implement standard patterns for public/private thoughts separation

### Non-Functional Requirements
- Language agnostic design (specializable for specific languages)
- Git-based workflow integration
- Custom frontmatter schemas optimized for agentic workflow
- Pre-configured model recommendations based on task complexity
- Support for shared thoughts across projects via git submodules/symlinks
- MkDocs-only output format support
- No CI/CD or code quality tool integration (separate concerns)

## Current State
- Basic agentic system exists in @lib/agentic/
- Initial template draft in @template/
- External documentation for Copier and MkDocs available
- Good Docs Project templates available in @lib/tgdp-templates

## Desired State
A complete Copier template that users can run to instantly set up a structured LLM coding environment with integrated documentation, agent definitions, and workflow patterns.

## Research Context

### Keywords to Search
- copier template - Core template system structure and configuration
- agentic system - Existing agent definitions and patterns
- mkdocs - Documentation system integration patterns
- good docs project - Template integration and mapping strategies
- opencode agents - Agent configuration and model assignment
- frontmatter schemas - Metadata structure for cross-referencing
- git submodules - Multi-project support mechanisms
- thoughts directory - Documentation organization patterns

### Patterns to Investigate
- template structure - Copier template organization and configuration files
- documentation integration - MkDocs configuration with external content inclusion
- agent definitions - OpenCode agent structure and model configuration
- workflow automation - Git-based workflow patterns for documentation
- schema design - Frontmatter schema patterns for machine-readable metadata
- project organization - Directory structure patterns for agentic workflows

### Key Decisions Made
- Use custom frontmatter schemas optimized for agentic workflow
- Include pre-configured agent definitions with sensible model defaults
- Support manual migration of existing documentation
- Use git submodules/symlinks for multi-project thought sharing
- Start simple with Good Docs template mapping (hard-coded initially)
- Allow model override during template setup
- Include gitignored directory for external dependency documentation
- No internationalization support in initial version

## Success Criteria

### Automated Verification
- [ ] Copier template generates without errors
- [ ] All required directories are created
- [ ] Agent definitions are valid and properly configured
- [ ] MkDocs builds successfully with generated content
- [ ] Example content renders correctly

### Manual Verification
- [ ] Template works with both new and existing projects
- [ ] Getting-started guide is comprehensive and usable
- [ ] Agent definitions work with OpenCode commands
- [ ] Documentation structure supports the agentic workflow
- [ ] External dependency documentation pattern works
- [ ] Public/private thoughts separation is clear and functional
- [ ] Good Docs Project templates integrate seamlessly

## Related Information
- Original request: @thoughts/prompts/agentic-template.md
- Core features: @thoughts/prompts/core-features.md
- Scope definitions: @thoughts/prompts/feature-scoping-*.md
- Agentic system: @lib/agentic/
- Template draft: @template/
- External docs: @thoughts/external-docs/
- Good Docs templates: @lib/tgdp-templates

## Notes
This is a foundational system that will enable future enhancements like team collaboration features, template customization options, and language-specific variants. The design should accommodate these future extensions while maintaining simplicity in the initial implementation.

The system must thoughtfully integrate multiple complex components (Copier, OpenCode, MkDocs, Good Docs) into a cohesive workflow that feels natural to developers while providing the structure needed for high-quality LLM-assisted development.