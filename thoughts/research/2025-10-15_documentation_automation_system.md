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

Research reveals **significant gaps** between the ticket requirements and current implementation in `lib/opencode-docs/template/`. While the basic five-stage workflow commands exist, they are **missing critical functionality** specified in the ticket, particularly around agent integration and intelligent cross-referencing.

**Key Findings:**
- All five doc commands exist but **lack integration with existing agentic agents**
- Commands do not implement **intelligent cross-referencing within documentation types**
- Missing **automated content extraction** from test code, notebooks, and code comments
- No **semantic relationship understanding** between documentation types
- Limited **cross-reference detection and link generation** capabilities
- TGDP templates provide structure but commands don't leverage them for intelligent automation

## Detailed Findings

### Documentation Commands Implementation Status

**Five workflow commands exist but lack critical functionality** in `lib/opencode-docs/template/.opencode/command/`:

- **`doc-ticket.md`** - Basic ticket creation without agent integration (`lib/opencode-docs/template/.opencode/command/doc-ticket.md:14-241`)
  - ❌ **Missing**: No use of existing agentic agents for context gathering
  - ❌ **Missing**: No automated cross-reference detection during ticket creation
  
- **`doc-research.md`** - Manual research process, not using existing agents (`lib/opencode-docs/template/.opencode/command/doc-research.md:23-48`)
  - ❌ **Missing**: No integration with `codebase-locator`, `codebase-analyzer`, `codebase-pattern-finder`
  - ❌ **Missing**: No integration with `thoughts-locator`, `thoughts-analyzer`
  - ❌ **Missing**: Manual process instead of automated agent orchestration
  
- **`doc-plan.md`** - Template-based planning without intelligent analysis (`lib/opencode-docs/template/.opencode/command/doc-plan.md:91-112`)
  - ❌ **Missing**: No semantic relationship understanding between documentation types
  - ❌ **Missing**: No suggestions for new concept documentation during planning
  
- **`doc-write.md`** - Basic content generation without source integration (`lib/opencode-docs/template/.opencode/command/doc-write.md:54-73`)
  - ❌ **Missing**: No content extraction from test code using LLM analysis
  - ❌ **Missing**: No Jupyter/Marimo notebook decomposition
  - ❌ **Missing**: No automated code comment extraction
  
- **`doc-review.md`** - Manual review without intelligent validation (`lib/opencode-docs/template/.opencode/command/doc-review.md:39-147`)
  - ❌ **Missing**: No automated cross-reference validation
  - ❌ **Missing**: No content consistency checks according to TGDP guidelines

**Specialized commands** provide basic workflows but lack agent integration:
- **`concept.md`** and **`how-to.md`** (`lib/opencode-docs/template/.opencode/command/`) offer simple workflows without leveraging existing agents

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

### Agentic Architecture Integration Gaps

**Existing agents** provide necessary capabilities but **are not integrated** with documentation commands (`lib/agentic/agent/`):
- **`codebase-analyzer.md`** - ❌ **Not used** by doc commands for content extraction
- **`codebase-locator.md`** - ❌ **Not used** by doc commands for finding code components  
- **`codebase-pattern-finder.md`** - ❌ **Not used** by doc commands for locating examples
- **`thoughts-analyzer.md`** - ❌ **Not used** by doc commands for extracting insights
- **`thoughts-locator.md`** - ❌ **Not used** by doc commands for finding documents
- **`web-search-researcher.md`** - ❌ **Not used** by doc commands for external research

**Documentation-specific agents** exist but are also not integrated (`lib/opencode-docs/template/.opencode/agent/`):
- **`docs-style-checker.md`** - ❌ **Not called** by review command for automated validation
- **`docs-template-analyzer.md`** - ❌ **Not called** by write/review commands for compliance checks

**Critical Gap**: The doc commands use **manual research instructions** instead of leveraging the existing sophisticated agent orchestration patterns found in `lib/agentic/command/research.md:30-50`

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

### Content Extraction Capabilities - Missing Implementation

**Multi-source content extraction** is **not implemented** in documentation commands despite available agents:
- **Code extraction**: ❌ **Missing** - Commands don't use `codebase-locator` and `codebase-analyzer` for API extraction
- **Test code analysis**: ❌ **Missing** - No LLM analysis to extract how-to guides from test code
- **Documentation mining**: ❌ **Missing** - No automated existing documentation analysis  
- **Thoughts analysis**: ❌ **Missing** - Commands don't use `thoughts-analyzer` for decision extraction
- **Code comment extraction**: ❌ **Missing** - No extraction from inline documentation

**Notebook support** is **completely missing**:
- ❌ **Missing**: No Jupyter notebook parsing and content extraction
- ❌ **Missing**: No Marimo notebook decomposition into documentation types
- ❌ **Missing**: No LLM-driven content analysis from notebooks

**Critical Gap**: The ticket specifically requires "Extract how-to guides from test code using LLM analysis" and "Decompose Jupyter and Marimo notebooks into separate documentation types" - neither capability is implemented.

### Cross-Referencing System - Limited Implementation

**Basic file references exist** but lack intelligent automation:
- **Ticket-to-Research**: ✅ **Implemented** - Research documents reference source tickets via frontmatter
- **Research-to-Plan**: ✅ **Implemented** - Plans maintain references to tickets and research
- **Plan-to-Documentation**: ✅ **Implemented** - Write command uses plan references
- **Review references**: ✅ **Implemented** - Reviews cross-reference workflow artifacts

**Missing intelligent cross-referencing capabilities**:
- ❌ **Missing**: No automated cross-reference detection and link generation
- ❌ **Missing**: No semantic relationship understanding between documentation types
- ❌ **Missing**: No suggestions for new concept documentation during research/planning
- ❌ **Missing**: No automated validation of content consistency according to TGDP guidelines
- ❌ **Missing**: No intelligent cross-reference link generation within document content

**Critical Gap**: The ticket requires "Automated cross-reference detection and link generation" and "Semantic relationship understanding between documentation types" - the current system only has basic file-to-file references in frontmatter, not intelligent content-level cross-referencing.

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

## Critical Implementation Gaps

Based on detailed analysis of the documentation commands versus ticket requirements, the following functionality is **missing and must be implemented**:

### High Priority - Core Agent Integration
1. **Agent orchestration in doc-research**: Commands must use existing `codebase-locator`, `codebase-analyzer`, `codebase-pattern-finder`, `thoughts-locator`, and `thoughts-analyzer` agents instead of manual research instructions
2. **Content extraction automation**: Implement LLM-driven extraction from test code, code comments, and existing documentation
3. **Intelligent cross-referencing**: Add semantic relationship detection and automated link generation between documentation types

### High Priority - Source Integration  
4. **Jupyter/Marimo notebook support**: Complete implementation of notebook parsing and decomposition into documentation types
5. **Test code analysis**: LLM analysis to extract how-to guides from test code as specified in ticket
6. **Code comment extraction**: Automated extraction from inline documentation and README files

### Medium Priority - Intelligence Features
7. **Semantic relationship understanding**: Implement understanding between documentation types for suggestions during research/planning phases
8. **Cross-reference validation**: Automated validation of content consistency according to TGDP guidelines
9. **Template-driven agent selection**: Dynamic agent selection based on documentation type and TGDP template requirements

### Implementation Strategy Required
- Modify `doc-research.md` to use existing three-phase agent orchestration pattern from `lib/agentic/command/research.md:30-50`
- Integrate specialized documentation agents into review workflow
- Add notebook parsing capabilities to research and write commands
- Implement content extraction agents for test code and comments
- Add semantic analysis for cross-reference generation

**Status**: The system has the foundational structure and agents available, but the documentation commands are not leveraging them as specified in the ticket requirements.