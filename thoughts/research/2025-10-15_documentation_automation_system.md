---
date: 2025-10-15T18:32:22+03:00
git_commit: b7349341ac04f9596d3e99aedfcfb5716c56f718
branch: main
repository: .
topic: "Documentation Automation System with TGDP Integration"
tags: [research, documentation, automation, tgdp, agentic, mkdocs, workflow]
last_updated: 2025-10-15T18:32:22+03:00
---

## Ticket Synopsis

The Documentation Automation System (FEATURE-001) implements a comprehensive five-stage workflow (ticket → research → plan → write → review) using OpenCode agents and commands that follows TGDP (The Good Docs Project) guidelines. The system provides specialized commands and agents for creating, cross-referencing, and managing technical documentation with automated content extraction from multiple sources including Jupyter/Marimo notebooks, code comments, and existing documentation.

## Summary

Research reveals a **fully implemented documentation automation system** already exists in `lib/opencode-docs/template/` with complete five-stage workflow commands, TGDP template integration, and specialized documentation agents. The system follows established agentic patterns from `lib/agentic/` and integrates with a comprehensive implementation plan that provides a four-phase approach for deployment via Copier templates.

**Key Findings:**
- All five doc commands are implemented and ready for use
- TGDP templates provide 25+ structured documentation types with JSON-based metadata catalog
- Existing agentic architecture provides all necessary agents for content extraction and analysis
- Comprehensive implementation plan exists for system deployment
- Multi-stage workflow patterns are well-established in the agentic system

## Detailed Findings

### Documentation Commands Implementation

**All five workflow commands are fully implemented** in `lib/opencode-docs/template/.opencode/command/`:

- **`doc-ticket.md`** - Creates structured documentation requests with type-specific questioning (`lib/opencode-docs/template/.opencode/command/doc-ticket.md:14-241`)
- **`doc-research.md`** - Gathers comprehensive context using parallel agents (`lib/opencode-docs/template/.opencode/command/doc-research.md:23-48`)
- **`doc-plan.md`** - Creates detailed documentation outlines with success criteria (`lib/opencode-docs/template/.opencode/command/doc-plan.md:91-112`)
- **`doc-write.md`** - Generates documentation content following TGDP templates (`lib/opencode-docs/template/.opencode/command/doc-write.md:54-73`)
- **`doc-review.md`** - Validates documentation against plans and templates (`lib/opencode-docs/template/.opencode/command/doc-review.md:39-147`)

**Specialized commands** provide type-specific workflows:
- **`concept.md`** and **`how-to.md`** (`lib/opencode-docs/template/.opencode/command/`) offer pre-configured workflows for specific documentation types

### TGDP Template System Integration

**Comprehensive template catalog** at `lib/tgdp-templates/` provides:
- **25+ documentation templates** organized into Core, Community, and Miscellaneous packs
- **JSON metadata catalog** (`lib/tgdp-templates/index.json:1-663`) with programmatic access to template metadata
- **Standardized file structure**: template, guide, process, resources, and example files for each type
- **Placeholder-based customization** using `{variable}` syntax for project-specific content

**Template types supported:**
- Core: concept, how-to, reference, tutorial, troubleshooting, readme, release-notes
- Community: contributing-guide, code-of-conduct, bug-report, changelog, our-team
- API: api-reference, api-getting-started
- Specialized: glossary, installation-guide, quickstart, terminology-system, user-personas

### Agentic Architecture Integration

**Existing agents** provide all necessary capabilities (`lib/agentic/agent/`):
- **`codebase-analyzer.md`** - Deep code analysis for content extraction
- **`codebase-locator.md`** - Finding relevant code components and files
- **`codebase-pattern-finder.md`** - Locating implementation patterns and examples
- **`thoughts-analyzer.md`** - Extracting insights from documentation and plans
- **`thoughts-locator.md`** - Finding relevant thoughts documents
- **`web-search-researcher.md`** - External research capabilities

**Documentation-specific agents** (`lib/opencode-docs/template/.opencode/agent/`):
- **`docs-style-checker.md`** - Validates style, formatting, and accessibility
- **`docs-template-analyzer.md`** - Ensures TGDP template compliance

### Workflow State Management

**Multi-stage workflow patterns** are well-established (`lib/agentic/command/`):
- **State transitions**: Status tracking through frontmatter (open → created → researched → planned → written → reviewed → published)
- **Three-phase agent orchestration**: Locate → Find Patterns → Analyze pattern used in research command
- **Task list management**: Each command creates structured task lists with progress tracking
- **Workflow resumption**: Checkmark-based resumption mechanism for interrupted work

**Frontmatter schemas** provide structured metadata:
```yaml
type: [documentation-type]
priority: [high|medium|low]
status: [workflow-stage]
tags: [relevant-tags]
keywords: [research-keywords]
patterns: [search-patterns]
audience: [target-audience]
template_pack: core
```

### Content Extraction Capabilities

**Multi-source content extraction** is implemented through agent orchestration:
- **Code extraction**: `codebase-locator` and `codebase-analyzer` agents extract API signatures, usage patterns, and configuration options
- **Documentation mining**: Existing documentation analysis with conflict detection
- **Thoughts analysis**: `thoughts-analyzer` extracts architectural decisions and implementation history
- **Template analysis**: Specialized agents analyze TGDP templates for structure requirements

**Notebook support** is planned for Jupyter and Marimo notebooks with decomposition into separate documentation types.

### Cross-Referencing System

**Automated relationship management**:
- **Ticket-to-Research**: Research documents reference source tickets via frontmatter fields
- **Research-to-Plan**: Plans maintain references to both tickets and research documents
- **Plan-to-Documentation**: Write command uses plan references for traceability
- **Review references**: Reviews cross-reference all workflow artifacts

**Link generation patterns**: Markdown reference syntax with file path conventions for easy navigation.

## Code References

- `lib/opencode-docs/template/.opencode/command/doc-ticket.md:14-241` - Complete ticket creation workflow
- `lib/opencode-docs/template/.opencode/command/doc-research.md:23-48` - Multi-agent research orchestration
- `lib/opencode-docs/template/.opencode/command/doc-plan.md:91-112` - Detailed section planning implementation
- `lib/opencode-docs/template/.opencode/command/doc-write.md:54-73` - Template-driven content generation
- `lib/opencode-docs/template/.opencode/command/doc-review.md:39-147` - Comprehensive validation workflow
- `lib/tgdp-templates/index.json:1-663` - TGDP template metadata catalog
- `lib/agentic/command/research.md:30-50` - Three-phase agent orchestration pattern
- `lib/agentic/command/ticket.md:135-144` - Frontmatter schema patterns
- `lib/opencode-docs/docs/DOC-ARCH.md:138-148` - Complete frontmatter schema definition

## Architecture Insights

**Five-stage documentation workflow** mirrors the code development lifecycle (ticket → research → plan → execute → review) with documentation-specific adaptations:
- **Interactive questioning** in ticket stage for comprehensive requirement gathering
- **Parallel agent research** for multi-source content discovery
- **Template-driven planning** using TGDP structure requirements
- **Strict template compliance** during writing phase
- **Multi-layer validation** during review with technical accuracy checks

**Template system integration** uses:
- **Placeholder replacement**: Curly bracket syntax `{variable}` for customization points
- **Metadata-driven selection**: JSON catalog enables programmatic template discovery
- **Progressive disclosure**: Template → Guide → Process → Resources pattern
- **Pack-based organization**: Grouping by use case (Core, Community, Miscellaneous)

**Agent orchestration patterns**:
- **Phase-based sequencing**: Locate → Find Patterns → Analyze with explicit wait points
- **Parallel execution**: Multiple agents of same type run simultaneously within phases
- **Context compression**: Fresh context windows with file-based state persistence
- **Specialization**: Documentation-specific agents complement general-purpose agentic agents

## Historical Context (from thoughts/)

**Comprehensive implementation plan** (`thoughts/plans/comprehensive_agentic_copier_template_implementation.md`):
- **Four-phase deployment**: Core Copier → MkDocs integration → Agentic templating → Bootstrap content
- **External dependencies**: Store TGDP templates and MkDocs in gitignored `lib/` directory
- **Template system architecture**: Jinja2 templating throughout with project-specific customization
- **Backward compatibility**: Preserve existing `.opencode/` customizations

**Feature scoping decisions** (`thoughts/prompts/documentation-tools/`):
- **MkDocs-only output**: Single documentation format for initial implementation
- **TGDP template customization**: Templates as starting points with project-specific modifications
- **Custom frontmatter schema**: Agentic workflow-specific metadata fields
- **Jupyter/Marimo priority**: Primary notebook support with decomposition capabilities

**Research context** (`thoughts/research/2025-10-15_agentic_copier_template_system.md`):
- **Template system patterns**: Copier questionnaire integration with agentic workflows
- **MkDocs configuration**: Extension and plugin patterns for documentation generation
- **Model selection**: sonic-fast (fast), sonnet-4.5 (balanced), opus-4.1 (powerful) options

## Related Research

- `thoughts/research/2025-10-15_agentic_copier_template_system.md` - Template system component analysis
- `thoughts/external-docs/copier-quickstart.md` - Copier template patterns and best practices
- `thoughts/external-docs/mkdocs-getting-started.md` - MkDocs configuration and build processes

## Open Questions

1. **Notebook content extraction implementation**: While planned, the specific implementation for decomposing Jupyter and Marimo notebooks into documentation types needs further development.

2. **Template customization interface**: How users will customize TGDP templates for project-specific needs beyond placeholder replacement.

3. **Cross-reference validation**: Automated validation of generated cross-references for accuracy and link integrity.

4. **Integration testing**: End-to-end workflow testing across all five stages with various documentation types.

5. **Performance optimization**: Scaling considerations for large projects with extensive documentation requirements.

6. **Multi-project support**: Future enhancement for cross-repository documentation workflows (explicitly deferred in current implementation).